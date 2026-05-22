import React, { useState, useEffect, useRef } from 'react';
import { 
    ShieldAlert, Lock, Unlock, AlertTriangle, 
    Zap, MonitorPlay, Users, Radio, Navigation,
    CheckCircle, X, Maximize, AlertOctagon, Activity,
    Camera
} from 'lucide-react';

const SecurityHome = () => {
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));
    const [lastForceOpen, setLastForceOpen] = useState({ gate: null, time: 0 });
    const tickerRef = useRef(null);

    // MOCK DATA
    const [gates, setGates] = useState([
        { id: 'GT-01', name: 'North Main Entry', status: 'Online', barrier: 'Closed', voltage: '240.2V', throughput: '12/min' },
        { id: 'GT-02', name: 'South VIP Exit', status: 'Online', barrier: 'Closed', voltage: '238.5V', throughput: '4/min' }
    ]);

    const [anprLogs, setAnprLogs] = useState([
        { time: '14:02:11', plate: 'MH-04-AB-1234', type: 'Valid Booking', status: 'OPENING GATE', color: '#00E676' },
        { time: '14:02:45', plate: 'DL-8C-AA-5555', type: 'Walk-In Ticket', status: 'TICKET ISSUED', color: '#2979FF' },
        { time: '14:03:10', plate: 'UNRECOGNIZED', type: 'Manual Check', status: 'REQUIRED', color: '#FFC107', actionable: true },
        { time: '14:05:22', plate: 'MH-12-XY-9000', type: 'VIP Member', status: 'PRIORITY OPEN', color: '#E91E63' },
    ]);

    const [alerts, setAlerts] = useState([
        { id: 1, type: 'Watchlist Match', detail: 'PLATE: MH-01-BB-6666 detected at North Main Entry.', severity: 'critical', time: '2m ago' },
        { id: 2, type: 'Tailgating Detected', detail: 'Entry Event #822 @ Level B1 Ramp. 2 vehicles, 1 ticket.', severity: 'high', time: '5m ago' },
        { id: 3, type: 'Dispatch Request', detail: 'Valet Ramesh reports aggressive behavior at Level B2-C.', severity: 'medium', time: '12m ago' },
    ]);

    const [isManualModalOpen, setIsManualModalOpen] = useState(false);
    const [manualPlate, setManualPlate] = useState('');
    const [systemPulse, setSystemPulse] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
            setSystemPulse(p => !p);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (tickerRef.current) {
            tickerRef.current.scrollTop = tickerRef.current.scrollHeight;
        }
    }, [anprLogs]);

    const handleForceOpen = (gateId) => {
        const now = Date.now();
        if (lastForceOpen.gate === gateId && now - lastForceOpen.time < 2000) {
            alert(`🚨 EMERGENCY OVERRIDE: ${gateId} FORCED OPEN`);
            setLastForceOpen({ gate: null, time: 0 });
        } else {
            setLastForceOpen({ gate: gateId, time: now });
        }
    };

    const handleResolveAlert = (id) => {
        setAlerts(alerts.filter(a => a.id !== id));
    };

    const submitManualPlate = () => {
        if (manualPlate) {
            setAnprLogs([...anprLogs, { 
                time: new Date().toLocaleTimeString('en-US', { hour12: false }), 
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
        <div className="security-dashboard fade-in" style={{ 
            display: 'flex', flexDirection: 'column', gap: '24px', 
            minHeight: 'calc(100vh - 80px)', color: '#fff', fontFamily: '"Inter", sans-serif' 
        }}>
            
            {/* TOP BAR: HUD METRICS */}
            <div className="glass-panel" style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '16px 24px', borderRadius: '16px', flexShrink: 0,
                borderTop: '2px solid rgba(41,121,255,0.5)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ 
                            width: '12px', height: '12px', borderRadius: '50%', 
                            background: '#00E676', boxShadow: systemPulse ? '0 0 15px #00E676' : '0 0 5px #00E676',
                            transition: 'all 0.5s ease'
                        }}></div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM STATUS</div>
                            <div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>DEFCON 5 / SECURE</div>
                        </div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ACTIVE PATROLS</div>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Navigation size={16}/> 4 Units Deployed
                        </div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ZONE B1 CAP</div>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#FF3D00', textShadow: '0 0 10px rgba(255,61,0,0.5)' }}>
                            98% (Diverting)
                        </div>
                    </div>
                </div>
                <div style={{ 
                    fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', 
                    color: '#2979FF', textShadow: '0 0 20px rgba(41,121,255,0.4)', letterSpacing: '2px'
                }}>
                    {currentTime}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px', flex: 1 }}>
                
                {/* LEFT COLUMN: GATES & ANPR */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* GATE CONTROLS */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        {gates.map(gate => (
                            <div key={gate.id} className="glass-panel gate-card" style={{ 
                                padding: '24px', borderRadius: '20px', position: 'relative', overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column'
                            }}>
                                {/* Background Tech Grid */}
                                <div className="tech-grid-bg"></div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
                                    <div>
                                        <div style={{ color: '#2979FF', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '4px' }}>{gate.id}</div>
                                        <h2 style={{ fontSize: '1.6rem', fontWeight: '900', margin: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>{gate.name}</h2>
                                    </div>
                                    <div style={{ 
                                        padding: '6px 12px', borderRadius: '8px', background: 'rgba(0, 230, 118, 0.1)', 
                                        color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px',
                                        border: '1px solid rgba(0, 230, 118, 0.3)', display: 'flex', alignItems: 'center', gap: '8px'
                                    }}>
                                        <Activity size={14} className="pulse-icon" /> ONLINE
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
                                    <div className="metric-box">
                                        <div className="metric-label">BARRIER</div>
                                        <div className="metric-value" style={{ color: gate.barrier === 'Closed' ? '#888' : '#00E676' }}>
                                            {gate.barrier === 'Closed' ? <Lock size={16} /> : <Unlock size={16} />} {gate.barrier.toUpperCase()}
                                        </div>
                                    </div>
                                    <div className="metric-box">
                                        <div className="metric-label">VOLTAGE</div>
                                        <div className="metric-value" style={{ color: '#00E5FF' }}><Zap size={16} /> {gate.voltage}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px', marginTop: 'auto', position: 'relative', zIndex: 2 }}>
                                    <button 
                                        onClick={() => handleForceOpen(gate.id)}
                                        className={`btn-cyber ${lastForceOpen.gate === gate.id ? 'btn-danger-active' : 'btn-danger'}`}
                                    >
                                        <AlertTriangle size={18} /> {lastForceOpen.gate === gate.id ? 'CONFIRM FORCE?' : 'FORCE OPEN'}
                                    </button>
                                    <button className="btn-cyber btn-lockdown">
                                        <Lock size={16} /> LOCK
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ANPR LIVE TICKER */}
                    <div className="glass-panel" style={{ 
                        flex: 1, borderRadius: '20px', display: 'flex', flexDirection: 'column', 
                        border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' 
                    }}>
                        <div style={{ 
                            padding: '16px 24px', background: 'rgba(0,0,0,0.6)', borderBottom: '1px solid rgba(255,255,255,0.05)', 
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center' 
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Camera size={20} color="#00E5FF" />
                                <span style={{ fontWeight: '900', letterSpacing: '2px', fontSize: '0.9rem', color: '#fff' }}>ANPR LIVE STREAM</span>
                                <div className="recording-dot"></div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px' }}>FEED_01_OPTICAL</div>
                        </div>
                        
                        <div ref={tickerRef} className="custom-scroll" style={{ 
                            flex: 1, overflowY: 'auto', padding: '16px', 
                            fontFamily: '"JetBrains Mono", monospace', background: 'rgba(5,5,5,0.8)' 
                        }}>
                            {anprLogs.map((log, idx) => (
                                <div 
                                    key={idx} 
                                    onClick={log.actionable ? () => setIsManualModalOpen(true) : undefined}
                                    className={`log-row ${log.actionable ? 'actionable' : ''}`}
                                    style={{ 
                                        display: 'grid', gridTemplateColumns: '100px 70px 160px 1fr auto', 
                                        padding: '14px 16px', borderRadius: '8px', marginBottom: '8px',
                                        alignItems: 'center', borderLeft: `3px solid ${log.color}`
                                    }}
                                >
                                    <span style={{ color: '#666', fontSize: '0.85rem' }}>{log.time}</span>
                                    <div className="plate-badge">
                                        {log.plate.substring(0, 2)}
                                    </div>
                                    <span style={{ fontWeight: 'bold', color: log.actionable ? '#FFC107' : '#fff', fontSize: '1rem', letterSpacing: '1px' }}>
                                        {log.plate}
                                    </span>
                                    <span style={{ color: '#888', fontSize: '0.85rem' }}>{log.type.toUpperCase()}</span>
                                    <div style={{ 
                                        color: log.color, fontWeight: '900', fontSize: '0.85rem', 
                                        background: `${log.color}1A`, padding: '6px 12px', borderRadius: '6px',
                                        letterSpacing: '1px'
                                    }}>
                                        {log.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: ESCALATIONS */}
                <div className="glass-panel" style={{ 
                    borderRadius: '20px', display: 'flex', flexDirection: 'column', 
                    border: '1px solid rgba(239, 68, 68, 0.2)', overflow: 'hidden',
                    boxShadow: '0 0 30px rgba(239, 68, 68, 0.05)'
                }}>
                    <div style={{ 
                        padding: '24px', borderBottom: '1px solid rgba(239, 68, 68, 0.2)', 
                        background: 'linear-gradient(90deg, rgba(239,68,68,0.15) 0%, rgba(0,0,0,0) 100%)' 
                    }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: 0, fontWeight: '900', letterSpacing: '1px', fontSize: '1.2rem' }}>
                            <ShieldAlert size={24} color="#ef4444" className="pulse-icon" /> 
                            <span style={{ color: '#ef4444' }}>IMMEDIATE THREATS</span>
                        </h3>
                    </div>
                    
                    <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                        {alerts.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {alerts.map(alert => (
                                    <div key={alert.id} className={`threat-card ${alert.severity}`}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                                            <span className={`threat-badge ${alert.severity}`}>
                                                {alert.type.toUpperCase()}
                                            </span>
                                            <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>{alert.time}</span>
                                        </div>
                                        <p style={{ fontSize: '0.95rem', color: '#ddd', lineHeight: '1.5', margin: '0 0 20px 0' }}>{alert.detail}</p>
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            <button className="btn-cyber btn-outline" onClick={() => handleResolveAlert(alert.id)}>
                                                DISPATCH
                                            </button>
                                            <button className="btn-cyber btn-outline-danger" onClick={() => handleResolveAlert(alert.id)} style={{ padding: '0 16px' }}>
                                                <X size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px', opacity: 0.6 }}>
                                <div className="secure-shield-wrapper">
                                    <ShieldAlert size={60} color="#00E676" />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontWeight: '900', color: '#00E676', letterSpacing: '3px', fontSize: '1.2rem', marginBottom: '8px' }}>SYSTEM SECURE</div>
                                    <div style={{ fontSize: '0.85rem', color: '#888' }}>No active escalations detected.</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* MANUAL ENTRY MODAL */}
            {isManualModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#FFC107', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <AlertOctagon size={24} /> MANUAL ANPR INTERVENTION
                            </h3>
                            <button onClick={() => setIsManualModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <p style={{ color: '#aaa', fontSize: '0.95rem', marginBottom: '24px', lineHeight: '1.5' }}>
                            Optical recognition confidence below threshold. Review camera feed and enter plate manually to authorize access.
                        </p>
                        <input 
                            autoFocus
                            placeholder="ENTER LICENSE PLATE"
                            value={manualPlate}
                            onChange={(e) => setManualPlate(e.target.value)}
                            className="cyber-input"
                        />
                        <button onClick={submitManualPlate} className="btn-cyber btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}>
                            AUTHORIZE & OPEN GATE
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                .glass-panel {
                    background: rgba(15, 15, 20, 0.7);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                }
                
                .custom-scroll::-webkit-scrollbar { width: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }

                /* Animations */
                .fade-in { animation: fadeIn 0.4s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                
                .pulse-icon { animation: pulseOpacity 2s infinite alternate; }
                @keyframes pulseOpacity { from { opacity: 0.4; } to { opacity: 1; } }

                .recording-dot {
                    width: 8px; height: 8px; background: #ef4444; border-radius: 50%;
                    box-shadow: 0 0 10px #ef4444; animation: blink 1s infinite;
                }
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

                /* Cyber Buttons */
                .btn-cyber {
                    display: flex; alignItems: center; justifyContent: center; gap: 8px;
                    padding: 14px; border-radius: 12px; font-weight: 900; letter-spacing: 1px;
                    font-size: 0.85rem; cursor: pointer; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    text-transform: uppercase; outline: none; border: none;
                }
                
                .btn-danger {
                    background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.4); color: #ef4444;
                }
                .btn-danger:hover { background: rgba(239, 68, 68, 0.2); box-shadow: 0 0 20px rgba(239, 68, 68, 0.2); transform: translateY(-2px); }
                
                .btn-danger-active {
                    background: #ef4444; color: #fff; box-shadow: 0 0 20px #ef4444; animation: shake 0.5s infinite;
                }
                @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-2px); } 75% { transform: translateX(2px); } }

                .btn-lockdown { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #888; }
                .btn-lockdown:hover { background: rgba(255,255,255,0.1); color: #fff; }

                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; flex: 1; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.4); }
                
                .btn-outline-danger { background: transparent; border: 1px solid rgba(239, 68, 68, 0.3); color: #ef4444; }
                .btn-outline-danger:hover { background: rgba(239, 68, 68, 0.15); border-color: #ef4444; }

                .btn-primary { background: #FFC107; color: #000; box-shadow: 0 4px 20px rgba(255, 193, 7, 0.3); }
                .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 25px rgba(255, 193, 7, 0.5); }

                /* Metric Boxes */
                .metric-box {
                    background: rgba(0,0,0,0.4); padding: 16px; border-radius: 12px;
                    border: 1px solid rgba(255,255,255,0.03);
                }
                .metric-label { font-size: 0.65rem; color: #666; font-weight: 900; letter-spacing: 2px; margin-bottom: 8px; }
                .metric-value { font-size: 1.1rem; font-weight: 900; display: flex; alignItems: center; gap: 8px; font-family: "JetBrains Mono", monospace; }

                /* Ticker Rows */
                .log-row { background: rgba(255,255,255,0.02); transition: all 0.2s; border: 1px solid transparent; }
                .log-row:hover { background: rgba(255,255,255,0.05); }
                .log-row.actionable { 
                    background: rgba(255,193,7,0.05); cursor: pointer; 
                    border: 1px dashed rgba(255,193,7,0.3); border-left: 3px solid #FFC107 !important;
                }
                .log-row.actionable:hover { background: rgba(255,193,7,0.1); transform: translateX(4px); border-color: rgba(255,193,7,0.6); box-shadow: 0 4px 15px rgba(255,193,7,0.1); }
                
                .plate-badge {
                    background: #111; border: 1px solid #333; border-radius: 4px; padding: 4px;
                    font-size: 0.65rem; color: #888; text-align: center; font-weight: bold; width: 40px;
                }

                /* Threat Cards */
                .threat-card {
                    padding: 20px; border-radius: 16px; position: relative; overflow: hidden;
                    background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);
                }
                .threat-card.critical {
                    background: rgba(239, 68, 68, 0.05); border: 1px solid rgba(239, 68, 68, 0.3);
                    box-shadow: inset 0 0 20px rgba(239, 68, 68, 0.05);
                }
                
                .threat-badge {
                    font-size: 0.7rem; font-weight: 900; padding: 6px 10px; border-radius: 6px; letter-spacing: 1px;
                }
                .threat-badge.critical { background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }
                .threat-badge.high { background: rgba(255, 145, 0, 0.15); color: #FF9100; border: 1px solid rgba(255, 145, 0, 0.3); }
                .threat-badge.medium { background: rgba(255, 193, 7, 0.15); color: #FFC107; border: 1px solid rgba(255, 193, 7, 0.3); }

                /* Secure Shield Glow */
                .secure-shield-wrapper {
                    position: relative; width: 100px; height: 100px; display: flex; align-items: center; justify-content: center;
                    border-radius: 50%; background: rgba(0, 230, 118, 0.05); border: 1px solid rgba(0, 230, 118, 0.2);
                    box-shadow: 0 0 40px rgba(0, 230, 118, 0.1);
                }

                /* Modals & Inputs */
                .modal-backdrop {
                    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
                    display: flex; align-items: center; justify-content: center; z-index: 1000;
                    animation: fadeIn 0.2s ease-out;
                }
                .modal-content {
                    width: 500px; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                }
                
                .cyber-input {
                    width: 100%; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
                    padding: 20px; border-radius: 12px; color: #fff; font-size: 1.5rem;
                    text-align: center; font-family: "JetBrains Mono", monospace; font-weight: 900;
                    letter-spacing: 4px; margin-bottom: 24px; text-transform: uppercase;
                    transition: all 0.3s;
                }
                .cyber-input:focus {
                    outline: none; border-color: #FFC107; box-shadow: 0 0 15px rgba(255, 193, 7, 0.2);
                }

                /* Tech Grid Background */
                .tech-grid-bg {
                    position: absolute; inset: 0; opacity: 0.1; z-index: 1; pointer-events: none;
                    background-image: 
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
                    background-size: 20px 20px;
                }
            `}</style>
        </div>
    );
};

export default SecurityHome;

