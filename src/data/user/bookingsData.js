export const initialBookingsData = {
    activeSession: {
        id: 'TKT-8492',
        vehicle: { plate: 'GJ-01-AB-1234', model: 'Tesla Model 3', type: 'EV' },
        slot: { id: 'B2-A12', floor: 'L1', type: 'EV' },
        entryTime: new Date(Date.now() - 1000 * 60 * 102), // 1h 42m ago
        parkedSince: '10:30 AM',
        expectedExit: '01:30 PM',
        reservedUntil: '02:00 PM',
        estCost: 40.00,
        services: [{ name: 'Car Wash', status: 'In Progress', timeLeft: '10m' }],
        geofence: { nearExit: true }, // Mock: User is near exit
        qrCode: 'PM-8492-SECURE',
        // New Fields for Cyber Dashboard
        battery: { current: 72, state: 'charging', power: 22, added: 15 },
        sentry: {
            status: 'Active',
            lastSnapshot: 'https://placehold.co/400x250/111/444?text=Sentry+View',
            alerts: []
        },
        valet: {
            status: 'parked',
            keyLocation: 'Key Cabinet B, Hook 4',
            driverName: 'Rajesh'
        },
        security: { trunk: 'closed', doors: 'locked' }
    },
    upcomingBookings: [
        {
            id: 'RES-9921',
            date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2), // 2 days later
            time: '18:00',
            duration: '3h',
            location: 'Phoenix Mall, Lower Parel',
            vehicle: 'GJ-01-AB-1234',
            slotType: 'VIP',
            status: 'Confirmed'
        },
        {
            id: 'RES-9955',
            date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5), // 5 days later
            time: '11:00',
            duration: '2h',
            location: 'City Center Plaza',
            vehicle: 'GJ-01-XY-5555', // Bike
            slotType: 'Standard',
            status: 'Draft'
        }
    ],
    pastBookings: [
        {
            id: 'HST-7721',
            location: 'City Center Plaza',
            date: 'Feb 12, 2026',
            duration: '2h 15m',
            cost: { total: 120, base: 100, tax: 20, services: 0 },
            rating: 5,
            image: 'https://placehold.co/100x100/222/888?text=Entry+Img'
        },
        {
            id: 'HST-7654',
            location: 'Phoenix Mall',
            date: 'Feb 08, 2026',
            duration: '4h 30m',
            cost: { total: 250, base: 200, tax: 20, services: 30 }, // EV Charge
            rating: 4,
            image: 'https://placehold.co/100x100/222/888?text=Entry+Img'
        },
        {
            id: 'HST-7500',
            location: 'Tech Park A',
            date: 'Jan 28, 2026',
            duration: '8h 00m',
            cost: { total: 150, base: 150, tax: 0, services: 0 }, // Corporate Pass
            rating: 0, // Unrated
            image: 'https://placehold.co/100x100/222/888?text=Entry+Img'
        }
    ]
};
