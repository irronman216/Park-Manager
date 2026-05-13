import React, { useState, useEffect } from 'react';
import { 
    Zap, Battery, AlertTriangle, Clock, 
    Lock, ShieldAlert, Users, ArrowRight,
    Thermometer, Activity, Gauge, Bell, 
    CreditCard, History, MoreVertical,
    AlertCircle, ChevronRight, HardDrive,
    Cpu, RefreshCw
} from 'lucide-react';

const EVCharging = () => {
    const [chargers, setChargers] = useState([
        { id: 'BAY-01', status: 'active', percent: 84, timeLeft: '22m', plate: 'MH-04-EV-2024', kw: 50, temp: 42 },
        { id: 'BAY-02', status: 'idle', percent: 100, idleTime: '14m', penalty: 50, plate: 'MH-04-DL-1102' },
        { id: 'BAY-03', status: 'available' },
        { id: 'BAY-04', status: 'fault', errorCode: 'E-404', errorDesc: 'COMM_FAILURE' },
        { id: 'BAY-05', status: 'active', percent: 45, timeLeft: '58m', plate: 'GA-02-B-9988', kw: 120, temp: 48 },
        { id: 'BAY-06', status: 'active', percent: 12, timeLeft: '1h 10m', plate: 'MH-12-XX-0001', kw: 150, temp: 52 },
        { id: 'BAY-07', status: 'available' },
        { id: 'BAY-08', status: 'idle', percent: 100, idleTime: '4m', penalty: 15, plate: 'KA-01-EE-7766' },
        { id: 'BAY-09', status: 'active', percent: 92, timeLeft: '8m', plate: 'MH-04-EV-2025', kw: 45, temp: 40 },
        { id: 'BAY-10', status: 'fault', errorCode: 'E-102', errorDesc: 'VOLTAGE_SPIKE' },
        { id: 'BAY-11', status: 'available' },
        { id: 'BAY-12', status: 'active', percent: 65, timeLeft: '35m', plate: 'DL-01-EV-3344', kw: 80, temp: 44 },
    ]);

    const [queue, setQueue] = useState([
        { plate: 'MH-01-AB-1234', type: 'Wash+Charge', tier: 'VIP', wait: '8m' },
        { plate: 'DL-03-CC-5678', type: 'Ex-Charge', tier: 'Premium', wait: '15m' },
        { plate: 'KA-05-DD-9101', type: 'Standard', tier: 'Regular', wait: '25m' },
    ]);

    const [isDiagnosing, setIsDiagnosing] = useState(false);

    const handleDispatchValet = (id) => {
        setChargers(chargers.map(c => 
            c.id === id ? { ...c, status: 'available' } : c
        ));
    };

    const handleAssign = (id) => {
        setChargers(chargers.map(c => 
            c.id === id ? { 
                id: c.id, status: 'active', percent: 5, timeLeft: '1h 30m', 
                plate: 'MH-02-TS-1234', kw: 120, temp: 35 
            } : c
        ));
    };

    const handleLock = (id) => {
        setChargers(chargers.map(c => 
            c.id === id ? { ...c, status: c.status === 'locked' ? 'available' : 'locked' } : c
        ));
    };

    const handleRepairTicket = (id) => {
        setChargers(chargers.map(c => 
            c.id === id ? { ...c, errorDesc: 'TICKET FILED' } : c
        ));
    };

    const handleDiagnostic = () => {
        setIsDiagnosing(true);
        setTimeout(() => {
            setIsDiagnosing(false);
            alert('System Diagnostic Complete. All hardware within normal parameters.');
        }, 2000);
    };

    const COLORS = {
        bg: '#050505',
        card: '#0a0a0a',
        accent: '#00E676',
        neutral: '#111',
        warning: '#FFC107',
        danger: '#ef4444',
        info: '#2196F3',
        border: '#1a1a1a',
        textMuted: '#555'
    };

    const VitalsHeader = () => (
        <div style={{ 
            background: 'rgba(10, 10, 10, 0.8)', 
            backdropFilter: 'blur(20px)',
            borderRadius: '20px', padding: '1.25rem 2.5rem', 
            border: `1px solid ${COLORS.border}`, display: 'flex', 
            justifyContent: 'space-between', alignItems: 'center',
            marginBottom: '2rem'
        }}>
            <div style={{ display: 'flex', gap: '3rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.65rem', color: COLORS.textMuted, fontWeight: '900', letterSpacing: '1px' }}>GRID LOAD</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: '900', color: COLORS.accent }}>450.2 <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>kW / 600 kW max</span></span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.65rem', color: COLORS.textMuted, fontWeight: '900', letterSpacing: '1px' }}>NETWORK STATS</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff' }}>12/15 <span style={{ fontSize: '0.75rem', color: COLORS.info, opacity: 0.8 }}>ONLINE</span></span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.65rem', color: COLORS.textMuted, fontWeight: '900', letterSpacing: '1px' }}>MAINTENANCE TICKETS</span>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: '900', color: COLORS.danger }}>02 <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>ACTIVE</span></span>
                        <span style={{ fontSize: '0.65rem', color: COLORS.danger, cursor: 'pointer', fontWeight: 'bold', marginLeft: '8px' }}>View →</span>
                    </div>
                </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                    onClick={handleDiagnostic}
                    disabled={isDiagnosing}
                    style={{ 
                        background: COLORS.neutral, border: `1px solid ${COLORS.border}`, 
                        padding: '10px 20px', borderRadius: '12px', color: '#fff', 
                        fontSize: '0.75rem', fontWeight: 'bold', cursor: isDiagnosing ? 'not-allowed' : 'pointer',
                        display: 'flex', alignItems: 'center', gap: '8px',
                        opacity: isDiagnosing ? 0.5 : 1
                    }}
                >
                    <RefreshCw size={14} className={isDiagnosing ? "spin" : ""} /> {isDiagnosing ? "DIAGNOSING..." : "SYSTEM DIAGNOSTIC"}
                </button>
            </div>
        </div>
    );

    const HorizontalBayStrip = ({ pod }) => {
        const isIdle = pod.status === 'idle';
        const isFault = pod.status === 'fault';
        const isAvailable = pod.status === 'available';
        const isActive = pod.status === 'active';

        const getStatusColor = () => {
            if (isFault) return COLORS.danger;
            if (isIdle) return COLORS.warning;
            if (isActive) return COLORS.accent;
            return '#222';
        };

        return (
            <div style={{ 
                background: COLORS.card,
                borderRadius: '16px',
                padding: '1rem',
                border: `1px solid ${getStatusColor()}22`,
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                transition: 'all 0.2s ease',
                position: 'relative',
                borderLeft: `3px solid ${getStatusColor()}`
            }}>
                {/* 1. BAY ID */}
                <div style={{ width: '80px' }}>
                    <div style={{ fontSize: '0.6rem', color: COLORS.textMuted, fontWeight: '900' }}>BAY ID</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#fff' }}>{pod.id}</div>
                </div>

                {/* 2. PROGRESS SECTION (LARGE) */}
                <div style={{ flex: 1 }}>
                    {isActive || isIdle ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{pod.plate}</div>
                                <div style={{ fontSize: '0.85rem', fontWeight: '900', color: isActive ? COLORS.accent : COLORS.warning }}>{pod.percent}%</div>
                            </div>
                            <div style={{ height: '6px', background: '#111', borderRadius: '10px', overflow: 'hidden' }}>
                                <div style={{ 
                                    height: '100%', 
                                    width: `${pod.percent}%`, 
                                    background: isActive ? COLORS.accent : COLORS.warning,
                                    boxShadow: `0 0 10px ${isActive ? COLORS.accent : COLORS.warning}44`,
                                    transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                }} />
                            </div>
                            <div style={{ fontSize: '0.6rem', color: COLORS.textMuted, letterSpacing: '0.5px' }}>
                                {isActive ? `REMAINING: ${pod.timeLeft}` : `IDLE FOR: ${pod.idleTime}`}
                            </div>
                        </div>
                    ) : isFault ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <AlertCircle color={COLORS.danger} size={20} />
                            <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: COLORS.danger }}>
                                    {pod.errorDesc === 'COMM_FAILURE' ? 'Communication Failure' : 
                                     pod.errorDesc === 'VOLTAGE_SPIKE' ? 'Voltage Spike Detected' : pod.errorDesc}
                                </div>
                                <div style={{ fontSize: '0.65rem', color: COLORS.textMuted }}>Error: {pod.errorCode}</div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', opacity: pod.status === 'locked' ? 0.5 : 0.3 }}>
                            {pod.status === 'locked' ? <Lock color="#444" size={20} /> : <Activity color="#444" size={20} />}
                            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#444' }}>
                                {pod.status === 'locked' ? 'BAY LOCKED' : 'READY TO CONNECT'}
                            </div>
                        </div>
                    )}
                </div>

                {/* 3. TELEMETRY (CENTER RIGHT) */}
                {(isActive || isIdle) && (
                    <div style={{ display: 'flex', gap: '2rem', minWidth: '150px' }}>
                        <div>
                            <div style={{ fontSize: '0.5rem', color: COLORS.textMuted, fontWeight: '900' }}>OUTPUT</div>
                            <div style={{ fontSize: '0.85rem', fontFamily: 'monospace', fontWeight: 'bold', color: COLORS.info }}>{pod.kw || '--'} <span style={{ fontSize: '0.6rem' }}>kW</span></div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.5rem', color: COLORS.textMuted, fontWeight: '900' }}>TEMP</div>
                            <div style={{ 
                                fontSize: '0.85rem', fontFamily: 'monospace', fontWeight: 'bold', 
                                color: pod.temp >= 65 ? COLORS.danger : pod.temp >= 50 ? COLORS.warning : '#fff'
                            }}>
                                {pod.temp || '--'} <span style={{ fontSize: '0.6rem' }}>°C</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* 4. ACTIONS (RIGHT) */}
                <div style={{ width: '180px' }}>
                    {isIdle ? (
                        <button 
                            className="pulse-btn"
                            onClick={() => handleDispatchValet(pod.id)}
                            style={{ 
                                width: '100%', padding: '8px', borderRadius: '10px', 
                                background: COLORS.warning, color: '#000', border: 'none', 
                                fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                            }}
                        >
                            <Bell size={12} /> DISPATCH VALET
                        </button>
                    ) : isFault ? (
                        <button 
                            onClick={() => handleRepairTicket(pod.id)}
                            style={{ 
                                width: '100%', padding: '8px', borderRadius: '10px', 
                                background: `${COLORS.danger}22`, color: COLORS.danger, 
                                border: `1px solid ${COLORS.danger}44`, 
                                fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer'
                            }}
                        >
                            REPAIR TICKET
                        </button>
                    ) : (pod.status === 'available' || pod.status === 'locked') ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button 
                                onClick={() => handleAssign(pod.id)}
                                style={{ 
                                    flex: 1, padding: '8px', borderRadius: '10px', 
                                    background: COLORS.warning, color: '#000', border: 'none', 
                                    fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer'
                                }}
                            >
                                ASSIGN
                            </button>
                            <button 
                                onClick={() => handleLock(pod.id)}
                                style={{ 
                                    padding: '8px', borderRadius: '10px', 
                                    background: '#111', color: '#888', border: '1px solid #222', 
                                    fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer'
                                }}
                            >
                                <Lock size={12} />
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', justifyContent: 'flex-end', cursor: 'pointer' }} title="More Options">
                            <MoreVertical size={16} color="#333" />
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div style={{ display: 'flex', gap: '2rem', height: '100%', paddingBottom: '2rem', background: COLORS.bg }}>
            
            {/* MAIN COMMAND BOARD */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }} className="custom-scroll">
                <VitalsHeader />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {chargers.map(pod => (
                        <HorizontalBayStrip key={pod.id} pod={pod} />
                    ))}
                </div>
            </div>

            {/* WAITLIST ANALYTICS */}
            <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ 
                    background: COLORS.card, borderRadius: '20px', 
                    border: `1px solid ${COLORS.border}`, padding: '1.5rem',
                    flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Users size={16} color={COLORS.info} />
                        <span style={{ fontSize: '0.65rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>PRIORITY WAITLIST</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {queue.map((q, i) => (
                            <div key={i} style={{ 
                                padding: '1rem', background: '#050505', borderRadius: '16px', 
                                border: `1px solid ${COLORS.border}`, 
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#fff' }}>{q.plate}</div>
                                    <div style={{ fontSize: '0.6rem', color: q.tier === 'VIP' ? COLORS.warning : '#444', fontWeight: 'bold' }}>
                                        {q.tier === 'VIP' ? 'VIP Access' : q.tier === 'Premium' ? 'Premium Access' : 'Regular Access'}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.5rem', color: '#444', fontWeight: '900' }}>EST. WAIT</div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: '900', color: COLORS.warning }}>{q.wait}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: 'auto', background: '#050505', border: `1px solid ${COLORS.border}`, padding: '1.25rem', borderRadius: '16px' }}>
                        <div style={{ fontSize: '0.55rem', color: COLORS.warning, fontWeight: '900', marginBottom: '4px', letterSpacing: '0.5px' }}>THROUGHPUT OPTIMIZATION</div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>Next Bay Opening in <span style={{ color: COLORS.warning }}>~4 mins</span></div>
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.02); box-shadow: 0 0 15px #FFC10766; }
                    100% { transform: scale(1); }
                }
                .pulse-btn { animation: pulse 2s infinite ease-in-out; }
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default EVCharging;
