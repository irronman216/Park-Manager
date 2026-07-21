import React, { useState, useEffect } from 'react';
import { 
    Clock, Calendar, CheckCircle2, Circle, AlertTriangle, 
    ChevronDown, ChevronUp, FileText, Coffee, LogOut, 
    X, Check, TrendingUp, MapPin, Zap, Download, RefreshCw,
    User, ArrowUpRight, Shield, Clock3, Loader2
} from 'lucide-react';

const COLORS = {
    bg: '#0a0a0a',
    zinc900: '#18181b',
    pending: '#fbbf24', // Amber
    resolved: '#00E676', // Green
    escalated: '#ef4444', // Red
    border: '#222'
};

const ServiceShifts = () => {
    const [isClockedIn, setIsClockedIn] = useState(true);
    const [isOnBreak, setIsOnBreak] = useState(false);
    const [elapsed, setElapsed] = useState(27120); // 7h 32m in seconds
    const [breakTimer, setBreakTimer] = useState(720); // 12m in seconds
    const [activeTab, setActiveTab] = useState('This Week');
    
    // New states for functionality
    const [showLeaveModal, setShowLeaveModal] = useState(false);
    const [leaveSubmitted, setLeaveSubmitted] = useState(false);
    const [leaveDate, setLeaveDate] = useState('');
    const [leaveReason, setLeaveReason] = useState('');
    const [payslipLoading, setPayslipLoading] = useState(false);
    const [swappedDays, setSwappedDays] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    // Live clock effect
    useEffect(() => {
        let timer;
        if (isClockedIn && !isOnBreak) {
            timer = setInterval(() => setElapsed(prev => prev + 1), 1000);
        } else if (isOnBreak) {
            timer = setInterval(() => setBreakTimer(prev => prev > 0 ? prev - 1 : 0), 1000);
        }
        return () => clearInterval(timer);
    }, [isClockedIn, isOnBreak]);

    const fmt = (s) => {
        const h = Math.floor(s / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = s % 60;
        return `${h}h ${m}m ${sec}s`;
    };

    const fmtSimple = (s) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    };

    const triggerToast = (msg) => {
        setToastMessage(msg);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleClockToggle = () => {
        if (isClockedIn) {
            triggerToast('Shift ended and logged successfully!');
        } else {
            setElapsed(0);
            triggerToast('Clocked in for shift!');
        }
        setIsClockedIn(!isClockedIn);
        setIsOnBreak(false);
    };

    const handlePayslipDownload = () => {
        setPayslipLoading(true);
        setTimeout(() => {
            setPayslipLoading(false);
            triggerToast('Payslip downloaded successfully!');
        }, 2000);
    };

    const handleSwapRequest = (day) => {
        setSwappedDays(prev => [...prev, day]);
        triggerToast(`Swap request sent for ${day}!`);
    };

    const getHistoryData = () => {
        if (activeTab === 'This Week') return [
            { date: 'May 12, 2026', shift: 'Morning', in: '08:00 AM', out: '04:00 PM', hours: '8h 00m', tasks: 12, status: 'Completed' },
            { date: 'May 11, 2026', shift: 'Morning', in: '08:05 AM', out: '04:02 PM', hours: '7h 57m', tasks: 14, status: 'Completed' },
            { date: 'May 10, 2026', shift: 'Evening', in: '04:00 PM', out: '12:00 AM', hours: '8h 00m', tasks: 10, status: 'Completed' },
            { date: 'May 09, 2026', shift: 'Morning', in: '08:00 AM', out: '12:00 PM', hours: '4h 00m', tasks: 5, status: 'Half Day' },
            { date: 'May 08, 2026', shift: 'Night', in: '--:--', out: '--:--', hours: '0h 00m', tasks: 0, status: 'Absent' },
        ];
        if (activeTab === 'Last Week') return [
            { date: 'May 05, 2026', shift: 'Morning', in: '08:00 AM', out: '04:00 PM', hours: '8h 00m', tasks: 15, status: 'Completed' },
            { date: 'May 04, 2026', shift: 'Morning', in: '08:00 AM', out: '04:00 PM', hours: '8h 00m', tasks: 12, status: 'Completed' },
            { date: 'May 03, 2026', shift: 'Evening', in: '04:00 PM', out: '12:00 AM', hours: '8h 00m', tasks: 11, status: 'Completed' },
            { date: 'May 02, 2026', shift: 'Morning', in: '08:10 AM', out: '04:00 PM', hours: '7h 50m', tasks: 9, status: 'Completed' },
            { date: 'May 01, 2026', shift: 'Night', in: '00:00 AM', out: '08:00 AM', hours: '8h 00m', tasks: 8, status: 'Completed' },
        ];
        return [
            { date: 'Apr 28, 2026', shift: 'Morning', in: '08:00 AM', out: '04:00 PM', hours: '8h 00m', tasks: 10, status: 'Completed' },
            { date: 'Apr 27, 2026', shift: 'Morning', in: '08:00 AM', out: '04:00 PM', hours: '8h 00m', tasks: 12, status: 'Completed' },
            { date: 'Apr 26, 2026', shift: 'Evening', in: '04:00 PM', out: '12:00 AM', hours: '8h 00m', tasks: 11, status: 'Completed' },
            { date: 'Apr 25, 2026', shift: 'Morning', in: '08:00 AM', out: '12:00 PM', hours: '4h 00m', tasks: 4, status: 'Half Day' },
        ];
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', padding: '1rem', background: COLORS.bg, overflowY: 'auto' }} className="custom-scroll">
            
            {/* ── SECTION 1: CURRENT SHIFT BANNER ── */}
            <div style={{ background: COLORS.zinc900, border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: !isClockedIn ? '#555' : isOnBreak ? COLORS.pending : COLORS.resolved, boxShadow: `0 0 10px ${!isClockedIn ? 'transparent' : isOnBreak ? COLORS.pending : COLORS.resolved}` }} />
                        <span style={{ fontSize: '0.85rem', fontWeight: '900', color: !isClockedIn ? '#555' : isOnBreak ? COLORS.pending : COLORS.resolved }}>
                            {!isClockedIn ? 'OFF DUTY' : isOnBreak ? 'ON BREAK' : 'ACTIVE SHIFT'}
                        </span>
                        <span style={{ background: '#222', color: '#aaa', padding: '4px 10px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold' }}>Morning</span>
                    </div>
                    
                    {isClockedIn ? (
                        <>
                            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', fontFamily: 'monospace', letterSpacing: '-1px' }}>
                                {fmt(elapsed)}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '6px' }}>
                                Started: 08:00 AM · Ends at: 04:00 PM
                            </div>
                            
                            {isOnBreak ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }}>
                                    <div style={{ fontSize: '0.85rem', color: COLORS.pending, fontWeight: 'bold' }}>
                                        Break ends in: {fmtSimple(breakTimer)}
                                    </div>
                                    <div style={{ width: '100px', height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
                                        <div style={{ width: `${(breakTimer / 720) * 100}%`, height: '100%', background: COLORS.pending, transition: 'width 1s linear' }} />
                                    </div>
                                </div>
                            ) : (
                                <div style={{ fontSize: '0.85rem', color: COLORS.pending, fontWeight: 'bold', marginTop: '6px' }}>
                                    Next break in: 45 mins
                                </div>
                            )}
                        </>
                    ) : (
                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>
                            Shift starts in: 2h 15m
                        </div>
                    )}
                </div>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                    {isClockedIn && (
                        <button 
                            onClick={() => setIsOnBreak(!isOnBreak)}
                            style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, color: '#fff', padding: '12px 24px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Coffee size={16} /> {isOnBreak ? 'Resume' : 'Take Break'}
                        </button>
                    )}
                    <button 
                        onClick={handleClockToggle}
                        style={{ background: 'transparent', border: `1px solid ${COLORS.pending}`, color: COLORS.pending, padding: '12px 24px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <LogOut size={16} /> {isClockedIn ? 'Clock Out' : 'Clock In'}
                    </button>
                </div>
            </div>

            {/* ── SECTION 2: TODAY'S PERFORMANCE STRIP ── */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'TASKS COMPLETED', val: '14', color: COLORS.resolved },
                    { label: 'AVG RESOLUTION TIME', val: '11m 20s', color: COLORS.pending },
                    { label: 'SERVICE REVENUE', val: '₹4,200', color: COLORS.resolved },
                    { label: 'INCIDENTS REPORTED', val: '0', color: COLORS.resolved }
                ].map((stat, i) => (
                    <div key={i} style={{ background: COLORS.zinc900, padding: '1.5rem', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', fontWeight: '900' }}>{stat.label}</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>{stat.val}</div>
                    </div>
                ))}
            </div>

            {/* ── SECTION 3: TWO COLUMN LAYOUT ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                
                {/* LEFT COLUMN: SHIFT HISTORY */}
                <div style={{ background: COLORS.zinc900, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#fff', margin: 0 }}>Shift History</h3>
                        <div style={{ display: 'flex', gap: '8px', background: '#0a0a0a', padding: '4px', borderRadius: '8px', border: '1px solid #222' }}>
                            {['This Week', 'Last Week', 'This Month'].map(tab => (
                                <button 
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    style={{ background: activeTab === tab ? '#222' : 'transparent', border: 'none', color: activeTab === tab ? '#fff' : '#555', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                    {['Date', 'Shift', 'Clock In', 'Clock Out', 'Hours', 'Tasks', 'Status'].map((h, i) => (
                                        <th key={i} style={{ padding: '12px', fontSize: '0.65rem', color: '#888', fontWeight: '900' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {getHistoryData().map((row, i) => (
                                    <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}`, fontSize: '0.8rem', color: '#ccc' }}>
                                        <td style={{ padding: '12px', fontWeight: 'bold' }}>{row.date}</td>
                                        <td style={{ padding: '12px' }}>
                                            <span style={{ background: '#222', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem' }}>{row.shift}</span>
                                        </td>
                                        <td style={{ padding: '12px', fontFamily: 'monospace' }}>{row.in}</td>
                                        <td style={{ padding: '12px', fontFamily: 'monospace' }}>{row.out}</td>
                                        <td style={{ padding: '12px', fontWeight: 'bold' }}>{row.hours}</td>
                                        <td style={{ padding: '12px' }}>{row.tasks}</td>
                                        <td style={{ padding: '12px' }}>
                                            <span style={{ 
                                                fontSize: '0.7rem', fontWeight: '900', 
                                                color: row.status === 'Completed' ? COLORS.resolved : row.status === 'Half Day' ? COLORS.pending : COLORS.escalated 
                                            }}>
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: '#888', textAlign: 'center', borderTop: `1px solid ${COLORS.border}`, paddingTop: '1rem' }}>
                        Total {activeTab.toLowerCase()}: <strong style={{ color: '#fff' }}>{activeTab === 'This Month' ? '120h 00m' : '40h 00m'}</strong> · <strong style={{ color: '#fff' }}>{activeTab === 'This Month' ? '180 tasks' : '68 tasks'}</strong>
                    </div>
                </div>

                {/* RIGHT COLUMN: UPCOMING SCHEDULE */}
                <div style={{ background: COLORS.zinc900, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '900', color: '#fff', margin: 0 }}>Upcoming Schedule</h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { day: 'Tomorrow · May 16', shift: 'Morning · 08:00–16:00', loc: 'EV Bay Zone · Level B1', status: 'Scheduled' },
                            { day: 'Sun · May 17', shift: 'Day Off', loc: '--', status: 'Day Off' },
                            { day: 'Mon · May 18', shift: 'Evening · 16:00–00:00', loc: 'Wash Station · Level B1', status: 'Scheduled' },
                            { day: 'Tue · May 19', shift: 'Morning · 08:00–16:00', loc: 'EV Bay Zone · Level B1', status: 'Scheduled' },
                            { day: 'Wed · May 20', shift: 'Morning · 08:00–16:00', loc: 'EV Bay Zone · Level B1', status: 'Scheduled' },
                            { day: 'Thu · May 21', shift: 'Day Off', loc: '--', status: 'Day Off' },
                            { day: 'Fri · May 22', shift: 'Morning · 08:00–16:00', loc: 'EV Bay Zone · Level B1', status: 'Scheduled' },
                        ].map((day, i) => (
                            <div key={i} style={{ 
                                background: day.status === 'Day Off' ? 'rgba(255,255,255,0.02)' : '#0a0a0a', 
                                padding: '12px', borderRadius: '12px', border: `1px solid ${COLORS.border}`,
                                opacity: day.status === 'Day Off' ? 0.5 : 1,
                                position: 'relative'
                            }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#fff' }}>{day.day}</div>
                                <div style={{ fontSize: '0.7rem', color: '#aaa', marginTop: '2px' }}>{day.shift}</div>
                                <div style={{ fontSize: '0.65rem', color: '#555', marginTop: '2px' }}>{day.loc}</div>
                                
                                {day.status === 'Day Off' ? (
                                    <span style={{ position: 'absolute', right: 12, top: 12, fontSize: '0.65rem', fontWeight: '900', color: '#555' }}>DAY OFF</span>
                                ) : (
                                    <button 
                                        onClick={() => handleSwapRequest(day.day)}
                                        disabled={swappedDays.includes(day.day)}
                                        style={{ position: 'absolute', right: 12, top: 12, background: 'transparent', border: 'none', color: swappedDays.includes(day.day) ? COLORS.resolved : COLORS.pending, fontSize: '0.65rem', fontWeight: 'bold', cursor: swappedDays.includes(day.day) ? 'default' : 'pointer' }}>
                                        {swappedDays.includes(day.day) ? 'Requested' : 'Swap'}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <button 
                        onClick={() => { setShowLeaveModal(true); setLeaveSubmitted(false); }}
                        style={{ background: 'transparent', border: `1px solid ${COLORS.pending}`, color: COLORS.pending, padding: '12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', textAlign: 'center' }}>
                        Request Leave
                    </button>
                </div>
            </div>

            {/* ── SECTION 4: PAYSLIP & EARNINGS ── */}
            <div style={{ background: COLORS.zinc900, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff', margin: 0 }}>Payslip & Earnings</h3>
                        <p style={{ fontSize: '0.8rem', color: '#555', margin: '4px 0 0' }}>Payment status: <strong style={{ color: COLORS.pending }}>Pending · Paid on 1st of month</strong></p>
                    </div>
                    <button 
                        onClick={handlePayslipDownload}
                        disabled={payslipLoading}
                        style={{ background: 'transparent', border: `1px solid ${COLORS.pending}`, color: COLORS.pending, padding: '12px 24px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {payslipLoading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                        {payslipLoading ? 'Downloading...' : 'Download Payslip'}
                    </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Current Month Breakup */}
                    <div style={{ background: '#0a0a0a', padding: '1.5rem', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
                        <div style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold', marginBottom: '1rem' }}>May 2026 Breakup</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {[
                                { label: 'Base Pay', val: '₹22,000', color: '#fff' },
                                { label: 'Overtime', val: '+₹1,500', color: COLORS.resolved },
                                { label: 'Bonus', val: '+₹500', color: COLORS.resolved },
                                { label: 'Deductions', val: '-₹2,200', color: COLORS.escalated },
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                    <span style={{ color: '#aaa' }}>{item.label}</span>
                                    <span style={{ color: item.color, fontWeight: 'bold', fontFamily: 'monospace' }}>{item.val}</span>
                                </div>
                            ))}
                            <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: '10px', marginTop: '5px', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: '900' }}>
                                <span style={{ color: '#fff' }}>Net Pay</span>
                                <span style={{ color: '#fff', fontFamily: 'monospace' }}>₹21,800</span>
                            </div>
                        </div>
                    </div>

                    {/* History */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold' }}>History</div>
                        {[
                            { month: 'April 2026', amt: '₹20,500' },
                            { month: 'March 2026', amt: '₹22,100' },
                            { month: 'February 2026', amt: '₹19,800' },
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', padding: '10px', background: '#0a0a0a', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                                <div>
                                    <div style={{ color: '#fff', fontWeight: 'bold' }}>{item.month}</div>
                                    <div style={{ color: '#555', fontSize: '0.7rem' }}>{item.amt}</div>
                                </div>
                                <button 
                                    onClick={handlePayslipDownload}
                                    style={{ background: 'transparent', border: 'none', color: COLORS.pending, fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <Download size={12} /> PDF
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── LEAVE MODAL ── */}
            {showLeaveModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                    <div style={{ width: '420px', background: COLORS.zinc900, padding: '2.5rem', borderRadius: '28px', border: `1px solid ${COLORS.border}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h3 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: '800', margin: 0 }}>Request Leave</h3>
                            <button onClick={() => setShowLeaveModal(false)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        {!leaveSubmitted ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: '#555', fontWeight: '700', marginBottom: '6px', display: 'block', letterSpacing: '1px' }}>DATE</label>
                                    <input type="date" value={leaveDate} onChange={e => setLeaveDate(e.target.value)} style={{ width: '100%', padding: '12px', background: '#0a0a0a', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: '#fff' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: '#555', fontWeight: '700', marginBottom: '6px', display: 'block', letterSpacing: '1px' }}>REASON</label>
                                    <textarea value={leaveReason} onChange={e => setLeaveReason(e.target.value)} rows={3} placeholder="Briefly describe your reason..." style={{ width: '100%', padding: '12px', background: '#0a0a0a', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: '#fff', resize: 'none' }} />
                                </div>
                                <button onClick={() => { if (leaveDate && leaveReason) setLeaveSubmitted(true); }}
                                    disabled={!leaveDate || !leaveReason}
                                    style={{ padding: '16px', background: leaveDate && leaveReason ? COLORS.pending : '#222', color: leaveDate && leaveReason ? '#000' : '#444', border: 'none', borderRadius: '14px', fontSize: '0.9rem', fontWeight: '800', cursor: leaveDate && leaveReason ? 'pointer' : 'default' }}>
                                    Submit Request
                                </button>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                <CheckCircle2 size={48} color={COLORS.resolved} style={{ marginBottom: '1rem' }} />
                                <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Leave Request Submitted</div>
                                <div style={{ fontSize: '0.85rem', color: '#555', marginTop: '6px' }}>Your manager will review it shortly.</div>
                                <button onClick={() => setShowLeaveModal(false)} style={{ marginTop: '1.5rem', padding: '12px 30px', background: '#0a0a0a', border: `1px solid ${COLORS.border}`, borderRadius: '12px', color: '#888', cursor: 'pointer', fontWeight: '700' }}>Close</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ── TOAST ── */}
            {showToast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: COLORS.resolved, color: '#000', padding: '16px 28px', borderRadius: '16px', fontWeight: '800', fontSize: '0.9rem', boxShadow: `0 10px 30px ${COLORS.resolved}44`, zIndex: 999, display: 'flex', alignItems: 'center', gap: '10px', animation: 'fadeIn 0.3s ease-out' }}>
                    <CheckCircle2 size={20} /> {toastMessage}
                </div>
            )}

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default ServiceShifts;
