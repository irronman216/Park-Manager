import React, { useState, useEffect } from 'react';
import {
    Clock, Calendar, CheckCircle2, Circle, AlertTriangle,
    ChevronDown, ChevronUp, FileText, Coffee, LogOut,
    X, Check, TrendingUp, MapPin, Zap
} from 'lucide-react';

const WEEK_SCHEDULE = [
    { day: 'Mon', date: '28', shift: '08:00 - 16:00', status: 'completed' },
    { day: 'Tue', date: '29', shift: '08:00 - 16:00', status: 'completed' },
    { day: 'Wed', date: '30', shift: '08:00 - 16:00', status: 'missed' },
    { day: 'Thu', date: '31', shift: '08:00 - 16:00', status: 'today' },
    { day: 'Fri', date: '01', shift: '08:00 - 16:00', status: 'upcoming' },
    { day: 'Sat', date: '02', shift: 'Off', status: 'off' },
    { day: 'Sun', date: '03', shift: 'Off', status: 'off' },
];

const INITIAL_TASKS = [
    { id: 1, name: 'Inspect water pressure in Bay 2', priority: 'High', done: false },
    { id: 2, name: 'Clean and restock detailing supplies', priority: 'Normal', done: false },
    { id: 3, name: 'Run diagnostic on EV Charger #4', priority: 'High', done: false },
    { id: 4, name: 'Update maintenance log for Bay 1 filters', priority: 'Normal', done: false },
];

const SHIFT_HISTORY_DATA = [
    { id: 1, date: '30 Mar 2026', type: 'Morning', inTime: '08:02', outTime: '16:05', hours: '8h 03m', status: 'Completed', tasks: ['Replaced Bay 1 filter', 'Restocked supplies'] },
    { id: 2, date: '29 Mar 2026', type: 'Morning', inTime: '08:00', outTime: '16:00', hours: '8h 00m', status: 'Completed', tasks: ['EV Charger diagnostic', 'Cleaned Bay 3'] },
    { id: 3, date: '28 Mar 2026', type: 'Morning', inTime: '08:15', outTime: '16:00', hours: '7h 45m', status: 'Partial', tasks: ['Inspection only'] },
    { id: 4, date: '27 Mar 2026', type: 'Evening', inTime: '--:--', outTime: '--:--', hours: '0h', status: 'Missed', tasks: [] },
    { id: 5, date: '26 Mar 2026', type: 'Morning', inTime: '07:58', outTime: '16:02', hours: '8h 04m', status: 'Completed', tasks: ['Full bay service', 'Inventory count'] },
];

const C = { yellow: '#facc15', red: '#ef4444', green: '#22c55e', blue: '#3b82f6', orange: '#f97316', bg: '#050505', card: '#0a0a0a', border: '#1a1a1a', zinc800: '#27272a', zinc900: '#18181b' };

const ServiceShifts = () => {
    const [isClockedIn, setIsClockedIn] = useState(false);
    const [isOnBreak, setIsOnBreak] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [tasks, setTasks] = useState(INITIAL_TASKS);
    const [expandedRow, setExpandedRow] = useState(null);
    const [showLeaveModal, setShowLeaveModal] = useState(false);
    const [leaveDate, setLeaveDate] = useState('');
    const [leaveReason, setLeaveReason] = useState('');
    const [leaveSubmitted, setLeaveSubmitted] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [showEndConfirm, setShowEndConfirm] = useState(false);
    const [visibleHistory, setVisibleHistory] = useState(5);

    useEffect(() => {
        if (!isClockedIn || isOnBreak) return;
        const t = setInterval(() => setElapsed(p => p + 1), 1000);
        return () => clearInterval(t);
    }, [isClockedIn, isOnBreak]);

    const fmt = (s) => {
        const h = String(Math.floor(s / 3600)).padStart(2, '0');
        const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
        const sec = String(s % 60).padStart(2, '0');
        return `${h}:${m}:${sec}`;
    };

    const handleClockIn = () => { setIsClockedIn(true); setIsOnBreak(false); setElapsed(0); setTasks(INITIAL_TASKS); };
    const handleEndShift = () => { setIsClockedIn(false); setIsOnBreak(false); setShowEndConfirm(false); setShowToast(true); setTimeout(() => setShowToast(false), 3000); };
    const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
    const doneCount = tasks.filter(t => t.done).length;

    const dotColor = (s) => {
        if (s === 'completed') return C.green;
        if (s === 'today') return C.yellow;
        if (s === 'missed') return C.red;
        return '#333';
    };

    const statusBadge = (s) => {
        const map = { 'Completed': { bg: '#22c55e22', color: C.green }, 'Partial': { bg: '#f9731622', color: C.orange }, 'Missed': { bg: '#ef444422', color: C.red } };
        const st = map[s] || map['Completed'];
        return <span style={{ padding: '4px 12px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: '800', background: st.bg, color: st.color }}>{s}</span>;
    };

    const inputStyle = { width: '100%', padding: '14px', background: '#111', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none' };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: C.bg, overflow: 'hidden' }}>
            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem 2.5rem' }} className="custom-scroll">

                {/* ── PAGE HEADER ── */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#fff', margin: 0 }}>My Shifts</h1>
                        <p style={{ color: '#555', fontSize: '0.9rem', margin: '6px 0 0' }}>Your schedule, attendance & shift activity</p>
                    </div>
                    <button onClick={() => { setShowLeaveModal(true); setLeaveSubmitted(false); setLeaveDate(''); setLeaveReason(''); }}
                        style={{ padding: '12px 24px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '14px', color: '#888', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}>
                        Request Leave
                    </button>
                </div>

                {/* ── SECTION 1: CURRENT SHIFT STATUS ── */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '24px', padding: '2.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '8px 20px', borderRadius: '12px', background: isOnBreak ? '#f9731618' : isClockedIn ? '#22c55e18' : '#27272a', marginBottom: '1rem' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: isOnBreak ? C.orange : isClockedIn ? C.green : '#555', boxShadow: isClockedIn ? `0 0 12px ${isOnBreak ? C.orange : C.green}` : 'none' }} />
                            <span style={{ fontSize: '0.85rem', fontWeight: '900', color: isOnBreak ? C.orange : isClockedIn ? C.green : '#666', letterSpacing: '2px' }}>{isOnBreak ? 'ON BREAK' : isClockedIn ? 'ON DUTY' : 'OFF DUTY'}</span>
                        </div>
                        <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff' }}>Morning Shift</div>
                        <div style={{ fontSize: '0.9rem', color: '#555', marginTop: '4px' }}>08:00 AM — 04:00 PM</div>
                        {isClockedIn && (
                            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: isOnBreak ? C.orange : '#fff', fontFamily: 'monospace', marginTop: '1rem', letterSpacing: '-2px' }}>
                                {fmt(elapsed)} {isOnBreak && <span style={{ fontSize: '0.8rem', color: C.orange, verticalAlign: 'middle' }}>PAUSED</span>}
                            </div>
                        )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>
                        {!isClockedIn ? (
                            <button onClick={handleClockIn} style={{ padding: '18px 40px', background: C.green, color: '#000', border: 'none', borderRadius: '18px', fontSize: '1rem', fontWeight: '900', cursor: 'pointer', letterSpacing: '1px', boxShadow: `0 10px 30px ${C.green}33` }}>
                                Clock In
                            </button>
                        ) : (
                            <>
                                <button onClick={() => setIsOnBreak(!isOnBreak)} style={{ padding: '14px 32px', background: isOnBreak ? C.blue : 'transparent', color: isOnBreak ? '#fff' : C.orange, border: isOnBreak ? 'none' : `1px solid ${C.orange}`, borderRadius: '14px', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', minWidth: '180px', justifyContent: 'center' }}>
                                    <Coffee size={16} /> {isOnBreak ? 'Resume Work' : 'Take Break'}
                                </button>
                                <button onClick={() => setShowEndConfirm(true)} style={{ padding: '14px 32px', background: C.red, color: '#fff', border: 'none', borderRadius: '14px', fontSize: '0.85rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', minWidth: '180px', justifyContent: 'center', boxShadow: `0 8px 24px ${C.red}33` }}>
                                    <LogOut size={16} /> End My Shift
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* ── SECTION 2: THIS WEEK'S SCHEDULE ── */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '12px', marginBottom: '2rem' }}>
                    {WEEK_SCHEDULE.map((d, i) => (
                        <div key={i} style={{ background: d.status === 'today' ? `${C.yellow}0a` : C.card, border: `1px solid ${d.status === 'today' ? `${C.yellow}33` : C.border}`, borderRadius: '16px', padding: '1.2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: '800', color: d.status === 'today' ? C.yellow : '#666', letterSpacing: '1px' }}>{d.day}</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: d.status === 'today' ? '#fff' : '#888' }}>{d.date}</div>
                            <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '600' }}>{d.shift}</div>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dotColor(d.status), marginTop: '4px' }} />
                        </div>
                    ))}
                </div>

                {/* ── SECTION 3: ACTIVE SHIFT TASKS (only when clocked in) ── */}
                {isClockedIn && (
                    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '24px', padding: '2rem', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>Active Shift Tasks</div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '700', color: C.yellow }}>{doneCount} / {tasks.length} completed</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {tasks.map(t => (
                                <div key={t.id} onClick={() => toggleTask(t.id)} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: '#080808', borderRadius: '14px', cursor: 'pointer', border: `1px solid ${t.done ? `${C.green}22` : 'transparent'}`, transition: 'all 0.2s' }}>
                                    {t.done ? <CheckCircle2 size={22} color={C.green} /> : <Circle size={22} color="#333" />}
                                    <span style={{ flex: 1, fontSize: '0.95rem', fontWeight: '600', color: t.done ? '#555' : '#ccc', textDecoration: t.done ? 'line-through' : 'none' }}>{t.name}</span>
                                    <span style={{ padding: '4px 12px', borderRadius: '8px', fontSize: '0.65rem', fontWeight: '800', background: t.priority === 'High' ? '#ef444422' : '#3b82f622', color: t.priority === 'High' ? C.red : C.blue }}>{t.priority}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── SECTION 4: SHIFT HISTORY TABLE ── */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '24px', padding: '2rem', marginBottom: '2rem' }}>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff', marginBottom: '1.5rem' }}>Shift History</div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                                    {['Date', 'Shift Type', 'Clock In', 'Clock Out', 'Hours', 'Status', ''].map((h, i) => (
                                        <th key={i} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: '800', color: '#444', letterSpacing: '1px' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {SHIFT_HISTORY_DATA.slice(0, visibleHistory).map((row) => (
                                    <React.Fragment key={row.id}>
                                        <tr onClick={() => setExpandedRow(expandedRow === row.id ? null : row.id)} style={{ borderBottom: `1px solid ${C.border}`, cursor: 'pointer', background: expandedRow === row.id ? '#0d0d0d' : 'transparent' }}>
                                            <td style={{ padding: '14px 16px', fontSize: '0.85rem', fontWeight: '600', color: '#ccc' }}>{row.date}</td>
                                            <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#888' }}>{row.type}</td>
                                            <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#888', fontFamily: 'monospace' }}>{row.inTime}</td>
                                            <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#888', fontFamily: 'monospace' }}>{row.outTime}</td>
                                            <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#fff', fontWeight: '700' }}>{row.hours}</td>
                                            <td style={{ padding: '14px 16px' }}>{statusBadge(row.status)}</td>
                                            <td style={{ padding: '14px 16px', color: '#444' }}>{expandedRow === row.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</td>
                                        </tr>
                                        {expandedRow === row.id && (
                                            <tr><td colSpan="7" style={{ padding: '0 16px 16px 56px', background: '#0d0d0d' }}>
                                                {row.tasks.length > 0 ? (
                                                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                        {row.tasks.map((t, i) => <li key={i} style={{ fontSize: '0.8rem', color: '#777', display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={14} color={C.green} /> {t}</li>)}
                                                    </ul>
                                                ) : <span style={{ fontSize: '0.8rem', color: '#444' }}>No tasks recorded for this shift.</span>}
                                            </td></tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {visibleHistory < SHIFT_HISTORY_DATA.length && (
                        <button onClick={() => setVisibleHistory(prev => prev + 5)} style={{ width: '100%', padding: '14px', marginTop: '1rem', background: '#111', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#666', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}>Load More</button>
                    )}
                </div>

                {/* ── SECTION 5: SHIFT NOTES ── */}
                <div style={{ background: `${C.yellow}06`, border: `1px solid ${C.yellow}15`, borderRadius: '24px', padding: '2rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: C.yellow, fontSize: '0.8rem', fontWeight: '800', marginBottom: '1rem' }}>
                        <FileText size={16} /> Manager Notes
                    </div>
                    <p style={{ color: '#999', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                        "Water pressure in Bay 1 is fluctuating. Use Bay 2 for all premium washes until the maintenance crew clears it. Sign off all logs by 16:00. Reminder: PPE compliance audit this Friday."
                    </p>
                </div>
            </div>

            {/* ── END SHIFT CONFIRMATION MODAL ── */}
            {showEndConfirm && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                    <div style={{ width: '420px', background: C.card, padding: '2.5rem', borderRadius: '28px', border: `1px solid ${C.border}`, textAlign: 'center' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#ef444418', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                            <LogOut size={28} color={C.red} />
                        </div>
                        <h3 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: '800', margin: '0 0 8px' }}>End Your Shift?</h3>
                        <p style={{ color: '#666', fontSize: '0.9rem', margin: '0 0 8px' }}>You've been on duty for <strong style={{ color: '#fff' }}>{fmt(elapsed)}</strong></p>
                        <p style={{ color: '#555', fontSize: '0.8rem', margin: '0 0 2rem' }}>This action will log your shift and notify the admin for review.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ background: '#111', padding: '12px', borderRadius: '12px' }}>
                                <div style={{ fontSize: '1.2rem', fontWeight: '900', color: C.green }}>{doneCount}/{tasks.length}</div>
                                <div style={{ fontSize: '0.6rem', color: '#444' }}>TASKS DONE</div>
                            </div>
                            <div style={{ background: '#111', padding: '12px', borderRadius: '12px' }}>
                                <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>{fmt(elapsed)}</div>
                                <div style={{ fontSize: '0.6rem', color: '#444' }}>TOTAL TIME</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button onClick={() => setShowEndConfirm(false)} style={{ flex: 1, padding: '14px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '14px', color: '#888', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={handleEndShift} style={{ flex: 1, padding: '14px', background: C.red, border: 'none', borderRadius: '14px', color: '#fff', fontWeight: '800', cursor: 'pointer', boxShadow: `0 8px 24px ${C.red}33` }}>Confirm & End</button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── TOAST ── */}
            {showToast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.green, color: '#000', padding: '16px 28px', borderRadius: '16px', fontWeight: '800', fontSize: '0.9rem', boxShadow: `0 10px 30px ${C.green}44`, zIndex: 999, display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <CheckCircle2 size={20} /> Shift logged — Admin will be notified
                </div>
            )}

            {/* ── LEAVE MODAL ── */}
            {showLeaveModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                    <div style={{ width: '420px', background: C.card, padding: '2.5rem', borderRadius: '28px', border: `1px solid ${C.border}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h3 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: '800', margin: 0 }}>Request Leave</h3>
                            <button onClick={() => setShowLeaveModal(false)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        {!leaveSubmitted ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: '#555', fontWeight: '700', marginBottom: '6px', display: 'block', letterSpacing: '1px' }}>DATE</label>
                                    <input type="date" value={leaveDate} onChange={e => setLeaveDate(e.target.value)} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: '#555', fontWeight: '700', marginBottom: '6px', display: 'block', letterSpacing: '1px' }}>REASON</label>
                                    <textarea value={leaveReason} onChange={e => setLeaveReason(e.target.value)} rows={3} placeholder="Briefly describe your reason..." style={{ ...inputStyle, resize: 'none' }} />
                                </div>
                                <button onClick={() => { if (leaveDate && leaveReason) setLeaveSubmitted(true); }}
                                    disabled={!leaveDate || !leaveReason}
                                    style={{ padding: '16px', background: leaveDate && leaveReason ? C.yellow : C.zinc900, color: leaveDate && leaveReason ? '#000' : '#444', border: 'none', borderRadius: '14px', fontSize: '0.9rem', fontWeight: '800', cursor: leaveDate && leaveReason ? 'pointer' : 'default' }}>
                                    Submit Request
                                </button>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                <CheckCircle2 size={48} color={C.green} style={{ marginBottom: '1rem' }} />
                                <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Leave Request Submitted</div>
                                <div style={{ fontSize: '0.85rem', color: '#555', marginTop: '6px' }}>Your manager will review it shortly.</div>
                                <button onClick={() => setShowLeaveModal(false)} style={{ marginTop: '1.5rem', padding: '12px 30px', background: '#111', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#888', cursor: 'pointer', fontWeight: '700' }}>Close</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ServiceShifts;
