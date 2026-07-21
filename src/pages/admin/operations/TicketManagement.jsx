import React, { useState, useEffect } from 'react';
import { Search, Filter, FileText, CheckCircle, RefreshCw, XCircle, CreditCard, Download, Car, Bike, Zap, ArrowUp, ArrowDown, Copy, ChevronRight, AlertTriangle, BatteryCharging, FileOutput } from 'lucide-react';
import { PRICING } from '../../../config/constants';
import { useTickets } from '../../../context/EMPLOYEE/OPERATIONS/TicketsContext';
import { formatCurrency } from '../../../utils/formatCurrency';

const TicketManagement = () => {
    const [activeTab, setActiveTab] = useState('active');
    const [searchTerm, setSearchTerm] = useState('');
    // Local state removed - now using TicketsContext
    const [sortConfig, setSortConfig] = useState({ key: 'entryTime', direction: 'descending' });
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [copiedText, setCopiedText] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage] = useState(10);
    const [historyDateFilter, setHistoryDateFilter] = useState('Today');
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [statusFilter, setStatusFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');

    // DATABASE INTEGRATION POINT: 
    // This component now relies on TicketsContext for persistent data.
    // Replace mock generator logic below with context-driven data once the API is ready.
    // @see TicketsContext.jsx for the SQL schema.
    const { activeTickets, historyLogs, isLoading, setActiveTickets, setHistoryLogs } = useTickets();

    // Generate Mock Data on Load (DEPRECATED: Sync with PostgreSQL instead)
    useEffect(() => {
        const names = ['Rahul K.', 'Priya S.', 'Vikram R.', 'Amit B.', 'Sneha J.', 'Kavyaa P.', 'Rohan D.', 'Anjali M.', 'Suresh T.', 'Deepak L.', 'Meera W.', 'Arjun K.', 'Pooja V.', 'Karan S.'];

        // Helper to get random item
        const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

        // Helper to Calculate Fee
        const calculateFee = (durationHours, isEV = false, kwh = 0) => {
            if (durationHours <= PRICING.FREE_HOURS) return 0;
            const parkingFee = (durationHours - PRICING.FREE_HOURS) * PRICING.CAR_HOURLY;
            const evFee = isEV ? (kwh * PRICING.EV_KWH_RATE) : 0;
            return parkingFee + evFee;
        };

        const getStatus = (hours) => {
            const r = Math.random();
            if (hours > 5) return 'Overstay';
            if (r > 0.9) return 'Payment Pending';
            if (r > 0.8) return 'Grace Period';
            return 'Active';
        };

        // Generate Active Tickets (~140)
        const generatedActive = Array.from({ length: 140 }, (_, i) => {
            const hours = Math.floor(Math.random() * 6) + 1; // 1 to 6 hours
            const vehicleType = rand(['Car', 'Bike', 'EV', 'Car', 'Car']);
            const isEV = vehicleType === 'EV';
            const kwh = isEV ? Math.floor(Math.random() * 30 + 10) : 0;
            const accrued = calculateFee(hours, isEV, kwh);

            return {
                id: `TKT-${8000 + i}`,
                name: rand(names),
                plate: `MH-${Math.floor(Math.random() * 14 + 1).toString().padStart(2, '0')}-${String.fromCharCode(65 + Math.random() * 25)}${String.fromCharCode(65 + Math.random() * 25)}-${Math.floor(Math.random() * 9000 + 1000)}`,
                vehicleType,
                type: Math.random() > 0.6 ? 'Advance' : 'Walk-In',
                status: getStatus(hours),
                entryTime: new Date(Date.now() - hours * 3600000 - Math.random() * 3600000).toISOString(),
                durationInfo: `${hours}h ${Math.floor(Math.random() * 59)}m`,
                slot: `${['B1', 'B2', 'B3'][Math.floor(Math.random() * 3)]}-${String.fromCharCode(65 + Math.random() * 5)}${Math.floor(Math.random() * 20 + 1)}`,
                accrued,
                kwh // storing for drawer details
            }
        });

        // Generate History Logs (~260)
        const generatedHistory = Array.from({ length: 260 }, (_, i) => {
            const hours = Math.floor(Math.random() * 5 + 1); // 1 to 6 hours
            const vehicleType = rand(['Car', 'Bike', 'EV', 'Car']);
            const isEV = vehicleType === 'EV';
            const kwh = isEV ? Math.floor(Math.random() * 40 + 10) : 0;

            const daysAgo = Math.floor(Math.random() * 30);
            const dateObj = new Date();
            dateObj.setDate(dateObj.getDate() - daysAgo);
            const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

            return {
                id: `LOG-${5000 + i}`,
                name: rand(names),
                plate: `KA-${Math.floor(Math.random() * 14 + 1).toString().padStart(2, '0')}-${String.fromCharCode(65 + Math.random() * 25)}${String.fromCharCode(65 + Math.random() * 25)}-${Math.floor(Math.random() * 9000 + 1000)}`,
                date: dateStr,
                timestamp: dateObj.getTime(),
                exitTime: `${Math.floor(Math.random() * 12 + 1)}:${Math.floor(Math.random() * 59).toString().padStart(2, '0')} PM`,
                duration: `${hours}h`,
                amount: calculateFee(hours, isEV, kwh),
                method: rand(['UPI', 'FASTag', 'Cash', 'Card']),
                status: rand(['Closed', 'Closed', 'Closed', 'Disputed', 'Refunded'])
            }
        });

        setActiveTickets(generatedActive);
        setHistoryLogs(generatedHistory);
    }, []);

    // Real-Time Dynamic Simulator
    useEffect(() => {
        const calculateFee = (decimalHours, isEV = false, kwh = 0) => {
            if (decimalHours <= PRICING.FREE_HOURS) return 0;
            const parkingFee = (decimalHours - PRICING.FREE_HOURS) * PRICING.CAR_HOURLY;
            const evFee = isEV ? (kwh * PRICING.EV_KWH_RATE) : 0;
            return parkingFee + evFee;
        };

        const getStatus = (hours) => {
            if (hours > 5) return 'Overstay';
            const r = Math.random();
            if (r > 0.95) return 'Payment Pending';
            if (r > 0.90) return 'Grace Period';
            return 'Active';
        };

        const interval = setInterval(() => {
            let exitedTickets = [];
            let newArrivedTicket = null;

            setActiveTickets(prevTickets => {
                // 1. Update Durations and Running Bills
                let updatedTickets = prevTickets.map(t => {
                    const diffMs = Date.now() - new Date(t.entryTime).getTime();
                    const minutes = Math.floor(diffMs / 60000);
                    const h = Math.floor(minutes / 60);
                    const m = minutes % 60;
                    const decimalHours = diffMs / 3600000;

                    return {
                        ...t,
                        durationInfo: `${h}h ${m}m`,
                        accrued: calculateFee(decimalHours, t.vehicleType === 'EV', t.kwh),
                        status: t.status === 'Active' ? getStatus(decimalHours) : t.status
                    };
                });

                // 2. Determine Exits
                const toClose = updatedTickets.filter(t => t.durationInfo !== '0h 0m' && Math.random() < 0.05);
                exitedTickets = toClose;
                
                // Remove closed tickets
                updatedTickets = updatedTickets.filter(t => !toClose.some(ct => ct.id === t.id));

                // DB INTEGRATION POINT:
                // When a ticket is 'closed', a POST request should be sent to:
                // /api/v1/admin/tickets/close
                // This will move the record from active_tickets to ticket_history table.

                // 3. Determine New Arrival
                if (Math.random() < 0.15) {
                    const names = ['Rahul K.', 'Priya S.', 'Vikram R.', 'Amit B.', 'Sneha J.', 'Kavyaa P.', 'Rohan D.', 'Anjali M.', 'Suresh T.', 'Deepak L.', 'Meera W.', 'Arjun K.', 'Pooja V.', 'Karan S.'];
                    const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
                    const vehicleType = rand(['Car', 'Bike', 'EV', 'Car']);
                    
                    // Robust Unique ID
                    const newId = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
                    
                    newArrivedTicket = {
                        id: newId,
                        name: rand(names),
                        plate: `MH-${Math.floor(Math.random() * 14 + 1).toString().padStart(2, '0')}-${String.fromCharCode(65 + Math.random() * 25)}${String.fromCharCode(65 + Math.random() * 25)}-${Math.floor(Math.random() * 9000 + 1000)}`,
                        vehicleType,
                        type: Math.random() > 0.6 ? 'Advance' : 'Walk-In',
                        status: 'Active',
                        entryTime: new Date().toISOString(),
                        durationInfo: `0h 0m`,
                        slot: `${['B1', 'B2', 'B3'][Math.floor(Math.random() * 3)]}-${String.fromCharCode(65 + Math.random() * 5)}${Math.floor(Math.random() * 20 + 1)}`,
                        accrued: 0,
                        kwh: vehicleType === 'EV' ? Math.floor(Math.random() * 30 + 10) : 0
                    };
                    updatedTickets = [newArrivedTicket, ...updatedTickets];
                }

                return updatedTickets;
            });

            // Handle side effects (Update History) outside the functional update
            if (exitedTickets.length > 0) {
                setHistoryLogs(prevLogs => {
                    const newLogs = exitedTickets.map(t => ({
                        id: t.id.replace('TKT', 'LOG'),
                        name: t.name,
                        plate: t.plate,
                        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                        exitTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        duration: t.durationInfo,
                        amount: t.accrued,
                        method: ['UPI', 'FASTag', 'Cash', 'Card'][Math.floor(Math.random() * 4)],
                        status: 'Closed'
                    }));

                    // Dedup by ID just in case
                    const combined = [...newLogs, ...prevLogs];
                    const unique = Array.from(new Map(combined.map(l => [l.id, l])).values());
                    return unique.slice(0, 500); // Limit persistence
                });
            }

        }, 5000);

        return () => clearInterval(interval);
    }, []);


    // Filter and Sort active tickets
    const sortedTickets = React.useMemo(() => {
        let sortableData = [...activeTickets];
        // filter by search
        if (searchTerm) {
            sortableData = sortableData.filter(t => 
                t.plate.toLowerCase().includes(searchTerm.toLowerCase()) || 
                t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                t.id.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // filter by status
        if (statusFilter !== 'All') {
            sortableData = sortableData.filter(t => t.status === statusFilter);
        }

        // filter by type
        if (typeFilter !== 'All') {
            sortableData = sortableData.filter(t => t.type === typeFilter);
        }

        // sort
        if (sortConfig !== null) {
            sortableData.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableData;
    }, [activeTickets, sortConfig, searchTerm, statusFilter, typeFilter]);

    const paginatedTickets = React.useMemo(() => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        return sortedTickets.slice(startIndex, startIndex + rowsPerPage);
    }, [sortedTickets, currentPage, rowsPerPage]);

    const handleSort = (key) => {
        let direction = 'descending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'descending') {
            direction = 'ascending';
        }
        setSortConfig({ key, direction });
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        // Force a small simulation step
        setTimeout(() => {
            setIsRefreshing(false);
            // Simulate a new entry potentially
            if (Math.random() > 0.5) {
                const names = ['Rahul K.', 'Priya S.', 'Vikram R.', 'Amit B.', 'Sneha J.', 'Kavyaa P.', 'Rohan D.', 'Anjali M.', 'Suresh T.', 'Deepak L.', 'Meera W.', 'Arjun K.', 'Pooja V.', 'Karan S.'];
                const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
                const vehicleType = rand(['Car', 'Bike', 'EV', 'Car']);
                const newId = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
                const newArrivedTicket = {
                    id: newId,
                    name: rand(names),
                    plate: `MH-${Math.floor(Math.random() * 14 + 1).toString().padStart(2, '0')}-${String.fromCharCode(65 + Math.random() * 25)}${String.fromCharCode(65 + Math.random() * 25)}-${Math.floor(Math.random() * 9000 + 1000)}`,
                    vehicleType,
                    type: Math.random() > 0.6 ? 'Advance' : 'Walk-In',
                    status: 'Active',
                    entryTime: new Date().toISOString(),
                    durationInfo: `0h 0m`,
                    slot: `${['B1', 'B2', 'B3'][Math.floor(Math.random() * 3)]}-${String.fromCharCode(65 + Math.random() * 5)}${Math.floor(Math.random() * 20 + 1)}`,
                    accrued: 0,
                    kwh: vehicleType === 'EV' ? Math.floor(Math.random() * 30 + 10) : 0
                };
                setActiveTickets(prev => [newArrivedTicket, ...prev]);
            }
        }, 1000);
    };

    const totalDailyRevenue = formatCurrency(historyLogs.reduce((acc, curr) => acc + curr.amount, 0));

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Active': return { bg: 'rgba(0, 230, 118, 0.1)', color: '#00E676', border: '1px solid transparent' };
            case 'Overstay': return { bg: 'rgba(255, 82, 82, 0.15)', color: '#FF5252', border: '1px solid rgba(255, 82, 82, 0.4)' };
            case 'Payment Pending': return { bg: 'rgba(255, 193, 7, 0.15)', color: '#FFC107', border: '1px solid rgba(255, 193, 7, 0.4)' };
            case 'Grace Period': return { bg: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.4)' };
            case 'Closed': return { bg: 'rgba(0, 230, 118, 0.1)', color: '#00E676', border: '1px solid transparent' };
            case 'Disputed': return { bg: 'rgba(255, 152, 0, 0.15)', color: '#FF9800', border: '1px solid rgba(255, 152, 0, 0.4)' };
            case 'Refunded': return { bg: 'rgba(156, 39, 176, 0.15)', color: '#ce93d8', border: '1px solid rgba(156, 39, 176, 0.4)' };
            default: return { bg: '#333', color: '#fff', border: '1px solid transparent' };
        }
    };

    const getTypeStyle = (type) => {
        switch (type) {
            case 'Advance': return { bg: 'rgba(33, 150, 243, 0.15)', color: '#64b5f6', border: '1px solid rgba(33, 150, 243, 0.3)' };
            case 'Valet': return { bg: 'rgba(156, 39, 176, 0.15)', color: '#ba68c8', border: '1px solid rgba(156, 39, 176, 0.3)' };
            case 'Walk-In': 
            default: return { bg: 'rgba(158, 158, 158, 0.15)', color: '#9e9e9e', border: '1px solid rgba(158, 158, 158, 0.3)' };
        }
    };

    const getMethodStyle = (method) => {
        switch (method) {
            case 'FASTag': return { color: '#ffc107', bg: 'rgba(255, 193, 7, 0.1)' };
            case 'UPI': return { color: '#9c27b0', bg: 'rgba(156, 39, 176, 0.1)' };
            case 'Wallet': return { color: '#2196f3', bg: 'rgba(33, 150, 243, 0.1)' };
            default: return { color: '#888', bg: 'rgba(255, 255, 255, 0.05)' };
        }
    };

    const getVehicleIcon = (type) => {
        switch (type) {
            case 'Car': return <Car size={14} color="#a0a0a0" />;
            case 'Bike': return <Bike size={14} color="#a0a0a0" />;
            case 'EV': return <Zap size={14} color="#ffeb3b" />;
            default: return <Car size={14} color="#a0a0a0" />;
        }
    };

    const formatEntryTime = (isoString) => {
        const d = new Date(isoString);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Sort Indicator Helper
    const SortIcon = ({ columnKey }) => {
        const sortableColumns = ['id', 'name', 'slot', 'entryTime', 'accrued', 'status', 'date', 'amount'];
        if (!sortableColumns.includes(columnKey)) return null;
        if (sortConfig?.key !== columnKey) return <ArrowDown size={14} color="#444" />;
        return sortConfig.direction === 'ascending' ? <ArrowUp size={14} color="#64b5f6" /> : <ArrowDown size={14} color="#64b5f6" />;
    };

    // Copy element helper
    const CopyText = ({ text, bold = false }) => (
        <span
            onClick={(e) => handleCopy(e, text)}
            className="group"
            style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: bold ? 'bold' : 'normal',
                fontFamily: bold ? 'inherit' : 'monospace',
                position: 'relative'
            }}
            onMouseEnter={(e) => {
                const icon = e.currentTarget.querySelector('.copy-icon');
                if (icon) icon.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
                const icon = e.currentTarget.querySelector('.copy-icon');
                if (icon) icon.style.opacity = '0';
            }}
        >
            <span style={{ fontSize: '0.9rem' }}>{text}</span>
            {copiedText === text ?
                <CheckCircle size={14} color="#00E676" /> :
                <Copy size={14} color="#64b5f6" className="copy-icon" style={{ opacity: 0, transition: 'opacity 0.2s' }} />
            }
        </span>
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Ticket Management</h1>
                    <p style={{ color: '#888' }}>manage reservations, validations & history</p>
                </div>
                <div style={{ display: 'flex', gap: '8px', padding: '6px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <button onClick={() => setActiveTab('active')} style={{
                        background: activeTab === 'active' ? '#fff' : 'transparent',
                        color: activeTab === 'active' ? '#000' : '#888',
                        padding: '10px 24px',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: 'none'
                    }}>
                        Active ({activeTickets.length})
                    </button>
                    <button onClick={() => setActiveTab('history')} style={{
                        background: activeTab === 'history' ? '#fff' : 'transparent',
                        color: activeTab === 'history' ? '#000' : '#888',
                        padding: '10px 24px',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        border: 'none'
                    }}>
                        History ({historyLogs.length})
                    </button>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="glass-card" style={{ padding: '15px', display: 'flex', gap: '15px', marginBottom: '20px', alignItems: 'center', position: 'relative', zIndex: 110, overflow: 'visible' }}>
                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '0 15px', borderRadius: '8px', maxWidth: '400px', flex: 1, border: '1px solid #333' }}>
                    <Search size={18} color="#666" />
                    <input
                        type="text"
                        placeholder="Search Ticket, Plate..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ background: 'transparent', border: 'none', padding: '12px', color: '#fff', width: '100%', outline: 'none', fontSize: '0.9rem' }}
                    />
                </div>
                
                {activeTab === 'history' && (
                    <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid #333' }}>
                        {['Today', 'Week', 'Month'].map(range => (
                            <button
                                key={range}
                                onClick={() => setHistoryDateFilter(range)}
                                style={{
                                    padding: '10px 15px',
                                    background: historyDateFilter === range ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    color: historyDateFilter === range ? '#fff' : '#888',
                                    border: 'none',
                                    fontSize: '0.85rem',
                                    fontWeight: historyDateFilter === range ? 'bold' : 'normal',
                                    cursor: 'pointer',
                                    borderRadius: '8px'
                                }}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                )}

                <div style={{ position: 'relative' }}>
                    <button 
                        className="glass-btn" 
                        onClick={() => setShowFilters(!showFilters)}
                        style={{ 
                            padding: '12px 15px', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            background: showFilters ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.05)', 
                            borderRadius: '8px', 
                            color: showFilters ? '#64b5f6' : '#ccc', 
                            transition: 'background 0.2s',
                            border: showFilters ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent'
                        }}
                    >
                        <Filter size={18} /> Filter
                        {(statusFilter !== 'All' || typeFilter !== 'All') && <span style={{ width: '8px', height: '8px', background: '#64b5f6', borderRadius: '50%' }}></span>}
                    </button>

                    {showFilters && (
                        <div className="glass-card animate-slide-down" style={{ position: 'absolute', top: '100%', left: 0, marginTop: '10px', zIndex: 200, padding: '20px', width: '280px', background: '#0a0a0a', border: '1px solid #444', boxShadow: '0 20px 50px rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)' }}>
                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '8px', textTransform: 'uppercase' }}>Ticket Status</div>
                                <select 
                                    value={statusFilter} 
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#fff', padding: '8px', borderRadius: '4px', width: '100%', outline: 'none' }}
                                >
                                    <option value="All">All Statuses</option>
                                    <option value="Active">Active</option>
                                    <option value="Overstay">Overstay</option>
                                    <option value="Payment Pending">Pending</option>
                                    <option value="Grace Period">Grace Period</option>
                                </select>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '8px', textTransform: 'uppercase' }}>Type</div>
                                <select 
                                    value={typeFilter} 
                                    onChange={(e) => setTypeFilter(e.target.value)}
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#fff', padding: '8px', borderRadius: '4px', width: '100%', outline: 'none' }}
                                >
                                    <option value="All">All Types</option>
                                    <option value="Advance">Advance</option>
                                    <option value="Walk-In">Walk-In</option>
                                    <option value="Valet">Valet</option>
                                </select>
                            </div>
                            <button 
                                onClick={() => { setStatusFilter('All'); setTypeFilter('All'); setShowFilters(false); }}
                                style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '4px', color: '#888', cursor: 'pointer', fontSize: '0.85rem' }}
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>

                <button 
                    className="glass-btn" 
                    onClick={handleRefresh}
                    style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#ccc', transition: 'background 0.2s' }} 
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} 
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >
                    <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} /> Refresh
                </button>
                <button className="glass-btn" style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#64b5f6', border: '1px solid rgba(59, 130, 246, 0.3)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                    <FileOutput size={18} /> Export CSV
                </button>
            </div>

            {/* Content Area */}
            <div className="glass-card" style={{ flex: 1, minHeight: '750px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

                {/* ACTIVE TICKETS VIEW */}
                {activeTab === 'active' && (
                    <div className="custom-scroll" style={{ overflowY: 'auto', flex: 1 }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ background: '#0a0a0a', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                <tr>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => handleSort('id')}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>TICKET ID <SortIcon columnKey="id" /></div>
                                    </th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => handleSort('name')}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>NAME / PLATE <SortIcon columnKey="name" /></div>
                                    </th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>TYPE</th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => handleSort('slot')}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>SLOT <SortIcon columnKey="slot" /></div>
                                    </th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => handleSort('entryTime')}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: sortConfig?.key === 'entryTime' ? '#fff' : '#888' }}>ENTRY / DURATION <SortIcon columnKey="entryTime" /></div>
                                    </th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => handleSort('accrued')}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: sortConfig?.key === 'accrued' ? '#fff' : '#888' }}>CURRENT BILL <SortIcon columnKey="accrued" /></div>
                                    </th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem', cursor: 'pointer' }} onClick={() => handleSort('status')}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>STATUS <SortIcon columnKey="status" /></div>
                                    </th>
                                    <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedTickets.map((ticket) => {
                                    const statusStyle = getStatusStyle(ticket.status);
                                    const typeStyle = getTypeStyle(ticket.type);
                                    const isHighBill = ticket.accrued > 500;

                                    return (
                                        <tr
                                            key={ticket.id}
                                            onClick={() => setSelectedTicket(ticket)}
                                            style={{
                                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                                cursor: 'pointer',
                                                background: selectedTicket?.id === ticket.id ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
                                                transition: 'background 0.2s'
                                            }}
                                            onMouseEnter={(e) => { if (selectedTicket?.id !== ticket.id) e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
                                            onMouseLeave={(e) => { if (selectedTicket?.id !== ticket.id) e.currentTarget.style.background = 'transparent' }}
                                        >
                                            <td style={{ padding: '15px' }}>
                                                <CopyText text={ticket.id} bold={true} />
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ fontWeight: '500' }}>{ticket.name}</div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>
                                                    {getVehicleIcon(ticket.vehicleType)}
                                                    <CopyText text={ticket.plate} />
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <span style={{ 
                                                    padding: '4px 10px', 
                                                    borderRadius: '6px', 
                                                    background: typeStyle.bg, 
                                                    color: typeStyle.color, 
                                                    border: typeStyle.border,
                                                    fontSize: '0.75rem',
                                                    fontWeight: '700'
                                                }}>
                                                    {ticket.type}
                                                </span>
                                            </td>
                                            <td style={{ padding: '15px', color: '#ccc' }}>{ticket.slot}</td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ fontSize: '0.9rem' }}>{formatEntryTime(ticket.entryTime)}</div>
                                                <div style={{ fontSize: '0.75rem', color: '#888' }}>{ticket.durationInfo !== '--' ? `Running: ${ticket.durationInfo}` : 'Not Checked In'}</div>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{
                                                    fontSize: '1rem',
                                                    fontWeight: 'bold',
                                                    color: '#fff',
                                                    fontFamily: "'Space Mono', monospace",
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px'
                                                }}>
                                                    {formatCurrency(ticket.accrued)}
                                                    {ticket.status === 'Overstay' && <AlertTriangle size={16} color="#FF5252" className="animate-pulse" />}
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <span style={{ padding: '4px 10px', borderRadius: '12px', background: statusStyle.bg, color: statusStyle.color, border: statusStyle.border, fontWeight: '600', fontSize: '0.8rem' }}>
                                                    {ticket.status}
                                                </span>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button title="View Full Details" onClick={(e) => { e.stopPropagation(); setSelectedTicket(ticket); }} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', cursor: 'pointer', color: '#ccc', padding: '6px', borderRadius: '6px' }}><FileText size={16} /></button>
                                                    {(ticket.status === 'Active' || ticket.status === 'Overstay' || ticket.status === 'Payment Pending') && (
                                                        <button title="Force Process Payment" onClick={(e) => { e.stopPropagation(); }} style={{ background: 'rgba(0, 230, 118, 0.1)', border: 'none', cursor: 'pointer', color: '#00E676', padding: '6px', borderRadius: '6px' }}><CreditCard size={16} /></button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                        
                        {/* Pagination Footer */}
                        <div style={{ padding: '15px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.1)' }}>
                            <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                Showing <span style={{ color: '#fff' }}>{Math.min(sortedTickets.length, (currentPage - 1) * rowsPerPage + 1)}</span> to <span style={{ color: '#fff' }}>{Math.min(sortedTickets.length, currentPage * rowsPerPage)}</span> of <span style={{ color: '#fff' }}>{sortedTickets.length}</span> tickets
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button 
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(prev => prev - 1)}
                                    style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '6px', color: currentPage === 1 ? '#444' : '#ccc', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontSize: '0.85rem' }}
                                >Previous</button>
                                <button 
                                    disabled={currentPage * rowsPerPage >= sortedTickets.length}
                                    onClick={() => setCurrentPage(prev => prev + 1)}
                                    style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '6px', color: currentPage * rowsPerPage >= sortedTickets.length ? '#444' : '#ccc', cursor: currentPage * rowsPerPage >= sortedTickets.length ? 'not-allowed' : 'pointer', fontSize: '0.85rem' }}
                                >Next</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* HISTORY VIEW (Simplistic) */}
                {activeTab === 'history' && (
                    <div className="custom-scroll" style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column' }}>

                        <div style={{ padding: '24px', background: 'linear-gradient(135deg, #00c853 0%, #00e676 100%)', borderBottom: '1px solid rgba(0, 230, 118, 0.2)', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Amount (Today)</h3>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Aggregated from {historyLogs.length} closed transactions</p>
                            </div>
                            <div style={{ fontSize: '2.4rem', fontWeight: 'bold', color: '#fff', textShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                                {totalDailyRevenue}
                            </div>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead style={{ background: '#0a0a0a', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                    <tr>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>TICKET ID</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>NAME / PLATE</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>DATE / EXIT</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>DURATION</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>AMOUNT</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>STATUS</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>METHOD</th>
                                        <th style={{ padding: '15px', color: '#888', fontWeight: '500', fontSize: '0.9rem' }}>ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {historyLogs
                                        .filter(t => {
                                            const matchesSearch = t.plate.toLowerCase().includes(searchTerm.toLowerCase()) || t.name.toLowerCase().includes(searchTerm.toLowerCase());
                                            if (!matchesSearch) return false;

                                            const now = new Date();
                                            const itemDate = new Date(t.timestamp);
                                            const diffDays = (now - itemDate) / (1000 * 60 * 60 * 24);

                                            if (historyDateFilter === 'Today') return diffDays < 1;
                                            if (historyDateFilter === 'Week') return diffDays < 7;
                                            if (historyDateFilter === 'Month') return diffDays < 30;
                                            return true;
                                        })
                                        .map((log) => {
                                            const statusStyle = getStatusStyle(log.status);
                                            const methodStyle = getMethodStyle(log.method);
                                            return (
                                                <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', opacity: 0.8, transition: 'opacity 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}>
                                                    <td style={{ padding: '15px', fontFamily: 'monospace', color: '#ccc' }}>{log.id}</td>
                                                    <td style={{ padding: '15px' }}>
                                                        <div style={{ fontWeight: '500' }}>{log.name}</div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>
                                                            {getVehicleIcon('Car')}
                                                            <span style={{ fontFamily: 'monospace' }}>{log.plate}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '15px' }}>
                                                        <div style={{ fontSize: '0.9rem' }}>{log.date}</div>
                                                        <div style={{ fontSize: '0.75rem', color: '#666' }}>{log.exitTime}</div>
                                                    </td>
                                                    <td style={{ padding: '15px', color: '#aaa', fontSize: '0.9rem' }}>{log.duration}</td>
                                                    <td style={{ padding: '15px', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(log.amount)}</td>
                                                    <td style={{ padding: '15px' }}>
                                                        <span style={{ padding: '4px 8px', borderRadius: '12px', background: statusStyle.bg, color: statusStyle.color, border: statusStyle.border, fontWeight: '600', fontSize: '0.75rem' }}>
                                                            {log.status}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '15px' }}>
                                                        <span style={{ 
                                                            color: methodStyle.color, 
                                                            background: methodStyle.bg, 
                                                            padding: '4px 10px', 
                                                            borderRadius: '6px', 
                                                            fontSize: '0.75rem', 
                                                            fontWeight: 'bold',
                                                            border: `1px solid ${methodStyle.color}44`
                                                        }}>
                                                            {log.method}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '15px' }}>
                                                        <div style={{ display: 'flex', gap: '8px' }}>
                                                            <button title="Download Receipt" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#64b5f6', cursor: 'pointer', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center' }}>
                                                                <Download size={16} />
                                                            </button>
                                                            <button title="Email Receipt" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', cursor: 'pointer', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center' }}>
                                                                <FileText size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* RIGHT SIDE DETAILS DRAWER */}
            {selectedTicket && (
                <>
                    {/* Backdrop */}
                    <div
                        className="animate-fade-in"
                        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)', zIndex: 100 }}
                        onClick={() => setSelectedTicket(null)}
                    ></div>

                    {/* Drawer Content */}
                    <div
                        className="animate-slide-in-right glass-card"
                        style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '400px',
                            background: 'rgba(15, 15, 15, 0.95)',
                            borderLeft: '1px solid rgba(255,255,255,0.1)',
                            zIndex: 101,
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
                        }}
                    >
                        {/* Drawer Header */}
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>Ticket Details</h2>
                            <button onClick={() => setSelectedTicket(null)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }}><XCircle size={24} /></button>
                        </div>

                        {/* Drawer Scrollable Content */}
                        <div className="custom-scroll" style={{ padding: '20px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            {/* Identity block */}
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>Ticket ID: <span style={{ color: '#fff' }}>{selectedTicket.id}</span></div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 10px 0', color: '#fff' }}>{selectedTicket.name}</h3>

                                {/* Status badge */}
                                {(() => {
                                    const st = getStatusStyle(selectedTicket.status);
                                    return (
                                        <span style={{ padding: '4px 10px', borderRadius: '12px', background: st.bg, color: st.color, border: st.border, fontWeight: '600', fontSize: '0.8rem' }}>
                                            {selectedTicket.status}
                                        </span>
                                    );
                                })()}
                            </div>

                            {/* ANPR Photo Mock */}
                            <div style={{
                                height: '180px',
                                background: '#000',
                                borderRadius: '12px',
                                position: 'relative',
                                overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <div style={{ position: 'absolute', inset: 0, opacity: 0.3, background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)' }}></div>
                                <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.8)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', color: '#00E676', fontFamily: 'monospace' }}>
                                    CAM: GATE_01_ANPR
                                </div>
                                <div style={{
                                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                                    background: '#fff', color: '#000', padding: '10px 20px', borderRadius: '6px',
                                    fontWeight: 'bold', fontSize: '1.2rem', fontFamily: 'monospace',
                                    border: '2px solid #000', outline: '2px solid #fff'
                                }}>
                                    {selectedTicket.plate}
                                </div>
                                <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '0.7rem', color: '#888' }}>
                                    Confidence: 98.4%
                                </div>
                            </div>

                            {/* Vehicle Details */}
                            <div className="glass-card" style={{ padding: '15px' }}>
                                <h4 style={{ fontSize: '0.9rem', color: '#888', margin: '0 0 10px 0' }}>Park Details</h4>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Vehicle Type:</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                        {getVehicleIcon(selectedTicket.vehicleType)} {selectedTicket.vehicleType}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Entry Time:</span>
                                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{formatEntryTime(selectedTicket.entryTime)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Slot ID:</span>
                                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{selectedTicket.slot}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Duration:</span>
                                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{selectedTicket.durationInfo}</span>
                                </div>
                            </div>

                            {/* Billing Breakdown */}
                            <div className="glass-card" style={{ padding: '15px' }}>
                                <h4 style={{ fontSize: '0.9rem', color: '#888', margin: '0 0 10px 0' }}>Billing Breakdown</h4>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Base Parking Fee:</span>
                                    <span style={{ color: '#fff', fontSize: '0.9rem' }}>{formatCurrency(selectedTicket.accrued - (selectedTicket.vehicleType === 'EV' ? selectedTicket.kwh * PRICING.EV_KWH_RATE : 0))}</span>
                                </div>
                                {selectedTicket.vehicleType === 'EV' && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ color: '#aaa', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}><BatteryCharging size={14} color="#f59e0b" /> EV Charging ({selectedTicket.kwh} kWh):</span>
                                        <span style={{ color: '#fff', fontSize: '0.9rem' }}>{formatCurrency(selectedTicket.kwh * PRICING.EV_KWH_RATE)}</span>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                    <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Taxes (18% GST):</span>
                                    <span style={{ color: '#fff', fontSize: '0.9rem' }}>{formatCurrency(selectedTicket.accrued * 0.18)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                    <span style={{ color: '#fff', fontWeight: 'bold' }}>Total Accrued:</span>
                                    <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '1.2rem', fontFamily: "'Space Mono', monospace" }}>{formatCurrency(selectedTicket.accrued * 1.18)}</span>
                                </div>
                            </div>

                        </div>

                        {/* Drawer Actions Footer */}
                        <div style={{ padding: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <button style={{
                                width: '100%',
                                padding: '12px',
                                background: 'linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%)',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '8px',
                                boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
                            }}>
                                <CreditCard size={18} /> Request Immediate Payment
                            </button>
                            <button style={{
                                width: '100%',
                                padding: '12px',
                                background: 'rgba(255, 82, 82, 0.1)',
                                border: '1px solid rgba(255, 82, 82, 0.3)',
                                color: '#FF5252',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.2s'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 82, 82, 0.2)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 82, 82, 0.1)'}
                            >
                                <AlertTriangle size={18} /> Force Open Exit Gate
                            </button>
                        </div>
                    </div>
                </>
            )}

        </div>
    );
};

export default TicketManagement;
