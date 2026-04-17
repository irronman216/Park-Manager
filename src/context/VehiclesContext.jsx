import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_VEHICLES } from '../data/user/vehiclesData';

const VehiclesContext = createContext();

export const useVehicles = () => {
    const context = useContext(VehiclesContext);
    if (!context) {
        throw new Error('useVehicles must be used within a VehiclesProvider');
    }
    return context;
};

export const VehiclesProvider = ({ children }) => {
    const [vehicles, setVehicles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // SIMULATED DB FETCH
    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setIsLoading(true);
                // Artificial Latency for SIH/Demo Feel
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

    // METHODS to simulate DB interactions
    const addVehicle = (newVehicle) => {
        setVehicles(prev => [...prev, { ...newVehicle, id: Date.now() }]);
    };

    const removeVehicle = (id) => {
        setVehicles(prev => prev.filter(v => v.id !== id));
        console.log(`SQL: DELETE FROM user_vehicles WHERE id = ${id}`);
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
        console.log(`DB SYNC: Vehicle [${id}] set as primary.`);
    };

    const updateEVStats = (id, stats) => {
        setVehicles(prev => prev.map(v => 
            v.id === id ? { ...v, evDetails: { ...v.evDetails, ...stats } } : v
        ));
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
