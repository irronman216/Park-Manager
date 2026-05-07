import React, { createContext, useContext, useState, useEffect } from 'react';

const TicketsContext = createContext();

export const useTickets = () => useContext(TicketsContext);

export const TicketsProvider = ({ children }) => {
    const [activeTickets, setActiveTickets] = useState([]);
    const [historyLogs, setHistoryLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    /**
     * DATABASE MAPPING (POSTGRESQL)
     * -----------------------------
     * @table active_tickets
     * - id (UUID/PK)
     * - ticket_no (VARCHAR)
     * - vehicle_plate (VARCHAR)
     * - entry_time (TIMESTAMP)
     * - vehicle_type (ENUM: Car, Bike, EV)
     * - slot_id (FK -> slots)
     * - user_name (VARCHAR)
     * 
     * @table ticket_history
     * - id (UUID/PK)
     * - ticket_no (VARCHAR)
     * - plate (VARCHAR)
     * - entry_time (TIMESTAMP)
     * - exit_time (TIMESTAMP)
     * - amount_paid (DECIMAL)
     * - payment_method (ENUM: UPI, FASTag, Cash, Card)
     * - status (ENUM: Closed, Disputed, Refunded)
     */

    // SYNC WITH BACKEND (TODO: Connect to PostgreSQL API)
    const fetchTickets = async () => {
        setIsLoading(true);
        try {
            // Simulated Fetch
            // const response = await fetch('/api/admin/tickets/active');
            // const data = await response.json();
            // setActiveTickets(data);
        } catch (error) {
            console.error("Failed to fetch tickets:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // ACTION: Close Ticket (Sync to DB)
    const closeTicket = async (ticketId, paymentDetails) => {
        console.log(`[DB SYNC] Closing Ticket ${ticketId} in PostgreSQL...`);
        // TODO: await axios.post('/api/tickets/close', { ticketId, ...paymentDetails });
        
        // Local Update
        setActiveTickets(prev => prev.filter(t => t.id !== ticketId));
        // Add to history
        setHistoryLogs(prev => [paymentDetails, ...prev]);
    };

    // INITIAL LOAD
    useEffect(() => {
        fetchTickets();
        
        // Mock Data Generation (Initial)
        const mockActive = Array.from({ length: 45 }, (_, i) => ({
            id: `TKT-${8000 + i}`,
            name: 'Guest User',
            plate: `MH-01-AB-${1000 + i}`,
            vehicleType: i % 5 === 0 ? 'EV' : 'Car',
            type: 'Walk-In',
            status: 'Active',
            entryTime: new Date(Date.now() - Math.random() * 7200000).toISOString(),
            slot: `B1-A${i + 1}`,
            accrued: Math.floor(Math.random() * 200),
            kwh: i % 5 === 0 ? Math.floor(Math.random() * 20) : 0
        }));
        setActiveTickets(mockActive);
    }, []);

    return (
        <TicketsContext.Provider value={{ 
            activeTickets, 
            historyLogs, 
            isLoading, 
            closeTicket,
            setActiveTickets,
            setHistoryLogs 
        }}>
            {children}
        </TicketsContext.Provider>
    );
};
