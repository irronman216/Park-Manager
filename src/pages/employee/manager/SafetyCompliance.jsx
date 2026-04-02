import React, { useState, useEffect } from 'react';
import {
    ShieldCheck, AlertTriangle, Flame, Eye, Camera,
    Clock, Check, X, Wrench, MapPin, User,
    Activity, Biohazard, DoorOpen, Sparkles, HardHat
} from 'lucide-react';

const C = { magenta: '#E91E63', red: '#ef4444', green: '#22c55e', yellow: '#facc15', orange: '#f97316', blue: '#3b82f6', bg: '#050505', card: '#0a0a0a', border: '#1a1a1a' };

const HAZARDS = [
    { id: 'HAZ-01', type: 'SPILL', icon: '☣️', label: 'Oil Spill — Active Leak', location: 'Level B2 • Ramp Corridor D', reportedBy: 'Kavya S. (Valet)', time: '12 min ago', severity: 'critical' },
    { id: 'HAZ-02', type: 'FIRE EXIT', icon: '🚫', label: 'Fire Exit Blocked by Equipment', location: 'Level B1 • Elevator Lobby C', reportedBy: 'Vikram R. (Security)', time: '34 min ago', severity: 'high' },
    { id: 'HAZ-03', type: 'ELECTRICAL', icon: '⚡', label: 'Exposed Wiring Near EV Bay', location: 'Level B3 • Charging Bay 4', reportedBy: 'Rohan K. (Service)', time: '1h ago', severity: 'medium' },
];

const AUDITS = [
    { name: 'Daily Fire Extinguisher Check', status: 'passed', time: '08:00 AM', due: null },
    { name: 'Valet Key Vault Audit', status: 'passed', time: '09:15 AM', due: null },
    { name: 'Chemical Storage Ventilation', status: 'pending', time: null, due: '2h' },
    { name: 'Emergency Exit Signage Test', status: 'passed', time: '10:30 AM', due: null },
    { name: 'Weekly Boom Barrier Inspection', status: 'pending', time: null, due: '1d' },
    { name: 'Monthly Structural Load Audit', status: 'overdue', time: null, due: 'Overdue 3d' },
];

const AI_DETECTIONS = [
    { id: 1, name: 'Rohan K.', vest: true, helmet: false, x: 22, y: 35, w: 18, h: 40 },
    { id: 2, name: 'Priya M.', vest: true, helmet: true, x: 55, y: 28, w: 16, h: 42 },
    { id: 3, name: 'Unknown', vest: false, helmet: false, x: 78, y: 45, w: 14, h: 35 },
];

const SafetyCompliance = () => {
    const [dispatched, setDispatched] = useState({});
    const [toast, setToast] = useState(null);
    const [scanLine, setScanLine] = useState(0);
    const complianceScore = 96;
    const openHazards = HAZARDS.length;
    const ppeAdherence = 100;

    useEffect(() => {
        const t = setInterval(() => setScanLine(p => (p + 1) % 100), 50);
        return () => clearInterval(t);
    }, []);

    const handleDispatch = (id) => {
        setDispatched(p => ({ ...p, [id]: true }));
        setToast('🛠️ Cleanup crew dispatched — task routed to Service Kanban');
        setTimeout(() => setToast(null), 3000);
    };

    const sevColor = (s) => s === 'critical' ? C.red : s === 'high' ? C.orange : C.yellow;

    // Circular gauge SVG
    const Gauge = ({ value, size = 140 }) => {
        const r = (size - 16) / 2;
        const circ = 2 * Math.PI * r;
        const offset = circ - (value / 100) * circ;
        const color = value >= 90 ? C.green : value >= 70 ? C.yellow : C.red;
        return (
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#111" strokeWidth="10" />
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="10" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
            </svg>
        );
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* 1. AUDIT VITALS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                {/* Overall Compliance Gauge */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '20px', padding: '2rem', display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ position: 'relative' }}>
                        <Gauge value={complianceScore} />
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '2rem', fontWeight: '900', color: '#fff' }}>{complianceScore}%</span>
                            <span style={{ fontSize: '0.6rem', color: '#555', fontWeight: '700' }}>SAFE</span>
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '1px' }}>OVERALL COMPLIANCE</div>
                        <div style={{ fontSize: '1rem', fontWeight: '700', color: C.green, marginTop: '6px' }}>Facility Operational</div>
                        <div style={{ fontSize: '0.7rem', color: '#444', marginTop: '4px' }}>Last full audit: 28 Mar</div>
                    </div>
                </div>

                {/* Active Hazards */}
                <div style={{ background: `${C.red}08`, border: `1px solid ${C.red}22`, borderRadius: '20px', padding: '2rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: `${C.red}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AlertTriangle size={30} color={C.red} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>ACTIVE HAZARDS</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: C.red, lineHeight: '1.1' }}>{openHazards}</div>
                        <div style={{ fontSize: '0.7rem', color: C.red, fontWeight: '700', marginTop: '2px' }}>Open — Requires Triage</div>
                    </div>
                </div>

                {/* PPE Adherence */}
                <div style={{ background: `${C.green}08`, border: `1px solid ${C.green}22`, borderRadius: '20px', padding: '2rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: `${C.green}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldCheck size={30} color={C.green} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>PPE ADHERENCE</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: C.green, lineHeight: '1.1' }}>{ppeAdherence}%</div>
                        <div style={{ fontSize: '0.7rem', color: C.green, fontWeight: '700', marginTop: '2px' }}>🦺 Full Shift Compliance</div>
                    </div>
                </div>
            </div>

            {/* MAIN 2-COLUMN GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '1.5rem', alignItems: 'start' }}>

                {/* LEFT: HAZARD FEED + AI VISION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* 2. ACTIVE HAZARD FEED */}
                    <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                        <div style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}` }}>
                            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Active Hazard Feed</div>
                            <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>Live safety incidents requiring manager triage</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {HAZARDS.map(h => (
                                <div key={h.id} style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}`, borderLeft: `3px solid ${sevColor(h.severity)}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ padding: '4px 10px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: '800', background: `${sevColor(h.severity)}18`, color: sevColor(h.severity) }}>{h.icon} {h.type}</span>
                                            <span style={{ fontSize: '0.65rem', color: '#444' }}>{h.id}</span>
                                        </div>
                                        <span style={{ fontSize: '0.7rem', color: '#555' }}>{h.time}</span>
                                    </div>
                                    <div style={{ fontSize: '1rem', fontWeight: '700', color: '#ddd', marginBottom: '6px' }}>{h.label}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: '#666', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}><MapPin size={12} /> {h.location}</div>
                                            <div style={{ fontSize: '0.75rem', color: '#555', display: 'flex', alignItems: 'center', gap: '6px' }}><User size={12} /> {h.reportedBy}</div>
                                        </div>
                                        {!dispatched[h.id] ? (
                                            <button onClick={() => handleDispatch(h.id)}
                                                style={{ padding: '12px 20px', background: C.magenta, border: 'none', borderRadius: '12px', color: '#fff', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: `0 6px 20px ${C.magenta}33` }}>
                                                <Wrench size={16} /> Dispatch Cleanup
                                            </button>
                                        ) : (
                                            <span style={{ padding: '10px 18px', borderRadius: '12px', background: `${C.green}15`, border: `1px solid ${C.green}33`, color: C.green, fontSize: '0.78rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Check size={14} /> Crew Dispatched
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 4. AI VISION DEMO */}
                    <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                        <div style={{ padding: '1.2rem 2rem', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Camera size={18} color={C.magenta} />
                                <div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#fff' }}>AI Compliance Camera</div>
                                    <div style={{ fontSize: '0.65rem', color: '#555' }}>CAM-07 • Wash Bay 2 • Live</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.red, animation: 'blink 1s infinite' }} />
                                <span style={{ fontSize: '0.7rem', color: C.red, fontWeight: '700' }}>REC</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative', height: '320px', background: '#080808', overflow: 'hidden' }}>
                            {/* Grid overlay */}
                            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                            {/* Scan line */}
                            <div style={{ position: 'absolute', left: 0, right: 0, top: `${scanLine}%`, height: '2px', background: `linear-gradient(90deg, transparent, ${C.green}44, transparent)`, transition: 'top 0.05s linear' }} />
                            {/* AI bounding boxes */}
                            {AI_DETECTIONS.map(d => (
                                <div key={d.id} style={{ position: 'absolute', left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%`, border: `2px solid ${!d.vest || !d.helmet ? C.red : C.green}`, borderRadius: '4px' }}>
                                    <div style={{ position: 'absolute', top: '-22px', left: '-1px', background: '#000', padding: '2px 8px', borderRadius: '4px', border: `1px solid ${!d.vest || !d.helmet ? C.red : C.green}`, whiteSpace: 'nowrap' }}>
                                        <span style={{ fontSize: '0.6rem', fontWeight: '700', color: '#fff' }}>{d.name}</span>
                                    </div>
                                    <div style={{ position: 'absolute', bottom: '-36px', left: '-1px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontSize: '0.55rem', fontWeight: '700', color: d.vest ? C.green : C.red, background: '#000', padding: '1px 6px', borderRadius: '3px' }}>VEST: {d.vest ? '✅ DETECTED' : '🔴 MISSING'}</span>
                                        <span style={{ fontSize: '0.55rem', fontWeight: '700', color: d.helmet ? C.green : C.red, background: '#000', padding: '1px 6px', borderRadius: '3px' }}>HELMET: {d.helmet ? '✅ DETECTED' : '🔴 NOT DETECTED'}</span>
                                    </div>
                                </div>
                            ))}
                            {/* AI Badge */}
                            <div style={{ position: 'absolute', bottom: '16px', right: '16px', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', background: 'rgba(0,0,0,0.8)', borderRadius: '8px', border: `1px solid ${C.blue}33` }}>
                                <Sparkles size={12} color={C.blue} />
                                <span style={{ fontSize: '0.65rem', color: C.blue, fontWeight: '700' }}>PPE Vision AI v2.1</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: REGULATORY MATRIX */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>Regulatory Matrix</div>
                        <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>Daily, weekly & monthly compliance checks</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {AUDITS.map((a, i) => (
                            <div key={i} style={{ padding: '1.2rem 1.5rem', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#ccc' }}>{a.name}</div>
                                </div>
                                {a.status === 'passed' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ fontSize: '0.7rem', color: '#555' }}>{a.time}</span>
                                        <span style={{ padding: '4px 10px', borderRadius: '8px', background: `${C.green}15`, color: C.green, fontSize: '0.7rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '4px' }}><Check size={12} /> Passed</span>
                                    </div>
                                )}
                                {a.status === 'pending' && (
                                    <span style={{ padding: '4px 10px', borderRadius: '8px', background: `${C.yellow}15`, color: C.yellow, fontSize: '0.7rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> Due in {a.due}</span>
                                )}
                                {a.status === 'overdue' && (
                                    <span style={{ padding: '4px 10px', borderRadius: '8px', background: `${C.red}15`, color: C.red, fontSize: '0.7rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertTriangle size={12} /> {a.due}</span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Quick Stats Footer */}
                    <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.01)', borderTop: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '1px', marginBottom: '12px' }}>COMPLIANCE SUMMARY</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <div style={{ padding: '12px', background: '#080808', borderRadius: '12px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: C.green }}>4</div>
                                <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '700' }}>PASSED TODAY</div>
                            </div>
                            <div style={{ padding: '12px', background: '#080808', borderRadius: '12px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: C.yellow }}>2</div>
                                <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '700' }}>PENDING</div>
                            </div>
                            <div style={{ padding: '12px', background: '#080808', borderRadius: '12px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: C.red }}>1</div>
                                <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '700' }}>OVERDUE</div>
                            </div>
                            <div style={{ padding: '12px', background: '#080808', borderRadius: '12px', textAlign: 'center' }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: '900', color: '#fff' }}>14d</div>
                                <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '700' }}>NEXT FULL AUDIT</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.card, border: `1px solid ${C.magenta}33`, padding: '16px 28px', borderRadius: '16px', fontWeight: '700', fontSize: '0.85rem', color: '#fff', boxShadow: `0 10px 40px rgba(0,0,0,0.8)`, zIndex: 999 }}>
                    {toast}
                </div>
            )}

            <style>{`
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
            `}</style>
        </div>
    );
};

export default SafetyCompliance;
