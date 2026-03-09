import React, { useState, useEffect } from 'react';
import {
    Activity, Battery, Wifi, AlertTriangle, RefreshCw, PenTool,
    Droplets, Lightbulb, Zap, Server, ShieldCheck, Database,
    ClipboardList, Clock, Wrench, CheckCircle, XCircle, UserPlus
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Maintenance = () => {
    // --- MOCK DATA ---
    const [sensors, setSensors] = useState([]);
    const [infraTasks, setInfraTasks] = useState([
        { id: 1, type: 'Lighting', title: 'Basement Level 2 Audit', status: 'Pending', due: 'Today' },
        { id: 2, type: 'Cleaning', title: 'EV Zone Oil Spill Check', status: 'Done', due: 'Yesterday' },
        { id: 3, type: 'Drainage', title: 'Monsoon Prep - Drain A', status: 'Pending', due: 'Tomorrow' },
        { id: 4, type: 'Signage', title: 'Repaint Slot 45-50', status: 'In Progress', due: 'Today' },
    ]);
    const [evFirmware, setEvFirmware] = useState({ version: 'v2.4.1', updateAvailable: true, progress: 0 });
    const [softwareHealth, setSoftwareHealth] = useState([
        { id: 1, name: 'Database Backup', status: 'Healthy', lastCheck: '2h ago', icon: <Database size={16} /> },
        { id: 2, name: 'FASTag API', status: 'Healthy', lastCheck: 'LIVE', icon: <Server size={16} /> },
        { id: 3, name: 'Payment Gateway', status: 'Unstable', lastCheck: '5m ago', icon: <Activity size={16} /> },
        { id: 4, name: 'CCTV Storage', status: 'Healthy', lastCheck: '45% Full', icon: <ShieldCheck size={16} /> },
    ]);
    const [tickets, setTickets] = useState([
        { id: 'TKT-901', title: 'Boom Barrier 2 Motor Fail', assignee: 'Ramesh Tech', priority: 'High', status: 'Open' },
        { id: 'TKT-902', title: 'Sensor 42 False Occupancy', assignee: 'Suresh IoT', priority: 'Medium', status: 'In Progress' },
        { id: 'TKT-903', title: 'EV Stn 5 Screen Glitch', assignee: 'Vendor Support', priority: 'Low', status: 'Closed' },
    ]);

    // Initialize Mock Sensors
    useEffect(() => {
        const initSensors = Array.from({ length: 8 }, (_, i) => ({
            id: `S-${100 + i}`,
            battery: Math.floor(Math.random() * 80) + 20,
            signal: Math.floor(Math.random() * 100),
            status: Math.random() > 0.9 ? 'Offline' : 'Online',
            cycles: Math.floor(Math.random() * 12000),
        }));
        setSensors(initSensors);
    }, []);

    // Firmware Update Simulation
    const startUpdate = () => {
        if (evFirmware.progress > 0) return;
        let prog = 0;
        const interval = setInterval(() => {
            prog += 10;
            setEvFirmware(prev => ({ ...prev, progress: prog }));
            if (prog >= 100) {
                clearInterval(interval);
                setEvFirmware(prev => ({ ...prev, version: 'v2.5.0', updateAvailable: false, progress: 0 }));
            }
        }, 500);
    };

    // Recalibrate Simulation
    const recalibrateSensor = (id) => {
        const span = document.getElementById(`cal-${id}`);
        if (span) {
            span.innerText = 'Calibrating...';
            setTimeout(() => { span.innerText = 'Done'; }, 1500);
            setTimeout(() => { span.innerText = 'Calibrate'; }, 3000);
        }
    };

    // MTTR Mock Data
    const mttrData = [
        { day: 'Mon', hrs: 4.2 }, { day: 'Tue', hrs: 3.8 }, { day: 'Wed', hrs: 5.1 },
        { day: 'Thu', hrs: 2.5 }, { day: 'Fri', hrs: 3.0 }, { day: 'Sat', hrs: 4.5 }, { day: 'Sun', hrs: 3.2 }
    ];

    // Status Colors
    const getStatusColor = (status) => {
        if (['Healthy', 'Done', 'Online', 'Closed'].includes(status)) return '#00E676';
        if (['Pending', 'In Progress', 'Unstable'].includes(status)) return '#FFC107';
        return '#FF5252';
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', width: '100%' }}>

            {/* TOP KPI ROW */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', flexShrink: 0 }}>
                <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '4px solid #00E676' }}>
                    <div style={{ padding: '12px', background: 'rgba(0,230,118,0.1)', borderRadius: '12px' }}><Activity color="#00E676" size={24} /></div>
                    <div>
                        <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>System Status</h4>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#00E676' }}>HEALTHY</h2>
                    </div>
                </div>
                <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '4px solid #2979FF' }}>
                    <div style={{ padding: '12px', background: 'rgba(41,121,255,0.1)', borderRadius: '12px' }}><Server color="#2979FF" size={24} /></div>
                    <div>
                        <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>Global Uptime</h4>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>99.98%</h2>
                    </div>
                </div>
                <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '4px solid #FFC107' }}>
                    <div style={{ padding: '12px', background: 'rgba(255,193,7,0.1)', borderRadius: '12px' }}><Wrench color="#FFC107" size={24} /></div>
                    <div>
                        <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>Active Tickets</h4>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{tickets.filter(t => t.status !== 'Closed').length}</h2>
                    </div>
                </div>
                <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '4px solid #E040FB' }}>
                    <div style={{ padding: '12px', background: 'rgba(224,64,251,0.1)', borderRadius: '12px' }}><Clock color="#E040FB" size={24} /></div>
                    <div>
                        <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>Avg Resolution</h4>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>3.4 hrs</h2>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: '20px', paddingBottom: '5px' }}>

                {/* LEFT: Live Status (Scrollable) */}
                <div className="glass-card" style={{ flex: 1.2, display: 'flex', flexDirection: 'column', padding: '20px', overflow: 'hidden' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', fontWeight: 'bold', flexShrink: 0 }}>
                        <ShieldCheck size={20} color="#00E676" /> Live System Telemetry
                    </h3>
                    <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: '10px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                        {/* Hardware */}
                        <div style={{ flexShrink: 0 }}>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Hardware Nodes</h4>
                            <div style={{ display: 'grid', gap: '10px' }}>
                                {sensors.map(s => (
                                    <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--sidebar-active-bg)', borderRadius: '8px', borderLeft: `3px solid ${s.status === 'Online' ? '#00E676' : '#FF5252'}` }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <Wifi size={16} color={s.status === 'Online' ? '#00E676' : '#FF5252'} />
                                            <span style={{ fontWeight: '600' }}>Sensor {s.id}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '15px', fontSize: '0.85rem', color: '#aaa' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: s.battery < 20 ? '#FF5252' : '#aaa' }}><Battery size={14} /> {s.battery}%</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Activity size={14} /> {s.signal}dBm</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Software Core */}
                        <div style={{ flexShrink: 0 }}>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Software Services</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                {softwareHealth.map(s => (
                                    <div key={s.id} style={{ padding: '12px', background: 'var(--sidebar-active-bg)', borderRadius: '8px', border: `1px solid ${getStatusColor(s.status)}33` }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                            <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{s.name}</span>
                                            {React.cloneElement(s.icon, { color: getStatusColor(s.status) })}
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                            <span style={{ color: getStatusColor(s.status), fontWeight: 'bold' }}>{s.status}</span>
                                            <span style={{ color: '#666' }}>{s.lastCheck}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* CENTER: Work Orders (Scrollable) */}
                <div className="glass-card" style={{ flex: 1.5, display: 'flex', flexDirection: 'column', padding: '20px', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexShrink: 0 }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                            <ClipboardList size={20} color="#FFC107" /> Active Maintenance
                        </h3>
                        <button style={{ padding: '6px 15px', background: '#FFC107', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.8rem', cursor: 'pointer', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
                            + New Task
                        </button>
                    </div>

                    <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: '10px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {/* Critical Tickets */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexShrink: 0 }}>
                            {tickets.map(t => (
                                <div key={t.id} style={{ padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: `4px solid ${t.priority === 'High' ? '#FF5252' : t.priority === 'Medium' ? '#FFC107' : '#2979FF'}`, position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: '15px', right: '15px', padding: '4px 8px', background: 'rgba(0,0,0,0.5)', borderRadius: '4px', fontSize: '0.7rem', color: '#aaa', fontWeight: 'bold' }}>{t.id}</div>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '5px', paddingRight: '60px' }}>{t.title}</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                                        <div style={{ display: 'flex', gap: '15px', fontSize: '0.85rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#aaa' }}><Wrench size={14} /> {t.assignee}</span>
                                            <span style={{ color: t.priority === 'High' ? '#FF5252' : '#FFC107', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertTriangle size={14} /> {t.priority}</span>
                                        </div>
                                        <span style={{ padding: '4px 10px', background: getStatusColor(t.status) + '22', color: getStatusColor(t.status), borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>{t.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* General Infra Tasks */}
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px', marginTop: '5px', flexShrink: 0 }}>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Facility Tasks</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {infraTasks.map(task => (
                                    <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--sidebar-active-bg)', borderRadius: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff' }}>
                                                {task.type === 'Lighting' ? <Lightbulb size={16} color="#FFEB3B" /> : task.type === 'Cleaning' ? <Droplets size={16} color="#2196F3" /> : <PenTool size={16} color="#ce93d8" />}
                                            </div>
                                            <div>
                                                <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{task.title}</p>
                                                <p style={{ fontSize: '0.75rem', color: '#888' }}>Due: <span style={{ color: task.due === 'Today' ? '#FFC107' : task.due === 'Yesterday' ? '#FF5252' : '#aaa' }}>{task.due}</span></p>
                                            </div>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', color: getStatusColor(task.status), fontWeight: 'bold' }}>{task.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: Firmware & Analytics (Fixed height items) */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', minHeight: 0 }}>

                    <div className="glass-card" style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(0,229,255,0.05) 0%, rgba(0,0,0,0) 100%)', flexShrink: 0 }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', fontWeight: 'bold' }}>
                            <Zap size={20} color="#00E5FF" /> EV Infrastructure
                        </h3>
                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{ color: '#aaa', fontSize: '0.9rem' }}>Fleet Firmware</span>
                                <span style={{ fontFamily: 'monospace', color: '#fff' }}>{evFirmware.version}</span>
                            </div>
                            {evFirmware.updateAvailable ? (
                                <>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#FFC107', marginBottom: '5px' }}>
                                        <span>v2.5.0 Patch Available</span>
                                        <span>{evFirmware.progress}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: '4px', background: '#333', borderRadius: '2px', overflow: 'hidden', marginBottom: '15px' }}>
                                        <div style={{ width: `${evFirmware.progress}%`, height: '100%', background: '#00E5FF', transition: 'width 0.3s' }}></div>
                                    </div>
                                    <button onClick={startUpdate} disabled={evFirmware.progress > 0} style={{ width: '100%', padding: '10px', background: 'rgba(0,229,255,0.1)', border: '1px solid #00E5FF', color: '#00E5FF', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s' }} onMouseEnter={(e) => !evFirmware.progress && (e.target.style.background = 'rgba(0,229,255,0.2)')} onMouseLeave={(e) => !evFirmware.progress && (e.target.style.background = 'rgba(0,229,255,0.1)')}>
                                        {evFirmware.progress > 0 ? 'Deploying Patch...' : 'Deploy to 60 Units'}
                                    </button>
                                </>
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px', background: 'rgba(0,230,118,0.1)', color: '#00E676', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                    <CheckCircle size={16} /> Fleet Up-to-Date
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '20px', flexShrink: 0 }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', fontWeight: 'bold' }}>
                            <RefreshCw size={20} color="#FF9800" /> Gate Cycles
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <span style={{ fontSize: '0.9rem', color: '#aaa' }}>Main Entry Barrier</span>
                                <span style={{ fontWeight: 'bold', color: '#fff' }}>12,450</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.9rem', color: '#aaa' }}>Exit Barrier B</span>
                                <span style={{ fontWeight: 'bold', color: '#fff' }}>8,200</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '150px' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px', fontWeight: 'bold' }}>
                            <Activity size={20} color="#E040FB" /> MTTR Analytics
                        </h3>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '15px' }}>Mean Time To Repair (Last 7 Days)</p>
                        <div style={{ flex: 1, minHeight: 0 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={mttrData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                    <XAxis dataKey="day" stroke="#555" fontSize={10} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#555" fontSize={10} tickLine={false} axisLine={false} />
                                    <Line type="monotone" dataKey="hrs" stroke="#E040FB" strokeWidth={3} dot={{ r: 3, fill: '#E040FB', stroke: '#111', strokeWidth: 1 }} activeDot={{ r: 5 }} />
                                    <Tooltip contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '8px' }} itemStyle={{ color: '#E040FB', fontWeight: 'bold' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Maintenance;
