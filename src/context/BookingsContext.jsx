import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialBookingsData } from '../data/user/bookingsData';

const BookingsContext = createContext();

export const useBookings = () => {
    const context = useContext(BookingsContext);
    if (!context) {
        throw new Error('useBookings must be used within a BookingsProvider');
    }
    return context;
};

export const BookingsProvider = ({ children }) => {
    const [activeSession, setActiveSession] = useState(null);
    const [upcomingBookings, setUpcomingBookings] = useState([]);
    const [pastBookings, setPastBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // SIMULATED DB FETCH
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setIsLoading(true);
                // Artificial Latency for SIH/Demo Feel
                await new Promise(resolve => setTimeout(resolve, 1200));
                
                setActiveSession(initialBookingsData.activeSession); // Enable mock data for demo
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

    // Methods to operate on the state
    const addBooking = (newBooking) => {
        setUpcomingBookings((prev) => [newBooking, ...prev]);
    };

    const cancelBooking = (bookingId) => {
        setUpcomingBookings((prev) => prev.filter(b => b.id !== bookingId));
    };

    const updateActiveSession = (sessionData) => {
        setActiveSession(prev => ({ ...prev, ...sessionData }));
    };

    const addServiceToSession = (serviceName, cost) => {
        if (!activeSession) return;
        const newService = { name: serviceName, status: 'In Progress', timeLeft: '15m' };
        setActiveSession(prev => ({
            ...prev,
            services: [...prev.services, newService],
            estCost: prev.estCost + cost
        }));
    };

    const completeSession = (pastData) => {
        setActiveSession(null);
        setPastBookings(prev => [pastData, ...prev]);
    };

    const startSession = (session) => {
        setActiveSession(session);
    };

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
