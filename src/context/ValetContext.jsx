import React, { createContext, useContext, useState, useEffect } from 'react';

const ValetContext = createContext();

export const useValet = () => useContext(ValetContext);

export const ValetProvider = ({ children }) => {
    const [incidents, setIncidents] = useState([]);
    const [inspections, setInspections] = useState([]);
    const [missions, setMissions] = useState([]);
    const [keys, setKeys] = useState([]);
    const [performanceMetrics, setPerformanceMetrics] = useState({});
    const [recentTips, setRecentTips] = useState([]);
    const [leaderboard, setLeaderboard] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    /**
     * DATABASE MAPPING (POSTGRESQL)
     * -----------------------------
     * @table valet_incidents
     * - id (UUID/PK)
     * - ticket_id (VARCHAR)
     * - vehicle_plate (VARCHAR)
     * - car_model (VARCHAR)
     * - category (ENUM: Vehicle Damage, Lost & Found, Dead Battery, Aggressive Customer)
     * - reported_by (VARCHAR)
     * - report_time (TIMESTAMP)
     * - status (ENUM: Open, Investigating, Resolved)
     * - location (VARCHAR)
     * - description (TEXT)
     * - has_attachments (BOOLEAN)
     * 
     * @table valet_inspections
     * - id (UUID/PK)
     * - ticket_id (VARCHAR)
     * - vehicle_plate (VARCHAR)
     * - car_model (VARCHAR)
     * - zone (VARCHAR)
     * - condition (ENUM: Flawless, Scratches, Dented, Damaged)
     * - photos_status (ENUM: All Captured, Missing Photos, Flagged)
     * - inspector (VARCHAR)
     * - check_time (TIMESTAMP)
     * 
     * @table valet_keys
     * - hook_id (VARCHAR/PK)
     * - status (ENUM: occupied, empty)
     * - ticket_id (VARCHAR)
     * - plate (VARCHAR)
     * - valet_name (VARCHAR)
     * - is_vip (BOOLEAN)
     * 
     * @table valet_missions
     * - id (UUID/PK)
     * - valet_id (VARCHAR)
     * - start_x (INTEGER)
     * - start_y (INTEGER)
     * - target_slot (VARCHAR)
     * - target_x (INTEGER)
     * - target_y (INTEGER)
     * - car_model (VARCHAR)
     * - plate (VARCHAR)
     * - type (VARCHAR)
     * - status (ENUM: Active, Completed, Cancelled)
     */

    // SYNC WITH BACKEND (TODO: Connect to PostgreSQL API)
    const fetchData = async () => {
        setIsLoading(true);
        try {
            // Simulated Fetch
            // const incRes = await fetch('/api/valet/incidents');
            // setIncidents(await incRes.json());
            // ... same for others
        } catch (error) {
            console.error("Failed to fetch valet data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // ACTIONS (Sync to DB stubs)
    const updateIncidentStatus = async (id, status) => {
        console.log(`[DB SYNC] Updating Incident ${id} status to ${status} in PostgreSQL...`);
        // TODO: await axios.patch(`/api/valet/incidents/${id}`, { status });
        setIncidents(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    };

    const addIncident = async (incident) => {
        console.log(`[DB SYNC] Adding Incident to PostgreSQL...`);
        // TODO: await axios.post('/api/valet/incidents', incident);
        setIncidents(prev => [incident, ...prev]);
    };

    const updateInspection = async (id, updates) => {
        console.log(`[DB SYNC] Updating Inspection ${id} in PostgreSQL...`);
        // TODO: await axios.patch(`/api/valet/inspections/${id}`, updates);
        setInspections(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
    };

    const assignKey = async (hookId, keyData) => {
        console.log(`[DB SYNC] Assigning Key to Hook ${hookId} in PostgreSQL...`);
        // TODO: await axios.put(`/api/valet/keys/${hookId}`, keyData);
        setKeys(prev => prev.map(k => k.id === hookId ? { ...k, status: 'occupied', ...keyData } : k));
    };

    const releaseKey = async (hookId) => {
        console.log(`[DB SYNC] Releasing Key from Hook ${hookId} in PostgreSQL...`);
        // TODO: await axios.put(`/api/valet/keys/${hookId}`, { status: 'empty' });
        setKeys(prev => prev.map(k => k.id === hookId ? { id: k.id, status: 'empty' } : k));
    };

    // INITIAL LOAD
    useEffect(() => {
        fetchData();
        
        // Mock Data Generation
        setIncidents([
            { 
                id: 'INC-102', 
                ticket: 'TKT-8000', 
                plate: 'MH-07-LF-8307',
                car: 'BMW X5',
                category: 'Vehicle Damage', 
                reportedBy: 'Ramesh P.', 
                time: '8:14 PM',
                status: 'Open',
                location: 'Basement B1 - Slot C04',
                description: 'Scuff mark found on rear bumper while retrieving vehicle.',
                hasAttachments: true,
                timeline: [{ user: 'Ramesh P.', time: '20:14', text: 'Reported damage detected.' }]
            },
            { 
                id: 'INC-105', 
                ticket: 'TKT-8122', 
                plate: 'MH-01-AB-1234',
                car: 'Tesla Model 3',
                category: 'Lost & Found', 
                reportedBy: 'You', 
                time: '7:45 PM',
                status: 'Investigating',
                location: 'Valet Desk',
                description: 'Black leather wallet found on passenger seat during intake.',
                hasAttachments: false,
                timeline: [
                    { user: 'Valet (You)', time: '19:45', text: 'Wallet found and logged.' },
                    { user: 'Manager', time: '20:05', text: 'Customer contacted, returning shortly.' }
                ]
            },
            { 
                id: 'INC-108', 
                ticket: 'TKT-8345', 
                plate: 'MH-12-XY-9999',
                car: 'Mercedes S-Class',
                category: 'Dead Battery', 
                reportedBy: 'Suresh D.', 
                time: '6:30 PM',
                status: 'Resolved',
                location: 'Slot D12',
                description: 'Car wouldnt start. Service hub called for jump cables.',
                hasAttachments: true,
                timeline: [
                    { user: 'Suresh D.', time: '18:30', text: 'Vehicle dead on retrieval.' },
                    { user: 'Service Hub', time: '18:45', text: 'Jump cables applied, vehicle running.' }
                ]
            }
        ]);

        setInspections([
            {
                id: 'INS-8001',
                ticket: 'TKT-8000',
                plate: 'MH-01-AB-1234',
                model: 'BMW 3 Series',
                time: '10:45 AM',
                date: 'Today',
                condition: 'Clean',
                valetId: 'Ramesh P.',
                evidence: '4/4 Uploaded',
                images: [
                    { pos: 'Front', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'No damage' },
                    { pos: 'Rear', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
                    { pos: 'Left', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
                    { pos: 'Right', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'Clear' }
                ]
            },
            {
                id: 'INS-8002',
                ticket: 'TKT-8122',
                plate: 'KA-05-XX-9999',
                model: 'Tesla Model 3',
                time: '10:30 AM',
                date: 'Today',
                condition: 'Minor Wear',
                valetId: 'Vikram S.',
                evidence: '4/4 Uploaded',
                images: [
                    { pos: 'Front', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
                    { pos: 'Rear', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
                    { pos: 'Left', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Small scratch on door' },
                    { pos: 'Right', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Clear' }
                ]
            },
            {
                id: 'INS-8003',
                ticket: 'TKT-8345',
                plate: 'DL-04-AB-5555',
                model: 'Mercedes C-Class',
                time: '10:15 AM',
                date: 'Today',
                condition: 'Damaged',
                valetId: 'Suresh K.',
                evidence: '⚠️ Missing Photos',
                images: [
                    { pos: 'Front', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
                    { pos: 'Rear', src: '', note: 'MISSING' },
                    { pos: 'Left', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
                    { pos: 'Right', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', note: 'Clear' }
                ]
            },
            { id: 'INS-8004', ticket: 'TKT-8004', plate: 'KA-01-MJ-5001', model: 'Audi A4', time: '09:50 AM', date: 'Today', condition: 'Clean', valetId: 'Ramesh P.', evidence: '4/4 Uploaded', images: [] },
            { id: 'INS-8005', ticket: 'TKT-8005', plate: 'MH-12-RS-2022', model: 'Hyundai Creta', time: '09:30 AM', date: 'Apr 28', condition: 'Pre-existing Damage', valetId: 'Vikram S.', evidence: '2/4 Uploaded', images: [] },
            { id: 'INS-8006', ticket: 'TKT-8006', plate: 'DL-01-CP-1111', model: 'Honda City', time: '09:15 AM', date: 'Apr 27', condition: 'Clean', valetId: 'Suresh K.', evidence: '4/4 Uploaded', images: [] }
        ]);

        setMissions([
            {
                start: { x: 2, y: 7 },
                targetSlot: 'B1-C04',
                target: { x: 15, y: 4 },
                car: 'Tesla Model 3',
                plate: 'MH-01-AB-1234',
                type: 'Sedan'
            },
            {
                start: { x: 2, y: 7 },
                targetSlot: 'B1-A08',
                target: { x: 5, y: 10 },
                car: 'BMW 3 Series',
                plate: 'KA-05-XX-9999',
                type: 'Sedan'
            }
        ]);

        setKeys([
            { id: '01', status: 'occupied', ticket: 'TKT-8000', plate: 'MH-07-LF-8307', valet: 'Suresh (Valet)', vip: true },
            { id: '02', status: 'occupied', ticket: 'TKT-8122', plate: 'MH-01-AB-1234', valet: 'Ramesh (Valet)', vip: false },
            { id: '03', status: 'empty' },
            { id: '04', status: 'empty' },
            { id: '05', status: 'empty' }
        ]);

        setPerformanceMetrics({
            avgReturnTime: '4m 12s',
            vehiclesParked: 24,
            speedRank: '#2',
            digitalTips: '450',
            shiftStart: '08:00 AM',
            safetyScore: '99.8%',
            rating: 4.9,
        });

        setRecentTips([
            { id: 1, amount: 100, plate: 'MH-07-LF-8307', car: 'BMW X5', comment: 'Super fast, thanks!', time: '10m ago' },
            { id: 2, amount: 50, plate: 'MH-01-AB-1234', car: 'Tesla Model 3', comment: 'Perfect parking.', time: '25m ago' },
            { id: 3, amount: 150, plate: 'MH-12-XY-9999', car: 'Mercedes S-Class', comment: 'Very professional.', time: '1h ago' },
            { id: 4, amount: 80, plate: 'MH-04-DE-2022', car: 'Audi A6', comment: 'Always reliable!', time: '2h ago' },
            { id: 5, amount: 70, plate: 'MH-02-ZZ-0001', car: 'Range Rover', comment: 'Great service.', time: '3h ago' },
        ]);

        setLeaderboard([
            { id: 1, name: 'Ramesh P.', avg: '3m 45s', rank: 1 },
            { id: 2, name: 'You', avg: '4m 12s', rank: 2 },
            { id: 3, name: 'Suresh D.', avg: '5m 10s', rank: 3 },
        ]);
    }, []);

    return (
        <ValetContext.Provider value={{ 
            incidents, 
            inspections, 
            missions, 
            keys, 
            performanceMetrics,
            recentTips,
            leaderboard,
            isLoading,
            updateIncidentStatus,
            addIncident,
            updateInspection,
            assignKey,
            releaseKey,
            setIncidents,
            setInspections,
            setMissions,
            setKeys
        }}>
            {children}
        </ValetContext.Provider>
    );
};
