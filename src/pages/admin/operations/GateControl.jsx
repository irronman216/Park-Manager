import React, { useState, useEffect } from 'react';
import {
    Shield, Unlock, Lock, AlertTriangle, Camera, Activity,
    FileText, Settings, Users, Truck, Clock, RefreshCw,
    Maximize2, PauseCircle, PlayCircle, Eye
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { FLOORS } from '../../../config/constants';

const GateControl = () => {
    const [activeTab, setActiveTab] = useState('live');
    const [panicMode, setPanicMode] = useState(false);
    const [selectedFloor, setSelectedFloor] = useState('ALL');

    // --- MOCK DATA ---
    const [gates, setGates] = useState([
        { id: 1, name: 'Main Entry A', floorId: 'BL1', status: 'Closed', type: 'Entry', mode: 'Auto', cam: 'Online' },
        { id: 2, name: 'Main Exit B', floorId: 'BL1', status: 'Closed', type: 'Exit', mode: 'Auto', cam: 'Online' },
        { id: 3, name: 'Service Gate', floorId: 'BL1', status: 'Closed', type: 'Entry/Exit', mode: 'Manual', cam: 'Offline' },
        { id: 4, name: 'B2 Entry Ramp', floorId: 'BL2', status: 'Closed', type: 'Entry', mode: 'Auto', cam: 'Online' },
        { id: 5, name: 'B2 Exit Ramp', floorId: 'BL2', status: 'Closed', type: 'Exit', mode: 'Auto', cam: 'Online' },
        { id: 6, name: 'B3 Secure Entry', floorId: 'BL3', status: 'Closed', type: 'Entry', mode: 'Manual', cam: 'Online' },
        { id: 7, name: 'B3 VIP Exit', floorId: 'BL3', status: 'Closed', type: 'Exit', mode: 'Auto', cam: 'Online' },
    ]);

    const [liveFeed, setLiveFeed] = useState({
        plate: 'MH-02-CP-9090',
        confidence: 98,
        vehicle: 'Toyota Innova',
        status: 'Scanning...',
        timestamp: new Date().toLocaleTimeString(),
        img: null // In a real app, this would be a stream URL
    });

    const [accessList, setAccessList] = useState([
        { id: 1, type: 'VIP', plate: 'KA-01-EQ-7777', name: 'Mr. Sharma (Director)', expiry: '2026-12-31' },
        { id: 2, type: 'Staff', plate: 'MH-12-AB-1234', name: 'Dr. Priya (Medical)', expiry: '2025-06-30' },
        { id: 3, type: 'Blacklist', plate: 'DL-3C-ZZ-0000', name: 'Flagged: Payment Default', expiry: 'Permanent' },
    ]);

    const [snapshots, setSnapshots] = useState([
        { id: 101, time: '10:42 AM', plate: 'MH-04-AB-1234', type: 'Entry', status: 'Approved' },
        { id: 102, time: '10:38 AM', plate: 'KA-05-XY-8888', type: 'Entry', status: 'Approved' },
        { id: 103, time: '10:15 AM', plate: 'TN-01-SS-5555', type: 'Exit', status: 'Approved' },
        { id: 104, time: '09:55 AM', plate: 'WB-02-QQ-1111', type: 'Entry', status: 'Manual Check' },
    ]);

    const [hardwareStats, setHardwareStats] = useState({
        barrierCycles: 14520,
        sensorHealth: 98,
        lastReboot: '3 days ago',
        uptime: '72h 15m'
    });

    // Mock Traffic Data
    const trafficData = [
        { hour: '8AM', entry: 45, exit: 12 },
        { hour: '9AM', entry: 88, exit: 15 },
        { hour: '10AM', entry: 120, exit: 30 },
        { hour: '11AM', entry: 60, exit: 45 },
        { hour: '12PM', entry: 40, exit: 80 },
        { hour: '1PM', entry: 35, exit: 90 },
    ];

    // --- LOGIC ---
    useEffect(() => {
        // Simulating live feed updates
        const interval = setInterval(() => {
            const plates = ['MH-12-JK-1212', 'DL-9C-AA-0001', 'KA-51-ZZ-9999', 'GJ-01-HH-4545'];
            const vehicles = ['Honda City', 'Swift Dzire', 'Hyundai Creta', 'Tata Nexon'];

            setLiveFeed(prev => ({
                ...prev,
                plate: plates[Math.floor(Math.random() * plates.length)],
                vehicle: vehicles[Math.floor(Math.random() * vehicles.length)],
                confidence: Math.floor(Math.random() * 5) + 95,
                timestamp: new Date().toLocaleTimeString(),
                status: 'Verified'
            }));
        }, 5000); // New car every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const toggleGate = (id) => {
        setGates(gates.map(g => {
            if (g.id === id) {
                return { ...g, status: g.status === 'Open' ? 'Closed' : 'Open' };
            }
            return g;
        }));
    };

    const handlePanic = () => {
        if (!panicMode) {
            if (window.confirm("EMERGENCY: This will OPEN ALL GATES. Are you sure?")) {
                setPanicMode(true);
                setGates(gates.map(g => ({ ...g, status: 'Open' })));
            }
        } else {
            setPanicMode(false);
            setGates(gates.map(g => ({ ...g, status: 'Closed' })));
        }
    };

    const rebootSystem = () => {
        alert("Initiating Gate System Reboot...");
        setHardwareStats(prev => ({ ...prev, uptime: '0h 0m' }));
    };

    // Filter Logic
    const filteredGates = selectedFloor === 'ALL'
        ? gates
        : gates.filter(g => g.floorId === selectedFloor);

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>

            {/* 1. HEADER & CONTROL TABS */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Gate Control</h1>
                    <p style={{ color: '#888' }}>Live Monitoring & Access Management</p>
                </div>

                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>

                    {/* Floor Filter - UPDATED VISIBILITY */}
                    <div style={{ background: 'var(--input-bg)', border: '1px solid var(--input-border)', borderRadius: '8px', padding: '4px', display: 'flex', gap: '4px' }}>
                        <button
                            onClick={() => setSelectedFloor('ALL')}
                            style={{
                                padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold',
                                background: selectedFloor === 'ALL' ? '#2979FF' : 'transparent', color: selectedFloor === 'ALL' ? '#fff' : 'var(--text-secondary)'
                            }}
                        >
                            ALL
                        </button>
                        {FLOORS.map(f => (
                            <button
                                key={f.id}
                                onClick={() => setSelectedFloor(f.id)}
                                style={{
                                    padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold',
                                    background: selectedFloor === f.id ? '#2979FF' : 'transparent', color: selectedFloor === f.id ? '#fff' : 'var(--text-secondary)'
                                }}
                            >
                                {f.short}
                            </button>
                        ))}
                    </div>

                    <div style={{ width: '1px', height: '30px', background: 'var(--input-border)' }}></div>

                    <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.03)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        {[{ id: 'live', label: 'Live Ops', icon: <Activity size={16} /> }, { id: 'access', label: 'Access Lists', icon: <FileText size={16} /> }, { id: 'hardware', label: 'Diagnostics', icon: <Settings size={16} /> }].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
                                    background: activeTab === tab.id ? '#00E676' : 'transparent',
                                    color: activeTab === tab.id ? '#000' : '#888', border: 'none', cursor: 'pointer', fontWeight: 'bold',
                                    fontSize: '0.85rem', transition: 'all 0.2s'
                                }}
                            >
                                {tab.icon} {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 2. EMERGENCY BAR */}
            <div className="glass-card" style={{ padding: '15px 25px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: panicMode ? 'rgba(255, 82, 82, 0.2)' : 'rgba(255,255,255,0.03)', border: panicMode ? '1px solid #FF5252' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    {panicMode && <AlertTriangle size={24} color="#FF5252" className="animate-pulse" />}
                    <div>
                        <h3 style={{ fontWeight: 'bold', color: panicMode ? '#FF5252' : 'var(--text-primary)' }}>
                            {panicMode ? 'EMERGENCY MODE ACTIVE - ALL GATES OPEN' : 'System Secure'}
                        </h3>
                        {!panicMode && <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>All barriers operating normally.</p>}
                    </div>
                </div>
                <button
                    onClick={handlePanic}
                    style={{
                        padding: '10px 20px', background: panicMode ? '#fff' : '#FF5252', color: panicMode ? '#FF5252' : '#fff',
                        border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                    }}
                >
                    <Unlock size={18} /> {panicMode ? 'RESET SYSTEM' : 'EMERGENCY OPEN'}
                </button>
            </div>

            {/* CONTENT AREA */}
            <div style={{ flex: 1, display: 'flex', gap: '20px' }}>

                {/* --- TAB: LIVE OPS --- */}
                {activeTab === 'live' && (
                    <>
                        {/* LEFT: GATES & CONTROLS */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', paddingRight: '10px' }}>
                            {filteredGates.length === 0 ? (
                                <div className="glass-card" style={{ padding: '20px', textAlign: 'center', color: '#888' }}>
                                    No gates found for this floor.
                                </div>
                            ) : (
                                Object.entries(
                                    filteredGates.reduce((acc, gate) => {
                                        const floorName = FLOORS.find(f => f.id === gate.floorId)?.name || gate.floorId;
                                        if (!acc[floorName]) acc[floorName] = [];
                                        acc[floorName].push(gate);
                                        return acc;
                                    }, {})
                                ).map(([floorName, floorGates]) => (
                                    <div key={floorName} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 5px' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' }}>{floorName}</span>
                                            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }}></div>
                                        </div>
                                        {floorGates.map(gate => (
                                            <div key={gate.id} style={{
                                                padding: '16px 20px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                background: gate.status === 'Open' ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255,255,255,0.02)',
                                                border: gate.status === 'Open' ? '1px solid rgba(0, 230, 118, 0.2)' : '1px solid rgba(255,255,255,0.05)',
                                                borderLeft: gate.status === 'Open' ? '4px solid #00E676' : '4px solid #555',
                                                borderRadius: '12px',
                                                minHeight: '90px'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                    <div style={{
                                                        width: '44px', height: '44px',
                                                        background: gate.status === 'Open' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                                        borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    }}>
                                                        {gate.status === 'Open' ? <Unlock size={22} color="#00E676" /> : <Lock size={22} color="#888" />}
                                                    </div>
                                                    <div>
                                                        <h3 style={{ fontWeight: 'bold', fontSize: '1rem', whiteSpace: 'nowrap' }}>{gate.name}</h3>
                                                        <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', marginTop: '4px', alignItems: 'center' }}>
                                                            <span style={{ color: '#888' }}>{gate.type}</span>
                                                            <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#444' }}></span>
                                                            <span style={{ color: '#666' }}>{gate.mode}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                                    <span style={{
                                                        padding: '4px 10px', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.7rem', letterSpacing: '0.5px',
                                                        background: gate.status === 'Open' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(0, 230, 118, 0.05)',
                                                        color: gate.status === 'Open' ? '#00E676' : '#81c784',
                                                        border: gate.status === 'Open' ? '1px solid rgba(0, 230, 118, 0.2)' : '1px solid rgba(0, 230, 118, 0.1)'
                                                    }}>
                                                        {gate.status === 'Open' ? 'OPEN' : 'SECURED'}
                                                    </span>
                                                    <button
                                                        onClick={() => toggleGate(gate.id)}
                                                        style={{
                                                            padding: '8px 16px',
                                                            background: gate.status === 'Open' ? '#FF5252' : 'transparent',
                                                            color: gate.status === 'Open' ? '#fff' : '#FFC107',
                                                            border: gate.status === 'Open' ? 'none' : '1px solid #FFC107',
                                                            borderRadius: '6px',
                                                            cursor: 'pointer',
                                                            fontWeight: 'bold',
                                                            fontSize: '0.75rem',
                                                            transition: '0.2s'
                                                        }}
                                                    >
                                                        {gate.status === 'Open' ? 'FORCE CLOSE' : 'OVERRIDE OPEN'}
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))
                            )}
 
                             {/* Recent Snapshots Grid */}
                             <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                     <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                                         <Camera size={18} /> Recent Snapshots
                                     </h3>
                                     <button style={{ background: 'none', border: 'none', color: '#2196f3', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>View All</button>
                                 </div>
                                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                     {snapshots.map(snap => (
                                         <div key={snap.id} style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                                             <div style={{ 
                                                 width: '100%', height: '90px', 
                                                 background: 'linear-gradient(45deg, #111, #1a1a1a)', 
                                                 borderRadius: '6px', marginBottom: '10px', 
                                                 display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                                 color: '#333', position: 'relative', overflow: 'hidden' 
                                             }}>
                                                 <Camera size={24} style={{ opacity: 0.2 }} />
                                                 <div style={{ position: 'absolute', bottom: '5px', left: '5px', fontSize: '0.6rem', color: '#444', fontFamily: 'monospace' }}>
                                                     CAM_0{snap.id % 4 + 1}
                                                 </div>
                                             </div>
                                             <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                                 <span style={{ fontWeight: 'bold', fontFamily: 'monospace' }}>{snap.plate}</span>
                                                 <span style={{ color: '#666', fontSize: '0.75rem' }}>{snap.time}</span>
                                             </div>
                                             <div style={{ fontSize: '0.7rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                 <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: snap.status === 'Approved' ? '#00E676' : '#FFC107' }}></div>
                                                 <span style={{ color: snap.status === 'Approved' ? '#00E676' : '#FFC107', cursor: snap.status === 'Manual Check' ? 'pointer' : 'default', textDecoration: snap.status === 'Manual Check' ? 'underline' : 'none' }}>
                                                     {snap.status}
                                                 </span>
                                             </div>
                                         </div>
                                     ))}
                                 </div>
                             </div>
                         </div>

                        {/* RIGHT: LIVE FEED & ANALYTICS */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            {/* Live Cam Mockup */}
                            <div style={{
                                padding: '0', overflow: 'hidden', position: 'relative', height: '300px',
                                background: '#111', border: '1px solid #333', borderRadius: '12px',
                                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8), 0 4px 20px rgba(0,0,0,0.3)'
                            }}>
                                {/* HUD UI Elements */}
                                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
                                    <div style={{ position: 'absolute', top: '10%', left: '10%', width: '20px', height: '20px', borderTop: '2px solid #00E676', borderLeft: '2px solid #00E676' }}></div>
                                    <div style={{ position: 'absolute', top: '10%', right: '10%', width: '20px', height: '20px', borderTop: '2px solid #00E676', borderRight: '2px solid #00E676' }}></div>
                                    <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '20px', height: '20px', borderBottom: '2px solid #00E676', borderLeft: '2px solid #00E676' }}></div>
                                    <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '20px', height: '20px', borderBottom: '2px solid #00E676', borderRight: '2px solid #00E676' }}></div>
                                    <div className="animate-pulse" style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(0, 230, 118, 0.2)', boxShadow: '0 0 10px rgba(0, 230, 118, 0.5)' }}></div>
                                </div>

                                <div style={{ position: 'absolute', top: '15px', left: '15px', zIndex: 10, display: 'flex', gap: '10px' }}>
                                    <span style={{ background: '#FF5252', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', textShadow: '0 0 5px rgba(255,255,255,0.5)' }}>
                                        <div className="animate-pulse" style={{ width: '6px', height: '6px', background: '#fff', borderRadius: '50%' }}></div> REC REC // LIVE
                                    </span>
                                    <span style={{ background: 'rgba(0,0,0,0.6)', color: '#00ffff', border: '1px solid rgba(0,255,255,0.3)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontFamily: 'monospace' }}>
                                        Camera: {selectedFloor === 'ALL' ? 'Main Entry' : `${selectedFloor} Entry`}
                                    </span>
                                </div>
                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                                    <Eye size={48} color="rgba(0, 230, 118, 0.2)" />
                                    <p style={{ color: 'rgba(0, 230, 118, 0.4)', marginTop: '10px', fontFamily: 'monospace', letterSpacing: '2px', fontSize: '0.8rem' }}>AWAITING_VISUAL_TELEMETRY...</p>
                                </div>
 
                                {/* Overlay Card */}
                                <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', padding: '15px', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.1)', borderLeft: '4px solid #00E676', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '4px' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676' }}></div>
                                            <p style={{ color: '#00E676', fontSize: '0.65rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Vehicle Matched</p>
                                        </div>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', letterSpacing: '2px', color: '#fff', textShadow: '0 0 10px rgba(0, 230, 118, 0.3)', fontFamily: 'monospace' }}>{liveFeed.plate}</h2>
                                        <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '2px' }}>Scanning Confidence: {liveFeed.confidence}%</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{liveFeed.vehicle}</p>
                                        <button style={{ marginTop: '10px', padding: '6px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: '#ccc', fontSize: '0.7rem', cursor: 'pointer', fontWeight: 'bold' }}>
                                            VIEW PROFILE
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Traffic Analytics */}
                            <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontWeight: 'bold' }}>Traffic Volume (Today)</h3>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#00E676' }}></div>
                                            <span style={{ fontSize: '0.7rem', color: '#888' }}>ENTRY</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#FF5252' }}></div>
                                            <span style={{ fontSize: '0.7rem', color: '#888' }}>EXIT</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ width: '100%', height: '200px' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={trafficData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                            <XAxis dataKey="hour" stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
                                            <YAxis stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
                                            <Tooltip
                                                cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                                                contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-primary)' }}
                                            />
                                            <Bar dataKey="entry" fill="#00E676" name="Entries" radius={[2, 2, 0, 0]} />
                                            <Bar dataKey="exit" fill="#FF5252" name="Exits" radius={[2, 2, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                        </div>
                    </>
                )}

                {/* --- TAB: ACCESS LISTS --- */}
                {activeTab === 'access' && (
                    <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h3 style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Vehicle Access Registry</h3>
                            <button style={{ padding: '8px 16px', background: '#fff', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                                + Add Vehicle
                            </button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) 1fr 1fr 1fr 100px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px 8px 0 0', fontWeight: 'bold', color: '#ccc' }}>
                            <span>Plate Number</span>
                            <span>Name / Owner</span>
                            <span>Type</span>
                            <span>Expiry</span>
                            <span>Action</span>
                        </div>
                        <div style={{ flex: 1, overflowY: 'auto' }}>
                            {accessList.map(item => (
                                <div key={item.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) 1fr 1fr 1fr 100px', padding: '15px 10px', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'center' }}>
                                    <span style={{ fontFamily: 'monospace', fontSize: '1.1rem' }}>{item.plate}</span>
                                    <span>{item.name}</span>
                                    <span>
                                        <span style={{
                                            padding: '6px 12px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase',
                                            background: item.type === 'Blacklist' ? 'transparent' : item.type === 'VIP' ? 'transparent' : 'transparent',
                                            color: item.type === 'Blacklist' ? '#FF5252' : item.type === 'VIP' ? '#FFC107' : '#2979FF',
                                            border: item.type === 'Blacklist' ? '1px solid #FF5252' : item.type === 'VIP' ? '1px solid #FFC107' : '1px solid #2979FF',
                                            boxShadow: item.type === 'Blacklist' ? '0 0 10px rgba(255,82,82,0.2)' : item.type === 'VIP' ? '0 0 10px rgba(255,193,7,0.2)' : '0 0 10px rgba(41,121,255,0.2)'
                                        }}>
                                            {item.type}
                                        </span>
                                    </span>
                                    <span style={{ color: '#888' }}>{item.expiry}</span>
                                    <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}>Edit</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- TAB: HARDWARE DIAGNOSTICS --- */}
                {activeTab === 'hardware' && (
                    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

                        <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <h3 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}><Settings size={20} /> System Status</h3>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div style={{ padding: '20px', background: '#111', border: '1px solid #333', borderRadius: '8px', boxShadow: 'inset 0 0 15px rgba(0,0,0,0.5)' }}>
                                    <p style={{ color: '#888', fontSize: '0.8rem', fontFamily: 'monospace' }}>// BARRIER_CYCLES</p>
                                    <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#fff', textShadow: '0 0 10px rgba(255,255,255,0.2)' }}>{hardwareStats.barrierCycles}</h2>
                                    <p style={{ color: '#FFC107', fontSize: '0.7rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <AlertTriangle size={12} /> Maint Due in 480 cycles
                                    </p>
                                </div>
                                <div style={{ padding: '20px', background: '#111', border: '1px solid #333', borderBottom: '4px solid #00E676', borderRadius: '8px', boxShadow: 'inset 0 0 15px rgba(0,230,118,0.1)' }}>
                                    <p style={{ color: '#888', fontSize: '0.8rem', fontFamily: 'monospace' }}>// SENSOR_HEALTH</p>
                                    <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#00E676', textShadow: '0 0 15px rgba(0,230,118,0.4)' }}>{hardwareStats.sensorHealth}%</h2>
                                    <p style={{ color: '#00E676', fontSize: '0.7rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Activity size={12} /> System Optimal
                                    </p>
                                </div>
                            </div>

                            <div style={{ marginTop: 'auto', padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <span style={{ color: '#888' }}>System Uptime</span>
                                    <span style={{ fontFamily: 'monospace' }}>{hardwareStats.uptime}</span>
                                </div>
                                <button
                                    onClick={rebootSystem}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255, 82, 82, 0.1)', color: '#FF5252', border: '1px solid #FF5252', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                                >
                                    <RefreshCw size={18} /> Remote Reboot Controller
                                </button>
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: '25px' }}>
                            <h3 style={{ fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Activity size={20} /> Live Sensor Feed</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {['PIR-01 (Entry Detect)', 'PIR-02 (Exit Detect)', 'UltraSonic-01 (Boom A)', 'RFID-Reader-01'].map((sensor, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', background: '#111', border: '1px solid #333', borderRadius: '8px' }}>
                                        <span style={{ fontWeight: '500', fontFamily: 'monospace', color: '#ccc' }}>{sensor}</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div className="animate-pulse" style={{ width: '8px', height: '8px', background: '#00E676', borderRadius: '50%', boxShadow: '0 0 8px #00E676' }}></div>
                                            <span style={{ color: '#00E676', fontSize: '0.8rem', fontFamily: 'monospace', letterSpacing: '1px' }}>ACTIVE</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
};

export default GateControl;
