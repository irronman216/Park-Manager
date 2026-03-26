import React, { useState, useEffect, useRef } from 'react';
import { 
    ShieldAlert, Lock, Unlock, AlertTriangle, Radio, 
    MonitorPlay, Zap, Activity, Users, ShieldCheck, 
    PhoneCall, Bell, Signal, Search, X, ChevronRight,
    ArrowUpCircle, ArrowDownCircle, AlertOctagon, Info
} from 'lucide-react';

const SecurityHome = () => {
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
    const [lastForceOpen, setLastForceOpen] = useState({ gate: null, time: 0 });
    const tickerRef = useRef(null);

    // MOCK DATA
    const [gates, setGates] = useState([
        { id: 'Gate A', name: 'North Entry', status: 'Online', barrier: 'Closed', voltage: '240V' },
        { id: 'Gate B', name: 'Main Exit', status: 'Online', barrier: 'Closed', voltage: '238V' }
    ]);

    const [anprLogs, setAnprLogs] = useState([
        { time: '14:02:11', plate: 'MH-04-AB-1234', type: 'Valid Booking', status: 'OPENING GATE', color: '#00E676' },
        { time: '14:02:45', plate: 'DL-8C-AA-5555', type: 'Walk-In', status: 'TICKET ISSUED', color: '#2979FF' },
        { time: '14:03:10', plate: 'UNRECOGNIZED', type: 'Manual Check', status: 'REQUIRED', color: '#FFC107', actionable: true },
        { time: '14:05:22', plate: 'MH-12-XY-9000', type: 'VIP Member', status: 'PRIORITY OPEN', color: '#E91E63' },
    ]);

    const [alerts, setAlerts] = useState([
        { id: 1, type: 'Watchlist Match', detail: 'PLATE: MH-01-BB-6666 detected at Gate A.', severity: 'critical', time: '2m ago' },
        { id: 2, type: 'Tailgating Detected', detail: 'Entry Event #822 @ Level B1 Ramp.', severity: 'high', time: '5m ago' },
        { id: 3, type: 'Dispatch Request', detail: 'Valet Ramesh reports aggressive behavior at Level B2-C.', severity: 'medium', time: '12m ago' },
    ]);

    const [isManualModalOpen, setIsManualModalOpen] = useState(false);
    const [manualPlate, setManualPlate] = useState('');

    // Update time every second
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Auto-scroll ticker
    useEffect(() => {
        if (tickerRef.current) {
            tickerRef.current.scrollTop = tickerRef.current.scrollHeight;
        }
    }, [anprLogs]);

    const handleForceOpen = (gateId) => {
        const now = Date.now();
        if (lastForceOpen.gate === gateId && now - lastForceOpen.time < 2000) {
            // Success
            alert(`🚨 EMERGENCY OVERRIDE: ${gateId} FORCED OPEN`);
            setLastForceOpen({ gate: null, time: 0 });
        } else {
            setLastForceOpen({ gate: gateId, time: now });
        }
    };

    const handleResolveAlert = (id) => {
        setAlerts(alerts.filter(a => a.id !== id));
    };

    const handleManualCheck = () => {
        setIsManualModalOpen(true);
    };

    const submitManualPlate = () => {
        if (manualPlate) {
            setAnprLogs([...anprLogs, { 
                time: new Date().toLocaleTimeString([], { hour12: false }), 
                plate: manualPlate.toUpperCase(), 
                type: 'Manual Override', 
                status: 'GRANTED', 
                color: '#00E676' 
            }]);
            setIsManualModalOpen(false);
            setManualPlate('');
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'calc(100vh - 100px)', color: '#fff' }}>
            
            {/* TOP SUMMARY BAR */}
            <div style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '0.75rem 1.5rem', background: 'rgba(255,255,255,0.03)', 
                borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)',
                flexShrink: 0
            }}>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 10px #00E676' }}></div>
                        <span style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold', letterSpacing: '1px' }}>SYSTEM OPERATIONAL</span>
                    </div>
                    <div style={{ fontSize: '0.9rem' }}>
                        <span style={{ color: '#666' }}>Occupancy:</span> <span style={{ color: '#FF3D00', textShadow: '0 0 10px rgba(255,61,0,0.5)', fontWeight: 'bold' }}>B1: 98% (Diverting)</span>
                    </div>
                    <div style={{ fontSize: '0.9rem' }}>
                        <span style={{ color: '#666' }}>Patrol:</span> <span style={{ color: '#2979FF' }}>3 Guards Active</span>
                    </div>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'mono', color: '#2979FF' }}>{currentTime}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem', flex: 1, minHeight: 0 }}>
                
                {/* LEFT: GATES & ANPR */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: 0 }}>
                    
                    {/* GATE HUD */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        {gates.map(gate => (
                            <div key={gate.id} className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                                    <div>
                                        <div style={{ color: '#2979FF', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '4px' }}>ACCESS POINT {gate.id.split(' ')[1]}</div>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{gate.name}</h2>
                                    </div>
                                    <div style={{ 
                                        padding: '6px 12px', borderRadius: '20px', background: 'rgba(0, 230, 118, 0.1)', 
                                        color: '#00E676', fontSize: '0.7rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px'
                                    }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676' }}></div> ONLINE
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                                    <div style={{ flex: 1, background: '#111', padding: '1rem', borderRadius: '12px', border: '1px solid #222' }}>
                                        <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '4px' }}>BARRIER</div>
                                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: gate.barrier === 'Closed' ? '#888' : '#00E676' }}>
                                            {gate.barrier === 'Closed' ? <Lock size={16} /> : <Unlock size={16} />} {gate.barrier.toUpperCase()}
                                        </div>
                                    </div>
                                    <div style={{ flex: 1, background: '#111', padding: '1rem', borderRadius: '12px', border: '1px solid #222' }}>
                                        <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '4px' }}>VOLTAGE</div>
                                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF' }}>{gate.voltage}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }}>
                                    <button 
                                        onDoubleClick={() => handleForceOpen(gate.id)}
                                        onClick={() => handleForceOpen(gate.id)}
                                        style={{ 
                                            padding: '16px', background: 'rgba(239, 68, 68, 0.05)', 
                                            border: '1px solid #ef4444', color: '#ef4444', borderRadius: '12px',
                                            fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                                        }}
                                        className={lastForceOpen.gate === gate.id ? 'pulse-red' : 'panic-btn-red'}
                                    >
                                        <AlertTriangle size={18} /> {lastForceOpen.gate === gate.id ? 'DOUBLE-CLICK!' : 'FORCE OPEN'}
                                    </button>
                                    <button style={{ 
                                        padding: '16px', background: '#222', 
                                        border: '1px solid #333', color: '#fff', borderRadius: '12px',
                                        fontWeight: 'bold', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                    }}>
                                        <Lock size={16} /> LOCKDOWN
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ANPR TICKER */}
                    <div className="glass-card" style={{ flex: 2, minHeight: '350px', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.5)' }}>
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Zap size={18} color="#2979FF" />
                                <span style={{ fontWeight: 'bold', letterSpacing: '1px', fontSize: '0.9rem' }}>ANPR SCAN STREAM</span>
                            </div>
                            <div style={{ background: '#111', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', color: '#666' }}>LIVE_FEED_01</div>
                        </div>
                        <div 
                            ref={tickerRef}
                            className="custom-scroll" 
                            style={{ flex: 1, overflowY: 'auto', padding: '1rem', fontFamily: '"JetBrains Mono", monospace' }}
                        >
                            {anprLogs.map((log, idx) => (
                                <div 
                                    key={idx} 
                                    onClick={log.actionable ? handleManualCheck : undefined}
                                    style={{ 
                                        display: 'grid', gridTemplateColumns: '100px 60px 150px 150px 1fr', 
                                        padding: '10px 12px', borderRadius: '6px', marginBottom: '4px',
                                        background: log.actionable ? 'rgba(255,193,7,0.05)' : 'transparent',
                                        cursor: log.actionable ? 'pointer' : 'default',
                                        border: log.actionable ? '1px dashed rgba(255,193,7,0.2)' : 'none',
                                        transition: 'all 0.2s',
                                        alignItems: 'center'
                                    }}
                                    className={log.actionable ? 'ticker-item-actionable' : ''}
                                >
                                    <span style={{ color: '#444', fontSize: '0.8rem' }}>[{log.time}]</span>
                                    <div style={{ width: '40px', height: '22px', background: '#222', borderRadius: '2px', border: '1px solid #333', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <div style={{ fontSize: '8px', color: '#888', letterSpacing: '1px' }}>{log.plate.slice(0, 4)}</div>
                                    </div>
                                    <span style={{ fontWeight: 'bold', color: log.actionable ? '#FFC107' : '#fff', paddingLeft: '15px' }}>{log.plate}</span>
                                    <span style={{ color: '#666' }}>• {log.type}</span>
                                    <span style={{ color: log.color, textAlign: 'right', fontWeight: 'bold' }}>• {log.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT: ESCALATION PANEL */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid #222', background: '#111' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                            <ShieldAlert size={20} color="#ff4d4d" /> IMMEDIATE THREATS
                        </h3>
                    </div>
                    <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                        {alerts.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {alerts.map(alert => (
                                    <div key={alert.id} 
                                        style={{ 
                                            padding: '1.25rem', borderRadius: '12px', 
                                            background: alert.severity === 'critical' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(255,255,255,0.02)',
                                            border: alert.severity === 'critical' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid #222',
                                            position: 'relative'
                                        }}
                                        className={alert.severity === 'critical' ? 'critical-alert-glow' : ''}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ 
                                                fontSize: '0.7rem', fontWeight: 'bold', padding: '4px 8px', borderRadius: '4px',
                                                background: alert.severity === 'critical' ? '#ef4444' : '#666', color: '#fff'
                                            }}>
                                                {alert.type.toUpperCase()}
                                            </span>
                                            <span style={{ fontSize: '0.7rem', color: '#444' }}>{alert.time}</span>
                                        </div>
                                        <p style={{ fontSize: '0.85rem', color: '#ccc', lineHeight: '1.4', marginBottom: '1.25rem' }}>{alert.detail}</p>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button 
                                                onClick={() => handleResolveAlert(alert.id)}
                                                style={{ flex: 1, padding: '8px', background: '#222', border: '1px solid #333', color: '#fff', fontSize: '0.75rem', borderRadius: '6px', cursor: 'pointer' }}
                                            >
                                                Dispatch Self
                                            </button>
                                            <button 
                                                onClick={() => handleResolveAlert(alert.id)}
                                                style={{ padding: '8px', background: 'none', border: 'none', color: '#444', cursor: 'pointer' }}
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.5, gap: '20px' }}>
                                <div style={{ 
                                    width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 230, 118, 0.05)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0, 230, 118, 0.2)'
                                }}>
                                    <ShieldCheck size={40} color="#00E676" />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontWeight: 'bold', color: '#00E676', letterSpacing: '1px', fontSize: '0.9rem' }}>SYSTEM SECURE</div>
                                    <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '4px' }}>No active escalations.</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* MANUAL ENTRY MODAL */}
            {isManualModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ width: '400px', background: '#0a0a0a', border: '1px solid #333', borderRadius: '24px', padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Manual ANPR Intervention</h3>
                            <button onClick={() => setIsManualModalOpen(false)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X /></button>
                        </div>
                        <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Automated recognition failed. Please enter the license plate number manually.</p>
                        <input 
                            autoFocus
                            placeholder="Enter License Plate"
                            value={manualPlate}
                            onChange={(e) => setManualPlate(e.target.value)}
                            style={{ 
                                width: '100%', background: '#000', border: '1px solid #333', 
                                padding: '15px', borderRadius: '12px', color: '#fff', fontSize: '1.1rem',
                                textAlign: 'center', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.5rem'
                            }}
                        />
                        <button 
                            onClick={submitManualPlate}
                            style={{ width: '100%', padding: '15px', background: '#2979FF', border: 'none', color: '#fff', borderRadius: '12px', fontWeight: 'bold' }}
                        >
                            Log plate & OPEN GATE
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                .glass-card {
                    background: rgba(255, 255, 255, 0.02);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 20px;
                }
                .custom-scroll::-webkit-scrollbar { width: 5px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #222; border-radius: 5px; }
                
                .pulse-red {
                    animation: pulse-red 1s infinite alternate;
                }
                @keyframes pulse-red {
                    from { box-shadow: 0 0 5px #ef4444; background: rgba(239, 68, 68, 0.1); }
                    to { box-shadow: 0 0 20px #ef4444; background: #ef4444; color: #fff; }
                }

                .panic-btn-red {
                    animation: subtle-red-glow 2s infinite;
                }
                @keyframes subtle-red-glow {
                    0% { background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 5px rgba(239, 68, 68, 0.05); }
                    50% { background: rgba(239, 68, 68, 0.08); box-shadow: 0 0 15px rgba(239, 68, 68, 0.1); }
                    100% { background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 5px rgba(239, 68, 68, 0.05); }
                }
                
                .critical-alert-glow {
                    animation: critical-glow 2s infinite;
                }
                @keyframes critical-glow {
                    0% { border-color: rgba(239, 68, 68, 0.3); }
                    50% { border-color: rgba(239, 68, 68, 0.8); background: rgba(239, 68, 68, 0.1); }
                    100% { border-color: rgba(239, 68, 68, 0.3); }
                }
                
                .ticker-item-actionable:hover {
                    background: rgba(255,193,7,0.1) !important;
                    transform: translateX(5px);
                }
            `}</style>
        </div>
    );
};

export default SecurityHome;
