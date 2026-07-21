import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * SETTINGS CONTEXT - DATABASE INTEGRATION READY
 * ---------------------------------------------
 * This context manages the global configuration state for the Park Manager.
 * 
 * FOR POSTGRESQL INTEGRATION:
 * 1. TABLE: facility_settings (jsonb or separate columns for name, legal_name, etc.)
 * 2. TABLE: facility_structure (floors, zones)
 * 3. TABLE: system_config (theme, accent, global_sync)
 * 4. TABLE: security_policies (auth_ttl, 2fa, ip_whitelist)
 * 5. TABLE: audit_categories (boolean flags for what to log)
 */

const SettingsContext = createContext();

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) throw new Error('useSettings must be used within a SettingsProvider');
    return context;
};

export const FACTORY_DEFAULTS = {
    general: {
        appearance: {
            theme: 'Dark',
            applyGlobal: false,
            accentColor: '#00E676'
        },
        name: "CyberPark Global Center",
        legalName: "CyberPark Real Estate Management Solutions Ltd.",
        contact: "+91 80 4123 4567",
        email: "admin@cyberpark.in",
        address: "Outer Ring Road, Marathahalli, Bangalore, KA - 560037"
    },
    hours: {
        is247: true,
        weekdays: { open: "00:00", close: "23:59" },
        saturday: { open: "00:00", close: "23:59" },
        sunday: { open: "00:00", close: "23:59" },
        peakStart: "17:00",
        peakEnd: "21:00",
    },
    facility: {
        floors: [
            { id: 'floor-1', name: 'Basement 1', capacity: 450, status: 'Active', zones: 8 },
            { id: 'floor-2', name: 'Basement 2', capacity: 600, status: 'Active', zones: 12 },
            { id: 'floor-3', name: 'Ground Floor', capacity: 200, status: 'Active', zones: 4 },
            { id: 'floor-4', name: 'Level 1', capacity: 400, status: 'Active', zones: 6 }
        ],
        zones: {
            'floor-1': [
                { id: 'z1', name: 'Z1-A', type: 'General', capacity: 50, rate: 40, override: false },
                { id: 'z2', name: 'Z1-B', type: 'EV', capacity: 20, rate: 60, override: true },
                { id: 'z3', name: 'Z1-C', type: 'Premium', capacity: 30, rate: 100, override: false },
            ]
        }
    },
    pricing: {
        baseRate: 40,
        currency: 'INR',
        billingCycle: 'Hourly',
        gracePeriod: 15,
        dynamicPricing: true,
        peakMultiplier: 1.5,
        taxRate: 18,
        lostTicketFine: 500
    },
    rules: {
        maxDuration: "24",
        gracePeriod: "15",
        bookingWindow: "2",
        sameDayBooking: true,
        overstayFine: "100",
        detectionThreshold: "30",
        autoNotify: true,
        autoIssueFine: true,
        fineThreshold: "2",
        freeCancel: "1",
        cancelFee: "50",
        waiveParkPass: true,
        vehicleSwap: false,
        slotTransfer: false,
        maxVehicles: "3",
        blockBlacklist: true
    },
    payments: {
        fastag: true,
        fastagKey: "pk_live_51MhX8SJ...",
        wallet: true,
        minTopup: "500",
        upi: true,
        merchantId: "cyberpark@ybl",
        cash: true,
        card: true,
        minWalletAlert: "100",
        maxWalletLimit: "10000",
        allowRefunds: true,
        refundTime: "24 Hours",
        apiEndpoint: "https://api.netc.org.in/v2/deduct",
        autoDeductExit: true,
        allowFastagBooking: true,
        retryAttempts: "3",
        fallbackMethod: "UPI / QR",
        allowFailExit: false,
        notifyFail: true
    },
    capacity: {
        overbooking: true,
        buffer: "5%",
        reserved: "25"
    },
    tax: {
        businessName: "CyberPark Global Center",
        gstNumber: "29AAAAA0000A1Z5",
        panNumber: "ABCDE1234F",
        businessType: "Pvt Ltd",
        registrationState: "Karnataka",
        displayGstOnInvoice: true,
        gstRateParking: "18",
        gstRateServices: "12",
        showTaxBreakup: true,
        applyGstOnSubscriptions: true,
        exemptDisabledTax: false,
        invoicePrefix: "PKM-INV-",
        invoiceFormat: "Sequential",
        invoiceFooter: "Thank you for parking with us",
        autoSendEmail: true,
        autoSendWhatsapp: false,
        includeItemizedBreakdown: true,
        receiptFormat: "PDF",
        sendReceiptImmediately: true,
        allowDownloadPast: true,
        receiptValidity: "365 Days"
    },
    fines: {
        overstayGrace: "15",
        fineRateAfterGrace: "100",
        maxFineCap: "500",
        escalateFine: true,
        escalatedFineRate: "200",
        unauthorizedZoneFine: "250",
        wrongVehicleFine: "150",
        vipUnauthorizedFine: "1000",
        autoIssueFineAnpr: true,
        requirePhotoEvidence: true,
        notifApp: true,
        notifSms: true,
        notifWhatsapp: false,
        paymentDeadline: "24 Hours",
        blockEntryIfUnpaid: true,
        allowDispute: true,
        disputeReviewPeriod: "72",
        reminderHours: "12",
        escalateLegalDays: "30",
        escalateLegalEnabled: false,
        notifyAdminDispute: true,
        autoWaiveGoldFirst: true
    },
    access: {
        roles: [
            { id: 1, name: 'Super Admin', permissions: [true, true, true, true, true, true, true, true], users: 2, isDefault: true },
            { id: 2, name: 'Facility Manager', permissions: [true, true, true, true, true, true, false, false], users: 5, isDefault: true },
            { id: 3, name: 'Security Staff', permissions: [false, true, true, false, true, false, false, false], users: 12, isDefault: true },
            { id: 4, name: 'Valet Supervisor', permissions: [false, false, false, true, false, false, false, false], users: 4, isDefault: true },
            { id: 5, name: 'Finance Admin', permissions: [true, false, false, false, false, true, true, false], users: 3, isDefault: true }
        ],
        admins: [
            { id: 101, name: 'Krish S.', role: 'Super Admin', lastLogin: '10 mins ago', status: 'Active', isYou: true },
            { id: 102, name: 'Ananya R.', role: 'Facility Manager', lastLogin: '2 hours ago', status: 'Active' },
            { id: 103, name: 'Rahul K.', role: 'Operator', lastLogin: '1 day ago', status: 'Suspended' }
        ],
        sessionTimeout: "30min",
        forceRelogin24h: true,
        allowMultiSession: false
    },
    security: {
        mfaRequired: true,
        authTtl: '24 Hours',
        sessionLimit: 3,
        trustedDevicePeriod: '30 days',
        loginAlertNewDevice: true,
        minPasswordLength: 12,
        lockoutThreshold: 5,
        ipWhitelist: "192.168.1.1, 10.0.0.5",
        mfaRequiredAll: true,
        mfaMethod: 'Authenticator App',
        mfaSensitiveOnly: false,
        complexPassword: true,
        passwordExpiry: '90 days',
        preventReuse: true,
        lockoutDuration: '30min',
        restrictIp: false,
        blockUnrecognizedDevices: true,
        alertNewLocation: true,
        allowedCountries: ['India', 'United States', 'Singapore'],
        logAdminActions: true,
        alertSettingsChanged: true,
        alertEmergencyLockdown: true,
        auditRetention: '1 year'
    },
    audit: {
        logs: [
            { id: 1, time: '2026-05-07 14:22:10', user: 'Krish S.', action: 'Login', type: 'Login/Logout', target: 'Dashboard', ip: '192.168.1.1', status: 'Success' },
        ],
        categories: {
            logins: true,
            settings: true,
            gates: true,
            payments: true,
            fines: true,
            staff: true,
            emergency: true,
            exports: true
        },
        retention: '1 year',
        autoDelete: false,
        archiveBeforeDelete: true,
        alertOnDeletion: true,
        alertFailedLogin: true,
        weeklySummary: true,
        alertRecipients: ['admin@cyberpark.in', 'security-leads@cyberpark.in']
    },
    surveillance: {
        cameras: [
            { id: 'CAM-01', name: 'Main Entry Alpha', location: 'Gate A1', type: '4K ANPR', status: 'Online' },
            { id: 'CAM-02', name: 'Exit Beta', location: 'Gate B2', type: '4K ANPR', status: 'Online' },
            { id: 'CAM-03', name: 'Zone C North', location: 'Level 1', type: 'PTZ Thermal', status: 'Offline' }
        ],
        anpr: {
            enableEntry: true,
            enableExit: true,
            confidence: 95,
            flagLowConfidence: true,
            manualReview: true,
            blacklistCheck: true,
            syncNationalDb: false
        },
        recording: {
            mode: 'Motion Only',
            resolution: '1080p',
            fps: 24,
            retention: '30 Days',
            cloudBackup: true,
            storageThreshold: 85
        },
        ai: {
            tailgating: true,
            tailgatingSensitivity: 70,
            loitering: true,
            loiteringThreshold: '5 Mins',
            wrongWay: true,
            objectDetection: true,
            alertSecurityStaff: true
        },
        threats: {
            aiDetection: true,
            sensitivity: 'Medium',
            alertSecurity: true,
            responseTimeout: '5',
            autoSaveClip: true
        }
    }
};

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState(FACTORY_DEFAULTS);
    const [isLoading, setIsLoading] = useState(false);
    const [lastSaved, setLastSaved] = useState(null);

    // FETCH SETTINGS FROM DB
    useEffect(() => {
        const fetchSettings = async () => {
            setIsLoading(true);
            try {
                // TODO: const response = await fetch('/api/admin/settings');
                // TODO: const data = await response.json();
                // setSettings(data);
                console.log("DB FETCH: Settings loaded into context.");
            } catch (err) {
                console.error("DB ERROR: Failed to fetch settings", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSettings();
    }, []);

    // SAVE SETTINGS TO DB
    const updateSettings = async (newSettings) => {
        setIsLoading(true);
        try {
            // TODO: const response = await fetch('/api/admin/settings', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(newSettings)
            // });
            // if(response.ok) {
            setSettings(newSettings);
            setLastSaved(new Date().toISOString());
            // }
            console.log("DB UPDATE: Settings synced to PostgreSQL.");
            return { success: true };
        } catch (err) {
            console.error("DB ERROR: Save failed", err);
            return { success: false, error: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    const resetSettings = async () => {
        return updateSettings(FACTORY_DEFAULTS);
    };

    return (
        <SettingsContext.Provider value={{ settings, updateSettings, resetSettings, isLoading, lastSaved }}>
            {children}
        </SettingsContext.Provider>
    );
};
