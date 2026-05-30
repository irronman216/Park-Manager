import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialUserData } from '../../data/user/userData';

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

    // Subscription State (ParkPass)
    const [subscription, setSubscription] = useState(initialUserData.subscription || {
        active: false,
        tier: 'Basic',
        expiry: null,
        savingsThisMonth: 0,
        nextRenewal: null,
        autoRenew: false
    });

    // Security State (Mapping to 'user_security' table)
    const [security, setSecurity] = useState({
        pinEnabled: false,
        paymentPin: '1234',
        dailyLimit: 2000,
        lastSecurityAudit: '2026-04-10'
    });
    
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
                 * SELECT u.*, b.company, b.gstin, w.balance, w.auto_deduct, s.pin_enabled, s.daily_limit, sub.*
                 * FROM users u 
                 * LEFT JOIN business_details b ON u.id = b.user_id 
                 * LEFT JOIN user_wallet w ON u.id = w.user_id
                 * LEFT JOIN user_security s ON u.id = s.user_id
                 * LEFT JOIN subscriptions sub ON u.id = sub.user_id
                 * WHERE u.id = $1;
                 */
                
                await new Promise(resolve => setTimeout(resolve, 800));
                
                setUser(initialUserData.identity);
                setPreferences(initialUserData.preferences);
                setNotifications(initialUserData.notifications);
                setWallet(initialUserData.wallet);
                const rawSub = initialUserData.subscription;
                if (rawSub && rawSub.active) {
                    const expiryDate = new Date(rawSub.expiry);
                    if (expiryDate < new Date()) {
                        console.log('SQL: Subscription expired. Reverting to Basic.');
                        setSubscription({ active: false, tier: 'Basic', expiry: null, savingsThisMonth: 0, nextRenewal: null, autoRenew: false });
                        setUser(prev => ({ ...prev, tier: 'Basic' }));
                    } else {
                        setSubscription(rawSub);
                    }
                }
                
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
     * purchaseParkPass: Activates or upgrades subscription
     */
    const purchaseParkPass = async (tier, cycle = 'monthly') => {
        const cost = tier === 'Gold' ? (cycle === 'monthly' ? 299 : 2870) : (cycle === 'monthly' ? 999 : 9590);
        
        if (wallet.balance < cost) {
            alert('Insufficient balance. Please top up your wallet.');
            return false;
        }

        const expiryDate = new Date();
        if (cycle === 'monthly') expiryDate.setMonth(expiryDate.getMonth() + 1);
        else expiryDate.setFullYear(expiryDate.getFullYear() + 1);

        const newSub = {
            active: true,
            tier: tier,
            expiry: expiryDate.toISOString().split('T')[0],
            savingsThisMonth: 0,
            nextRenewal: expiryDate.toISOString().split('T')[0],
            autoRenew: true
        };

        const transaction = {
            id: Date.now(),
            type: 'Subscription',
            title: `ParkPass ${tier} Activation`,
            date: 'Just Now',
            amount: -cost,
            status: 'Success',
            method: 'Wallet', // Default to Wallet now that FASTag is removed from activation UI
            breakdown: { base: cost, gst: 0 }
        };

        setSubscription(newSub);
        setUser(prev => ({ ...prev, tier: tier }));
        setWallet(prev => ({
            ...prev,
            balance: prev.balance - cost,
            transactions: [transaction, ...prev.transactions]
        }));

        console.log(`DB SYNC: ParkPass [${tier}] active. Transaction logged. Cycle: ${cycle}`);
        return true;
    };

    /**
     * immediateDowngrade: Instantly resets user to Basic tier
     */
    const immediateDowngrade = async () => {
        setSubscription({
            active: false,
            tier: 'Basic',
            expiry: null,
            savingsThisMonth: 0,
            nextRenewal: null,
            autoRenew: false
        });
        setUser(prev => ({ ...prev, tier: 'Basic' }));
        console.log('DB SYNC: Immediate downgrade to Basic performed.');
        return true;
    };

    /**
     * cancelSubscription: Disables auto-renew and notifies DB
     */
    const cancelSubscription = async () => {
        setSubscription(prev => ({ 
            ...prev, 
            autoRenew: false,
            // We could add a 'cancelledAt' flag here for DB sync
        }));
        console.log('DB SYNC: Subscription cancellation scheduled (Auto-renew OFF).');
        return true;
    };

    /**
     * toggleAutoRenew: Updates subscription renewal preference
     */
    const toggleAutoRenew = () => {
        setSubscription(prev => ({ ...prev, autoRenew: !prev.autoRenew }));
        console.log('DB SYNC: Auto-renewal preference updated.');
    };

    /**
     * updateProfile: Updates the core identity record
     * SQL: UPDATE users SET name = $1, phone = $2, avatar = $3 WHERE id = $4;
     * SQL (Business): UPDATE business_details SET company = $1, gstin = $2 WHERE user_id = $3;
     */
    const updateProfile = async (newData) => {
        try {
            setUser(prev => {
                const updated = { ...prev, ...newData };
                // Handle nested businessDetails merge if provided
                if (newData.businessDetails) {
                    updated.businessDetails = { ...prev.businessDetails, ...newData.businessDetails };
                }
                return updated;
            });
            console.log('DB SYNC: Profile/Business records updated in PostgreSQL.');
        } catch (err) {
            console.error('DB ERROR:', err);
        }
    };

    /**
     * updateAvatar: Placeholder for blob/S3/DB storage
     * SQL: UPDATE users SET avatar = $1 WHERE id = $2;
     */
    const updateAvatar = async (imageUrl) => {
        setUser(prev => ({ ...prev, avatar: imageUrl }));
        console.log('DB SYNC: Profile picture URL updated in PostgreSQL.');
    };

    /**
     * updateSecuritySettings: Updates PIN and Limits
     * SQL: UPDATE user_security SET pin_enabled = $1, daily_limit = $2 WHERE user_id = $3;
     */
    const updateSecuritySettings = async (key, value) => {
        setSecurity(prev => ({ ...prev, [key]: value }));
        console.log(`DB SYNC: Security setting [${key}] updated to [${value}].`);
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
    const deductMoney = async (amount, title, type = 'Parking', savings = 0) => {
        const amt = Math.abs(amount);
        const newTransaction = {
            id: Date.now(),
            type: type,
            title: title,
            date: 'Just Now',
            amount: -amt,
            status: 'Success',
            breakdown: { base: amt, gst: 0 },
            parkpassSaved: savings
        };

        setWallet(prev => ({
            ...prev,
            balance: prev.balance - amt,
            transactions: [newTransaction, ...prev.transactions]
        }));

        if (savings > 0) {
            setSubscription(prev => ({
                ...prev,
                savingsThisMonth: (prev.savingsThisMonth || 0) + savings
            }));
        }

        console.log(`DB SYNC: ₹${amt} deducted from PostgreSQL for ${title}. Savings: ₹${savings}`);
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
     * SQL: UPDATE user_preferences SET accessibility = $1, default_location = $2... WHERE user_id = $3;
     */
    const updatePreferences = async (key, value) => {
        setPreferences(prev => ({ ...prev, [key]: value }));
        console.log(`DB SYNC: Preference [${key}] updated to [${value}].`);
    };

    /**
     * Lifecycle Operations
     */
    const logout = () => {
        console.log('SQL: Clearing session tokens for user', user.id);
        window.location.href = '/login'; // Proper redirect
    };

    const deleteAccount = () => {
        if (window.confirm('CRITICAL: This permanently erases all parking history and wallet balance. Proceed?')) {
            console.log('SQL: DELETE FROM users WHERE id =', user.id);
            alert('Account deleted. Redirecting...');
            window.location.href = '/';
        }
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

    /**
     * updateNotificationChannel: Toggles notification channels
     */
    const updateNotificationChannel = async (channel) => {
        setNotifications(prev => ({
            ...prev,
            channels: prev.channels.includes(channel)
                ? prev.channels.filter(c => c !== channel)
                : [...prev.channels, channel]
        }));
    };

    const value = React.useMemo(() => ({
        user,
        preferences,
        notifications,
        wallet,
        security,
        subscription,
        isLoading,
        error,
        updateProfile,
        updateAvatar,
        updatePreferences,
        updateSecuritySettings,
        toggleBusinessMode,
        toggleNotificationSetting,
        updateNotificationChannel,
        addMoney,
        deductMoney,
        purchaseParkPass,
        immediateDowngrade,
        cancelSubscription,
        toggleAutoRenew,
        toggleAutoDeduct,
        logout,
        deleteAccount
    }), [user, preferences, notifications, wallet, security, subscription, isLoading, error]);

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};
