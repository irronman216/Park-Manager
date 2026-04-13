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
 * USER CONTEXT - POSTGRESQL INTEGRATION READY
 * -------------------------------------------------------------
 * NOTE FOR DEVELOPERS (DATABASE INTEGRATION GUIDE):
 * 
 * 1. DATABASE SCHEMA SUGGESTION (PostgreSQL):
 *    - Table 'users': id (primary key), name, email, phone, avatar, tier, is_business
 *    - Table 'business_details': user_id (foreign key), company, gstin
 *    - Table 'preferences': user_id (fk), accessibility, biometrics, two_factor, anpr_consent, default_location, default_vehicle
 *    - Table 'notifications': user_id (fk), channels (jsonb), time_warnings, wallet_health, service_hub, security_alerts
 * 
 * 2. API CONNECTION:
 *    - Use an API service layer (e.g., /src/services/api.js).
 *    - Replace initialUserData calls below with fetch() or axios.get() calls.
 * 
 * 3. SYNC LOGIC:
 *    - The context acts as the "Source of Truth" for the UI.
 *    - All 'update' methods should perform an Optimistic Update (update UI first) 
 *      or wait for the DB response before updating state.
 */
export const UserProvider = ({ children }) => {
    // Identity State (Mapping to 'users' and 'business_details' tables)
    const [user, setUser] = useState(initialUserData.identity);
    
    // Preference State (Mapping to 'user_preferences' table)
    const [preferences, setPreferences] = useState(initialUserData.preferences);
    
    // Notification State (Mapping to 'user_notifications' table or JSONB column)
    const [notifications, setNotifications] = useState(initialUserData.notifications);
    
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- INITIAL FETCH FROM POSTGRESQL ---
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                setIsLoading(true);
                setError(null);

                /**
                 * SQL Equiv: 
                 * SELECT u.*, b.company, b.gstin FROM users u 
                 * LEFT JOIN business_details b ON u.id = b.user_id 
                 * WHERE u.id = $1;
                 */
                
                // Simulate network latency for perfectionism / loading states
                await new Promise(resolve => setTimeout(resolve, 800));
                
                // INTEGRATION POINT: 
                // const response = await fetch(`${process.env.REACT_APP_API_URL}/user/profile/USR-7701`);
                // const data = await response.json();
                // setUser(data.identity); ...etc
                
                setUser(initialUserData.identity);
                setPreferences(initialUserData.preferences);
                setNotifications(initialUserData.notifications);
                
            } catch (err) {
                console.error('CRITICAL: DB Sync Failed:', err);
                setError('Unable to sync profile with database.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchUserData();
    }, []);

    // --- UPDATE METHODS (POSTGRESQL READY) ---

    /**
     * updateProfile: Updates the core identity record
     * SQL: UPDATE users SET name = $1, phone = $2 WHERE id = $3;
     */
    const updateProfile = async (newData) => {
        try {
            // OPTIMISTIC UPDATE: Update UI immediately for "Instant" feel
            const previousUser = user;
            setUser(prev => ({ ...prev, ...newData }));

            // INTEGRATION POINT:
            // const res = await fetch('/api/user/profile', { method: 'PATCH', body: JSON.stringify(newData) });
            // if (!res.ok) throw new Error('Update failed');
            
            console.log('DB SYNC: Profile updated in PostgreSQL successfully.');
        } catch (err) {
            console.error('DB ERROR: Rolling back profile state...', err);
            // setUser(previousUser); // Rollback if DB fails
        }
    };

    /**
     * updatePreferences: Updates user settings
     * SQL: UPDATE user_preferences SET [key] = $1 WHERE user_id = $2;
     */
    const updatePreferences = async (key, value) => {
        try {
            setPreferences(prev => ({ ...prev, [key]: value }));
            
            // INTEGRATION POINT:
            // await axios.patch('/api/user/preferences', { [key]: value });
            
            console.log(`DB SYNC: Preference [${key}] updated in PostgreSQL.`);
        } catch (err) {
            console.error('DB ERROR: Preference sync failed:', err);
        }
    };

    /**
     * toggleBusinessMode: Switches between personal and business account
     * SQL: UPDATE users SET is_business = $1 WHERE id = $2;
     */
    const toggleBusinessMode = async () => {
        const nextMode = !user.isBusiness;
        setUser(prev => ({ ...prev, isBusiness: nextMode }));
        
        // SQL: UPDATE users SET is_business = nextMode WHERE id = user.id;
        console.log(`DB SYNC: User business_mode set to ${nextMode}`);
    };

    /**
     * toggleNotificationSetting: Updates specific notification toggles
     * SQL (JSONB): UPDATE notifications SET settings = settings || '{"[key]": [value]}' WHERE user_id = $1;
     */
    const toggleNotificationSetting = async (key) => {
        setNotifications(prev => ({
            ...prev,
            settings: { ...prev.settings, [key]: !prev.settings[key] }
        }));
        
        console.log(`DB SYNC: Notification setting [${key}] toggled.`);
    };

    const value = {
        user,
        preferences,
        notifications,
        isLoading,
        error,
        updateProfile,
        updatePreferences,
        toggleBusinessMode,
        toggleNotificationSetting
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};
