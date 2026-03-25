import React, { useState, useEffect } from 'react';
import {
    Activity, Battery, Wifi, AlertTriangle, RefreshCw, PenTool,
    Droplets, Lightbulb, Zap, Server, ShieldCheck, Database,
    ClipboardList, Clock, Wrench, CheckCircle, XCircle, ChevronRight, AlertOctagon, Settings
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Maintenance = () => {
    // --- MOCK DATA ---
    const [sensors, setSensors] = useState([]);
    const [infraTasks, setInfraTasks] = useState([
        { id: 1, type: 'Lighting', title: 'Basement Level 2 Audit', status: 'Pending', due: 'Today', urgency: 'Medium' },
        { id: 2, type: 'Cleaning', title: 'EV Zone Oil Spill Check', status: 'Done', due: 'Yesterday', urgency: 'Low' },
        { id: 3, type: 'Drainage', title: 'Monsoon Prep - Drain A', status: 'Pending', due: 'Tomorrow', urgency: 'High' },
        { id: 4, type: 'Hardware', title: 'Boom Barrier B Motor', status: 'In Progress', due: 'Today', urgency: 'Critical' },
    ]);
    const [evFirmware, setEvFirmware] = useState({ version: 'v2.4.1', updateAvailable: true, progress: 0 });
    const [softwareHealth, setSoftwareHealth] = useState([
        { id: 1, name: 'Database Backup', status: 'Healthy', lastCheck: '2h ago', icon: <Database size={16} />, ping: '12ms' },
        { id: 2, name: 'FASTag API', status: 'Healthy', lastCheck: 'LIVE', icon: <Server size={16} />, ping: '45ms' },
        { id: 3, name: 'Payment Gateway', status: 'Unstable', lastCheck: '5m ago', icon: <Activity size={16} />, ping: '1250ms' },
        { id: 4, name: 'CCTV Storage', status: 'Healthy', lastCheck: '45% Full', icon: <ShieldCheck size={16} />, ping: '8ms' },
    ]);
    const [tickets, setTickets] = useState([
        { id: 'TKT-901', title: 'Boom Barrier 2 Motor Fail', assignee: 'Ramesh Tech', priority: 'Critical', status: 'Open', zone: 'Exit A' },
        { id: 'TKT-902', title: 'Sensor 42 False Occupancy', assignee: 'Suresh IoT', priority: 'Medium', status: 'In Progress', zone: 'B2-C' },
        { id: 'TKT-903', title: 'EV Stn 5 Screen Glitch', assignee: 'Vendor Support', priority: 'Low', status: 'Closed', zone: 'EV Hub' },
    ]);

    // Initialize Mock Sensors
    useEffect(() => {
        const initSensors = Array.from({ length: 12 }, (_, i) => ({
            id: `S-${100 + i}`,
            zone: i < 4 ? 'A' : i < 8 ? 'B' : 'C',
            battery: Math.floor(Math.random() * 80) + 20,
            signal: Math.floor(Math.random() * 100),
            status: Math.random() > 0.9 ? 'Offline' : 'Online',
            ping: Math.floor(Math.random() * 200) + 10,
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

    // MTTR Mock Data
    const mttrData = [
        { day: 'Mon', hrs: 4.2 }, { day: 'Tue', hrs: 3.8 }, { day: 'Wed', hrs: 5.1 },
        { day: 'Thu', hrs: 2.5 }, { day: 'Fri', hrs: 3.0 }, { day: 'Sat', hrs: 4.5 }, { day: 'Sun', hrs: 3.2 }
    ];

    // Server Load Mock Data
    const loadData = [
        { time: '10:00', load: 45 }, { time: '10:05', load: 48 }, { time: '10:10', load: 55 },
        { time: '10:15', load: 85 }, { time: '10:20', load: 60 }, { time: '10:25', load: 50 }
    ];

    // Status Colors - VIBRANT PALETTE
    const getStatusColor = (status) => {
        if (['Healthy', 'Done', 'Online', 'Closed'].includes(status)) return '#00E676';
        if (['Pending', 'In Progress', 'Unstable', 'Medium'].includes(status)) return '#FFC107';
        if (['Critical', 'Open', 'Offline', 'High'].includes(status)) return '#FF3D57';
        return '#00E5FF';
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', width: '100%', overflowY: 'auto', paddingRight: '10px', paddingBottom: '20px' }}>

            {/* TOP KPI ROW - HIGH TECH GLOW */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', flexShrink: 0 }}>
                <div className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #00E676, transparent)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>System Status</h4>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#00E676', textShadow: '0 0 10px rgba(0,230,118,0.3)' }}>OPTIMAL</h2>
                        </div>
                        <div style={{ padding: '12px', background: 'rgba(0,230,118,0.1)', borderRadius: '12px', color: '#00E676' }}><Activity size={24} /></div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #00E5FF, transparent)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Global Server Uptime</h4>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>99.98<span style={{ fontSize: '1.2rem', color: '#00E5FF' }}>%</span></h2>
                        </div>
                        <div style={{ padding: '12px', background: 'rgba(0,229,255,0.1)', borderRadius: '12px', color: '#00E5FF' }}><Server size={24} /></div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #FF3D57, transparent)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Faults</h4>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>{tickets.filter(t => t.status !== 'Closed').length} <span style={{ fontSize: '1rem', color: '#FF3D57', fontWeight: 'normal' }}>Requires Action</span></h2>
                        </div>
                        <div style={{ padding: '12px', background: 'rgba(255,61,87,0.1)', borderRadius: '12px', color: '#FF3D57' }}><AlertOctagon size={24} /></div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'linear-gradient(to bottom, #E040FB, transparent)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>MTTR (7-Day Avg)</h4>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>3.4 <span style={{ fontSize: '1.2rem', color: '#E040FB' }}>hrs</span></h2>
                        </div>
                        <div style={{ padding: '12px', background: 'rgba(224,64,251,0.1)', borderRadius: '12px', color: '#E040FB' }}><Settings size={24} /></div>
                    </div>
                </div>
            </div>

            {/* MAIN DASHBOARD MATRIX */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr minmax(350px, 1fr)', gap: '20px', flex: 1, minHeight: '650px' }}>

                {/* COLUMN 1: Telemetry & Core Services */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Live Server Radar */}
                    <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, minHeight: '300px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <ShieldCheck size={18} color="#00E676" /> Core Services
                            </h3>
                            <div style={{ padding: '4px 8px', background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', fontSize: '0.75rem', borderRadius: '4px', fontWeight: 'bold' }}>LIVE</div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', paddingRight: '5px' }}>
                            {softwareHealth.map(s => (
                                <div key={s.id} style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', borderLeft: `2px solid ${getStatusColor(s.status)}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                            {React.cloneElement(s.icon, { color: getStatusColor(s.status) })} {s.name}
                                        </div>
                                        <span style={{ fontSize: '0.8rem', color: getStatusColor(s.status), fontWeight: 'bold' }}>{s.status}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888' }}>
                                        <span>Ping: <span style={{ color: parseInt(s.ping) > 1000 ? '#FF3D57' : '#00E5FF' }}>{s.ping}</span></span>
                                        <span>Updated: {s.lastCheck}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sensor Array Mesh */}
                    <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1.5, minHeight: '350px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
                            <Wifi size={18} color="#00E5FF" /> Hardware Mesh Nodes
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', overflowY: 'auto', paddingRight: '5px' }}>
                            {sensors.map(s => (
                                <div key={s.id} style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: `1px solid ${s.status === 'Online' ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255, 61, 87, 0.3)'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#fff' }}>Node {s.id}</span>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: s.status === 'Online' ? '#00E676' : '#FF3D57', boxShadow: `0 0 5px ${s.status === 'Online' ? '#00E676' : '#FF3D57'}` }}></div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#aaa' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Battery size={12} color={s.battery < 30 ? '#FFC107' : '#00E676'} /> {s.battery}%</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Activity size={12} /> {s.signal}dB</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* COLUMN 2: Operations Flow & Tickets */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: '0', minHeight: '650px' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <AlertOctagon size={20} color="#FFC107" /> Active Incident Dispatch
                        </h3>
                        <button className="hover-glow" style={{ background: '#FFC107', border: 'none', color: '#000', padding: '6px 16px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }}>
                            + Disptach Team
                        </button>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                        {/* Critical Tickets Banner style */}
                        <div>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Critical Response</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {tickets.map(t => (
                                    <div key={t.id} style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 100%)', borderRadius: '8px', padding: '16px', borderLeft: `4px solid ${getStatusColor(t.priority)}`, position: 'relative' }}>
                                        <div style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '0.75rem', color: '#888', fontFamily: 'monospace' }}>{t.id}</div>
                                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
                                            <span style={{ padding: '2px 8px', background: `${getStatusColor(t.priority)}22`, color: getStatusColor(t.priority), borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>{t.priority}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#00E5FF' }}>Zone: {t.zone}</span>
                                        </div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>{t.title}</h4>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#aaa' }}>
                                                <PenTool size={14} /> Assigned to: <strong style={{ color: '#fff' }}>{t.assignee}</strong>
                                            </div>
                                            <button style={{ background: 'transparent', border: '1px solid currentColor', color: '#2979FF', padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer', transition: '0.2s' }} onMouseEnter={e => e.target.style.background = 'rgba(41, 121, 255, 0.1)'} onMouseLeave={e => e.target.style.background = 'transparent'}>
                                                Update Status
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Routine Tasks Kanban-lite */}
                        <div>
                            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Facility Routine</h4>
                            <div style={{ display: 'grid', gap: '10px' }}>
                                {infraTasks.map(task => (
                                    <div key={task.id} style={{ padding: '12px 16px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                                {task.type === 'Lighting' ? <Lightbulb size={18} color="#FFEB3B" /> : task.type === 'Cleaning' ? <Droplets size={18} color="#00E5FF" /> : task.type === 'Hardware' ? <Wrench size={18} color="#FF5252" /> : <ClipboardList size={18} color="#ce93d8" />}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: '#fff', marginBottom: '2px' }}>{task.title}</div>
                                                <div style={{ fontSize: '0.75rem', color: '#888' }}>Due: <span style={{ color: task.due === 'Today' ? '#FFC107' : task.due === 'Yesterday' ? '#FF5252' : '#aaa' }}>{task.due}</span></div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <span style={{ fontSize: '0.8rem', color: getStatusColor(task.status), fontWeight: 'bold' }}>{task.status}</span>
                                            <ChevronRight size={16} color="#555" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* COLUMN 3: Infrastructure & Analytics */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* EV Firmware Deploy Control */}
                    <div className="glass-card" style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(0,229,255,0.05) 0%, rgba(0,0,0,0) 100%)', flexShrink: 0 }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', fontWeight: 'bold' }}>
                            <Zap size={20} color="#00E5FF" /> EV Fleet Management
                        </h3>
                        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(0, 229, 255, 0.1)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                <span style={{ color: '#888', fontSize: '0.9rem' }}>Global Firmware ID</span>
                                <span style={{ fontFamily: 'monospace', color: '#00E5FF', fontWeight: 'bold' }}>{evFirmware.version}</span>
                            </div>
                            {evFirmware.updateAvailable ? (
                                <>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#FFC107', marginBottom: '8px', fontWeight: 'bold' }}>
                                        <span>v2.5.0 Patch Staged</span>
                                        <span>{evFirmware.progress}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
                                        <div style={{ width: `${evFirmware.progress}%`, height: '100%', background: 'linear-gradient(90deg, #00E5FF, #2979FF)', transition: 'width 0.3s', boxShadow: '0 0 10px rgba(0,229,255,0.5)' }}></div>
                                    </div>
                                    <button onClick={startUpdate} disabled={evFirmware.progress > 0} className="hover-glow" style={{ width: '100%', padding: '12px', background: 'rgba(0,229,255,0.1)', border: '1px solid #00E5FF', color: '#00E5FF', borderRadius: '6px', fontWeight: 'bold', cursor: evFirmware.progress > 0 ? 'not-allowed' : 'pointer', transition: '0.2s', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        {evFirmware.progress > 0 ? 'Deploying to Nodes...' : 'Execute Patch Rollout'}
                                    </button>
                                </>
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', background: 'rgba(0,230,118,0.1)', color: '#00E676', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 'bold', border: '1px solid rgba(0,230,118,0.3)' }}>
                                    <CheckCircle size={18} /> All 60 Units Synchronized
                                </div>
                            )}
                        </div>
                    </div>

                    {/* MTTR Analytics Chart */}
                    <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '180px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                                <Settings size={18} color="#E040FB" /> Resolution Velocity
                            </h3>
                            <select style={{ background: 'transparent', border: 'none', color: '#888', outline: 'none', cursor: 'pointer', fontSize: '0.8rem' }}>
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '15px' }}>Mean Time To Repair (Hrs)</p>
                        <div style={{ flex: 1, minHeight: 0 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={mttrData} margin={{ top: 5, right: 0, bottom: 0, left: -25 }}>
                                    <defs>
                                        <linearGradient id="colorMttr" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#E040FB" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#E040FB" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="day" stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ background: 'rgba(10,10,10,0.9)', border: '1px solid #333', borderRadius: '8px' }} itemStyle={{ color: '#E040FB', fontWeight: 'bold' }} />
                                    <Area type="monotone" dataKey="hrs" stroke="#E040FB" strokeWidth={3} fillOpacity={1} fill="url(#colorMttr)" activeDot={{ r: 6, fill: '#E040FB', stroke: '#fff' }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Maintenance;
