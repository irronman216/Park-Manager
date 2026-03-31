import React, { useState, useEffect } from 'react';
import { 
    Clock, Shield, User, MapPin, Calendar, 
    Award, TrendingUp, AlertTriangle, Camera, 
    Fingerprint, Map, ChevronRight, CheckCircle2,
    Coffee, LogOut, Info, Wrench, Smartphone,
    HardHat, ShieldCheck, Zap, Droplets
} from 'lucide-react';

const ServiceShifts = () => {
    // STATE: Shift Status & Lifecycle
    const [status, setStatus] = useState('PreShift'); // PreShift, Active, Breaking, Ended
    const [currentTime, setCurrentTime] = useState(new Date());
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [ppeCheck, setPpeCheck] = useState({
        vest: false,
        tablet: false,
        loto: false
    });

    // CLOCK & TELEMETRY EFFECT
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
            if (status === 'Active') {
                setElapsedSeconds(prev => prev + 1);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [status]);

    // FORMATTERS
    const formatTime = (date) => {
        return date.toLocaleTimeString('en-GB', { hour12: false }) + ' IST';
    };

    const formatElapsed = (totalSeconds) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h}h ${m}m ${s}s`;
    };

    const shiftProgress = Math.min((elapsedSeconds / (8 * 3600)) * 100, 100);

    // MOCK DATA
    const upcomingShifts = [
        { day: 'Tomorrow', time: '08:00 - 16:00', zone: 'WASH BAY 1' },
        { day: '30 Mar', time: '16:00 - 00:00', zone: 'EV HUB B2' },
        { day: '31 Mar', time: '08:00 - 16:00', zone: 'DETAILED MAINT' }
    ];

    const COLORS = {
        yellow: '#facc15',
        red: '#ef4444',
        green: '#00E676',
        bg: '#0a0a0a',
        zinc900: '#18181b',
        border: '#222'
    };

    const handleAction = (type) => {
        if (status === 'PreShift') setStatus('Active');
        else if (type === 'break') setStatus('Breaking');
        else if (type === 'resume') setStatus('Active');
        else if (type === 'clockout') {
            if (window.confirm('CONFIRM SHIFT COMPLETION? This will freeze your maintenance hours.')) {
                setStatus('Ended');
            }
        }
    };

    const togglePpe = (key) => {
        setPpeCheck(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const allPpeChecked = ppeCheck.vest && ppeCheck.tablet && ppeCheck.loto;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', overflowY: 'auto', padding: '0 1rem 1rem 1rem' }} className="custom-scroll">
            
            {/* 1. LIVE PUNCH TERMINAL */}
            <div style={{ 
                background: COLORS.bg, border: `1px solid ${COLORS.border}`, 
                borderRadius: '24px', padding: '2.5rem', position: 'relative',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ fontSize: '0.8rem', color: '#444', fontWeight: 'bold', letterSpacing: '2px' }}>MAINTENANCE TERMINAL ID: TECH-04</div>
                        <div style={{ 
                            fontSize: '4.5rem', fontWeight: '800', color: '#fff', 
                            fontFamily: 'monospace', letterSpacing: '-2px', lineHeight: '1' 
                        }}>
                            {formatTime(currentTime)}
                        </div>
                    </div>

                    {/* SELFIE MOCK */}
                    <div style={{ 
                        width: '120px', height: '120px', borderRadius: '20px', 
                        background: '#050505', border: `2px dashed ${COLORS.yellow}44`,
                        display: 'flex', flexDirection: 'column', alignItems: 'center', 
                        justifyContent: 'center', gap: '8px', color: COLORS.yellow
                    }}>
                        <Camera size={24} />
                        <span style={{ fontSize: '0.6rem', fontWeight: 'bold' }}>Snap Verification</span>
                    </div>
                </div>

                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                        {status === 'PreShift' && (
                            <button 
                                onClick={() => handleAction()}
                                disabled={!allPpeChecked}
                                style={{ 
                                    width: '100%', padding: '24px', borderRadius: '16px', 
                                    fontSize: '1.2rem', fontWeight: '900', letterSpacing: '2px',
                                    cursor: allPpeChecked ? 'pointer' : 'not-allowed', 
                                    background: allPpeChecked ? COLORS.yellow : '#333', 
                                    color: '#000', border: 'none',
                                    boxShadow: allPpeChecked ? `0 0 30px ${COLORS.yellow}22` : 'none',
                                    transition: 'all 0.3s ease',
                                    opacity: allPpeChecked ? 1 : 0.5
                                }}
                            >
                                {allPpeChecked ? 'CLOCK IN FOR SHIFT' : 'COMPLETE PPE CHECK TO START'}
                            </button>
                        )}

                        {(status === 'Active' || status === 'Breaking') && (
                            <>
                                <button 
                                    onClick={() => handleAction('clockout')}
                                    style={{ 
                                        flex: 2, padding: '24px', borderRadius: '16px', 
                                        fontSize: '1.2rem', fontWeight: '900', letterSpacing: '2px',
                                        cursor: 'pointer', background: COLORS.red, color: '#fff', border: 'none',
                                        boxShadow: `0 0 30px ${COLORS.red}22`
                                    }}
                                >
                                    CLOCK OUT
                                </button>
                                
                                {status === 'Active' ? (
                                    <button 
                                        onClick={() => handleAction('break')}
                                        style={{ 
                                            flex: 1, padding: '24px', borderRadius: '16px', 
                                            fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px',
                                            cursor: 'pointer', background: 'transparent', color: COLORS.yellow, 
                                            border: `2px solid ${COLORS.yellow}`, display: 'flex', alignItems: 'center', 
                                            justifyContent: 'center', gap: '8px'
                                        }}
                                    >
                                        <Coffee size={18} /> BREAK
                                    </button>
                                ) : (
                                    <button 
                                        onClick={() => handleAction('resume')}
                                        style={{ 
                                            flex: 1, padding: '24px', borderRadius: '16px', 
                                            fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px',
                                            cursor: 'pointer', background: COLORS.green, color: '#000', 
                                            border: 'none', display: 'flex', alignItems: 'center', 
                                            justifyContent: 'center', gap: '8px'
                                        }}
                                    >
                                        RESUME DUTY
                                    </button>
                                )}
                            </>
                        )}

                        {status === 'Ended' && (
                            <div style={{ 
                                width: '100%', padding: '24px', borderRadius: '16px', 
                                fontSize: '1.2rem', fontWeight: '900', letterSpacing: '2px',
                                background: '#111', color: '#444', textAlign: 'center', border: '1px solid #222'
                            }}>
                                SHIFT LOGGED
                            </div>
                        )}
                    </div>

                    {/* TELEMETRY */}
                    {status !== 'PreShift' && status !== 'Ended' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                <div style={{ color: '#444', letterSpacing: '1px' }}>SHIFT TELEMETRY</div>
                                <div style={{ color: elapsedSeconds > 28800 ? COLORS.red : '#fff' }}>
                                    {elapsedSeconds > 28800 ? '⚠️ FATIGUE WARNING: ' : 'RUNNING: '} {formatElapsed(elapsedSeconds)}
                                </div>
                            </div>
                            <div style={{ height: '12px', background: '#050505', borderRadius: '10px', overflow: 'hidden', border: '1px solid #111' }}>
                                <div style={{ 
                                    width: `${shiftProgress}%`, height: '100%', 
                                    background: elapsedSeconds > 28800 
                                        ? `linear-gradient(90deg, ${COLORS.red} 0%, #ff5f5f 100%)` 
                                        : `linear-gradient(90deg, ${COLORS.yellow} 0%, ${COLORS.green} 100%)`,
                                    transition: 'width 1s linear'
                                }} />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 2. ASSIGNMENT & BRIEFING (MIDDLE) */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr', gap: '1.5rem' }}>
                <div style={{ background: '#111', border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '2rem' }}>
                    <div style={{ fontSize: '0.7rem', color: COLORS.yellow, fontWeight: 'bold', marginBottom: '1.2rem', letterSpacing: '1px' }}>CURRENT DEPLOYMENT</div>
                    <div style={{ fontSize: '2.4rem', fontWeight: '900', color: '#fff', marginBottom: '1.5rem' }}>WASH BAY 2 • LEVEL B1</div>
                    
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#444', marginBottom: '8px' }}>TEAM MEMBER</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                                <div style={{ width: '32px', height: '32px', background: COLORS.yellow, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: '900' }}>RK</div>
                                Rohan K. (Junior Tech)
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#444', marginBottom: '8px' }}>STATION RELIEF</div>
                            <div style={{ fontWeight: 'bold', color: '#fff' }}>14:30 PM</div>
                        </div>
                    </div>
                </div>

                <div style={{ background: `${COLORS.yellow}05`, border: `1px solid ${COLORS.yellow}22`, borderRadius: '24px', padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: COLORS.yellow, fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                        <Wrench size={16} /> MANAGER BRIEFING
                    </div>
                    <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        "Filter maintenance scheduled for Wash Bay 1 at 14:00. Use Bay 2 for all incoming premium washes until cleared. Logs must be signed off by 4 PM."
                    </p>
                </div>
            </div>

            {/* 3. SCHEDULE & PPE (BOTTOM) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                <div style={{ background: '#111', border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '1.5rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#444', marginBottom: '1.2rem' }}>UPCOMING SHIFTS</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {upcomingShifts.map((s, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{s.day}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#555' }}>{s.time}</div>
                                </div>
                                <div style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '6px', background: '#222', color: '#888' }}>{s.zone}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ background: '#111', border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#444' }}>HOURS LOGGED (WEEK)</div>
                    <div style={{ fontSize: '3rem', fontWeight: '900', color: '#fff' }}>38.2</div>
                    <div style={{ fontSize: '0.75rem', color: COLORS.yellow, fontWeight: 'bold' }}><TrendingUp size={12} style={{ display: 'inline', marginRight: '4px' }} /> +2.1h vs Last Week</div>
                </div>

                {/* SERVICE FLEX: PPE CHECKLIST */}
                <div style={{ 
                    background: allPpeChecked ? `${COLORS.green}05` : '#111', 
                    border: `1px solid ${allPpeChecked ? COLORS.green : COLORS.border}`, 
                    borderRadius: '24px', padding: '1.5rem'
                }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: allPpeChecked ? COLORS.green : '#444', marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between' }}>
                        TOOLS & PPE CHECK
                        {allPpeChecked && <CheckCircle2 size={16} />}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { id: 'vest', label: 'High-Vis Vest', icon: ShieldCheck },
                            { id: 'tablet', label: 'Diagnostic Tablet', icon: Smartphone },
                            { id: 'loto', label: 'Lockout/Tagout Kit', icon: Wrench }
                        ].map(item => (
                            <div 
                                key={item.id} 
                                onClick={() => togglePpe(item.id)}
                                style={{ 
                                    display: 'flex', alignItems: 'center', gap: '10px', 
                                    padding: '8px 12px', background: ppeCheck[item.id] ? `${COLORS.green}15` : '#050505',
                                    borderRadius: '10px', cursor: 'pointer', border: `1px solid ${ppeCheck[item.id] ? `${COLORS.green}44` : 'transparent'}`,
                                    transition: 'all 0.2s ease'
                                }}>
                                <item.icon size={16} color={ppeCheck[item.id] ? COLORS.green : '#444'} />
                                <span style={{ fontSize: '0.8rem', color: ppeCheck[item.id] ? '#fff' : '#666', fontWeight: ppeCheck[item.id] ? 'bold' : 'normal' }}>{item.label}</span>
                                <div style={{ marginLeft: 'auto', width: '16px', height: '16px', borderRadius: '4px', border: `1px solid ${ppeCheck[item.id] ? COLORS.green : '#444'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {ppeCheck[item.id] && <div style={{ width: '8px', height: '8px', background: COLORS.green, borderRadius: '2px' }} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ServiceShifts;
