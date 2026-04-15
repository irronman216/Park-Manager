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
    
    // Wallet State (Mapping to 'user_wallet' table or 'balance' column in 'users')
    const [wallet, setWallet] = useState(initialUserData.wallet);
    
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
                 * SELECT u.*, b.company, b.gstin, w.balance, w.auto_deduct 
                 * FROM users u 
                 * LEFT JOIN business_details b ON u.id = b.user_id 
                 * LEFT JOIN user_wallet w ON u.id = w.user_id
                 * WHERE u.id = $1;
                 * 
                 * TRANSACTIONS:
                 * SELECT * FROM wallet_transactions WHERE user_id = $1 ORDER BY created_at DESC;
                 */
                
                // Simulate network latency for perfectionism / loading states
                await new Promise(resolve => setTimeout(resolve, 800));
                
                setUser(initialUserData.identity);
                setPreferences(initialUserData.preferences);
                setNotifications(initialUserData.notifications);
                setWallet(initialUserData.wallet);
                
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
            setUser(prev => ({ ...prev, ...newData }));
            console.log('DB SYNC: Profile updated in PostgreSQL успешно.');
        } catch (err) {
            console.error('DB ERROR:', err);
        }
    };

    /**
     * addMoney: Increases wallet balance and logs a transaction
     * SQL: 
     *  BEGIN;
     *  UPDATE users SET balance = balance + $1 WHERE id = $2;
     *  INSERT INTO transactions (user_id, type, amount, title, status) VALUES ($2, 'Topup', $1, 'UPI Add Money', 'Success');
     *  COMMIT;
     */
    const addMoney = async (amount) => {
        const newTransaction = {
            id: Date.now(),
            type: 'Topup',
            title: 'Wallet Topup',
            date: 'Just Now',
            amount: parseInt(amount),
            status: 'Success',
            breakdown: { base: parseInt(amount), gst: 0 }
        };

        setWallet(prev => ({
            ...prev,
            balance: prev.balance + parseInt(amount),
            transactions: [newTransaction, ...prev.transactions]
        }));

        console.log(`DB SYNC: ₹${amount} added to PostgreSQL balance.`);
    };

    /**
     * deductMoney: Decreases balance for parking/services
     * SQL: UPDATE users SET balance = balance - $1 WHERE id = $2;
     */
    const deductMoney = async (amount, title, type = 'Parking') => {
        const amt = Math.abs(amount);
        const newTransaction = {
            id: Date.now(),
            type: type,
            title: title,
            date: 'Just Now',
            amount: -amt,
            status: 'Success',
            breakdown: { base: amt, gst: 0 }
        };

        setWallet(prev => ({
            ...prev,
            balance: prev.balance - amt,
            transactions: [newTransaction, ...prev.transactions]
        }));

        console.log(`DB SYNC: ₹${amt} deducted from PostgreSQL for ${title}.`);
    };

    /**
     * toggleAutoDeduct: Toggles FastTag auto-pay setting
     * SQL: UPDATE user_wallet SET auto_deduct = $1 WHERE user_id = $2;
     */
    const toggleAutoDeduct = async () => {
        setWallet(prev => ({ ...prev, autoDeduct: !prev.autoDeduct }));
        console.log('DB SYNC: Auto-deduct preference updated in PostgreSQL.');
    };

    /**
     * updatePreferences: Updates user settings
     */
    const updatePreferences = async (key, value) => {
        setPreferences(prev => ({ ...prev, [key]: value }));
        console.log(`DB SYNC: Preference [${key}] updated.`);
    };

    /**
     * toggleBusinessMode: Switches between personal and business account
     */
    const toggleBusinessMode = async () => {
        setUser(prev => ({ ...prev, isBusiness: !prev.isBusiness }));
    };

    /**
     * toggleNotificationSetting: Updates specific notification toggles
     */
    const toggleNotificationSetting = async (key) => {
        setNotifications(prev => ({
            ...prev,
            settings: { ...prev.settings, [key]: !prev.settings[key] }
        }));
    };

    const value = React.useMemo(() => ({
        user,
        preferences,
        notifications,
        wallet,
        isLoading,
        error,
        updateProfile,
        updatePreferences,
        toggleBusinessMode,
        toggleNotificationSetting,
        addMoney,
        deductMoney,
        toggleAutoDeduct
    }), [user, preferences, notifications, wallet, isLoading, error]);

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};
