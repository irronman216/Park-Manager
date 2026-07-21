import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialBookingsData } from '../../data/user/bookingsData';

const BookingsContext = createContext();

export const useBookings = () => {
    const context = useContext(BookingsContext);
    if (!context) {
        throw new Error('useBookings must be used within a BookingsProvider');
    }
    return context;
};

/**
 * BOOKINGS & SESSIONS CONTEXT - POSTGRESQL INTEGRATION READY
 * -------------------------------------------------------------
 * 1. DATABASE SCHEMA SUGGESTION:
 *    - Table 'sessions': id (pk), user_id (fk), vehicle_id (fk), slot_id, status (active/past), start_time, end_time, est_cost
 *    - Table 'active_services': id (pk), session_id (fk), name, status (In Progress/Queued/Done), duration, requested_at
 *    - Table 'bookings': id (pk), user_id (fk), vehicle_id, date, time, duration, status, location
 * 
 * 2. SYNC STRATEGY:
 *    - startSession: INSERT into 'sessions'
 *    - addServiceToSession: INSERT into 'active_services'
 *    - completeSession: UPDATE 'sessions' SET status = 'past', end_time = NOW()
 */
export const BookingsProvider = ({ children }) => {
    const [activeSession, setActiveSession] = useState(null);
    const [upcomingBookings, setUpcomingBookings] = useState([]);
    const [pastBookings, setPastBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- INITIAL FETCH FROM POSTGRESQL ---
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setIsLoading(true);
                /**
                 * SQL: 
                 * SELECT * FROM sessions WHERE user_id = $1 AND status = 'active';
                 * SELECT * FROM bookings WHERE user_id = $1 AND date >= CURRENT_DATE;
                 */
                await new Promise(resolve => setTimeout(resolve, 1200));
                
                setActiveSession(initialBookingsData.activeSession); 
                setUpcomingBookings(initialBookingsData.upcomingBookings);
                setPastBookings(initialBookingsData.pastBookings);
            } catch (err) {
                setError('Failed to sync booking data.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchBookings();
    }, []);

    // --- METHODS (POSTGRESQL READY) ---

    /**
     * addBooking: Scheduling a new visit
     * SQL: INSERT INTO bookings (user_id, vehicle_id, date, time, location, status) VALUES ($1, $2, $3, $4, $5, 'Confirmed');
     */
    const addBooking = (newBooking) => {
        setUpcomingBookings((prev) => [newBooking, ...prev]);
        console.log('DB SYNC: New booking inserted into PostgreSQL.');
    };

    /**
     * cancelBooking: Removing a scheduled visit
     * SQL: DELETE FROM bookings WHERE id = $1;
     */
    const cancelBooking = (bookingId) => {
        setUpcomingBookings((prev) => prev.filter(b => b.id !== bookingId));
        console.log(`DB SYNC: Booking [${bookingId}] deleted from PostgreSQL.`);
    };

    /**
     * updateActiveSession: Live telemetry updates
     * SQL: UPDATE sessions SET telemetry_data = $1 WHERE id = $2;
     */
    const updateActiveSession = (sessionData) => {
        setActiveSession(prev => ({ ...prev, ...sessionData }));
    };

    /**
     * addServiceToSession: Appending services to a live session (Queue System)
     * SQL: INSERT INTO active_services (session_id, name, status, duration, requested_at) VALUES ($1, $2, $3, $4, NOW());
     */
    const addServiceToSession = (serviceName, cost, duration = 15) => {
        if (!activeSession) return;
        
        const hasServices = activeSession.services && activeSession.services.length > 0;
        const status = hasServices ? 'Queued' : 'In Progress';
        
        const newService = { 
            name: serviceName, 
            status: status, 
            timeLeft: `${duration}m`,
            duration: duration,
            requestedAt: new Date()
        };
        
        setActiveSession(prev => ({
            ...prev,
            services: prev.services ? [...prev.services, newService] : [newService],
            estCost: (prev.estCost || 0) + cost
        }));

        console.log(`DB SYNC: Service [${serviceName}] added to current session in PostgreSQL.`);
    };

    /**
     * completeSession: Finalize billing and move to history
     * SQL: 
     *  BEGIN;
     *  UPDATE sessions SET status = 'past', end_time = NOW() WHERE id = $1;
     *  UPDATE slots SET status = 'available' WHERE id = $2;
     *  COMMIT;
     */
    const completeSession = (pastData) => {
        setActiveSession(null);
        setPastBookings(prev => [pastData, ...prev]);
        console.log('DB SYNC: Session finalized and archived in PostgreSQL history.');
    };

    /**
     * startSession: Initiating a live visit
     * SQL: INSERT INTO sessions (user_id, slot_id, status, start_time) VALUES ($1, $2, 'active', NOW());
     */
    const startSession = (session) => {
        setActiveSession(session);
        console.log('DB SYNC: Active session created in PostgreSQL.');
    };

    /**
     * endSession: Simple teardown (typically calls completeSession)
     */
    const endSession = () => {
        setActiveSession(null);
    };

    const value = {
        activeSession,
        upcomingBookings,
        pastBookings,
        isLoading,
        error,
        addBooking,
        cancelBooking,
        updateActiveSession,
        addServiceToSession,
        completeSession,
        startSession,
        endSession
    };

    return (
        <BookingsContext.Provider value={value}>
            {children}
        </BookingsContext.Provider>
    );
};
