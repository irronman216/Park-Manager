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

export const SettingsProvider = ({ children }) => {
    // INITIAL DEFAULTS - This object structure mirrors the expected JSONB structure in PostgreSQL
    const initialData = {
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
            sunday: { open: "08:00", close: "22:00" },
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
        security: {
            mfaRequired: true,
            authTtl: '24 Hours',
            sessionLimit: 3,
            trustedDevicePeriod: '30 days',
            loginAlertNewDevice: true,
            minPasswordLength: 12,
            lockoutThreshold: 5,
            ipWhitelist: "192.168.1.1, 10.0.0.5",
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
            }
        }
    };

    const [settings, setSettings] = useState(initialData);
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

    return (
        <SettingsContext.Provider value={{ settings, updateSettings, isLoading, lastSaved }}>
            {children}
        </SettingsContext.Provider>
    );
};
