import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialUserData } from '../data/user/userData';

const UserContext = createContext();

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

/**
 * USER CONTEXT - ENCAPSULATES IDENTITY, PREFERENCES & SETTINGS
 * -------------------------------------------------------------
 * NOTE FOR DEVELOPERS (POSTGRESQL INTEGRATION):
 * To connect to your PostgreSQL database:
 * 1. Install 'axios' or use 'fetch'.
 * 2. In useEffect, replace initialUserData with an API call to your backend.
 *    Example: const res = await axios.get('/api/user/profile');
 * 3. In update methods, send a PATCH/PUT request to your backend.
 *    SQL equivalent: UPDATE users SET name = $1 WHERE id = $2;
 */
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(initialUserData.identity);
    const [preferences, setPreferences] = useState(initialUserData.preferences);
    const [notifications, setNotifications] = useState(initialUserData.notifications);
    const [isLoading, setIsLoading] = useState(true);

    // SIMULATED DATABASE FETCH
    useEffect(() => {
        const fetchUser = async () => {
            try {
                setIsLoading(true);
                // Artificial Latency for SIH/Competition Feel
                await new Promise(resolve => setTimeout(resolve, 800));
                
                // --- DB INTEGRATION POINT ---
                // Replace these lines with your PostgreSQL API endpoint:
                // const response = await fetch('/api/user/data');
                // const data = await response.json();
                
                setUser(initialUserData.identity);
                setPreferences(initialUserData.preferences);
                setNotifications(initialUserData.notifications);
            } catch (err) {
                console.error('Error fetching user from DB:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchUser();
    }, []);

    // UPDATE METHODS
    const updateProfile = (newData) => {
        // --- DB INTEGRATION POINT ---
        // SQL: UPDATE users SET ... WHERE id = user.id;
        setUser(prev => ({ ...prev, ...newData }));
    };

    const updatePreferences = (key, value) => {
        // --- DB INTEGRATION POINT ---
        // SQL: UPDATE user_preferences SET [key] = [value] WHERE user_id = user.id;
        setPreferences(prev => ({ ...prev, [key]: value }));
    };

    const toggleBusinessMode = () => {
        setUser(prev => ({ ...prev, isBusiness: !prev.isBusiness }));
    };

    const updateNotificationChannel = (channel) => {
        // Simple logic for channel selection
        setNotifications(prev => ({
            ...prev,
            channels: [channel] 
        }));
    };

    const toggleNotificationSetting = (key) => {
        setNotifications(prev => ({
            ...prev,
            settings: { ...prev.settings, [key]: !prev.settings[key] }
        }));
    };

    const value = {
        user,
        preferences,
        notifications,
        isLoading,
        updateProfile,
        updatePreferences,
        toggleBusinessMode,
        updateNotificationChannel,
        toggleNotificationSetting
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};
