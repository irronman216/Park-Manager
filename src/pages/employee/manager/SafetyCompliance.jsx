import React, { useState, useEffect } from 'react';
import {
    ShieldCheck, AlertTriangle, Flame, Eye, Camera,
    Clock, Check, X, Wrench, MapPin, User,
    Activity, Biohazard, DoorOpen, Sparkles, HardHat,
    ShieldAlert, UserPlus, Trash2
} from 'lucide-react';

const C = { 
    magenta: '#E91E63', 
    red: '#ef4444', 
    green: '#22c55e', 
    yellow: '#facc15', 
    orange: '#f97316', 
    blue: '#3b82f6', 
    bg: '#050505', 
    card: '#0a0a0a', 
    border: '#1a1a1a' 
};

const HAZARDS_DATA = [
    { id: 'HAZ-01', type: 'SPILL', icon: '☣️', label: 'Oil Spill — Active Leak', location: 'Level B2 • Ramp Corridor D', reportedBy: 'Kavya S. (Valet)', time: '12 min ago', severity: 'critical', priority: 'P1' },
    { id: 'HAZ-03', type: 'ELECTRICAL', icon: '⚡', label: 'Exposed Wiring Near EV Bay', location: 'Level B3 • Charging Bay 4', reportedBy: 'Rohan K. (Service)', time: '1h ago', severity: 'critical', priority: 'P1' },
    { id: 'HAZ-02', type: 'FIRE EXIT', icon: '🚫', label: 'Fire Exit Blocked by Equipment', location: 'Level B1 • Elevator Lobby C', reportedBy: 'Vikram R. (Security)', time: '34 min ago', severity: 'high', priority: 'P2' },
];

const AUDITS_DATA = [
    { id: 1, name: 'Daily Fire Extinguisher Check', status: 'passed', time: '08:00 AM', due: null, assignedTo: 'Deepak V.' },
    { id: 2, name: 'Valet Key Vault Audit', status: 'passed', time: '09:15 AM', due: null, assignedTo: 'Priya M.' },
    { id: 3, name: 'Chemical Storage Ventilation', status: 'pending', time: null, due: '2h', assignedTo: null },
    { id: 4, name: 'Emergency Exit Signage Test', status: 'passed', time: '10:30 AM', due: null, assignedTo: 'Anita D.' },
    { id: 5, name: 'Weekly Boom Barrier Inspection', status: 'pending', time: null, due: '1d', assignedTo: null },
    { id: 6, name: 'Monthly Structural Load Audit', status: 'overdue', time: null, due: 'Overdue 3d', assignedTo: null },
];

const AI_DETECTIONS = [
    { id: 1, name: 'Rohan K.', vest: true, helmet: false, x: 22, y: 30, w: 18, h: 45 },
    { id: 2, name: 'Priya M.', vest: true, helmet: true, x: 55, y: 22, w: 16, h: 48 },
    { id: 3, name: 'Unknown', vest: false, helmet: false, x: 78, y: 38, w: 14, h: 40 },
];

const SafetyCompliance = () => {
    const [hazards, setHazards] = useState(HAZARDS_DATA);
    const [audits, setAudits] = useState(AUDITS_DATA);
    const [hazardStatus, setHazardStatus] = useState({});
    const [confirmDispatchId, setConfirmDispatchId] = useState(null);
    const [toast, setToast] = useState(null);
    const [scanLine, setScanLine] = useState(0);
    const [recSeconds, setRecSeconds] = useState(8073); // 02:14:33
    
    const complianceScore = 96;
    const ppeAdherence = 100;

    // Timer logic for REC and Scan Line
    useEffect(() => {
        const scanTimer = setInterval(() => setScanLine(p => (p + 0.8) % 100), 50);
        const recTimer = setInterval(() => setRecSeconds(s => s + 1), 1000);
        return () => {
            clearInterval(scanTimer);
            clearInterval(recTimer);
        };
    }, []);

    const formatTime = (totalSeconds) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleDispatch = (id) => {
        setHazardStatus(p => ({ ...p, [id]: 'dispatched' }));
        setConfirmDispatchId(null);
        setToast('🛠️ Cleanup crew dispatched — task routed to Service Kanban');
        setTimeout(() => setToast(null), 3000);
    };

    const handleResolve = (id) => {
        setHazardStatus(p => ({ ...p, [id]: 'resolved' }));
        setToast('✅ Hazard marked as resolved and logged to archive');
        setTimeout(() => setToast(null), 3000);
    };

    const handleAssign = (id) => {
        setAudits(prev => prev.map(a => a.id === id ? { ...a, assignedTo: 'Manager On-Duty' } : a));
        setToast('👤 Audit task assigned to shift manager');
        setTimeout(() => setToast(null), 3000);
    };

    const sevColor = (s) => s === 'critical' ? C.red : s === 'high' ? C.orange : C.yellow;
    
    const sortedAudits = [...audits].sort((a, b) => {
        const order = { 'overdue': 0, 'pending': 1, 'passed': 2 };
        return order[a.status] - order[b.status];
    });

    const openHazardsCount = hazards.filter(h => hazardStatus[h.id] !== 'resolved').length;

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
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '1rem' }}>
                {/* Overall Compliance Gauge */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '24px', padding: '2rem', display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ position: 'relative' }}>
                        <Gauge value={complianceScore} />
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff' }}>{complianceScore}%</span>
                            <span style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>SAFE</span>
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '1px' }}>FACILITY COMPLIANCE</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: C.green, marginTop: '8px' }}>Operational Status: Nominal</div>
                        <div style={{ fontSize: '0.75rem', color: '#444', marginTop: '6px' }}>Last full audit: 28 Mar <span style={{ color: '#666' }}>(14d ago)</span></div>
                    </div>
                </div>

                {/* Active Hazards */}
                <div style={{ background: `${C.red}08`, border: `1px solid ${C.red}22`, borderRadius: '24px', padding: '2rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: `${C.red}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AlertTriangle size={32} color={C.red} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>ACTIVE HAZARDS</div>
                        <div style={{ fontSize: '2.8rem', fontWeight: '950', color: C.red, lineHeight: '1' }}>{openHazardsCount}</div>
                        <div style={{ fontSize: '0.75rem', color: C.red, fontWeight: '700', marginTop: '4px' }}>Requires Risk Triage</div>
                    </div>
                </div>

                {/* PPE Adherence */}
                <div style={{ background: `${C.green}08`, border: `1px solid ${C.green}22`, borderRadius: '24px', padding: '2rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: `${C.green}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldCheck size={32} color={C.green} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>PPE ADHERENCE</div>
                        <div style={{ fontSize: '2.8rem', fontWeight: '950', color: C.green, lineHeight: '1' }}>{ppeAdherence}%</div>
                        <div style={{ fontSize: '0.75rem', color: C.green, fontWeight: '700', marginTop: '4px' }}>No Current Deficiencies</div>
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
                            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Critical Hazard Feed</div>
                            <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '4px' }}>Triage by Severity (P1-P3) & Risk Level</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {hazards.filter(h => hazardStatus[h.id] !== 'resolved').map(h => {
                                const status = hazardStatus[h.id] || 'pending';
                                return (
                                    <div key={h.id} style={{ padding: '1.8rem 2rem', borderBottom: `1px solid ${C.border}`, borderLeft: `4px solid ${sevColor(h.severity)}` }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <span style={{ padding: '4px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '900', background: `${sevColor(h.severity)}22`, color: sevColor(h.severity) }}>
                                                    {h.priority} · {h.type}
                                                </span>
                                                <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: '700' }}>INC-{h.id}</span>
                                            </div>
                                            <span style={{ fontSize: '0.75rem', color: '#555', fontWeight: '600' }}>{h.time}</span>
                                        </div>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#ddd', marginBottom: '8px' }}>{h.label}</div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <div style={{ fontSize: '0.8rem', color: '#666', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}><MapPin size={14} /> {h.location}</div>
                                                <div style={{ fontSize: '0.8rem', color: '#555', display: 'flex', alignItems: 'center', gap: '8px' }}><User size={14} /> {h.reportedBy}</div>
                                            </div>
                                            
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                {status === 'pending' && (
                                                    <>
                                                        {confirmDispatchId === h.id ? (
                                                            <div style={{ display: 'flex', gap: '8px', animation: 'fadeIn 0.2s' }}>
                                                                <button onClick={() => setConfirmDispatchId(null)} style={{ padding: '10px 16px', borderRadius: '12px', border: `1px solid ${C.border}`, color: '#666', fontWeight: '800', fontSize: '0.75rem', cursor: 'pointer' }}>Cancel</button>
                                                                <button onClick={() => handleDispatch(h.id)} style={{ padding: '10px 20px', background: C.magenta, border: 'none', borderRadius: '12px', color: '#fff', fontSize: '0.75rem', fontWeight: '900', cursor: 'pointer' }}>Confirm Dispatch</button>
                                                            </div>
                                                        ) : (
                                                            <button onClick={() => setConfirmDispatchId(h.id)}
                                                                style={{ padding: '12px 22px', background: C.magenta, border: 'none', borderRadius: '12px', color: '#fff', fontSize: '0.8rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                <Wrench size={16} /> Dispatch Cleanup
                                                            </button>
                                                        )}
                                                    </>
                                                )}

                                                {status === 'dispatched' && (
                                                    <div style={{ display: 'flex', gap: '10px' }}>
                                                        <span style={{ padding: '10px 18px', borderRadius: '12px', background: `${C.orange}15`, border: `1px solid ${C.orange}33`, color: C.orange, fontSize: '0.78rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <Activity size={16} /> IN PROGRESS
                                                        </span>
                                                        <button onClick={() => handleResolve(h.id)} style={{ padding: '10px 18px', background: `${C.green}15`, border: `1px solid ${C.green}33`, color: C.green, borderRadius: '12px', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <Check size={16} /> Mark Resolved
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* 4. AI VISION DEMO */}
                    <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                        <div style={{ padding: '1.2rem 2rem', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Camera size={20} color={C.magenta} />
                                <div>
                                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>AI Compliance Camera Feed</div>
                                    <div style={{ fontSize: '0.7rem', color: '#555' }}>CAM-07 • Wash Bay Tier 2 • Sector D • High-Activity Zone</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#000', padding: '6px 14px', borderRadius: '12px', border: `1px solid ${C.red}22` }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.red, animation: 'blink 1.5s infinite' }} />
                                <span style={{ fontSize: '0.75rem', color: C.red, fontWeight: '800', fontFamily: 'monospace' }}>REC {formatTime(recSeconds)}</span>
                            </div>
                        </div>
                        <div style={{ position: 'relative', height: '450px', background: '#050505', overflow: 'hidden' }}>
                            {/* Grid overlay */}
                            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
                            {/* Scan line */}
                            <div style={{ position: 'absolute', left: 0, right: 0, top: `${scanLine}%`, height: '2px', background: `linear-gradient(90deg, transparent, ${C.green}55, transparent)`, zIndex: 10 }} />
                            
                            {/* AI bounding boxes */}
                            {AI_DETECTIONS.map(d => (
                                <div key={d.id} style={{ position: 'absolute', left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%`, border: `2px solid ${!d.vest || !d.helmet ? C.red : C.green}`, borderRadius: '6px', transition: 'all 0.5s ease-in-out' }}>
                                    <div style={{ position: 'absolute', top: '-28px', left: '-1px', background: '#000', padding: '4px 12px', borderRadius: '6px', border: `1px solid ${!d.vest || !d.helmet ? C.red : C.green}`, whiteSpace: 'nowrap', zIndex: 20 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: '900', color: '#fff' }}>{d.name.toUpperCase()}</span>
                                            {d.name === 'Unknown' && <span style={{ padding: '2px 6px', background: C.red, borderRadius: '4px', fontSize: '0.55rem', fontWeight: '950' }}>ALERT</span>}
                                        </div>
                                    </div>
                                    
                                    <div style={{ position: 'absolute', bottom: d.name === 'Unknown' ? '-75px' : '-55px', left: '-1px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 20 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.65rem', fontWeight: '800', color: d.vest ? C.green : C.red, background: 'rgba(0,0,0,0.9)', padding: '3px 10px', borderRadius: '4px', border: `1px solid ${d.vest ? C.green : C.red}33` }}>
                                            {d.vest ? '✅' : '🔴'} VEST DETECTED
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.65rem', fontWeight: '800', color: d.helmet ? C.green : C.red, background: 'rgba(0,0,0,0.9)', padding: '3px 10px', borderRadius: '4px', border: `1px solid ${d.helmet ? C.green : C.red}33` }}>
                                            {d.helmet ? '✅' : '🔴'} HELMET DETECTED
                                        </div>
                                        {d.name === 'Unknown' && (
                                            <button onClick={() => setToast('🚨 Security dispatch requested for Unknown individual at CAM-07')}
                                                style={{ marginTop: '6px', padding: '6px 12px', background: C.red, border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: `0 4px 10px ${C.red}44` }}>
                                                <ShieldAlert size={12} /> Identify & Alert Security
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT: REGULATORY MATRIX */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#fff' }}>Regulatory Matrix</div>
                        <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '4px' }}>Safety inspections & compliance protocols</div>
                    </div>
                    
                    {/* Critical Alert Banner if Overdue */}
                    {sortedAudits.some(a => a.status === 'overdue') && (
                        <div style={{ background: `${C.red}15`, padding: '12px 1.5rem', borderBottom: `1px solid ${C.red}33`, display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <AlertTriangle size={16} color={C.red} />
                            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: C.red }}>CRITICAL: {sortedAudits.filter(a => a.status === 'overdue').length} COMPLIANCE BREAKS DETECTED</span>
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {sortedAudits.map((a, i) => (
                            <div key={i} style={{ padding: '1.4rem 1.5rem', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: a.status === 'overdue' ? `${C.red}05` : 'transparent' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.9rem', fontWeight: '700', color: a.status === 'overdue' ? '#fff' : '#ccc' }}>{a.name}</div>
                                    <div style={{ fontSize: '0.7rem', color: '#555', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <User size={10} /> {a.assignedTo ? `Assigned to: ${a.assignedTo}` : 'Assigned to: ---'}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                                    {a.status === 'passed' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '0.75rem', color: '#444', fontWeight: '600' }}>{a.time}</span>
                                            <span style={{ padding: '4px 10px', borderRadius: '8px', background: `${C.green}12`, color: C.green, fontSize: '0.75rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '6px' }}><Check size={14} /> PASSED</span>
                                        </div>
                                    )}
                                    {a.status === 'pending' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ padding: '4px 10px', borderRadius: '8px', background: `${C.yellow}12`, color: C.yellow, fontSize: '0.75rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} /> DUE {a.due}</span>
                                            {!a.assignedTo && (
                                                <button onClick={() => handleAssign(a.id)} style={{ padding: '6px 12px', background: 'transparent', border: `1px solid ${C.yellow}44`, borderRadius: '8px', color: C.yellow, fontSize: '0.7rem', fontWeight: '800', cursor: 'pointer' }}>Assign staff</button>
                                            )}
                                        </div>
                                    )}
                                    {a.status === 'overdue' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ padding: '6px 12px', borderRadius: '8px', background: `${C.red}18`, color: C.red, fontSize: '0.75rem', fontWeight: '950', display: 'flex', alignItems: 'center', gap: '6px', border: `1px solid ${C.red}33` }}>
                                                <AlertTriangle size={14} /> {a.due.toUpperCase()}
                                            </span>
                                            <button onClick={() => handleAssign(a.id)} style={{ padding: '6px 12px', background: C.red, border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.7rem', fontWeight: '900', cursor: 'pointer' }}>Immediate Task</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Quick Stats Footer */}
                    <div style={{ padding: '1.8rem', background: '#080808', borderTop: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '0.75rem', color: '#555', fontWeight: '900', letterSpacing: '1px', marginBottom: '15px' }}>COMPLIANCE ANALYTICS</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div style={{ padding: '14px', background: '#050505', borderRadius: '14px', border: `1px solid ${C.border}`, textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '950', color: C.green }}>4</div>
                                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>PASSED PROTOCOLS</div>
                            </div>
                            <div style={{ padding: '14px', background: '#050505', borderRadius: '14px', border: `1px solid ${C.border}`, textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '950', color: C.yellow }}>2</div>
                                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>PENDING REVIEW</div>
                            </div>
                            <div style={{ padding: '14px', background: '#050505', borderRadius: '14px', border: `1px solid ${C.border}`, textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '950', color: C.red }}>1</div>
                                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>OVERDUE CRITICAL</div>
                            </div>
                            <div style={{ padding: '14px', background: '#050505', borderRadius: '14px', border: `1px solid ${C.border}`, textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: '950', color: '#fff' }}>14d</div>
                                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800' }}>AUDIT WINDOW</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.card, border: `1px solid ${C.magenta}33`, padding: '16px 32px', borderRadius: '20px', fontWeight: '800', fontSize: '0.85rem', color: '#fff', boxShadow: `0 15px 50px rgba(0,0,0,0.9)`, zIndex: 999 }}>
                    {toast}
                </div>
            )}

            <style>{`
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.1; } }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default SafetyCompliance;
