// Shared LIVE Data Store for Admin Dashboard Synchronization
// Now simulating Granular Service & Occupancy State

class LiveAdminStore {
    constructor() {
        this.listeners = [];

        // Initialize Mock Data Arrays
        this.slots = this.initSlots();
        this.chargers = this.initChargers();
        this.washQueue = [
            { id: 101, plate: 'MH-12-AB-1234', model: 'Audi Q7', tier: 'Ceramic Coating', status: 'In Progress', staff: 'Rajesh', exitTime: '18:30', location: 'Wash Bay 1', img: true },
            { id: 102, plate: 'GJ-01-XY-9999', model: 'BMW 5 Series', tier: 'Basic Exterior', status: 'Pending', staff: null, exitTime: '17:45', location: 'Wash Bay 2', img: false },
            { id: 103, plate: 'MH-04-QQ-2222', model: 'Creta', tier: 'Basic Exterior', status: 'In Progress', staff: 'Amit', exitTime: '18:00', location: 'Wash Bay 3', img: true }
        ];
        this.valetQueue = [
            { id: 1, type: 'incoming', plate: 'MH-04-AB-1234', model: 'Tesla Model 3', timeWait: '04:12', time: 4, slot: 'B2-A12', hook: '42', isVip: true, user: 'Arjun R.' },
            { id: 2, type: 'retrieval', plate: 'KA-01-EE-9999', model: 'BMW X5', timeWait: '11:05', time: 11, slot: 'B1-C04', hook: '15', isVip: false, user: 'Priya M.' },
            { id: 3, type: 'retrieval', plate: 'DL-8C-AA-5555', model: 'Honda City', timeWait: '01:30', time: 1, slot: 'B3-D22', hook: '08', isVip: false, user: 'Rahul K.' }
        ];

        this.keyHooks = this.initKeyHooks();
        this.incidents = this.initIncidents();
        this.smartQueue = this.initSmartQueue();
        this.anprStream = this.initAnprStream();
        this.exceptionLogs = this.initExceptionLogs();
        this.cameraDetections = this.initCameraDetections();
        this.shiftRoster = this.initShiftRoster();
        this.inventoryRequests = this.initInventoryRequests();
        this.escalatedTasks = this.initEscalatedTasks();
        this.gateStatus = { entry: 'closed', exit: 'closed' };

        this.escalatedTasks = this.initEscalatedTasks();
        this.gateStatus = { entry: 'closed', exit: 'closed' };
        this.shiftExceptions = this.initShiftExceptions();
        
        // --- Phase 32: Advanced Metrics ---
        this.thermalData = { evZoneB1: 31.8, evZoneB2: 32.5, evZoneB3: 34.2, trend: 'stable' };
        this.equipmentHealth = { sensors: 98, gates: 96, cameras: 94, evChargers: 88 };
        this.efficiencyStats = { 
            avgValetRetrieval: '4.2m', 
            topValet: { name: 'Amit S.', metric: '4.2m Avg' },
            topSecurity: { name: 'Vikram J.', metric: '98% Coverage' },
            topMaintenance: { name: 'Rajeev K.', metric: '14 Fixes/Shift' },
            topService: { name: 'Ananya R.', metric: '4.9★ Rating' },
            avgTaskLeadTime: '14m',
            taskBreakdown: [
                { type: 'Security', avg: '12m' },
                { type: 'Service', avg: '16m' }
            ]
        };
        this.levelOccupancy = { B1: 94, B2: 65, B3: 42 };
        this.financialPulse = { refundRequests: 3, disputedAmount: 1250 };
        this.vipArrivals = [
            { id: 'VIP1', name: 'Onyx Member #42', eta: '2m', vehicle: 'BMW i7' },
            { id: 'VIP2', name: 'Onyx Member #18', eta: '12m', vehicle: 'Mercedes EQS' }
        ];
        this.announcements = [
            'Non-Emergency: Level B1 cleaning scheduled at 22:00. Please clear Zone A.',
            'Note: VIP Convoy expected at 14:00 today. Ensure Valet priority.',
            'Update: EV Charger #12 is back online after maintenance.'
        ];
        
        this.state = {
            revenue: {
                daily: 154230,
                weekly: 1045000,
                trend: '+12.5%',
                breakdown: { parking: 98000, services: 35000, subscriptions: 85000, fines: 21230 }
            },
            occupancy: {
                rate: 0, // Calculated
                count: 0, // Calculated
                total: 500,
                trend: '+5%'
            },
            services: {
                active: 0, // Calculated
                details: ''
            },
            alerts: { count: 3, critical: 1 },
            recentTransactions: [
                { id: 1, plate: 'MH-12-DE-1234', amount: 150, type: 'Parking', method: 'FASTag', time: '2m ago' },
                { id: 2, plate: 'GJ-01-XY-9821', amount: 450, type: 'Service', method: 'UPI', time: '8m ago' },
                { id: 3, plate: 'MH-04-AB-5522', amount: 80, type: 'Parking', method: 'FASTag', time: '15m ago' },
                { id: 4, plate: 'DL-3C-AA-1111', amount: 1000, type: 'Subscription', method: 'Wallet', time: '24m ago' },
                { id: 5, plate: 'KA-01-MM-0099', amount: 150, type: 'Parking', method: 'FASTag', time: '32m ago' }
            ],
            recentAlerts: [
                { id: 1, text: 'Revenue Leakage: Gate B2', time: '10m ago', level: 'high' },
                { id: 2, text: 'Sensor Sync Fail: Zone A', time: '45m ago', level: 'med' },
                { id: 3, text: 'Overstaying: MH-04-AB-9999', time: '55m ago', level: 'high' }
            ],
            // Full History for "View All"
            allAlerts: [
                { id: 1, text: 'Revenue Leakage: Gate B2', time: '10m ago', level: 'high' },
                { id: 2, text: 'Sensor Sync Fail: Zone A', time: '45m ago', level: 'med' },
                { id: 3, text: 'Overstaying: MH-04-AB-9999', time: '55m ago', level: 'high' }
            ],
            graphs: { trend: [], forecast: [] },

            chargers: this.chargers,
            washQueue: this.washQueue,
            valetQueue: this.valetQueue,
            keyHooks: this.keyHooks,
            incidents: this.incidents,
            smartQueue: this.smartQueue,
            anprStream: this.anprStream,
            exceptionLogs: this.exceptionLogs,
            cameraDetections: this.cameraDetections,
            gateStatus: this.gateStatus,
            slots: this.slots,
            shiftRoster: this.shiftRoster,
            inventoryRequests: this.inventoryRequests,
            escalatedTasks: this.escalatedTasks,
            // Phase 32
            thermalData: this.thermalData,
            shiftExceptions: this.shiftExceptions,
            stats: {
                valetsActive: 12,
                valetsTotal: 15,
                securityActive: 4,
                securityTotal: 4,
                serviceActive: 2,
                serviceTotal: 5,
                totalRevenue: '₹24,500',
            },
            equipmentHealth: this.equipmentHealth,
            efficiencyStats: this.efficiencyStats,
            levelOccupancy: this.levelOccupancy,
            financialPulse: this.financialPulse,
            vipArrivals: this.vipArrivals,
            announcements: this.announcements,

            // Valet Specific Data
            valetInspections: [
                { id: 'INS-101', plate: 'MH-12-AB-1234', model: 'Audi Q7', time: '10:15 AM', status: 'Protected', photos: ['front', 'back', 'left', 'right'] },
                { id: 'INS-102', plate: 'GJ-01-XY-9999', model: 'BMW 5 Series', time: '10:45 AM', status: 'Protected', photos: ['front', 'back', 'left', 'right'] },
                { id: 'INS-103', plate: 'MH-04-QQ-2222', model: 'Creta', time: '11:05 AM', status: 'Partial', photos: ['front', 'back'] }
            ],
            valetPerformance: {
                tipsToday: 450,
                dailyRank: 2,
                totalValets: 15,
                avgReturnTime: '4.2m',
                shiftStartTime: '08:00 AM'
            },
            valetIncidents: [
                { id: 'INC-V1', type: 'Found Item', ticketId: 'TK-8822', item: 'Black Wallet', status: 'Logged', time: '09:30 AM' },
                { id: 'INC-V2', type: 'Vehicle Issue', ticketId: 'TK-4122', item: 'Left Rear Flat Tire', status: 'Manager Notified', time: '11:20 AM' }
            ],
            valetRouting: {
                targetCar: { id: 'B2-A12', x: 75, y: 45, plate: 'MH-04-AB-1234' },
                targetSlot: { id: 'B1-C04', x: 25, y: 35 }
            }
        };

        this.recalcStats(); // Initial calc
        this.refreshGraphs();
        this.startSimulation();
        this.startGraphUpdates();
    }

    // --- INIT HELPERS ---
    initSlots() {
        // 500 Slots distributed across 3 floors (B1, B2, B3)
        return Array.from({ length: 500 }, (_, i) => ({
            id: `SL-${i + 100}`,
            floorId: i % 3, // 0, 1, 2 maps to B1, B2, B3
            status: Math.random() > 0.15 ? 'occupied' : 'empty', // ~85% Occ
            plate: Math.random() > 0.15 ? `MH-0${Math.floor(Math.random() * 9)}-${String.fromCharCode(65 + Math.random() * 25)}` : null
        }));
    }

    initChargers() {
        return Array.from({ length: 60 }, (_, i) => ({
            id: `EV-${(i % 20) + 1}`,
            status: Math.random() > 0.5 ? 'charging' : 'idle',
            power: (Math.random() * 20 + 7).toFixed(1),
            battery: Math.floor(Math.random() * 100),
            time: '00:00'
        }));
    }

    initKeyHooks() {
        const hooks = Array.from({ length: 30 }, (_, i) => ({
            id: i + 1,
            status: 'empty', // empty, present, out
            plate: '',
            employee: '',
            zone: i < 10 ? 'B1' : i < 20 ? 'B2' : 'B3'
        }));

        // Populate initial mock data
        hooks[0].status = 'present'; hooks[0].plate = 'MH-12-AB-9876'; hooks[0].employee = 'Suresh (Valet)';
        hooks[4].status = 'out'; hooks[4].plate = 'MH-04-AB-1234'; hooks[4].employee = 'Karan';
        hooks[7].status = 'present'; hooks[7].plate = 'DL-8C-AA-5555'; hooks[7].employee = 'Ramesh P.';
        hooks[13].status = 'present'; hooks[13].plate = 'GJ-01-AB-1234'; hooks[13].employee = 'Vikram S.';
        hooks[18].status = 'out'; hooks[18].plate = 'UP-16-CD-4567'; hooks[18].employee = 'Rahul (Lead)';
        hooks[25].status = 'present'; hooks[25].plate = 'KA-01-EE-9999'; hooks[25].employee = 'Suresh (Valet)';

        return hooks;
    }

    initIncidents() {
        return [
            { id: 201, title: 'Spill on B2 Floor', location: 'Level B2, Zone C', status: 'pending', time: '10m ago', reportedBy: 'System' },
            { id: 202, title: 'Lift 3 Out of Order', location: 'Main Lobby', status: 'in-progress', time: '45m ago', reportedBy: 'Karan (Guard)' },
            { id: 203, title: 'Boom Barrier B Stuck', location: 'Exit Gate 2', status: 'pending', time: '1h ago', reportedBy: 'Rahul (Security)' },
            { id: 204, title: 'Leakage in Zone A', location: 'Level B1, Zone A', status: 'resolved', time: '2h ago', reportedBy: 'System', resolvedTime: '15:20' },
            { id: 205, title: 'EV Terminal Offline', location: 'EV Zone B3', status: 'resolved', time: '4h ago', reportedBy: 'Service Staff', resolvedTime: '13:45' },
            { id: 206, title: 'Guest Complaint: Light Fix', location: 'Level B2, Slot 102', status: 'resolved', time: 'Yesterday', reportedBy: 'Employee 01', resolvedTime: '18:10' }
        ];
    }

    initAnprStream() {
        return [
            { id: 1, plate: 'MH-12-AB-1234', time: '14:20:05', gate: 'Entry', status: 'authorized', type: 'Car' },
            { id: 2, plate: 'GJ-01-XY-9999', time: '14:22:12', gate: 'Exit', status: 'authorized', type: 'Car' },
            { id: 3, plate: 'DL-8C-AA-5555', time: '14:25:30', gate: 'Entry', status: 'blacklist', type: 'Car' }
        ];
    }

    initExceptionLogs() {
        return [
            { id: 1001, timestamp: '16:30:12', category: 'Tailgating', location: 'Gate B2 - Entry', plate: 'MH-04-BT-9911', severity: 'high', status: 'investigating', evidence: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=400', notes: 'Vehicle count mismatch: 2 vehicles detected on single pass.' },
            { id: 1002, timestamp: '16:15:45', category: 'ANPR Misread', location: 'Gate A1 - Entry', plate: 'Unknown', severity: 'med', status: 'resolved', evidence: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=400', notes: 'Heavy rain obscured plate. Manual override used.' },
            { id: 1003, timestamp: '15:40:22', category: 'Anti-Passback', location: 'Gate B1 - Entry', plate: 'KA-01-MM-2233', severity: 'high', status: 'investigating', evidence: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=400', notes: 'Attempted re-entry without recorded exit.' }
        ];
    }

    initCameraDetections() {
        return [
            { id: 1, type: 'Car', location: 'Entry Gate A', timestamp: '16:40:02', icon: 'car', ticketId: 'TKT-8001', camId: 1 },
            { id: 2, type: 'Human', location: 'Ramp B2', timestamp: '16:40:05', icon: 'user', camId: 4 },
            { id: 3, type: 'Car', location: 'Exit Gate B', timestamp: '16:40:12', icon: 'car', ticketId: 'TKT-8005', camId: 2 }
        ];
    }

    initSmartQueue() {
        return [
            { id: 1, name: 'Rahul K.', car: 'Mercedes Benz EV', waitTime: '12m' },
            { id: 2, name: 'Kavyaa P.', car: 'KIA EV', waitTime: '05m' }
        ];
    }

    generateMockStaff() {
        const roles = ['Valet', 'Security', 'Maintenance', 'Cleaning', 'Admin', 'Manager'];
        const statuses = ['Clocked In', 'Clocked In', 'On Break', 'Offline'];

        // Base list matches StaffManagement.jsx base
        const baseStaff = [
            { id: 1, name: 'Suresh Das', role: 'Valet', status: 'Clocked In', shift: '08:00 - 20:00', avatar: 'SD', zone: 'VIP Drop-off Zone A', clockInTime: '07:55 AM', fatigueLevel: 6.2, phone: '+91 98765 00001', email: 'suresh@parkmanager.in', salary: 28000, ot: 1200, deductions: 500, bonus: 2000, joinDate: '2023-01-15' },
            { id: 2, name: 'Ramesh Patel', role: 'Valet', status: 'Clocked In', shift: '20:00 - 08:00', avatar: 'RP', zone: 'Level B1 Parking', clockInTime: '07:45 PM', fatigueLevel: 8.5, phone: '+91 98765 00002', email: 'ramesh@parkmanager.in', salary: 20000, ot: 800, deductions: 200, bonus: 1500, joinDate: '2023-03-10' },
            { id: 3, name: 'Vikram Singh', role: 'Security', status: 'Clocked In', shift: '08:00 - 20:00', avatar: 'VS', zone: 'Entry Gate A', clockInTime: '08:05 AM', fatigueLevel: 6.0, phone: '+91 98765 00003', email: 'vikram@parkmanager.in', salary: 32000, ot: 2500, deductions: 800, bonus: 1000, joinDate: '2022-11-05' },
            { id: 4, name: 'Anita Roy', role: 'Service Hub', status: 'Clocked In', shift: '08:00 - 20:00', avatar: 'AR', zone: 'Control Room', clockInTime: '08:00 AM', fatigueLevel: 6.1, phone: '+91 98765 00004', email: 'anita@parkmanager.in', salary: 45000, ot: 0, deductions: 2000, bonus: 5000, joinDate: '2022-05-20' },
            { id: 5, name: 'Rajiv M.', role: 'Maintenance', status: 'On Break', shift: '20:00 - 08:00', avatar: 'RM', zone: 'Level B2 Services', clockInTime: '08:10 PM', fatigueLevel: 5.5, phone: '+91 98765 00005', email: 'rajiv@parkmanager.in', salary: 22000, ot: 1500, deductions: 300, bonus: 500, joinDate: '2023-06-12' },
        ];

        const firstNames = ['Amit', 'Rahul', 'Priya', 'Sneha', 'Arjun', 'Karan', 'Pooja', 'Neha', 'Vijay', 'Sanjay', 'Deepak', 'Anjali', 'Riya', 'Mohit', 'Sunil', 'Kavya', 'Krish', 'Rohan', 'Ishaan', 'Aditya'];
        const lastNames = ['Sharma', 'Verma', 'Gupta', 'Kumar', 'Singh', 'Yadav', 'Mishra', 'Reddy', 'Nair', 'Iyer', 'Khan', 'Joshi', 'Mehta', 'Malhotra', 'Bhat', 'Rao', 'Desai', 'More', 'Kulkarni', 'Jain'];
        const shifts = ['08:00 - 20:00', '20:00 - 08:00'];
        const zones = ['Level B1', 'Level B2', 'Level B3', 'Entry Gate', 'Exit Gate', 'VIP Drop-off', 'EV Zone B1', 'Ramp A', 'Main Hub'];

        const generated = Array.from({ length: 40 }, (_, i) => {
            const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const role = roles[Math.floor(Math.random() * roles.length)];
            const shift = shifts[Math.floor(Math.random() * shifts.length)];
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            
            // Generate mock fatigue and clock in time based on status
            let fatigueLevel = 0;
            let clockInTime = '--:--';
            
            if (status !== 'Offline') {
                fatigueLevel = Number((Math.random() * 9).toFixed(1)); // Up to 9 hours running
                const [hr] = shift.split(':');
                let startHr = parseInt(hr, 10);
                let actualStart = startHr + (Math.random() > 0.8 ? 1 : 0); // Sometimes late
                const ampm = actualStart >= 12 && actualStart < 24 ? 'PM' : 'AM';
                let displayHr = actualStart % 12 || 12;
                clockInTime = `${displayHr.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} ${ampm}`;
            }

            const baseSalary = role === 'Manager' ? 50000 : role === 'Admin' ? 35000 : role === 'Security' ? 18000 : role === 'Valet' ? 20000 : 15000;

            return {
                id: baseStaff.length + i + 1,
                name: `${firstName} ${lastName}`,
                role: role === 'Admin' || role === 'Manager' ? 'Service Hub' : role,
                status: status,
                shift: shift,
                avatar: `${firstName.charAt(0)}${lastName.charAt(0)}`,
                zone: zones[Math.floor(Math.random() * zones.length)],
                clockInTime: clockInTime,
                fatigueLevel: fatigueLevel,
                phone: `+91 98${Math.floor(10000000 + Math.random() * 90000000)}`,
                email: `staff${baseStaff.length + i + 1}@parkmanager.in`,
                salary: baseSalary + Math.floor(Math.random() * 5000),
                ot: Math.random() > 0.5 ? Math.floor(Math.random() * 2000) : 0,
                deductions: Math.floor(Math.random() * 1000),
                bonus: Math.random() > 0.8 ? Math.floor(Math.random() * 3000) : 0,
                joinDate: `202${3 + Math.floor(Math.random())}-${Math.floor(1 + Math.random() * 12).toString().padStart(2, '0')}-${Math.floor(1 + Math.random() * 28).toString().padStart(2, '0')}`,
                paymentStatus: Math.random() > 0.7 ? 'Paid' : 'Pending'
            };
        });

        return [...baseStaff, ...generated];
    }

    initShiftRoster() {
        return this.generateMockStaff();
    }

    initShiftExceptions() {
        return [
            { id: 401, type: 'overtime', staff: 'Ramesh Patel', role: 'Valet', reason: 'High VIP traffic volume', time: '5m ago', status: 'pending', requestedHrs: 1 },
            { id: 402, type: 'break', staff: 'Vikram S.', role: 'Security', reason: 'Standard 15m Break (Zone B2)', time: '12m ago', status: 'pending' },
            { id: 403, type: 'call-out', staff: 'Pooja Sharma', role: 'Security', reason: 'Medical Emergency', time: '07:15 AM', status: 'pending' }
        ];
    }

    initInventoryRequests() {
        return [
            { id: 501, item: 'Cleaning Supplies (Bulk)', qty: '10 Units', requester: 'Service Hub', status: 'pending', priority: 'med', time: '1h ago', evidence: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=400' },
            { id: 502, item: 'EV Cable Type-2', qty: '2 Nos', requester: 'EV Zone B3', status: 'pending', priority: 'high', time: '15m ago', evidence: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=400' }
        ];
    }

    initEscalatedTasks() {
        // Derived or pinned escalated tasks
        return [
            { id: 301, type: 'Security', title: 'Unauthorized Ramp Access', duration: '12m', status: 'Critical', desc: 'Alert unresolved for > 10m. Guard Vikram not responding.' },
            { id: 302, type: 'Service', title: 'Main Lift Sensor Failure', duration: '24m', status: 'Escalated', desc: 'Technician dispatch delayed.' }
        ];
    }

    // --- CORE LOGIC ---
    recalcStats() {
        // 1. Calculate Occupancy
        const occupied = this.slots.filter(s => s.status === 'occupied').length;
        const rate = Math.floor((occupied / 500) * 100);

        // 2. Calculate Active Services
        const activeEV = this.chargers.filter(c => c.status === 'charging').length;
        const activeWash = this.washQueue.length;
        const activeValet = this.valetQueue.length;
        const totalServices = activeEV + activeWash + activeValet;

        this.state.occupancy = { ...this.state.occupancy, count: occupied, rate };
        this.state.services = {
            active: totalServices,
            details: `${activeWash} Wash, ${activeEV} EV`
        };

        // Sync Lists
        this.state.slots = [...this.slots];
        this.state.chargers = [...this.chargers];
        this.state.washQueue = [...this.washQueue];
        this.state.valetQueue = [...this.valetQueue];
        this.state.keyHooks = [...this.keyHooks];
        this.state.incidents = [...this.incidents];
        this.state.smartQueue = [...this.smartQueue];
        this.state.anprStream = [...this.anprStream];
        this.state.exceptionLogs = [...this.exceptionLogs];
        this.state.cameraDetections = [...this.cameraDetections];
        this.state.gateStatus = { ...this.gateStatus };
        this.state.shiftRoster = [...this.shiftRoster];
        this.state.inventoryRequests = [...this.inventoryRequests];
        this.state.escalatedTasks = [...this.escalatedTasks];
        
        // Sync Phase 32
        this.state.thermalData = { ...this.thermalData };
        this.state.equipmentHealth = { ...this.equipmentHealth };
        this.state.efficiencyStats = { ...this.efficiencyStats };
        this.state.levelOccupancy = { ...this.levelOccupancy };
        this.state.financialPulse = { ...this.financialPulse };
        this.state.vipArrivals = [...this.vipArrivals];
        this.state.announcements = [...this.announcements];
    }

    // --- STAFF HUB MUTATIONS ---
    addStaff(staffData) {
        const newId = this.shiftRoster.length > 0 ? Math.max(...this.shiftRoster.map(s => s.id)) + 1 : 1;
        const [firstName, lastName] = (staffData.name || '').split(' ');
        
        const newStaff = {
            id: newId,
            name: staffData.name || 'Unknown Staff',
            role: staffData.role,
            status: staffData.status || 'Offline',
            shift: staffData.shift || '08:00 - 20:00',
            phone: staffData.phone || '--',
            email: staffData.email || '--',
            salary: staffData.salary || 0,
            ot: staffData.ot || 0,
            deductions: staffData.deductions || 0,
            bonus: staffData.bonus || 0,
            joinDate: staffData.joinDate || new Date().toISOString().split('T')[0],
            paymentStatus: staffData.paymentStatus || 'Pending',
            avatar: `${firstName ? firstName.charAt(0).toUpperCase() : 'U'}${lastName ? lastName.charAt(0).toUpperCase() : ''}`,
            zone: staffData.role === 'Valet' ? 'Valet Zone Alpha' : staffData.role === 'Security' ? 'Main Entry B1' : 'Level B2',
            clockInTime: staffData.status === 'Clocked In' || staffData.status === 'On-Duty' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--',
            fatigueLevel: staffData.status === 'Clocked In' || staffData.status === 'On-Duty' ? 0.1 : 0
        };

        this.shiftRoster.unshift(newStaff);
        this.recalcStats();
        this.notify();
    }

    updateStaff(id, updates) {
        const staffIndex = this.shiftRoster.findIndex(s => s.id === id);
        if (staffIndex > -1) {
            this.shiftRoster[staffIndex] = { ...this.shiftRoster[staffIndex], ...updates };
            // Auto update avatar and sync fields
            if (updates.name) {
                const parts = updates.name.split(' ');
                this.shiftRoster[staffIndex].avatar = `${parts[0] ? parts[0].charAt(0).toUpperCase() : 'U'}${parts[1] ? parts[1].charAt(0).toUpperCase() : ''}`;
            }
            if (updates.status === 'Clocked In' || updates.status === 'On-Duty') {
                if (this.shiftRoster[staffIndex].clockInTime === '--') {
                    this.shiftRoster[staffIndex].clockInTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    this.shiftRoster[staffIndex].fatigueLevel = 0.1;
                }
            } else if (updates.status === 'Offline') {
                this.shiftRoster[staffIndex].clockInTime = '--';
                this.shiftRoster[staffIndex].fatigueLevel = 0;
            }
            this.recalcStats();
            this.notify();
        }
    }

    deleteStaff(id) {
        this.shiftRoster = this.shiftRoster.filter(s => s.id !== id);
        this.recalcStats();
        this.notify();
    }

    removeValetRequest(id) {
        this.valetQueue = this.valetQueue.filter(req => req.id !== id);
        this.recalcStats();
        this.notify();
    }

    addKeyHook(hookData) {
        const existingIndex = this.keyHooks.findIndex(h => h.id === hookData.id);
        if (existingIndex > -1) {
            this.keyHooks[existingIndex] = { ...this.keyHooks[existingIndex], ...hookData };
        } else {
            this.keyHooks.push(hookData);
        }
        this.recalcStats();
        this.notify();
    }

    // --- SERVICE HUB MUTATIONS ---

    updateWashStatus(id, newStatus) {
        const wash = this.washQueue.find(w => w.id === id);
        if (wash) {
            wash.status = newStatus;
            this.recalcStats();
            this.notify();
        }
    }

    updateIncidentStatus(id, newStatus) {
        const incident = this.incidents.find(i => i.id === id);
        if (incident) {
            incident.status = newStatus;
            if (newStatus === 'resolved') {
                incident.resolvedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }
            this.recalcStats();
            this.notify();
        }
    }

    addIncident(incidentData) {
        const newIncident = {
            id: Date.now(),
            title: incidentData.title,
            location: incidentData.location,
            status: 'pending',
            time: 'Just now',
            reportedBy: 'Service Staff'
        };
        this.incidents.unshift(newIncident);
        this.recalcStats();
        this.notify();
    }

    overrideCharger(id, action) {
        // action: 'unplug', 'force-start', 'reboot', 'out-of-order'
        const charger = this.chargers.find(c => c.id === id);
        if (charger) {
            if (action === 'unplug') {
                charger.status = 'idle';
                charger.battery = 0;
            } else if (action === 'force-start') {
                charger.status = 'charging';
            } else if (action === 'out-of-order' || action === 'fault') {
                charger.status = 'fault';
            } else if (action === 'reboot') {
                charger.status = 'idle';
            }
            this.recalcStats();
            this.notify();
        }
    }

    joinSmartQueue(itemData) {
        const newItem = {
            id: Date.now(),
            name: itemData.name,
            car: itemData.car,
            waitTime: itemData.waitTime ? `${itemData.waitTime}${itemData.timeUnit || 'm'}` : 'Just now'
        };
        this.smartQueue.push(newItem);
        this.recalcStats();
        this.notify();
    }

    completeSmartQueue(id) {
        this.smartQueue = this.smartQueue.filter(item => item.id !== id);
        this.recalcStats();
        this.notify();
    }

    updateQueueStatus(id, status) {
        const item = this.smartQueue.find(q => q.id === id);
        if (item) {
            item.status = status;
            this.recalcStats();
            this.notify();
        }
    }

    // --- SECURITY HUB MUTATIONS ---

    toggleGate(gateId, action) {
        // action: 'open', 'close'
        this.gateStatus[gateId] = action === 'open' ? 'open' : 'closed';
        
        if (action === 'open') {
            this.addExceptionLog({
                category: 'Manual Gate Override',
                location: `Gate ${gateId.toUpperCase()}`,
                plate: 'None (Manual Force)',
                severity: 'low',
                notes: `Gate forced open by staff for priority access.`
            });
        }

        this.recalcStats();
        this.notify();
    }

    addExceptionLog(data) {
        const newLog = {
            id: Date.now(),
            timestamp: new Date().toLocaleTimeString([], { hour12: false }),
            category: data.category || 'General Anomaly',
            location: data.location || 'Unknown Sector',
            plate: data.plate || 'Scan Failed',
            severity: data.severity || 'low',
            status: 'pending',
            evidence: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=400',
            notes: data.notes || ''
        };
        this.exceptionLogs.unshift(newLog);
        this.recalcStats();
        this.notify();
    }

    triggerPlateScan(gate = 'Entry') {
        const plates = ['MH-04-BT-1122', 'DL-3C-RR-4455', 'KA-01-MM-8899', 'GJ-05-PP-7766'];
        const plate = plates[Math.floor(Math.random() * plates.length)];
        const isBlacklist = Math.random() > 0.8;
        
        const newEvent = {
            id: Date.now(),
            plate,
            time: new Date().toLocaleTimeString([], { hour12: false }),
            gate,
            status: isBlacklist ? 'blacklist' : 'authorized',
            type: 'Car'
        };

        this.anprStream.unshift(newEvent);
        this.anprStream = this.anprStream.slice(0, 20); // Keep last 20
        this.recalcStats();
        this.notify();
    }

    updateInventoryRequest(id, newStatus) {
        const req = this.inventoryRequests.find(r => r.id === id);
        if (req) {
            req.status = newStatus;
            this.recalcStats();
            this.notify();
        }
    }

    resolveEscalation(id) {
        this.escalatedTasks = this.escalatedTasks.filter(t => t.id !== id);
        this.recalcStats();
        this.notify();
    }

    subscribe(listener) {
        this.listeners.push(listener);
        listener(this.state);
        return () => { this.listeners = this.listeners.filter(l => l !== listener); };
    }

    notify() {
        this.listeners.forEach(listener => listener({ ...this.state }));
    }

    startSimulation() {
        setInterval(() => {
            this.simulationStep();
        }, 3000); // 3s tick
    }

    simulationStep() {
        // 1. Random Transaction (Revenue)
        this.generateRandomTransaction();

        // 2. Flux Occupancy (One car enters/leaves)
        const randSlot = Math.floor(Math.random() * 500);
        this.slots[randSlot].status = this.slots[randSlot].status === 'occupied' ? 'empty' : 'occupied';

        // 3. Flux EV Chargers
        const randEv = Math.floor(Math.random() * 60);
        if (Math.random() > 0.7) {
            this.chargers[randEv].status = this.chargers[randEv].status === 'charging' ? 'idle' : 'charging';
        }

        // 4. Occasional Random Alert
        if (Math.random() > 0.95) {
            const problems = ['Gate Sync Error', 'Camera Feed Lost', 'Payment Gateway Latency', 'High CO2 Levels', 'Unathorized Access Attempt'];
            const locations = ['Zone A', 'Gate 2', 'B1-North', 'Server Room', 'Exit 1'];
            this.addAlert(`${problems[Math.floor(Math.random() * problems.length)]}: ${locations[Math.floor(Math.random() * locations.length)]}`, Math.random() > 0.7 ? 'high' : 'med');
        }

        // 5. Simulate Valet Queue Time Updates
        this.valetQueue = this.valetQueue.map(req => {
            const currentMins = parseInt(req.timeWait.split(':')[0]);
            let currentSecs = parseInt(req.timeWait.split(':')[1]) + 3; // +3s per tick
            let nextMins = currentMins;
            if (currentSecs >= 60) {
                currentSecs = currentSecs % 60;
                nextMins += 1;
            }
            const paddedMins = String(nextMins).padStart(2, '0');
            const paddedSecs = String(currentSecs).padStart(2, '0');
            return {
                ...req,
                timeWait: `${paddedMins}:${paddedSecs}`,
                time: nextMins
            };
        });

        // 6. Security Hub: Occasional Plate Scan
        if (Math.random() > 0.6) {
            this.triggerPlateScan(Math.random() > 0.5 ? 'Entry' : 'Exit');
        }

        // 7. Security Exceptions Simulation
        if (Math.random() > 0.98) {
            const types = ['Tailgating', 'Anti-Passback', 'Stale Session'];
            const type = types[Math.floor(Math.random() * types.length)];
            this.addExceptionLog({
                category: type,
                location: 'Main Entry B1',
                plate: `MH-04-${Math.floor(1000 + Math.random() * 9000)}`,
                severity: type === 'Stale Session' ? 'med' : 'high',
                notes: `Automated detection: ${type} pattern confirmed.`
            });
        }

        // 8. Camera Detections Simulation
        if (Math.random() > 0.7) {
            const types = ['Car', 'Human', 'Bike'];
            const locations = ['Entry Gate A', 'Ramp B2', 'Exit Gate B', 'Zone Alpha', 'EV Charging'];
            const type = types[Math.floor(Math.random() * types.length)];
            const location = locations[Math.floor(Math.random() * locations.length)];
            const camMap = { 'Entry Gate A': 1, 'Exit Gate B': 2, 'Ramp B2': 4, 'Zone Alpha': 9, 'EV Charging': 7 };
            
            const newDet = {
                id: Date.now(),
                type,
                location,
                timestamp: new Date().toLocaleTimeString([], { hour12: false }),
                icon: type.toLowerCase(),
                ticketId: type === 'Car' ? `TKT-${Math.floor(8000 + Math.random() * 1000)}` : null,
                camId: camMap[location] || Math.floor(1 + Math.random() * 9)
            };

            this.cameraDetections.unshift(newDet);
            this.cameraDetections = this.cameraDetections.slice(0, 15);
            this.recalcStats();
            this.notify();
        }

        this.recalcStats();
        this.notify();

        // --- Phase 32: Advanced Simulations ---
        this.thermalData.evZoneB3 = parseFloat((31 + Math.random() * 5).toFixed(1));
        this.thermalData.evZoneB1 = parseFloat((29 + Math.random() * 4).toFixed(1));
        
        if (Math.random() > 0.9) {
            this.equipmentHealth.sensors = Math.max(95, Math.min(100, this.equipmentHealth.sensors + (Math.random() > 0.5 ? 1 : -1)));
        }

        // Performance Stat Jitter
        if (Math.random() > 0.9) {
            this.efficiencyStats.topSecurity.metric = `${95 + Math.floor(Math.random() * 5)}% Coverage`;
            this.efficiencyStats.topMaintenance.metric = `${12 + Math.floor(Math.random() * 4)} Fixes/Shift`;
        }

        this.vipArrivals = this.vipArrivals.map(vip => {
            const mins = parseInt(vip.eta);
            if (!isNaN(mins) && Math.random() > 0.9 && mins > 1) {
                return { ...vip, eta: `${mins - 1}m` };
            }
            return vip;
        });

        if (Math.random() > 0.95) {
            const first = this.announcements.shift();
            this.announcements.push(first);
        }

        this.notify();
    }

    addAlert(text, level = 'low') {
        const newAlert = {
            id: Date.now(),
            text,
            time: 'Just now',
            level
        };
        this.state.recentAlerts = [newAlert, ...this.state.recentAlerts].slice(0, 5); // Keep last 5 for dashboard
        this.state.allAlerts = [newAlert, ...this.state.allAlerts].slice(0, 50); // Keep last 50 for history
        this.state.alerts.count = this.state.recentAlerts.length;
        this.state.alerts.critical = this.state.recentAlerts.filter(a => a.level === 'high').length;
        this.notify();
    }

    startGraphUpdates() {
        setInterval(() => {
            this.refreshGraphs();
            this.notify();
        }, 300000);
    }

    refreshGraphs() {
        this.state.graphs.trend = this.generateTrendData(24, 40, 30);
        this.state.graphs.forecast = this.generateTrendData(24, 60, 15);
    }

    generateRandomTransaction() {
        const types = ['Parking', 'Service', 'Subscription', 'Fine'];
        const methods = ['FASTag', 'UPI', 'Cash', 'Wallet'];
        const type = types[Math.floor(Math.random() * types.length)];
        const amount = type === 'Parking' ? 80 : type === 'Service' ? 450 : 1000;

        this.state.revenue.daily += amount;

        // Correctly map types to PLURAL state keys
        if (type === 'Parking') this.state.revenue.breakdown.parking += amount;
        if (type === 'Service') this.state.revenue.breakdown.services += amount;
        if (type === 'Subscription') this.state.revenue.breakdown.subscriptions += amount;
        if (type === 'Fine') this.state.revenue.breakdown.fines += amount;

        const newTx = {
            id: Date.now(),
            plate: `MH-${Math.floor(10 + Math.random() * 89)}-${String.fromCharCode(65 + Math.random() * 25)}${String.fromCharCode(65 + Math.random() * 25)}-${Math.floor(1000 + Math.random() * 9000)}`,
            amount, type, method: methods[Math.floor(Math.random() * methods.length)], time: '1m ago'
        };
        this.state.recentTransactions = [newTx, ...this.state.recentTransactions].slice(0, 5);
    }

    generateTrendData(points = 24, base = 50, variance = 20) {
        const data = [];
        let value = base;
        for (let i = 0; i < points; i++) {
            const hour = i;
            const timeOfDayFactor = (hour > 9 && hour < 19) ? 1.5 : 0.8;
            const randomChange = (Math.random() - 0.5) * variance;
            value = Math.max(10, Math.min(100, value + randomChange));
            const adjustedValue = Math.floor(value * timeOfDayFactor);
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour % 12 || 12;
            data.push({
                time: `${displayHour} ${ampm}`,
                value: adjustedValue,
                expected: Math.floor(adjustedValue * 1.1)
            });
        }
        return data;
    }
}

export const adminStore = new LiveAdminStore();
