import React, { createContext, useContext, useState, useEffect } from 'react';

const InventoryContext = createContext();

export const useInventory = () => {
    return useContext(InventoryContext);
};

export const InventoryProvider = ({ children }) => {
    const [stockCategories, setStockCategories] = useState([
        {
            name: 'Consumables', icon: '🎫', items: [
                { id: 1, name: 'Thermal Parking Tickets (Roll x500)', stock: 82, max: 100, unit: 'rolls', price: 450, aiForecast: 'Will deplete in 6 days at current print rate.', daysLeft: 6 },
                { id: 2, name: 'Receipt Paper (80mm x 50m)', stock: 15, max: 100, unit: 'rolls', price: 220, aiForecast: 'Current stock will deplete in 4 days based on predicted weekend volume.', daysLeft: 4 },
                { id: 3, name: 'Boom Barrier RFID Tags (Pack x100)', stock: 8, max: 50, unit: 'packs', price: 1800, aiForecast: null, daysLeft: null },
            ]
        },
        {
            name: 'Wash Chemicals', icon: '💧', items: [
                { id: 4, name: 'Premium Carnauba Wash Foam (50L Drum)', stock: 12, max: 100, unit: 'litres', price: 3200, aiForecast: 'Heavy rain forecast this week — usage may drop 30%.', daysLeft: 12 },
                { id: 5, name: 'Tyre Shine Solution (20L)', stock: 45, max: 100, unit: 'litres', price: 1100, aiForecast: null, daysLeft: null },
                { id: 6, name: 'Interior Fragrance Spray (5L)', stock: 5, max: 50, unit: 'litres', price: 650, aiForecast: 'Critically low. Auto-reorder triggered.', daysLeft: 1 },
            ]
        },
        {
            name: 'Hardware Spares', icon: '🔧', items: [
                { id: 7, name: '24V Barrier Motor Relay', stock: 3, max: 20, unit: 'units', price: 1600, aiForecast: null, daysLeft: null },
                { id: 8, name: 'Ultrasonic Sensor Module (HC-SR04)', stock: 18, max: 30, unit: 'units', price: 280, aiForecast: null, daysLeft: null },
                { id: 9, name: 'LED Guidance Arrow Panel', stock: 6, max: 15, unit: 'units', price: 4500, aiForecast: null, daysLeft: null },
            ]
        },
        {
            name: 'PPE & Uniforms', icon: '🦺', items: [
                { id: 10, name: 'High-Vis Safety Vest (Reflective)', stock: 22, max: 30, unit: 'units', price: 350, aiForecast: null, daysLeft: null },
                { id: 11, name: 'Nitrile Gloves (Box x100)', stock: 4, max: 25, unit: 'boxes', price: 480, aiForecast: 'PPE audit this Friday — ensure minimum 10 boxes.', daysLeft: 5 },
                { id: 12, name: 'Steel-Toe Safety Boots (Assorted)', stock: 7, max: 15, unit: 'pairs', price: 2200, aiForecast: null, daysLeft: null },
            ]
        }
    ]);

    const [orders, setOrders] = useState([
        { id: 'PO-301', by: 'Rohan K.', dept: 'Service', item: '2x 24V Barrier Motor Relays', cost: 3200, time: '2h ago', fullDate: 'Apr 11, 09:15 PM', status: 'pending' },
        { id: 'PO-302', by: 'Priya M.', dept: 'Valet', item: '5x Boom Barrier RFID Tag Packs', cost: 9000, time: '4h ago', fullDate: 'Apr 11, 07:15 PM', status: 'pending' },
        { id: 'PO-303', by: 'Vikram S.', dept: 'Security', item: '10x Nitrile Gloves (Box)', cost: 4800, time: '6h ago', fullDate: 'Apr 11, 05:15 PM', status: 'pending' },
        { id: 'PO-304', by: 'Anita D.', dept: 'Service', item: '1x Premium Carnauba Wash Foam (50L)', cost: 3200, time: '1d ago', fullDate: 'Apr 10, 09:15 AM', status: 'pending' },
    ]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchInventoryData = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration
            // const res = await axios.get('/api/inventory');
            // setStockCategories(res.data.categories);
            // setOrders(res.data.orders);
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch inventory data:", err);
            setError(err.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInventoryData();
    }, []);

    const processOrder = async (id, status, reason = '') => {
        try {
            // TODO: PostgreSQL integration
            // await axios.patch(`/api/inventory/orders/${id}`, { status, reason });
            setOrders(prev => prev.map(o => o.id === id ? { ...o, status, reason } : o));
        } catch (err) {
            console.error("Failed to process order:", err);
            throw err;
        }
    };

    const value = {
        stockCategories,
        orders,
        loading,
        error,
        fetchInventoryData,
        processOrder
    };

    return (
        <InventoryContext.Provider value={value}>
            {children}
        </InventoryContext.Provider>
    );
};
