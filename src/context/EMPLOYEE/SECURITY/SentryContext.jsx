import React, { createContext, useContext, useState, useEffect } from 'react';
import { Car, Navigation2, Zap, Box, Map as MapIcon, Shield } from 'lucide-react';

const SentryContext = createContext();

export const useSentry = () => {
    return useContext(SentryContext);
};

export const SentryProvider = ({ children }) => {
    // Note: We use string references for icons in DB state, but since these are React elements,
    // we should ideally map them in the component. For now, we'll keep them as is for simplicity.
    const [floorData, setFloorData] = useState({
        'F1': {
            name: 'Ground Floor',
            zones: [
                { id: 'VIP', name: 'VIP Drop-off', icon: <Car size={24} />, status: 'Normal', staff: 4, temp: 31.5, pos: { x: 50, y: 50, w: 350, h: 250 } },
                { id: 'GA', name: 'Entry Gate A', icon: <Navigation2 size={24} />, status: 'Normal', staff: 2, temp: 29.8, pos: { x: 450, y: 50, w: 300, h: 250 } },
                { id: 'EV', name: 'EV Bay', icon: <Zap size={24} />, status: 'Normal', staff: 3, temp: 36.5, pos: { x: 50, y: 350, w: 350, h: 200 } },
                { id: 'MAIN', name: 'Main Hub', icon: <Box size={24} />, status: 'Normal', staff: 5, temp: 28.5, pos: { x: 450, y: 350, w: 300, h: 200 } },
            ],
            walls: [
                { x: 20, y: 20, w: 760, h: 20 }, 
                { x: 20, y: 20, w: 20, h: 560 },
                { x: 760, y: 20, w: 20, h: 560 },
                { x: 20, y: 560, w: 760, h: 20 },
            ]
        },
        'B1': {
            name: 'Basement Parking',
            zones: [
                { id: 'PB', name: 'Parking B1', icon: <MapIcon size={24} />, status: 'Alert', staff: 6, temp: 34.2, pos: { x: 50, y: 50, w: 450, h: 250 } },
                { id: 'SEC', name: 'Security Post', icon: <Shield size={24} />, status: 'Normal', staff: 3, temp: 26.5, pos: { x: 50, y: 350, w: 450, h: 200 } },
                { id: 'LL', name: 'Lift Lobby', icon: <Box size={24} />, status: 'Critical', staff: 2, temp: 32.1, pos: { x: 550, y: 50, w: 200, h: 500 } },
            ],
            walls: [
                { x: 20, y: 20, w: 760, h: 20 }, 
                { x: 20, y: 20, w: 20, h: 560 },
                { x: 760, y: 20, w: 20, h: 560 },
                { x: 20, y: 560, w: 760, h: 20 },
            ]
        }
    });

    const [feed, setFeed] = useState([
        { time: '18:14', floor: 'B1', zone: 'Lift Lobby', type: 'INCIDENT', msg: 'Unauthorized access attempt detected', color: '#FF3D00' },
        { time: '18:12', floor: 'F1', zone: 'Gate A', type: 'CHECK-IN', msg: 'Vikram Singh reported in at post', color: '#00E676' },
        { time: '18:09', floor: 'F1', zone: 'EV Bay', type: 'ALERT', msg: 'Thermal exceeded 35°C threshold', color: '#FFC107' },
        { time: '18:05', floor: 'B1', zone: 'Parking B1', type: 'MOVE', msg: 'Anita Roy reassigned to cover break', color: '#2979FF' },
        { time: '17:58', floor: 'F1', zone: 'VIP Drop-off', type: 'INFO', msg: 'VIP Convoy expected in 10 minutes', color: '#2979FF' },
        { time: '17:45', floor: 'F1', zone: 'Main Hub', type: 'ALERT', msg: 'High foot traffic detected', color: '#FFC107' },
    ]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchSentryData = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration
            // const res = await axios.get('/api/sentry');
            // setFloorData(res.data.floorData);
            // setFeed(res.data.feed);
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch sentry data:", err);
            setError(err.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSentryData();
    }, []);

    const clearFeed = () => {
        setFeed([]);
    };

    const value = {
        floorData,
        feed,
        loading,
        error,
        fetchSentryData,
        clearFeed
    };

    return (
        <SentryContext.Provider value={value}>
            {children}
        </SentryContext.Provider>
    );
};
