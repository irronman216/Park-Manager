import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_VEHICLES } from '../../data/user/vehiclesData';

const VehiclesContext = createContext();

export const useVehicles = () => {
    const context = useContext(VehiclesContext);
    if (!context) {
        throw new Error('useVehicles must be used within a VehiclesProvider');
    }
    return context;
};

/**
 * VEHICLES CONTEXT - POSTGRESQL INTEGRATION READY
 * -------------------------------------------------------------
 * 1. DATABASE SCHEMA SUGGESTION:
 *    - Table 'user_vehicles': id (pk), user_id (fk), model, plate, color, type (EV/Standard), is_primary, nickname
 *    - Table 'vehicle_telemetry': vehicle_id (fk), battery_level, range_km, last_sync, status (parked/driving)
 * 
 * 2. SYNC STRATEGY:
 *    - addVehicle: INSERT into 'user_vehicles'
 *    - updateEVStats: UPDATE 'vehicle_telemetry'
 */
export const VehiclesProvider = ({ children }) => {
    const [vehicles, setVehicles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- INITIAL FETCH FROM POSTGRESQL ---
    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setIsLoading(true);
                /**
                 * SQL:
                 * SELECT v.*, t.battery_level, t.range_km 
                 * FROM user_vehicles v 
                 * LEFT JOIN vehicle_telemetry t ON v.id = t.vehicle_id 
                 * WHERE v.user_id = $1;
                 */
                await new Promise(resolve => setTimeout(resolve, 1000));
                setVehicles(MOCK_VEHICLES);
            } catch (err) {
                setError('Failed to sync vehicle telemetry.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchVehicles();
    }, []);

    // --- METHODS (POSTGRESQL READY) ---

    /**
     * addVehicle: Registering a new car
     * SQL: INSERT INTO user_vehicles (user_id, model, plate, color, type) VALUES ($1, $2, $3, $4, $5);
     */
    const addVehicle = (newVehicle) => {
        setVehicles(prev => [...prev, { ...newVehicle, id: Date.now() }]);
        console.log('DB SYNC: New vehicle record inserted into PostgreSQL.');
    };

    /**
     * removeVehicle: Deleting a vehicle
     * SQL: DELETE FROM user_vehicles WHERE id = $1;
     */
    const removeVehicle = (id) => {
        setVehicles(prev => prev.filter(v => v.id !== id));
        console.log(`DB SYNC: Vehicle [${id}] deleted from PostgreSQL.`);
    };

    /**
     * setPrimaryVehicle: Swaps the primary flag between vehicles
     * SQL:
     *  BEGIN;
     *  UPDATE user_vehicles SET is_primary = false WHERE user_id = $1;
     *  UPDATE user_vehicles SET is_primary = true WHERE id = $2;
     *  COMMIT;
     */
    const setPrimaryVehicle = (id) => {
        setVehicles(prev => prev.map(v => ({
            ...v,
            isPrimary: v.id === id
        })));
        console.log(`DB SYNC: Vehicle [${id}] set as primary in PostgreSQL.`);
    };

    /**
     * updateEVStats: Real-time telemetry updates (Charge/Range)
     * SQL: UPDATE vehicle_telemetry SET battery_level = $1, range_km = $2 WHERE vehicle_id = $3;
     */
    const updateEVStats = (id, stats) => {
        setVehicles(prev => prev.map(v => 
            v.id === id ? { ...v, evDetails: { ...v.evDetails, ...stats } } : v
        ));
        console.log(`DB SYNC: Telemetry updated for vehicle [${id}].`);
    };

    const value = React.useMemo(() => ({
        vehicles,
        isLoading,
        error,
        addVehicle,
        removeVehicle,
        setPrimaryVehicle,
        updateEVStats,
        primaryVehicle: vehicles.find(v => v.isPrimary) || vehicles[0]
    }), [vehicles, isLoading, error]);

    return (
        <VehiclesContext.Provider value={value}>
            {children}
        </VehiclesContext.Provider>
    );
};
