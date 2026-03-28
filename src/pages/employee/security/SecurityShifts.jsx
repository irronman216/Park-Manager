import React, { useState, useEffect } from 'react';
import { 
    Clock, Shield, User, MapPin, Calendar, 
    Award, TrendingUp, AlertTriangle, Camera, 
    Fingerprint, Map, ChevronRight, CheckCircle2,
    Coffee, LogOut, Info
} from 'lucide-react';

const SecurityShifts = () => {
    // STATE: Shift Status & Lifecycle
    const [status, setStatus] = useState('PreShift'); // PreShift, Active, Breaking, Ended
    const [currentTime, setCurrentTime] = useState(new Date());
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [isGeoBlocked, setIsGeoBlocked] = useState(false); // SIH Flex logic

    // CLOCK & TELEMETRY EFFECT
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
            // SIH Refinement: Timer only runs when status is 'Active' (stops on 'Breaking')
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
        { day: 'Tomorrow', time: '08:00 - 16:00', zone: 'Gate A' },
        { day: '30 Mar', time: '16:00 - 00:00', zone: 'Ramp B2' },
        { day: '31 Mar', time: '08:00 - 16:00', zone: 'Patrol' }
    ];

    const handleAction = (type) => {
        if (status === 'PreShift') setStatus('Active');
        else if (type === 'break') setStatus('Breaking');
        else if (type === 'resume') setStatus('Active');
        else if (type === 'clockout') {
            // SIH Refinement: Confirm before ending the shift
            if (window.confirm('CONFIRM SHIFT COMPLETION? This will freeze your payroll hours for today.')) {
                setStatus('Ended');
            }
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', overflowY: 'auto', padding: '0 1rem 1rem 1rem' }} className="custom-scroll">
            
            {/* 1. LIVE PUNCH TERMINAL */}
            <div style={{ 
                background: '#0a0a0a', border: '1px solid #1a1a1a', 
                borderRadius: '24px', padding: '2.5rem', position: 'relative',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem'
            }}>
                {/* SIH FLEX: GPS WARNING */}
                {isGeoBlocked && (
                    <div style={{ 
                        position: 'absolute', top: '15px', width: '90%', 
                        background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', 
                        color: '#ef4444', padding: '12px', borderRadius: '12px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                        fontSize: '0.8rem', fontWeight: 'bold', zIndex: 10
                    }}>
                        <AlertTriangle size={18} /> ⚠️ GPS Verification Failed. You must be on-site to clock in.
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ fontSize: '0.8rem', color: '#444', fontWeight: 'bold', letterSpacing: '2px' }}>BIOMETRIC TERMINAL ID: GRD-09</div>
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
                        background: '#050505', border: '2px dashed #3f3f46', // Refined: border-zinc-700
                        display: 'flex', flexDirection: 'column', alignItems: 'center', 
                        justifyContent: 'center', gap: '8px', color: '#555'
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
                                style={{ 
                                    width: '100%', padding: '24px', borderRadius: '16px', 
                                    fontSize: '1.2rem', fontWeight: '900', letterSpacing: '2px',
                                    cursor: 'pointer', background: '#2979FF', color: '#fff', border: 'none',
                                    boxShadow: '0 0 30px rgba(41,121,255,0.2)'
                                }}
                            >
                                CLOCK IN FOR SHIFT
                            </button>
                        )}

                        {(status === 'Active' || status === 'Breaking') && (
                            <>
                                <button 
                                    onClick={() => handleAction('clockout')}
                                    style={{ 
                                        flex: 2, padding: '24px', borderRadius: '16px', 
                                        fontSize: '1.2rem', fontWeight: '900', letterSpacing: '2px',
                                        cursor: 'pointer', background: '#ef4444', color: '#fff', border: 'none',
                                        boxShadow: '0 0 30px rgba(239, 68, 68, 0.2)'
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
                                            cursor: 'pointer', background: 'transparent', color: '#FF9100', 
                                            border: '2px solid #FF9100', display: 'flex', alignItems: 'center', 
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
                                            cursor: 'pointer', background: '#00E676', color: '#000', 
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
                                SHIFT COMPLETED
                            </div>
                        )}
                    </div>

                    {/* TELEMETRY */}
                    {status !== 'PreShift' && status !== 'Ended' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                <div style={{ color: '#444', letterSpacing: '1px' }}>SHIFT TELEMETRY</div>
                                <div style={{ color: elapsedSeconds > 28800 ? '#ef4444' : '#fff' }}>
                                    {elapsedSeconds > 28800 ? '⚠️ FATIGUE WARNING: ' : 'RUNNING: '} {formatElapsed(elapsedSeconds)}
                                </div>
                            </div>
                            <div style={{ height: '12px', background: '#050505', borderRadius: '10px', overflow: 'hidden', border: '1px solid #111' }}>
                                <div style={{ 
                                    width: `${shiftProgress}%`, height: '100%', 
                                    background: elapsedSeconds > 28800 
                                        ? 'linear-gradient(90deg, #ef4444 0%, #ff5f5f 100%)' 
                                        : 'linear-gradient(90deg, #2979FF 0%, #00E676 100%)',
                                    transition: 'width 1s linear',
                                    boxShadow: '0 0 10px rgba(41,121,255,0.3)'
                                }} />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 2. ASSIGNMENT & BRIEFING (MIDDLE) */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr', gap: '1.5rem' }}>
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '24px', padding: '2rem' }}>
                    <div style={{ fontSize: '0.7rem', color: '#2979FF', fontWeight: 'bold', marginBottom: '1.2rem', letterSpacing: '1px' }}>CURRENT DEPLOYMENT</div>
                    <div style={{ fontSize: '2.4rem', fontWeight: '900', color: '#fff', marginBottom: '1.5rem' }}>GATE A • NORTH ENTRY</div>
                    
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#444', marginBottom: '8px' }}>ASSIGNED PARTNER</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' }}>
                                <div style={{ width: '32px', height: '32px', background: '#FF9100', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>VS</div>
                                Vikram S.
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#444', marginBottom: '8px' }}>EST. RELIEF</div>
                            <div style={{ fontWeight: 'bold', color: '#fff' }}>16:00 PM</div>
                        </div>
                    </div>
                </div>

                <div style={{ background: 'rgba(41,121,255,0.05)', border: '1px solid rgba(41,121,255,0.2)', borderRadius: '24px', padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#2979FF', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                        <Info size={16} /> MANAGER BRIEFING
                    </div>
                    <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        "VIP convoy expected at 4 PM near North Entry. Ensure Lane 1 is kept absolutely clear. Check all contractor IDs at Gate A strictly."
                    </p>
                </div>
            </div>

            {/* 3. SCHEDULE & PAYROLL (BOTTOM) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                {/* UPCOMING */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '24px', padding: '1.5rem' }}>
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

                {/* PAYROLL */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '24px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#444' }}>HOURS LOGGED (WEEK)</div>
                    <div style={{ fontSize: '3rem', fontWeight: '900', color: '#fff' }}>42.5</div>
                    <div style={{ fontSize: '0.75rem', color: '#2979FF', fontWeight: 'bold' }}><TrendingUp size={12} style={{ display: 'inline', marginRight: '4px' }} /> +4.2h vs Last Week</div>
                </div>

                {/* POINTS */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '24px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#444' }}>ON-TIME RATING</div>
                    <div style={{ fontSize: '3rem', fontWeight: '900', color: '#00E676' }}>98%</div>
                    <div style={{ fontSize: '0.75rem', color: '#00E676', fontWeight: 'bold' }}>EXCELLENT (Rank #2 in Zone)</div>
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

export default SecurityShifts;
