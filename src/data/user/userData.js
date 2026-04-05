export const initialUserData = {
    identity: {
        id: 'USR-7701',
        name: 'Krish',
        email: 'krish@parkmanager.tech',
        phone: '+91 98765 43210',
        avatar: 'https://i.pravatar.cc/150?u=krish',
        tier: 'Gold',
        isBusiness: false,
        businessDetails: {
            company: '',
            gstin: ''
        }
    },
    preferences: {
        accessibility: false,
        biometrics: true,
        twoFactor: false,
        anprConsent: true,
        defaultLocation: 'TRP MALL',
        defaultVehicle: 'GJ-01-AB-1234'
    },
    notifications: {
        channels: ['Push'], // SMS, WhatsApp, Push
        settings: {
            timeWarnings: true,
            walletHealth: true,
            serviceHub: false,
            securityAlerts: true
        }
    }
};
