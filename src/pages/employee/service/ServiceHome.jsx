// Dummy commit to trigger GitHub contribution graph update
import React, { useState, useEffect } from 'react';
import { 
    Zap, Droplets, Wrench, Users, 
    AlertTriangle, ArrowRight, Battery, 
    CheckCircle2, Bell, Clock, Terminal,
    Activity, ShieldAlert, ChevronRight,
    Play, Info
} from 'lucide-react';

const COLORS = {
    safetyYellow: '#FFC107',
    neonRed: '#ef4444',
    neonGreen: '#00E676',
    securityBlue: '#2979FF',
    bg: '#0a0a0a',
    card: '#111',
    border: '#1a1a1a',
    textMuted: '#a1a1aa' // Brightened for visibility
};

const handlePingValet = (bay) => {
    alert(`Valet pinged for Bay ${bay}!`);
};

// Fixed focus loss issue on search bar by moving component outside
const TelemetryGrid = () => {
    const [searchQuery, setSearchQuery] = useState('');
    
    const [washBays, setWashBays] = useState([
        { id: 'BAY A', status: 'FOAMING', car: 'BMW MH-01', p: 40, active: true },
        { id: 'BAY B', status: 'DRYING', car: 'AUDI DL-8C', p: 85, active: true },
        { id: 'BAY C', status: 'IDLE', car: 'None', p: 0, active: false }
    ]);

    const [washQueue, setWashQueue] = useState([
        { id: 'Q1', car: 'MERCEDES KL-07' },
        { id: 'Q2', car: 'TESLA MH-02' },
        { id: 'Q3', car: 'PORSCHE DL-01' }
    ]);

    const getBatteryColor = (val) => {
        if (val >= 80) return COLORS.neonGreen;
        if (val >= 40) return COLORS.safetyYellow;
        return COLORS.neonRed;
    };

    const allBays = [
        { id: 'B1', val: 82 }, { id: 'B2', val: 45 }, { id: 'B3', val: 99 },
        { id: 'B4', val: 12 }, { id: 'B5', val: 68 }, { id: 'B6', val: 100 },
        { id: 'B7', val: 30 }, { id: 'B8', val: 55 }, { id: 'B9', val: 90 },
        { id: 'B10', val: 5 }, { id: 'B11', val: 72 }, { id: 'B12', val: 100 }
    ];

    const filteredBays = allBays.filter(bay => 
        bay.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleReleaseCar = (bayId) => {
        setWashBays(prev => prev.map(bay => 
            bay.id === bayId ? { ...bay, status: 'IDLE', car: 'None', p: 0, active: false } : bay
        ));
    };

    const handleAcceptCar = (bayId) => {
        setWashBays(prev => prev.map(bay => 
            bay.id === bayId ? { ...bay, status: 'FOAMING', active: true } : bay
        ));
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setWashBays(prevBays => prevBays.map(bay => {
                if (bay.active && bay.p < 100) {
                    return { ...bay, p: Math.min(bay.p + 5, 100) };
                } else if (bay.active && bay.p === 100) {
                    if (bay.status === 'FOAMING') return { ...bay, status: 'DRYING', p: 0 };
                    if (bay.status === 'DRYING') return { ...bay, status: 'COMPLETE', p: 100 };
                }
                return bay;
            }));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const idleBay = washBays.find(b => b.status === 'IDLE');
        if (idleBay && washQueue.length > 0) {
            const nextCar = washQueue[0];
            setWashBays(prev => prev.map(b => 
                b.id === idleBay.id ? { ...b, status: 'WAITING', car: nextCar.car, p: 0, active: false } : b
            ));
            setWashQueue(prev => prev.slice(1));
        }
    }, [washBays, washQueue]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* EV GRID */}
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '32px', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: COLORS.neonGreen, margin: 0 }}>⚡ PREMIUM EV GRID</h3>
                    <input 
                        type="text" 
                        placeholder="Search Bay..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ 
                            background: '#050505', 
                            border: '1px solid #1a1a1a', 
                            borderRadius: '8px', 
                            padding: '6px 12px', 
                            color: '#fff', 
                            fontSize: '0.8rem',
                            width: '120px'
                        }}
                    />
                </div>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(3, 1fr)', 
                    gap: '12px',
                    maxHeight: '220px',
                    overflowY: 'auto',
                    paddingRight: '4px'
                }} className="custom-scroll">
                    {filteredBays.map(bay => (
                        <div key={bay.id} style={{ 
                            background: '#050505', border: '1px solid #1a1a1a', borderRadius: '16px', 
                            padding: '12px', textAlign: 'center' 
                        }}>
                            <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold', marginBottom: '6px' }}>BAY {bay.id}</div>
                            <Battery size={20} color={getBatteryColor(bay.val)} style={{ marginBottom: '4px' }} />
                            <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#fff' }}>{bay.val}%</div>
                            {bay.val === 100 && (
                                <button 
                                    onClick={() => handlePingValet(bay.id)}
                                    style={{ 
                                        marginTop: '8px', width: '100%', background: 'linear-gradient(45deg, #FFC107, #FF8F00)', border: 'none',
                                        padding: '6px', borderRadius: '8px', fontSize: '0.65rem', fontWeight: 'bold', color: '#000', cursor: 'pointer',
                                        boxShadow: '0 4px 10px rgba(255, 193, 7, 0.3)'
                                    }}
                                >
                                    🛎️ PING VALET
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* WASH PIPELINE */}
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '32px', padding: '2rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.5rem', color: COLORS.safetyYellow }}>💧 WASH PIPELINE</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {washBays.map(bay => (
                        <div key={bay.id} style={{ background: '#050505', borderRadius: '16px', padding: '16px', border: '1px solid #1a1a1a', opacity: bay.active ? 1 : 0.5 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#888' }}>{bay.id} : {bay.car}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ fontSize: '0.65rem', fontWeight: '900', color: (bay.active || bay.status === 'WAITING') ? COLORS.safetyYellow : '#444' }}>{bay.status}</span>
                                    {bay.status === 'COMPLETE' && (
                                        <button 
                                            onClick={() => handleReleaseCar(bay.id)}
                                            style={{ 
                                                background: COLORS.neonGreen, color: '#000', border: 'none',
                                                padding: '2px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 'bold', cursor: 'pointer'
                                            }}
                                        >
                                            RELEASE
                                        </button>
                                    )}
                                    {bay.status === 'WAITING' && (
                                        <button 
                                            onClick={() => handleAcceptCar(bay.id)}
                                            style={{ 
                                                background: COLORS.safetyYellow, color: '#000', border: 'none',
                                                padding: '2px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 'bold', cursor: 'pointer'
                                            }}
                                        >
                                            ACCEPT
                                        </button>
                                    )}
                                </div>
                            </div>
                            {bay.active && bay.status !== 'COMPLETE' && (
                                <div style={{ height: '6px', background: '#111', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{ width: `${bay.p}%`, height: '100%', background: COLORS.safetyYellow }} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* QUEUE */}
                {washQueue.length > 0 && (
                    <div style={{ marginTop: '1.5rem', borderTop: '1px solid #1a1a1a', paddingTop: '1rem' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#444', marginBottom: '8px', letterSpacing: '1px' }}>PENDING QUEUE ({washQueue.length})</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {washQueue.map(item => (
                                <div key={item.id} style={{ fontSize: '0.7rem', color: '#888', background: '#050505', padding: '6px 12px', borderRadius: '8px', border: '1px solid #111' }}>
                                    {item.id} : {item.car}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const ServiceHome = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const [feedItems, setFeedItems] = useState([
        { type: 'CRITICAL', time: '14:22:01', text: 'Sector B2 Occupancy Sensor (Node 44) Offline. Auto-creating Work Order...', color: COLORS.neonRed },
        { type: 'INFO', time: '14:21:45', text: 'Level A1 HVAC recalibration completed. Systems optimal.', color: '#444', textColor: '#fff' },
        { type: 'ALERT', time: '14:20:12', text: 'Gate B motor heat spike detected (68°C). Monitoring...', color: COLORS.safetyYellow },
        { type: 'STATUS', time: '14:18:30', text: 'EV Supercharger EV-104 handshake successful. Charging started.', color: COLORS.neonGreen }
    ]);

    const handleDispatch = (id) => {
        alert(`Tech dispatched for ${id}!`);
    };


    useEffect(() => {
        const events = [
            { type: 'INFO', text: 'Sector C3 lighting switched to power-save mode.' },
            { type: 'ALERT', text: 'Drainage pump 2 running above normal load.' },
            { type: 'STATUS', text: 'Wash Bay A soap levels refilled.' },
            { type: 'CRITICAL', text: 'Fire door 3 unlatched. Security notified.' }
        ];

        const interval = setInterval(() => {
            const randomEvent = events[Math.floor(Math.random() * events.length)];
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            
            setFeedItems(prev => [
                { 
                    type: randomEvent.type, 
                    time: timeStr, 
                    text: randomEvent.text,
                    color: randomEvent.type === 'CRITICAL' ? COLORS.neonRed : 
                           randomEvent.type === 'ALERT' ? COLORS.safetyYellow : 
                           randomEvent.type === 'STATUS' ? COLORS.neonGreen : '#444',
                    textColor: randomEvent.type === 'INFO' ? '#fff' : '#000'
                },
                ...prev.slice(0, 5) // Keep last 6 items
            ]);
        }, 5000); // Every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const [alerts, setAlerts] = useState([
        { id: 'HW-44', type: 'CRITICAL', title: 'Boom Barrier Gate B - Motor Jammed', loc: 'Level B2 Entry', color: COLORS.neonRed, status: 'Pending', progress: 0 },
        { id: 'SRV-12', type: 'REQUEST', title: 'Customer Requested Jump-Start', loc: 'Slot C4 - Level B2', color: COLORS.safetyYellow, status: 'Pending', progress: 0 },
        { id: 'EV-03', type: 'HARDWARE', title: 'EV-Station 03 - Comm Failure', loc: 'Level B1 - EV Zone', color: COLORS.neonRed, status: 'Pending', progress: 0 },
        { id: 'WSH-05', type: 'QUEUE', title: 'Wash Bay 2 - Water Pressure Drop', loc: 'Level B1 - Wash Zone', color: COLORS.safetyYellow, status: 'Pending', progress: 0 }
    ]);

    const handleDispatchClick = (id) => {
        setAlerts(prev => prev.map(alert => 
            alert.id === id ? { ...alert, status: 'In Progress' } : alert
        ));
    };

    const handleCompleteClick = (id) => {
        setAlerts(prev => prev.filter(alert => alert.id !== id));
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setAlerts(prev => prev.map(alert => {
                if (alert.status === 'In Progress' && alert.progress < 100) {
                    return { ...alert, progress: Math.min(alert.progress + 10, 100) };
                }
                return alert;
            }));
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // 1. FACILITY VITALS
    const VitalsRow = () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {[
                { label: '⚡ EV NETWORK', val: '8/10', sub: 'Bays Active', color: COLORS.neonGreen },
                { label: '💧 WASH QUEUE', val: '05', sub: 'Bottleneck! (+12m)', color: COLORS.safetyYellow },
                { label: '🔧 HARDWARE HEALTH', val: '98.5%', sub: '2 Sensors Offline', color: COLORS.neonRed, action: 'View →' },
                { label: '👷 ACTIVE TECHS', val: '04', sub: 'On Duty Floor', color: COLORS.safetyYellow }
            ].map((stat, idx) => (
                <div key={idx} style={{ 
                    background: COLORS.card, border: `1px solid ${COLORS.border}`, 
                    borderRadius: '24px', padding: '1.75rem', position: 'relative', overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: stat.color }} />
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: COLORS.textMuted, letterSpacing: '2px', marginBottom: '8px' }}>{stat.label}</div>
                    <div style={{ fontSize: '3.5rem', fontWeight: '900', color: '#fff', lineHeight: '1' }}>{stat.val}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: stat.color }}>{stat.sub}</div>
                        {stat.action && (
                            <a href="#sensors" style={{ fontSize: '0.8rem', fontWeight: 'bold', color: COLORS.neonRed, textDecoration: 'none' }}>{stat.action}</a>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );

    // 2. URGENT TRIAGE BOARD (LEFT)
    const TriageBoard = () => (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '32px', padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>Urgent Dispatch Triage</h3>
                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#000', background: COLORS.safetyYellow, padding: '4px 8px', borderRadius: '12px' }}>LVL: PRIORITY-1 [ACTIVE]</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {alerts.map((alert, idx) => (
                    <div key={idx} style={{ 
                        background: '#050505', border: '1px solid #1a1a1a', borderRadius: '20px', 
                        padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        position: 'relative', borderLeft: `4px solid ${alert.color}`,
                        boxShadow: `inset 10px 0 20px ${alert.color}05`
                    }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    fontWeight: '900', 
                                    color: alert.color, 
                                    letterSpacing: '1px',
                                    background: `rgba(${alert.color === COLORS.neonRed ? '239, 68, 68' : '255, 193, 7'}, 0.1)`,
                                    padding: '2px 6px',
                                    borderRadius: '4px'
                                }}>{alert.type}</span>
                                <span style={{ color: '#333' }}>|</span>
                                <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#444' }}>ID: {alert.id}</span>
                            </div>
                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{alert.title}</div>
                            <div style={{ fontSize: '0.75rem', color: '#666', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Clock size={12} /> Live since {idx + 2}m ago • {alert.loc}
                            </div>
                        </div>
                        {alert.status === 'Pending' ? (
                            <button 
                                onClick={() => handleDispatchClick(alert.id)}
                                style={{ 
                                    background: COLORS.safetyYellow, color: '#050505', border: 'none', 
                                    padding: '12px 20px', borderRadius: '12px', fontWeight: '900', fontSize: '0.75rem',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                                    boxShadow: `0 0 20px ${COLORS.safetyYellow}22`
                                }}
                            >
                                DISPATCH TECH <ArrowRight size={14} />
                            </button>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ height: '6px', width: '100px', background: '#111', borderRadius: '10px', overflow: 'hidden' }}>
                                        <div style={{ width: `${alert.progress}%`, height: '100%', background: COLORS.neonGreen }} />
                                    </div>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: COLORS.neonGreen }}>{alert.progress}%</span>
                                </div>
                                <button 
                                    onClick={() => handleCompleteClick(alert.id)}
                                    style={{ 
                                        background: alert.progress === 100 ? COLORS.neonGreen : '#222', 
                                        color: alert.progress === 100 ? '#000' : '#666', 
                                        border: 'none', 
                                        padding: '8px 16px', borderRadius: '8px', fontWeight: '900', fontSize: '0.7rem',
                                        cursor: alert.progress === 100 ? 'pointer' : 'not-allowed',
                                        display: 'flex', alignItems: 'center', gap: '6px'
                                    }}
                                    disabled={alert.progress < 100}
                                >
                                    {alert.progress === 100 ? 'CLEAR LOG' : 'IN PROGRESS'} <CheckCircle2 size={12} />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );


    // 4. MAINTENANCE FEED (BOTTOM)
    const MaintenanceFeed = () => (
        <div style={{ background: '#050505', border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '1.5rem', height: 'auto', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem', color: '#fff' }}>
                <Terminal size={18} />
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px' }}>LIVE MAINTENANCE INFRASTRUCTURE FEED</span>
            </div>
            <div style={{ fontFamily: '"Cascadia Code", "Fira Code", monospace', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {feedItems.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ background: item.color, color: item.textColor || '#000', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>{item.type}</span>
                        <span style={{ color: '#aaa' }}>{item.time} - {item.text}</span>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflowY: 'auto' }} className="custom-scroll">
            <VitalsRow />
            
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                <TriageBoard />
                <TelemetryGrid />
            </div>

            <MaintenanceFeed />

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ServiceHome;
