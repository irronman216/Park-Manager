import React, { useState, useEffect, useRef } from 'react';
import {
    ShieldAlert, Radio, Megaphone, AlertTriangle,
    Clock, ChevronRight, Wrench, Shield, Car,
    Lock, Unlock, Volume2, X, Check, Zap, Users,
    Map, Activity, History, Target, ChevronUp
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const ESCALATIONS = [
    { id: 'ESC-401', origin: 'Security (Vikram S.)', incident: 'Aggressive Customer at North Gate', elapsed: 1079, level: 'critical', category: 'SECURITY' }, // 17:59
    { id: 'ESC-402', origin: 'Service Hub (Ravi K.)', incident: 'EV Charger Sparking — Bay 3', elapsed: 865, level: 'high', category: 'SERVICE' }, // 14:25
    { id: 'ESC-403', origin: 'Valet (Priya M.)', incident: 'VIP Guest Vehicle Blocked by Double-Parker', elapsed: 807, level: 'medium', category: 'VIP' }, // 13:27
];

const COMMS_LOG = [
    { time: '22:14', from: 'Security', msg: 'Customer is shouting at Gate B. Refusing ID scan.' },
    { time: '22:16', from: 'You', msg: 'On it. Dispatching backup. Hold position.' },
    { time: '22:17', from: 'Valet Lead', msg: 'Confirmed — halting vehicle dispatch to North ramp.' },
    { time: '22:19', from: 'Security', msg: 'Customer calming down. Awaiting your arrival.' },
];

const C = { 
    magenta: '#E91E63', 
    pink: '#ec4899', 
    red: '#ef4444', 
    orange: '#f97316',
    green: '#22c55e', 
    mutedGreen: 'rgba(34, 197, 94, 0.4)',
    resolvedGray: '#444',
    yellow: '#facc15', 
    blue: '#3b82f6', 
    dimBlue: 'rgba(59, 130, 246, 0.1)',
    dimGreen: 'rgba(34, 197, 94, 0.1)',
    bg: '#050505', 
    card: '#0a0a0a', 
    border: '#1a1a1a',
    track: '#111'
};

const IncidentCommand = () => {
    const { data: stats, actions } = useAdmin();
    const [activeEscalation, setActiveEscalation] = useState(null);
    const [viewingDetail, setViewingDetail] = useState(null);
    const [threatLevel, setThreatLevel] = useState('NOMINAL');
    const [escalations, setEscalations] = useState(ESCALATIONS);
    const [commsLog, setCommsLog] = useState(COMMS_LOG);
    const [newMsg, setNewMsg] = useState('');
    const [lockdownNorth, setLockdownNorth] = useState(false);
    const [broadcastSent, setBroadcastSent] = useState(false);
    const [gatesOverride, setGatesOverride] = useState(false);
    const [dispatched, setDispatched] = useState({ security: false, service: false, valet: false });
    const [tick, setTick] = useState(0);
    
    // Safety selection for macro confirmation (Simple state following user logic)
    const [confirming, setConfirming] = useState(null); // 'lockdown' | 'broadcast' | 'gates'

    useEffect(() => {
        const t = setInterval(() => setTick(p => p + 1), 1000);
        return () => clearInterval(t);
    }, []);

    // 3s Auto-reset timer
    useEffect(() => {
        if (confirming) {
            const timer = setTimeout(() => {
                setConfirming(null);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [confirming]);

    const fmtTimer = (baseSec) => {
        const total = baseSec + tick;
        const m = String(Math.floor(total / 60)).padStart(2, '0');
        const s = String(total % 60).padStart(2, '0');
        return `${m}:${s}`;
    };

    const handleTakeCommand = (esc) => {
        setActiveEscalation(esc);
        setViewingDetail(null);
        setThreatLevel(esc.level === 'critical' ? 'LEVEL 2 THREAT' : 'LEVEL 1 ADVISORY');
        setDispatched({ security: false, service: false, valet: false });
    };

    const handleResolve = () => {
        if (!activeEscalation) return;
        setEscalations(prev => prev.filter(e => e.id !== activeEscalation.id));
        setActiveEscalation(null);
        setThreatLevel('NOMINAL');
    };

    const handleSendMsg = () => {
        if (!newMsg.trim()) return;
        setCommsLog(prev => [...prev, { time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), from: 'You', msg: newMsg }]);
        setNewMsg('');
    };

    const getUrgencyStyles = (elapsed) => {
        const total = elapsed + tick;
        if (total > 300) return { 
            border: `2px solid ${C.red}`, 
            background: `${C.red}0a`, 
            btn: C.red, 
            shadow: `0 0 20px ${C.red}44`,
            pulse: 'border-pulse-red 2s infinite'
        };
        if (total > 120) return { 
            border: `1px solid ${C.orange}44`, 
            background: `${C.orange}05`, 
            btn: C.orange, 
            shadow: 'none',
            pulse: 'none'
        };
        return { 
            border: `1px solid ${C.border}`, 
            background: 'transparent', 
            btn: C.magenta, 
            shadow: 'none', 
            pulse: 'none' 
        };
    };

    const executeMacro = (type) => {
        if (type === 'lockdown') setLockdownNorth(!lockdownNorth);
        if (type === 'broadcast') { setBroadcastSent(true); setTimeout(() => setBroadcastSent(false), 5000); }
        if (type === 'gates') setGatesOverride(!gatesOverride);
        setConfirming(null);
    };

    const staffOnFloor = stats.shiftRoster?.filter(s => s.status === 'Clocked In').length || 0;
    const activeEscCount = escalations.length;
    const highActivityZone = Object.entries(stats.levelOccupancy || {}).sort((a,b) => b[1] - a[1])[0]?.[0] || '---';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '2rem' }}>
            
            {/* 1. FACILITY STATUS BANNER */}
            <div style={{
                padding: '1.5rem 2.5rem', borderRadius: '20px',
                background: threatLevel === 'NOMINAL'
                    ? 'linear-gradient(135deg, #111, #0a0a0a)'
                    : `linear-gradient(135deg, ${C.red}22, ${C.magenta}22)`,
                border: `1px solid ${threatLevel === 'NOMINAL' ? C.border : `${C.red}44`}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                transition: 'all 0.5s ease'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{
                            width: '14px', height: '14px', borderRadius: '50%',
                            background: threatLevel === 'NOMINAL' ? C.green : C.red,
                            boxShadow: `0 0 20px ${threatLevel === 'NOMINAL' ? C.green : C.red}`,
                            animation: threatLevel !== 'NOMINAL' ? 'pulse-dot 1.5s infinite' : 'none'
                        }} />
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '2px' }}>FACILITY STATUS</div>
                            <div style={{ fontSize: '1.3rem', fontWeight: '900', color: threatLevel === 'NOMINAL' ? C.green : C.red }}>
                                {threatLevel === 'NOMINAL' ? '🟢 NOMINAL' : `🚨 ACTIVE ESCALATION: ${threatLevel}`}
                            </div>
                        </div>
                    </div>

                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.05)' }} />

                    <div style={{ display: 'flex', gap: '24px' }}>
                        <div>
                            <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>ACTIVE ESCALATIONS</div>
                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff' }}>{activeEscCount} Events</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>STAFF ON FLOOR</div>
                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff' }}>{staffOnFloor} Personnel</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>HIGH ACTIVITY ZONE</div>
                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: C.magenta }}>Level {highActivityZone}</div>
                        </div>
                    </div>
                </div>

                {threatLevel !== 'NOMINAL' && (
                    <button onClick={() => { setThreatLevel('NOMINAL'); setActiveEscalation(null); }}
                        style={{ padding: '10px 20px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '10px', color: '#888', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}>
                        Stand Down
                    </button>
                )}
            </div>

            {/* MAIN 3-COLUMN GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.6fr 350px', gap: '1.5rem', alignItems: 'start' }}>

                {/* 2. ESCALATION FEED (LEFT) */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '0.7rem', color: C.magenta, fontWeight: '800', letterSpacing: '2px' }}>ESCALATION FEED</div>
                        <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '4px' }}>{escalations.length} active escalations</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {escalations.map(esc => {
                            const urgency = getUrgencyStyles(esc.elapsed);
                            return (
                                <div key={esc.id} style={{
                                    padding: '1.25rem 1.5rem', borderBottom: `1px solid ${C.border}`,
                                    background: activeEscalation?.id === esc.id ? `${C.magenta}0a` : urgency.background,
                                    borderLeft: activeEscalation?.id === esc.id ? `4px solid ${C.magenta}` : `4px solid transparent`,
                                    animation: urgency.pulse,
                                    transition: 'all 0.3s'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                        <button onClick={() => setViewingDetail(viewingDetail === esc.id ? null : esc.id)}
                                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}>
                                            <span style={{ fontSize: '0.75rem', color: activeEscalation?.id === esc.id ? C.magenta : '#fff', fontWeight: '800' }}>{esc.id}</span>
                                        </button>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '1rem', fontWeight: '900', color: urgency.btn, fontFamily: 'monospace' }}>{fmtTimer(esc.elapsed)}</div>
                                            <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold' }}>OPEN FOR</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.05)', color: '#888', padding: '2px 6px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', fontWeight: 'bold' }}>
                                            {esc.category}
                                        </span>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#ddd', marginBottom: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{esc.incident}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#666', marginBottom: '12px' }}>Escalated by: {esc.origin}</div>
                                    <button onClick={() => handleTakeCommand(esc)}
                                        disabled={activeEscalation?.id === esc.id}
                                        style={{
                                            width: '100%', padding: '10px', borderRadius: '10px',
                                            background: activeEscalation?.id === esc.id ? '#111' : urgency.btn,
                                            color: activeEscalation?.id === esc.id ? '#555' : '#fff',
                                            border: 'none', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                        }}>
                                        {activeEscalation?.id === esc.id ? <><Check size={14} /> COMMANDING</> : <><ChevronRight size={14} /> Take Command</>}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 3. CENTER PANEL */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column' }}>
                    {!activeEscalation ? (
                        <div style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                                <div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Activity size={24} color={C.magenta} /> ACTIVITY DASHBOARD
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: '#666', fontWeight: '800', marginTop: '6px', letterSpacing: '1px' }}>GLOBAL TELEMETRY • LIVE FEED</div>
                                </div>

                                <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid #111', padding: '24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                                        <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: '800', letterSpacing: '1px' }}>PERSONNEL DISTRIBUTION</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px', height: '80px' }}>
                                        {['B1', 'B2', 'B3', 'Entry', 'Hub'].map(label => (
                                            <div key={label} style={{ flex: 1, position: 'relative', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                                    <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#fff' }}>{label}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid #111', padding: '20px' }}>
                                        <div style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold', marginBottom: '16px' }}>RECENTLY RESOLVED</div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            {stats.incidents?.filter(i => i.status === 'resolved').slice(0, 3).map((i) => (
                                                <div key={i.id} style={{ padding: '10px 12px', borderRadius: '12px', background: 'rgba(0,0,0,0.2)' }}>
                                                    <div style={{ fontSize: '0.8rem', color: '#ccc', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{i.title}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid #111', padding: '20px' }}>
                                        <div style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold', marginBottom: '16px' }}>FACILITY METRICS</div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                            <div>
                                                <div style={{ fontSize: '0.75rem', color: '#555', marginBottom: '8px' }}>SECURITY RADIUS</div>
                                                <div style={{ height: '8px', background: C.track, borderRadius: '4px', overflow: 'hidden' }}>
                                                    <div style={{ width: '75%', height: '100%', background: C.blue }} />
                                                </div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.75rem', color: '#555', marginBottom: '8px' }}>RESPONSE AVG</div>
                                                <div style={{ height: '8px', background: C.track, borderRadius: '4px', overflow: 'hidden' }}>
                                                    <div style={{ width: '92%', height: '100%', background: C.green }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}`, background: `${C.magenta}08` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>{activeEscalation.incident}</div>
                                    </div>
                                    <button onClick={handleResolve} style={{ padding: '8px 16px', background: C.green, border: 'none', borderRadius: '8px', color: '#000', fontWeight: '900', cursor: 'pointer' }}>RESOLVE</button>
                                </div>
                            </div>
                            <div style={{ padding: '2rem' }}>
                                <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', marginBottom: '1rem' }}>COMMUNICATION LOG</div>
                                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                                    {commsLog.map((c, i) => (
                                        <div key={i} style={{ marginBottom: '10px' }}>
                                            <span style={{ fontSize: '0.7rem', color: C.magenta }}>{c.from}:</span> <span style={{ fontSize: '0.85rem', color: '#bbb' }}>{c.msg}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* 4. MACRO PANEL (RIGHT) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', paddingRight: '1rem' }}>
                    <div style={{ fontSize: '0.75rem', color: C.red, fontWeight: '900', letterSpacing: '3px', padding: '0 4px' }}>FACILITY MACROS</div>

                    {/* LOCKDOWN NORTH */}
                    <button 
                        onClick={() => {
                            if (confirming === 'lockdown') executeMacro('lockdown');
                            else setConfirming('lockdown');
                        }}
                        style={{
                            width: '100%', padding: '1.5rem', borderRadius: '18px',
                            background: confirming === 'lockdown' ? C.red : '#0d0d0d',
                            border: `2px solid ${confirming === 'lockdown' ? '#fff' : '#222'}`,
                            color: '#fff', cursor: 'pointer', textAlign: 'left',
                            transition: 'all 0.1s', boxSizing: 'border-box'
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Lock size={24} color={confirming === 'lockdown' ? '#fff' : (lockdownNorth ? C.red : '#444')} />
                            <span style={{ fontSize: '0.85rem', fontWeight: '900' }}>
                                {confirming === 'lockdown' ? 'Confirm?' : (lockdownNorth ? 'NORTH LOCKED' : 'LOCKDOWN NORTH')}
                            </span>
                        </div>
                    </button>

                    {/* EVACUATION SIGNAL */}
                    <button 
                        onClick={() => {
                            if (confirming === 'broadcast') executeMacro('broadcast');
                            else setConfirming('broadcast');
                        }}
                        style={{
                            width: '100%', padding: '1.5rem', borderRadius: '18px',
                            background: confirming === 'broadcast' ? C.yellow : '#0d0d0d',
                            border: `2px solid ${confirming === 'broadcast' ? '#fff' : '#222'}`,
                            color: confirming === 'broadcast' ? '#000' : '#fff', cursor: 'pointer', textAlign: 'left',
                            transition: 'all 0.1s', boxSizing: 'border-box'
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Volume2 size={24} color={confirming === 'broadcast' ? '#000' : '#444'} />
                            <span style={{ fontSize: '0.85rem', fontWeight: '900' }}>
                                {confirming === 'broadcast' ? 'Confirm?' : 'EVACUATION SIGNAL'}
                            </span>
                        </div>
                    </button>

                    {/* OVERRIDE ALL GATES */}
                    <button 
                        onClick={() => {
                            if (confirming === 'gates') executeMacro('gates');
                            else setConfirming('gates');
                        }}
                        style={{
                            width: '100%', padding: '1.5rem', borderRadius: '18px',
                            background: confirming === 'gates' ? C.orange : '#0d0d0d',
                            border: `2px solid ${confirming === 'gates' ? '#fff' : '#222'}`,
                            color: '#fff', cursor: 'pointer', textAlign: 'left',
                            transition: 'all 0.1s', boxSizing: 'border-box'
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Unlock size={24} color={confirming === 'gates' ? '#fff' : (gatesOverride ? C.orange : '#444')} />
                            <span style={{ fontSize: '0.85rem', fontWeight: '900' }}>
                                {confirming === 'gates' ? 'Confirm?' : 'OVERRIDE ALL GATES'}
                            </span>
                        </div>
                    </button>
                    
                    <div style={{ padding: '1.25rem', borderRadius: '14px', background: '#0d0d0d', border: `1px solid ${C.border}`, marginTop: '0.5rem' }}>
                        <div style={{ fontSize: '0.7rem', color: '#444', fontWeight: '900', letterSpacing: '2px', marginBottom: '16px' }}>SYSTEM MONITOR</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                <span style={{ color: '#666' }}>North Gate</span>
                                <span style={{ color: lockdownNorth ? C.red : C.green, fontWeight: '900' }}>{lockdownNorth ? 'LOCKED' : 'OPEN'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                <span style={{ color: '#666' }}>Gate Network</span>
                                <span style={{ color: gatesOverride ? C.orange : C.green, fontWeight: '900' }}>{gatesOverride ? 'OVERRIDE' : 'NORMAL'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes pulse-dot {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.2); }
                }
            `}</style>
        </div>
    );
};

export default IncidentCommand;
