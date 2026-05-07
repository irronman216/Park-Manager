import React, { createContext, useContext, useState, useEffect } from 'react';

const OperationsContext = createContext();

export const useOperations = () => useContext(OperationsContext);

export const OperationsProvider = ({ children }) => {
    const [gateStatus, setGateStatus] = useState({ entry: 'closed', exit: 'closed' });
    const [washQueue, setWashQueue] = useState([]);
    const [evChargers, setEvChargers] = useState([]);
    const [valetQueue, setValetQueue] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    /**
     * DATABASE MAPPING (POSTGRESQL)
     * -----------------------------
     * @table gate_logs
     * - id (UUID/PK)
     * - gate_id (VARCHAR)
     * - action (ENUM: open, close, override)
     * - admin_id (FK -> staff_members)
     * - timestamp (TIMESTAMP)
     * 
     * @table service_wash_queue
     * - id (UUID/PK)
     * - vehicle_plate (VARCHAR)
     * - service_tier (VARCHAR)
     * - status (ENUM: Pending, In Progress, Completed)
     * - assigned_staff (FK -> staff_members)
     * 
     * @table ev_charging_stations
     * - id (UUID/PK)
     * - station_id (VARCHAR)
     * - status (ENUM: idle, charging, fault)
     * - power_draw (DECIMAL)
     * - current_vehicle (VARCHAR)
     */

    const fetchOperations = async () => {
        setIsLoading(true);
        try {
            // Simulated PostgreSQL Sync
        } finally {
            setIsLoading(false);
        }
    };

    const toggleGate = async (gateId, action) => {
        console.log(`[DB SYNC] Logging Gate ${gateId} ${action} to PostgreSQL...`);
        setGateStatus(prev => ({ ...prev, [gateId]: action === 'open' ? 'open' : 'closed' }));
    };

    const updateServiceStatus = async (type, id, status) => {
        console.log(`[DB SYNC] Updating ${type} ${id} status to ${status}...`);
        if (type === 'wash') {
            setWashQueue(prev => prev.map(w => w.id === id ? { ...w, status } : w));
        } else if (type === 'ev') {
            setEvChargers(prev => prev.map(c => c.id === id ? { ...c, status } : c));
        }
    };

    useEffect(() => {
        fetchOperations();
        
        // Mock Initial Data
        setWashQueue([
            { id: 101, plate: 'MH-12-AB-1234', tier: 'Ceramic Coating', status: 'In Progress' },
            { id: 102, plate: 'GJ-01-XY-9999', tier: 'Basic Exterior', status: 'Pending' }
        ]);
        
        setEvChargers(Array.from({ length: 10 }, (_, i) => ({
            id: `EV-${i + 1}`,
            status: i % 3 === 0 ? 'charging' : 'idle',
            power: (Math.random() * 20 + 7).toFixed(1)
        })));
    }, []);

    return (
        <OperationsContext.Provider value={{ 
            gateStatus, 
            washQueue, 
            evChargers, 
            valetQueue, 
            isLoading, 
            toggleGate, 
            updateServiceStatus 
        }}>
            {children}
        </OperationsContext.Provider>
    );
};
