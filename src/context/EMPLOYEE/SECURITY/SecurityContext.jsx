import React, { createContext, useContext, useState, useEffect } from 'react';
import * as securityAPI from '../../../services/securityAPI';

const SecurityContext = createContext();

export const useSecurity = () => {
    const context = useContext(SecurityContext);
    if (!context) {
        throw new Error('useSecurity must be used within a SecurityProvider');
    }
    return context;
};

export const SecurityProvider = ({ children }) => {
    // ----------------------------------------------------
    // GLOBAL SECURITY STATE
    // ----------------------------------------------------
    const [systemStatus, setSystemStatus] = useState('ALL CLEAR / SECURE');
    const [activeAlerts, setActiveAlerts] = useState(0);
    const [activePatrols, setActivePatrols] = useState(3);
    
    // Asynchronous Fetchers (PostgreSQL Integration Wrappers)
    const [isLoading, setIsLoading] = useState(false);

    // Provide a generic fetch wrapper that handles loading states
    const fetchFromDB = async (apiCall, setter) => {
        setIsLoading(true);
        try {
            const data = await apiCall();
            if (setter) setter(data);
            return data;
        } catch (error) {
            console.error("Database Fetch Error:", error);
            // Handle error logging or toast notifications here
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    const value = {
        systemStatus,
        setSystemStatus,
        activeAlerts,
        setActiveAlerts,
        activePatrols,
        setActivePatrols,
        isLoading,
        fetchFromDB
    };

    return (
        <SecurityContext.Provider value={value}>
            {children}
        </SecurityContext.Provider>
    );
};
