import React, { createContext, useContext, useState, useEffect } from 'react';

const MaintenanceContext = createContext();

export const useMaintenance = () => {
    const context = useContext(MaintenanceContext);
    if (!context) {
        throw new Error('useMaintenance must be used within a MaintenanceProvider');
    }
    return context;
};

export const MaintenanceProvider = ({ children }) => {
    // MOCK DATA for initial load
    const [stats, setStats] = useState({
        uptime: '99.2%',
        anpr: { online: 12, total: 12, status: 'stable' },
        barriers: { online: 3, total: 4, status: 'fault' },
        sensors: { online: 418, total: 420, status: 'warning' }
    });

    const [faults, setFaults] = useState([
        { id: 1, device: 'GATE-B-CAM', mac: '8A:B2:C4:DE:90:11', loc: 'North Exit Ramp', severity: 'CRITICAL', error: 'VIDEO_LOSS_TIMEOUT', timeDown: '14m', type: 'Camera' },
        { id: 2, device: 'SNS-B2-045', mac: 'BC:88:E2:C4:44:90', loc: 'Level B2 • Slot 45', severity: 'WARNING', error: 'LOW_BATTERY', timeDown: '2h', type: 'Sensor' },
        { id: 3, device: 'BARRIER-01', mac: '00:1A:2B:3C:4D:5E', loc: 'Main Entrance', severity: 'OFFLINE', error: 'NO_PING_TIMEOUT', timeDown: '5m', type: 'Barrier' },
        { id: 4, device: 'SNS-A1-102', mac: 'CC:99:A1:B2:C3:D4', loc: 'Level A1 • Slot 102', severity: 'WARNING', error: 'SIGNAL_INTERFERENCE', timeDown: '31m', type: 'Sensor' }
    ]);

    const [logs, setLogs] = useState([
        { id: 'WO-9921', time: '14:30 PM', type: 'WASH & DETAIL', tech: 'Anil K.', duration: '45m', outcome: 'Resolved', cost: '₹1,200', plate: 'MH-04-EV-2024', parts: ['Eco-Foam XL', 'Microfiber Pack'], before: 'https://placehold.co/600x400/111/444?text=PRE-SERVICE+CAR', after: 'https://placehold.co/600x400/111/444?text=POST-SERVICE+CAR' },
        { id: 'WO-9918', time: '12:15 PM', type: 'EV CONNECTION', tech: 'Suresh V.', duration: '12m', outcome: 'Resolved', cost: '₹450', plate: 'DL-01-XX-1102', parts: ['Level 2 Connector Head'], before: 'https://placehold.co/600x400/111/444?text=PRE-SERVICE+EV', after: 'https://placehold.co/600x400/111/444?text=POST-SERVICE+EV' }
    ]);

    const [isLoading, setIsLoading] = useState(true);

    // SIMULATED DB FETCH
    useEffect(() => {
        const fetchFacilityHealth = async () => {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            // Data is already assigned to state
            setIsLoading(false);
        };
        fetchFacilityHealth();
    }, []);

    // LIVE SENSOR SIMULATION (Every 15s, check battery levels or update uptime)
    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                ...prev,
                uptime: (99.2 + (Math.random() * 0.1 - 0.05)).toFixed(1) + '%'
            }));
        }, 15000);
        return () => clearInterval(interval);
    }, []);

    const dispatchWorkOrder = (id, newLog) => {
        setFaults(prev => prev.filter(f => f.id !== id)); // Clear fault
        setLogs(prev => [newLog, ...prev]); // Add to history
    };

    const resolveFault = (id) => {
        setFaults(prev => prev.filter(f => f.id !== id));
    };

    const value = {
        stats,
        faults,
        logs,
        isLoading,
        dispatchWorkOrder,
        resolveFault
    };

    return (
        <MaintenanceContext.Provider value={value}>
            {children}
        </MaintenanceContext.Provider>
    );
};
