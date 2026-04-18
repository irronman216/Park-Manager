export const initialUserData = {
    identity: {
        id: 'USR-7701',
        name: 'Krish',
        email: 'krish@parkmanager.tech',
        phone: '+91 98765 43210',
        avatar: 'https://i.pravatar.cc/150?u=krish',
        tier: 'Gold',
        points: 450,
        isBusiness: false,
        businessDetails: {
            company: '',
            gstin: ''
        }
    },
    preferences: {
        theme: 'dark',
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
    },
    wallet: {
        balance: 1250,
        autoDeduct: true,
        transactions: [
            { id: 1, type: 'Parking', title: 'City Center Plaza', date: 'Today, 2:30 PM', amount: -85, status: 'Success', breakdown: { base: 70, gst: 15 } },
            { id: 2, type: 'Topup', title: 'UPI Add Money', date: 'Jan 24, 2026', amount: 500, status: 'Success', breakdown: { base: 500, gst: 0 } },
            { id: 3, type: 'EV', title: 'Fast Charging (22kWh)', date: 'Jan 22, 2026', amount: -120, status: 'Success', breakdown: { base: 110, gst: 10 } },
            { id: 4, type: 'Fine', title: 'Overstay Penalty', date: 'Jan 20, 2026', amount: -200, status: 'Pending', breakdown: { base: 200, gst: 0 } },
        ]
    },
    subscription: {
        active: true,
        tier: 'Gold',
        expiry: '2026-05-18',
        savingsThisMonth: 320,
        nextRenewal: '2026-05-18',
        autoRenew: true
    }
};
