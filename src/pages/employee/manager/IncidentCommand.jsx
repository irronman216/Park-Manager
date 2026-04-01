import React, { useState, useEffect } from 'react';
import {
    ShieldAlert, Radio, Megaphone, AlertTriangle,
    Clock, ChevronRight, Wrench, Shield, Car,
    Lock, Unlock, Volume2, X, Check, Zap, Users
} from 'lucide-react';

const ESCALATIONS = [
    { id: 'ESC-401', origin: 'Security (Vikram S.)', incident: 'Aggressive Customer at North Gate', elapsed: 342, level: 'critical' },
    { id: 'ESC-402', origin: 'Service Hub (Ravi K.)', incident: 'EV Charger Sparking — Bay 3', elapsed: 128, level: 'high' },
    { id: 'ESC-403', origin: 'Valet (Priya M.)', incident: 'VIP Guest Vehicle Blocked by Double-Parker', elapsed: 67, level: 'medium' },
];

const COMMS_LOG = [
    { time: '22:14', from: 'Security', msg: 'Customer is shouting at Gate B. Refusing ID scan.' },
    { time: '22:16', from: 'You', msg: 'On it. Dispatching backup. Hold position.' },
    { time: '22:17', from: 'Valet Lead', msg: 'Confirmed — halting vehicle dispatch to North ramp.' },
    { time: '22:19', from: 'Security', msg: 'Customer calming down. Awaiting your arrival.' },
];

const C = { magenta: '#E91E63', pink: '#ec4899', red: '#ef4444', green: '#22c55e', yellow: '#facc15', blue: '#3b82f6', bg: '#050505', card: '#0a0a0a', border: '#1a1a1a' };

const IncidentCommand = () => {
    const [activeEscalation, setActiveEscalation] = useState(null);
    const [threatLevel, setThreatLevel] = useState('NOMINAL');
    const [escalations, setEscalations] = useState(ESCALATIONS);
    const [commsLog, setCommsLog] = useState(COMMS_LOG);
    const [newMsg, setNewMsg] = useState('');
    const [lockdownNorth, setLockdownNorth] = useState(false);
    const [broadcastSent, setBroadcastSent] = useState(false);
    const [gatesOverride, setGatesOverride] = useState(false);
    const [dispatched, setDispatched] = useState({ security: false, service: false, valet: false });
    const [tick, setTick] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setTick(p => p + 1), 1000);
        return () => clearInterval(t);
    }, []);

    const fmtTimer = (baseSec) => {
        const total = baseSec + tick;
        const m = String(Math.floor(total / 60)).padStart(2, '0');
        const s = String(total % 60).padStart(2, '0');
        return `${m}:${s}`;
    };

    const handleTakeCommand = (esc) => {
        setActiveEscalation(esc);
        setThreatLevel(esc.level === 'critical' ? 'LEVEL 2 THREAT' : 'LEVEL 1 ADVISORY');
        setDispatched({ security: false, service: false, valet: false });
    };

    const handleSendMsg = () => {
        if (!newMsg.trim()) return;
        setCommsLog(prev => [...prev, { time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), from: 'You', msg: newMsg }]);
        setNewMsg('');
    };

    const levelColor = (l) => l === 'critical' ? C.red : l === 'high' ? '#f97316' : C.yellow;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* 1. FACILITY THREAT LEVEL BANNER */}
            <div style={{
                padding: '1.5rem 2.5rem', borderRadius: '20px',
                background: threatLevel === 'NOMINAL'
                    ? 'linear-gradient(135deg, #111, #0a0a0a)'
                    : `linear-gradient(135deg, ${C.red}22, ${C.magenta}22)`,
                border: `1px solid ${threatLevel === 'NOMINAL' ? C.border : `${C.red}44`}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                transition: 'all 0.5s ease'
            }}>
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
                {threatLevel !== 'NOMINAL' && (
                    <button onClick={() => { setThreatLevel('NOMINAL'); setActiveEscalation(null); }}
                        style={{ padding: '10px 20px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '10px', color: '#888', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}>
                        Stand Down
                    </button>
                )}
            </div>

            {/* MAIN 3-COLUMN GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr 280px', gap: '1.5rem', alignItems: 'start' }}>

                {/* 2. ESCALATION FEED (LEFT) */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '0.7rem', color: C.magenta, fontWeight: '800', letterSpacing: '2px' }}>ESCALATION FEED</div>
                        <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '4px' }}>{escalations.length} active escalations</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {escalations.map(esc => (
                            <div key={esc.id} style={{
                                padding: '1.25rem 1.5rem', borderBottom: `1px solid ${C.border}`,
                                background: activeEscalation?.id === esc.id ? `${C.magenta}0a` : 'transparent',
                                borderLeft: activeEscalation?.id === esc.id ? `3px solid ${C.magenta}` : '3px solid transparent',
                                cursor: 'pointer', transition: 'all 0.2s'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.65rem', color: '#555', fontWeight: '700' }}>{esc.id}</span>
                                    <span style={{ fontSize: '1rem', fontWeight: '900', color: levelColor(esc.level), fontFamily: 'monospace' }}>{fmtTimer(esc.elapsed)}</span>
                                </div>
                                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#ddd', marginBottom: '6px' }}>{esc.incident}</div>
                                <div style={{ fontSize: '0.75rem', color: '#666', marginBottom: '12px' }}>Escalated by: {esc.origin}</div>
                                <button onClick={() => handleTakeCommand(esc)}
                                    disabled={activeEscalation?.id === esc.id}
                                    style={{
                                        width: '100%', padding: '10px', borderRadius: '10px',
                                        background: activeEscalation?.id === esc.id ? '#222' : C.magenta,
                                        color: activeEscalation?.id === esc.id ? '#555' : '#fff',
                                        border: 'none', fontSize: '0.8rem', fontWeight: '800', cursor: activeEscalation?.id === esc.id ? 'default' : 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                    }}>
                                    {activeEscalation?.id === esc.id ? <><Check size={14} /> COMMANDING</> : <><ChevronRight size={14} /> Take Command</>}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. OMNICHANNEL DISPATCH (CENTER WAR ROOM) */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                    {!activeEscalation ? (
                        <div style={{ padding: '5rem 2rem', textAlign: 'center' }}>
                            <ShieldAlert size={48} color="#222" style={{ marginBottom: '1rem' }} />
                            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#333' }}>No Active Command</div>
                            <div style={{ fontSize: '0.85rem', color: '#555', marginTop: '6px' }}>Select an escalation from the feed to take command.</div>
                        </div>
                    ) : (
                        <>
                            <div style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}`, background: `${C.magenta}08` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: C.magenta, fontWeight: '800', letterSpacing: '2px', marginBottom: '4px' }}>ACTIVE COMMAND</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>{activeEscalation.incident}</div>
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: levelColor(activeEscalation.level), fontFamily: 'monospace' }}>{fmtTimer(activeEscalation.elapsed)}</div>
                                </div>
                            </div>

                            {/* CROSS-TEAM DEPLOYMENT */}
                            <div style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}` }}>
                                <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '1px', marginBottom: '1rem' }}>CROSS-TEAM DEPLOYMENT</div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                                    <button onClick={() => setDispatched(p => ({ ...p, security: true }))}
                                        style={{ padding: '14px', borderRadius: '14px', background: dispatched.security ? `${C.blue}22` : '#111', border: `1px solid ${dispatched.security ? C.blue : C.border}`, color: dispatched.security ? C.blue : '#888', fontWeight: '700', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                        <Shield size={20} /> {dispatched.security ? '✓ Pinged' : '🛡️ Ping Security'}
                                    </button>
                                    <button onClick={() => setDispatched(p => ({ ...p, service: true }))}
                                        style={{ padding: '14px', borderRadius: '14px', background: dispatched.service ? `${C.yellow}22` : '#111', border: `1px solid ${dispatched.service ? C.yellow : C.border}`, color: dispatched.service ? C.yellow : '#888', fontWeight: '700', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                        <Wrench size={20} /> {dispatched.service ? '✓ Dispatched' : '🔧 Dispatch Tech'}
                                    </button>
                                    <button onClick={() => setDispatched(p => ({ ...p, valet: true }))}
                                        style={{ padding: '14px', borderRadius: '14px', background: dispatched.valet ? `${C.green}22` : '#111', border: `1px solid ${dispatched.valet ? C.green : C.border}`, color: dispatched.valet ? C.green : '#888', fontWeight: '700', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                        <Car size={20} /> {dispatched.valet ? '✓ Alerted' : '🚗 Alert Valet'}
                                    </button>
                                </div>
                            </div>

                            {/* COMMUNICATION LOG */}
                            <div style={{ padding: '1.5rem 2rem' }}>
                                <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '1px', marginBottom: '1rem' }}>COMMUNICATION LOG</div>
                                <div style={{ maxHeight: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1rem' }} className="custom-scroll">
                                    {commsLog.map((c, i) => (
                                        <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                            <span style={{ fontSize: '0.7rem', color: '#444', fontFamily: 'monospace', minWidth: '40px', paddingTop: '2px' }}>{c.time}</span>
                                            <div>
                                                <span style={{ fontSize: '0.7rem', fontWeight: '800', color: c.from === 'You' ? C.magenta : '#888' }}>{c.from}</span>
                                                <p style={{ fontSize: '0.85rem', color: '#bbb', margin: '2px 0 0' }}>{c.msg}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <input value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMsg()}
                                        placeholder="Type a command or update..."
                                        style={{ flex: 1, padding: '12px 16px', background: '#111', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#fff', fontSize: '0.85rem', outline: 'none' }} />
                                    <button onClick={handleSendMsg} style={{ padding: '12px 20px', background: C.magenta, border: 'none', borderRadius: '12px', color: '#fff', fontWeight: '800', cursor: 'pointer' }}>Send</button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* 4. MACRO OVERRIDES (RIGHT) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ fontSize: '0.7rem', color: C.red, fontWeight: '800', letterSpacing: '2px', padding: '0 4px' }}>MACRO OVERRIDES</div>

                    {/* LOCKDOWN */}
                    <button onClick={() => setLockdownNorth(!lockdownNorth)}
                        style={{
                            padding: '1.5rem', borderRadius: '18px',
                            background: lockdownNorth ? `${C.red}15` : '#0d0d0d',
                            border: `2px solid ${lockdownNorth ? C.red : '#222'}`,
                            color: lockdownNorth ? C.red : '#555', cursor: 'pointer',
                            display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left',
                            transition: 'all 0.3s ease'
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Lock size={22} />
                            <span style={{ fontSize: '0.8rem', fontWeight: '900', letterSpacing: '1px' }}>
                                {lockdownNorth ? '🔴 NORTH ENTRY LOCKED' : '🚧 LOCKDOWN NORTH ENTRY'}
                            </span>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: '#444' }}>Drops boom barriers, stops ticket generation</span>
                    </button>

                    {/* BROADCAST */}
                    <button onClick={() => { setBroadcastSent(true); setTimeout(() => setBroadcastSent(false), 3000); }}
                        style={{
                            padding: '1.5rem', borderRadius: '18px',
                            background: broadcastSent ? `${C.red}15` : '#0d0d0d',
                            border: `2px solid ${broadcastSent ? C.yellow : '#222'}`,
                            color: broadcastSent ? C.yellow : '#555', cursor: 'pointer',
                            display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left',
                            transition: 'all 0.3s ease'
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Volume2 size={22} />
                            <span style={{ fontSize: '0.8rem', fontWeight: '900', letterSpacing: '1px' }}>
                                {broadcastSent ? '📢 BROADCAST SENT!' : '📢 BROADCAST EVACUATION'}
                            </span>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: '#444' }}>Push notification to all employee tablets</span>
                    </button>

                    {/* GATE OVERRIDE */}
                    <button onClick={() => setGatesOverride(!gatesOverride)}
                        style={{
                            padding: '1.5rem', borderRadius: '18px',
                            background: gatesOverride ? `${C.red}15` : '#0d0d0d',
                            border: `2px solid ${gatesOverride ? '#f97316' : '#222'}`,
                            color: gatesOverride ? '#f97316' : '#555', cursor: 'pointer',
                            display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left',
                            transition: 'all 0.3s ease'
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Unlock size={22} />
                            <span style={{ fontSize: '0.8rem', fontWeight: '900', letterSpacing: '1px' }}>
                                {gatesOverride ? '🔓 ALL GATES OPEN' : '🔓 OVERRIDE ALL GATES'}
                            </span>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: '#444' }}>Emergency access for fire trucks / ambulances</span>
                    </button>

                    {/* STATUS */}
                    <div style={{ padding: '1rem', borderRadius: '14px', background: '#0d0d0d', border: `1px solid ${C.border}`, marginTop: '0.5rem' }}>
                        <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: '800', letterSpacing: '1px', marginBottom: '10px' }}>OVERRIDE STATUS</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                                <span style={{ color: '#666' }}>North Gate</span>
                                <span style={{ color: lockdownNorth ? C.red : C.green, fontWeight: '800' }}>{lockdownNorth ? 'LOCKED' : 'OPEN'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                                <span style={{ color: '#666' }}>Broadcast</span>
                                <span style={{ color: broadcastSent ? C.yellow : '#444', fontWeight: '800' }}>{broadcastSent ? 'ACTIVE' : 'STANDBY'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                                <span style={{ color: '#666' }}>All Gates</span>
                                <span style={{ color: gatesOverride ? '#f97316' : C.green, fontWeight: '800' }}>{gatesOverride ? 'OVERRIDE' : 'NORMAL'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes pulse-dot {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                }
                .custom-scroll::-webkit-scrollbar { width: 3px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default IncidentCommand;
