import React, { useState } from 'react';
import { Zap, Droplets, Car, BarChart3, Wrench, Battery, Clock, AlertTriangle, UserPlus, Power, Check } from 'lucide-react';
import { FLOORS, WASH_AREAS } from '../../../config/constants';
import ValetHub from './ValetHub';
import Financials from '../management/Financials';
import Maintenance from './Maintenance';
import { useAdmin } from '../../../context/ADMIN/AdminContext'; // Synced Store
import { useOperations } from '../../../context/EMPLOYEE/OPERATIONS/OperationsContext';

// DATABASE INTEGRATION SCHEMA:
// @table service_orders (id, vehicle_plate, service_type, status, timestamp)
// @table ev_stations (id, power_draw, status, last_maintenance)

const ServiceHub = () => {
    const [activeTab, setActiveTab] = useState('ev');

    // SYNC STATE WITH LIVE STORE
    const { data, actions } = useAdmin();
    const { washQueue: opsWashQueue, evChargers, updateServiceStatus, isLoading } = useOperations();

    const chargers = evChargers || data.chargers; // Use global list
    const washQueue = opsWashQueue || data.washQueue; // Use global list
    const queue = data.smartQueue; // Use global smart queue

    // Queue Input State
    const [isAdding, setIsAdding] = useState(false);
    const [newItem, setNewItem] = useState({ name: '', car: '', waitTime: '', timeUnit: 'min' });

    const handleAddQueue = () => {
        if (!newItem.name || !newItem.car) return;
        actions.joinSmartQueue(newItem);
        setNewItem({ name: '', car: '', waitTime: '', timeUnit: 'min' });
        setIsAdding(false);
    };

    const tabs = [
        { id: 'ev', label: 'EV Command', icon: <Zap size={18} /> },
        { id: 'wash', label: 'Wash & Detail', icon: <Droplets size={18} /> },
        { id: 'valet', label: 'Valet Hub', icon: <Car size={18} /> },
        { id: 'finance', label: 'Financials', icon: <BarChart3 size={18} /> },
        { id: 'maint', label: 'Maintenance', icon: <Wrench size={18} /> },
    ];

    // Computed Stats (Derived from Global Data)
    const activeSessions = chargers.filter(c => c.status === 'charging').length;
    const totalPower = chargers.reduce((acc, curr) => acc + (parseFloat(curr.power) || 0), 0).toFixed(0);
    const idleCount = chargers.filter(c => c.status === 'idle').length;
    const faultyCount = chargers.filter(c => c.status === 'faulty').length;

    const getStatusColor = (status) => {
        switch (status) {
            case 'charging': return '#00E676'; // Bright Green
            case 'idle': return '#FFC107'; // Amber
            case 'faulty': return '#FF5252'; // Red
            default: return '#2979FF'; // Blue (Available/Preparing)
        }
    };

    const getTierColor = (tier) => {
        switch (tier) {
            case 'Ceramic Coating': return 'linear-gradient(45deg, #ffd700, #b8860b)'; // Gold
            case 'Interior Deep Clean': return 'linear-gradient(45deg, #2196f3, #00bcd4)'; // Blue
            default: return 'linear-gradient(45deg, #9e9e9e, #616161)'; // Grey
        }
    };

    const getStaffColor = (name) => {
        const colors = ['#FF5252', '#FFC107', '#4caf50', '#2196f3', '#9c27b0', '#ff9800'];
        const charCode = name.charCodeAt(0);
        return colors[charCode % colors.length];
    };

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

            {/* HEADER & TABS */}
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Service Hub</h1>
                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '10px 20px',
                                borderRadius: '8px',
                                borderBottom: activeTab === tab.id ? '2px solid #00E676' : '2px solid transparent',
                                background: activeTab === tab.id ? 'rgba(0, 230, 118, 0.05)' : 'var(--glass-bg)',
                                color: activeTab === tab.id ? '#00E676' : 'var(--text-secondary)',
                                fontWeight: '600',
                                transition: 'all 0.3s',
                                border: 'none',
                                borderTopLeftRadius: '8px',
                                borderTopRightRadius: '8px'
                            }}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </header>

            {/* BODY CONTENT */}
            <div style={{ flex: 1, display: 'flex', gap: '20px', overflowY: 'auto', paddingRight: '5px' }}>

                {activeTab === 'ev' && (
                    <>
                        {/* MAIN GRID: EV CHARGERS */}
                        <div style={{ flex: 3, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                            {/* Quick Stats */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '20px' }}>
                                <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ padding: '10px', background: 'rgba(0, 230, 118, 0.15)', borderRadius: '8px', color: '#00E676' }}><Power size={20} /></div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{totalPower} kW</h3>
                                        <p style={{ color: '#888', fontSize: '0.75rem' }}>Total Load <span style={{ opacity: 0.6 }}>(of 1500 kW max)</span></p>
                                    </div>
                                </div>
                                <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ padding: '10px', background: 'rgba(41, 121, 255, 0.15)', borderRadius: '8px', color: '#2979FF' }}><Zap size={20} /></div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{activeSessions}/60</h3>
                                        <p style={{ color: '#888', fontSize: '0.8rem' }}>Active Sessions</p>
                                    </div>
                                </div>
                                <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ padding: '10px', background: 'rgba(255, 193, 7, 0.15)', borderRadius: '8px', color: '#FFC107' }}><AlertTriangle size={20} /></div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{idleCount}</h3>
                                        <p style={{ color: '#888', fontSize: '0.8rem' }}>Idle Penalties</p>
                                    </div>
                                </div>
                                <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px', border: faultyCount > 0 ? '1px solid rgba(255, 82, 82, 0.3)' : 'none' }}>
                                    <div style={{ 
                                        padding: '10px', 
                                        background: faultyCount === 0 ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255, 82, 82, 0.15)', 
                                        borderRadius: '8px', 
                                        color: faultyCount === 0 ? '#00E676' : '#FF5252' 
                                    }}>
                                        {faultyCount === 0 ? <Check size={20} /> : <Wrench size={20} />}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{faultyCount === 0 ? 'All Clear' : faultyCount}</h3>
                                        <p style={{ color: '#888', fontSize: '0.8rem' }}>{faultyCount === 0 ? 'No Faulty Units' : 'Faulty Units'}</p>
                                    </div>
                                    {faultyCount === 0 && <span style={{ marginLeft: 'auto', color: '#00E676' }}>✓</span>}
                                </div>
                            </div>

                            {/* Grid Scroll Area */}
                            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '5px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '15px' }}>
                                    {chargers.map(charger => {
                                        const isHighBatteryIdle = charger.status === 'idle' && charger.battery > 80;
                                        return (
                                            <div key={charger.id} className="glass-card" style={{
                                                padding: '15px',
                                                position: 'relative',
                                                borderTop: `3px solid ${getStatusColor(charger.status)}`,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '8px',
                                                opacity: charger.status === 'idle' ? 0.8 : 1
                                            }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{charger.id}</span>
                                                    <span style={{
                                                        fontSize: '0.65rem',
                                                        padding: '2px 6px',
                                                        borderRadius: '4px',
                                                        background: `${getStatusColor(charger.status)}22`, 
                                                        color: getStatusColor(charger.status),
                                                        textTransform: 'uppercase',
                                                        fontWeight: '700'
                                                    }}>
                                                        {charger.status}
                                                    </span>
                                                </div>

                                                {/* Hidden Floor/Zone labels if uniform (mocked logic) */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                                    {isHighBatteryIdle ? (
                                                        <span style={{ color: '#FFC107', fontSize: '0.7rem', fontWeight: 'bold' }}>Limit Reached</span>
                                                    ) : (
                                                        <span style={{ opacity: 0.6 }}>Floor {Math.floor(parseInt(charger.id.split('-')[1] || 0) / 20)} · Zone A</span>
                                                    )}
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ccc', marginTop: '5px' }}>
                                                    <Battery size={16} color={charger.battery > 20 ? '#00E676' : '#FF5252'} />
                                                    <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{charger.battery}%</span>
                                                    {charger.status === 'charging' && <span className="animate-pulse" style={{ color: '#00E676', marginLeft: 'auto', fontSize: '0.8rem', fontWeight: 'bold' }}>⚡ {charger.power} kW</span>}
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                                    {charger.status !== 'idle' ? (
                                                        <>
                                                            <Clock size={14} color="#888" />
                                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{charger.time === '00:00' ? '—' : charger.time}</span>
                                                        </>
                                                    ) : (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FFC107', fontSize: '0.75rem', fontWeight: '600' }}>
                                                            <AlertTriangle size={12} />
                                                            <span>{isHighBatteryIdle ? "Session End" : "Idle too long"}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* SIDEBAR: SMART QUEUE */}
                        <div className="glass-card" style={{ flex: 1, maxWidth: '300px', display: 'flex', flexDirection: 'column', padding: '20px', overflow: 'hidden' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ fontWeight: 'bold' }}>Smart Queue</h3>
                                <span style={{ background: '#FFC107', color: '#000', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>{queue.length} Waiting</span>
                            </div>

                            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {queue.map(q => (
                                    <div key={q.id} style={{
                                        padding: '12px',
                                        borderRadius: '8px',
                                        background: q.status === 'completed' ? 'rgba(255,255,255,0.02)' : 'var(--sidebar-active-bg)',
                                        borderLeft: `3px solid ${q.status === 'completed' ? '#444' : '#00E676'}`,
                                        opacity: q.status === 'completed' ? 0.5 : 1,
                                        transition: '0.3s'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                            <span style={{ fontWeight: '600', textDecoration: q.status === 'completed' ? 'line-through' : 'none' }}>{q.name}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#aaa' }}>{q.waitTime}</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '0.85rem', color: '#888' }}>{q.car}</span>
                                            {q.status === 'completed' ? (
                                                <button
                                                    onClick={() => actions.completeSmartQueue(q.id)}
                                                    style={{ background: 'transparent', border: 'none', color: '#FF5252', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}
                                                >
                                                    Remove
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => actions.updateQueueStatus ? actions.updateQueueStatus(q.id, 'completed') : actions.completeSmartQueue(q.id)}
                                                    style={{ background: 'transparent', border: '1px solid currentColor', color: '#00E676', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: '0.2s' }}
                                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.1)'}
                                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                                >
                                                    Complete
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {queue.length === 0 && <div style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Queue is empty</div>}

                                {isAdding ? (
                                    <div style={{
                                        marginTop: '10px',
                                        marginBottom: '10px',
                                        padding: '12px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '8px',
                                        border: '1px solid var(--glass-border)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px'
                                    }}>
                                        <input
                                            type="text"
                                            placeholder="Guest Name"
                                            value={newItem.name}
                                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                            style={{
                                                background: 'rgba(255,255,255,0.1)',
                                                border: 'none',
                                                borderRadius: '4px',
                                                padding: '8px',
                                                color: '#fff',
                                                fontSize: '0.9rem'
                                            }}
                                            autoFocus
                                        />
                                        <input
                                            type="text"
                                            placeholder="Car Model"
                                            value={newItem.car}
                                            onChange={(e) => setNewItem({ ...newItem, car: e.target.value })}
                                            style={{
                                                background: 'rgba(255,255,255,0.1)',
                                                border: 'none',
                                                borderRadius: '4px',
                                                padding: '8px',
                                                color: '#fff',
                                                fontSize: '0.9rem'
                                            }}
                                        />
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <input
                                                type="number"
                                                placeholder="Wait Time"
                                                value={newItem.waitTime}
                                                onChange={(e) => setNewItem({ ...newItem, waitTime: e.target.value })}
                                                style={{
                                                    background: 'rgba(255,255,255,0.1)',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    padding: '8px',
                                                    color: '#fff',
                                                    fontSize: '0.9rem',
                                                    flex: 2
                                                }}
                                            />
                                            <select
                                                value={newItem.timeUnit}
                                                onChange={(e) => setNewItem({ ...newItem, timeUnit: e.target.value })}
                                                style={{
                                                    background: 'rgba(255,255,255,0.1)',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    padding: '8px',
                                                    color: '#fff',
                                                    fontSize: '0.9rem',
                                                    flex: 1,
                                                    outline: 'none',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                <option value="min" style={{ color: '#000' }}>min</option>
                                                <option value="hr" style={{ color: '#000' }}>hr</option>
                                            </select>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                                            <button
                                                onClick={handleAddQueue}
                                                style={{ flex: 1, background: '#00E676', border: 'none', borderRadius: '4px', padding: '6px', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}
                                            >
                                                Add
                                            </button>
                                            <button
                                                onClick={() => setIsAdding(false)}
                                                style={{ flex: 1, background: '#FF5252', border: 'none', borderRadius: '4px', padding: '6px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <button style={{
                                        marginTop: '10px',
                                        marginBottom: '10px',
                                        width: '100%',
                                        padding: '12px',
                                        background: '#00E676',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#000',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px',
                                        cursor: 'pointer',
                                        fontWeight: 'bold',
                                        flexShrink: 0
                                    }}
                                        onClick={() => setIsAdding(true)}
                                    >
                                        <UserPlus size={18} />
                                        Join Queue
                                    </button>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {/* WASH & DETAIL TAB */}
                {activeTab === 'wash' && (
                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        {/* WASH SUMMARY STATS */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
                            <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ padding: '10px', background: 'rgba(33, 150, 243, 0.15)', borderRadius: '8px', color: '#2196f3' }}><Droplets size={20} /></div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{washQueue.length}</h3>
                                    <p style={{ color: '#888', fontSize: '0.75rem' }}>Total Today</p>
                                </div>
                            </div>
                            <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ padding: '10px', background: 'rgba(76, 175, 80, 0.15)', borderRadius: '8px', color: '#4caf50' }}><Clock size={20} /></div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>24m</h3>
                                    <p style={{ color: '#888', fontSize: '0.75rem' }}>Avg Wash Time</p>
                                </div>
                            </div>
                            <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ padding: '10px', background: 'rgba(255, 193, 7, 0.15)', borderRadius: '8px', color: '#FFC107' }}><BarChart3 size={20} /></div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>₹12,450</h3>
                                    <p style={{ color: '#888', fontSize: '0.75rem' }}>Wash Revenue</p>
                                </div>
                            </div>
                            <div className="glass-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ padding: '10px', background: 'rgba(156, 39, 176, 0.15)', borderRadius: '8px', color: '#9c27b0' }}><Zap size={20} /></div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>88%</h3>
                                    <p style={{ color: '#888', fontSize: '0.75rem' }}>Bay Efficiency</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', flex: 1, overflow: 'hidden' }}>
                            {/* KANBAN COLUMNS */}
                            {['Pending', 'In Progress', 'Ready'].map(status => {
                                const items = washQueue.filter(i => i.status === status);
                                const headerColor = status === 'Ready' ? '#4caf50' : status === 'In Progress' ? '#2196f3' : '#ff9800';
                                
                                return (
                                    <div key={status} style={{ 
                                        flex: 1, 
                                        display: 'flex', 
                                        flexDirection: 'column', 
                                        minWidth: '300px',
                                        transition: '0.3s'
                                    }}>
                                        <div style={{
                                            marginBottom: '1rem',
                                            padding: '12px',
                                            background: 'rgba(255,255,255,0.03)',
                                            borderTop: `2px solid ${headerColor}`,
                                            borderRadius: '4px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <span style={{ fontWeight: 'bold', color: headerColor, fontSize: '0.9rem', letterSpacing: '1px' }}>{status.toUpperCase()}</span>
                                            <span style={{
                                                background: `${headerColor}33`,
                                                color: headerColor,
                                                padding: '2px 10px',
                                                borderRadius: '12px',
                                                fontSize: '0.8rem',
                                                fontWeight: 'bold'
                                            }}>
                                                {items.length}
                                            </span>
                                        </div>

                                        <div style={{ 
                                            flex: 1, 
                                            overflowY: 'auto', 
                                            paddingRight: '5px', 
                                            display: 'flex', 
                                            flexDirection: 'column', 
                                            gap: '15px',
                                            background: items.length === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                                            borderRadius: '8px'
                                        }}>
                                            {items.map(item => (
                                                <div key={item.id} className="glass-card" style={{ 
                                                    padding: '15px', 
                                                    position: 'relative', 
                                                    borderLeft: `4px solid ${headerColor}`,
                                                    overflow: 'visible' // Ensure badges don't get cut
                                                }}>
                                                    {/* Service Badge */}
                                                    <div style={{
                                                        position: 'absolute',
                                                        top: '10px',
                                                        right: '10px',
                                                        background: getTierColor(item.tier),
                                                        padding: '4px 8px',
                                                        borderRadius: '4px',
                                                        fontSize: '0.7rem',
                                                        fontWeight: 'bold',
                                                        color: '#fff',
                                                        textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '4px'
                                                    }}>
                                                        {item.tier === 'Ceramic Coating' && <span>✨</span>}
                                                        {item.tier}
                                                    </div>

                                                    <h4 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginTop: '15px' }}>{item.plate}</h4>

                                                    {/* Car + Location Info */}
                                                    <div style={{ marginBottom: '10px' }}>
                                                        <p style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: '500' }}>{item.model}</p>
                                                        <p style={{ color: '#4fc3f7', fontSize: '0.8rem', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                            <Wrench size={12} /> {item.location}
                                                        </p>
                                                    </div>

                                                    {/* Progress Indicator for In Progress */}
                                                    {status === 'In Progress' && (
                                                        <div style={{ margin: '12px 0' }}>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#aaa', marginBottom: '4px' }}>
                                                                <span>In progress: 14m</span>
                                                                <span>65%</span>
                                                            </div>
                                                            <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                                                <div style={{ width: '65%', height: '100%', background: '#2196f3' }}></div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', fontSize: '0.85rem' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <Clock size={14} color="#f44336" />
                                                            <span style={{ color: 'var(--text-secondary)' }}>Exit: {item.exitTime}</span>
                                                        </div>
                                                        {item.staff ? (
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: getStaffColor(item.staff), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 'bold' }}>
                                                                    {item.staff.charAt(0)}
                                                                </div>
                                                                <span style={{ color: '#aaa' }}>{item.staff}</span>
                                                            </div>
                                                        ) : (
                                                            <span style={{ color: '#FF5252', fontStyle: 'italic', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                                <AlertTriangle size={12} /> Unassigned
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Actions */}
                                                    <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '10px' }}>
                                                        {status === 'Pending' && (
                                                            <>
                                                                <button style={{ flex: 1, padding: '8px', border: '1px dashed #FFC107', background: 'rgba(255, 193, 7, 0.05)', borderRadius: '4px', color: '#FFC107', fontSize: '0.75rem', cursor: 'pointer' }}>
                                                                    + Upload Pre-Wash Photo
                                                                </button>
                                                                <button 
                                                                    onClick={() => updateServiceStatus('wash', item.id, 'In Progress')}
                                                                    style={{ padding: '8px', background: '#2196f3', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '0.75rem', cursor: 'pointer' }}
                                                                >
                                                                    Start
                                                                </button>
                                                            </>
                                                        )}
                                                        {status === 'In Progress' && (
                                                            <>
                                                                <button 
                                                                    onClick={() => updateServiceStatus('wash', item.id, 'Ready')}
                                                                    style={{ flex: 1, padding: '8px', background: '#4caf50', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }}
                                                                >
                                                                    Mark Complete
                                                                </button>
                                                            </>
                                                        )}
                                                        {status === 'Ready' && (
                                                            <button 
                                                                style={{ flex: 1, padding: '8px', background: 'var(--sidebar-active-bg)', border: 'none', borderRadius: '4px', color: '#00E676', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }}
                                                            >
                                                                Handover Done
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}

                                            {items.length === 0 && (
                                                <div style={{ 
                                                    flex: 1, 
                                                    display: 'flex', 
                                                    flexDirection: 'column', 
                                                    alignItems: 'center', 
                                                    justifyContent: 'center', 
                                                    color: '#555',
                                                    gap: '10px',
                                                    padding: '40px 20px',
                                                    textAlign: 'center'
                                                }}>
                                                    <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '50%' }}>
                                                        {status === 'Ready' ? <Check size={32} opacity={0.3} /> : <Droplets size={32} opacity={0.3} />}
                                                    </div>
                                                    <p style={{ fontSize: '0.9rem' }}>{status === 'Ready' ? 'No cars ready for pickup' : `No ${status.toLowerCase()} tasks`}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* VALET HUB TAB */}
                {activeTab === 'valet' && <ValetHub />}

                {/* FINANCIALS TAB */}
                {activeTab === 'finance' && <Financials />}

                {/* MAINTENANCE TAB */}
                {activeTab === 'maint' && <Maintenance />}

                {/* PLACEHOLDERS FOR OTHER TABS */}
                {activeTab !== 'ev' && activeTab !== 'wash' && activeTab !== 'valet' && activeTab !== 'finance' && activeTab !== 'maint' && (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#888' }}>
                        <Wrench size={48} style={{ opacity: 0.3, marginBottom: '20px' }} />
                        <h2>Module Under Construction</h2>
                        <p>This section is being built as part of Phase 2.</p>
                    </div>
                )}

            </div>
        </div >
    );
};

export default ServiceHub;
