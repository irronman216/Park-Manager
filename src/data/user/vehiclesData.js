export const MOCK_VEHICLES = [
    {
        id: 1,
        plate: 'GJ-01-AB-1234',
        model: 'Tesla Model 3',
        type: 'EV',
        color: '#ef4444',
        sizeClass: 'Sedan',
        isPrimary: true,
        fastag: { status: 'Active' },
        anpr: { verified: true },
        evDetails: { connectedApi: true, battery: 82, connector: 'Type 2', speed: '150kW' },
        valet: { notes: 'Do not adjust driver seat.', speedLimiter: true },
        lastParked: '14 Apr 2026',
        historyCount: 24
    },
    {
        id: 2,
        plate: 'MH-02-CP-9999',
        model: 'Honda City',
        type: 'Petrol',
        color: '#3b82f6',
        sizeClass: 'Sedan',
        isPrimary: false,
        fastag: { status: 'Low Balance' },
        anpr: { verified: false },
        valet: { notes: '', speedLimiter: false },
        lastParked: '10 Mar 2026',
        historyCount: 12
    },
];
