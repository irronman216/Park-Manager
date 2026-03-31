import React, { createContext, useContext, useState } from 'react';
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
    // Initialize state with data from the mock file
    const [activeSession, setActiveSession] = useState(initialBookingsData.activeSession);
    const [upcomingBookings, setUpcomingBookings] = useState(initialBookingsData.upcomingBookings);
    const [pastBookings, setPastBookings] = useState(initialBookingsData.pastBookings);

    // Methods to operate on the state

    // 1. Add a new booking 
    const addBooking = (newBooking) => {
        setUpcomingBookings((prev) => [newBooking, ...prev]);
    };

    // 2. Remove a booking (e.g., cancel)
    const cancelBooking = (bookingId) => {
        setUpcomingBookings((prev) => prev.filter(b => b.id !== bookingId));
    };

    // 3. Update the active session
    const updateActiveSession = (sessionData) => {
        setActiveSession(sessionData);
    };

    // 4. Complete session (Move active -> past)
    const completeSession = (sessionData, pastData) => {
        setActiveSession(null);
        setPastBookings(prev => [pastData, ...prev]);
    };

    // Bundle state and functions
    const value = {
        activeSession,
        upcomingBookings,
        pastBookings,
        addBooking,
        cancelBooking,
        updateActiveSession,
        completeSession,
    };

    return (
        <BookingsContext.Provider value={value}>
            {children}
        </BookingsContext.Provider>
    );
};
