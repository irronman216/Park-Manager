import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    Calendar, Clock, CheckCircle, AlertTriangle, User, MapPin, CheckSquare, 
    MessageSquare, Eye, ChevronRight, ChevronLeft, CalendarDays, X, Bell,
    ArrowRight, FileText, ChevronDown, Coffee, RefreshCw, Check, Activity
} from 'lucide-react';

const MyShifts = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchMyShifts).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [MyShifts]:", data);
            }
        });
    }, []);

    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // ────────────────────────────────────────────────────────────────────────
    // STATE & MOCK DATA
    // ────────────────────────────────────────────────────────────────────────
    const [isOnShift, setIsOnShift] = useState(true);
    
    // Modals
    const [isClockOutModal, setIsClockOutModal] = useState(false);
    const [isBreakModal, setIsBreakModal] = useState(false);
    const [isDetailDrawer, setIsDetailDrawer] = useState(false);
    const [isSwapModal, setIsSwapModal] = useState(false);
    const [selectedShift, setSelectedShift] = useState(null);

    const shiftHistory = [
        { id: 'SH-012', date: 'Mon 26 May', type: 'Day Shift', start: '08:00 AM', end: '04:00 PM', zone: 'Zone A', hours: '8.0h', ot: '-', status: 'Completed' },
        { id: 'SH-011', date: 'Sun 25 May', type: 'Night Shift', start: '08:00 PM', end: '04:00 AM', zone: 'Main Gate', hours: '8.5h', ot: '+0.5h', status: 'Completed' },
        { id: 'SH-010', date: 'Fri 23 May', type: 'Day Shift', start: '08:00 AM', end: '04:00 PM', zone: 'Zone B', hours: '8.0h', ot: '-', status: 'Late' },
        { id: 'SH-009', date: 'Thu 22 May', type: 'Leave', start: '—', end: '', zone: '—', hours: '0h', ot: '-', status: 'Leave' },
        { id: 'SH-008', date: 'Wed 21 May', type: 'Day Shift', start: '08:00 AM', end: '04:00 PM', zone: 'Zone A', hours: '0h', ot: '-', status: 'Absent' },
    ];

    const upcomingShifts = [
        { date: 'Wed 28 May', type: 'Day Shift', start: '08:00 AM', end: '04:00 PM', zone: 'Zone B', rel: 'Tomorrow' },
        { date: 'Thu 29 May', type: 'Night Shift', start: '08:00 PM', end: '04:00 AM', zone: 'Main Gate', rel: 'In 2 days' },
        { date: 'Fri 30 May', type: 'Evening Shift', start: '04:00 PM', end: '12:00 AM', zone: 'Zone A', rel: 'In 3 days' },
    ];

    const currentShift = {
        type: 'Day Shift',
        start: '08:00 AM',
        end: '04:00 PM',
        zone: 'Zone B, Gate Area',
        route: 'North Loop',
        supervisor: 'C. Jensen',
        progress: 75 // percent
    };

    const [notices, setNotices] = useState([
        { id: 1, type: 'swap', text: 'M. Thompson wants to swap Thu 29 May shift', from: 'M. Thompson' },
        { id: 2, type: 'update', text: 'Your Fri 30 May shift has been updated' },
        { id: 3, type: 'leave', text: 'Leave request for Jun 5 is Approved' }
    ]);

    // Clock out state
    const [checklist, setChecklist] = useState({ handover: false, log: false, equipment: false, post: false });
    const allChecked = Object.values(checklist).every(Boolean);

    // Helpers
    const getTypeColor = (type) => {
        if(type === 'Day Shift') return '#2979FF'; // Blue
        if(type === 'Night Shift') return '#3730a3'; // Indigo
        if(type === 'Evening Shift') return '#F59E0B'; // Amber
        if(type === 'Leave') return '#64748b'; // Muted blue
        return '#2979FF';
    };

    const getStatusColor = (status) => {
        if(status === 'Completed') return '#00E676';
        if(status === 'Absent') return '#ef4444';
        if(status === 'Late') return '#F59E0B';
        if(status === 'Leave') return '#64748b';
        return '#ccc';
    };

    // Live Clock State
    const [currentTime, setCurrentTime] = useState('02:00 PM');
    const [timeRemaining, setTimeRemaining] = useState('2h remaining');
    const [shiftProgress, setShiftProgress] = useState(75);
    const [calendarView, setCalendarView] = useState('Week');
    const [historyFilter, setHistoryFilter] = useState('This Week');
    const [breakType, setBreakType] = useState('Meal (30m)');

    useEffect(() => {
        if (!isOnShift) return;

        const updateClock = () => {
            const now = new Date();
            let hours12 = now.getHours() % 12 || 12;
            const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
            const hours = String(hours12).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            setCurrentTime(`${hours}:${minutes} ${ampm}`);

            // Parse shift start and end (12-hour AM/PM format)
            const parseTime = (timeStr) => {
                if (!timeStr || !timeStr.includes(':')) return { hrs: 0, mins: 0 };
                let [time, modifier] = timeStr.split(' ');
                let [hrs, mins] = time.split(':');
                hrs = parseInt(hrs, 10);
                if (hrs === 12) hrs = 0;
                if (modifier === 'PM') hrs += 12;
                return { hrs, mins: parseInt(mins, 10) };
            };
            
            const startP = parseTime(currentShift.start);
            const endP = parseTime(currentShift.end);

            const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), startP.hrs, startP.mins, 0);
            let end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), endP.hrs, endP.mins, 0);

            if (end < start) end.setDate(end.getDate() + 1);

            const total = end - start;
            const elapsed = now - start;

            if (elapsed < 0) {
                setShiftProgress(0);
                setTimeRemaining('Not started');
            } else if (elapsed > total) {
                setShiftProgress(100);
                setTimeRemaining('0m remaining');
            } else {
                setShiftProgress((elapsed / total) * 100);
                const remainingMs = total - elapsed;
                const remH = Math.floor(remainingMs / (1000 * 60 * 60));
                const remM = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
                if (remH > 0) {
                    setTimeRemaining(`${remH}h ${remM}m remaining`);
                } else {
                    setTimeRemaining(`${remM}m remaining`);
                }
            }
        };

        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, [isOnShift]);

    return (
        <div className="security-dashboard fade-in" style={{ padding: '24px', color: '#fff', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', gap: '24px', minHeight: '100vh', background: '#0a0a0a' }}>
            
            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', background: toast.type === 'error' ? '#ef4444' : '#00E676', color: '#000', padding: '12px 24px', borderRadius: '30px', fontWeight: 'bold', zIndex: 9999, boxShadow: '0 10px 20px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeIn 0.2s ease-out' }}>
                    <CheckCircle size={16} /> {toast.message}
                </div>
            )}

            {/* TOP BAR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
                    <CalendarDays size={28} color="#2979FF" /> MY SHIFTS
                </h1>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px', borderBottom: '2px solid #2979FF' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>This Week's Hours</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2979FF' }}>32.5h</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Shifts Completed</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>4</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Upcoming Shifts</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#F59E0B' }}>3</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Overtime Hours</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FF7043' }}>2.5h</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Attendance Rate</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00BFA5' }}>98%</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Leave Balance</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#888' }}>14 Days</div>
                    </div>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT COLUMN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* HERO BANNER */}
                    {isOnShift ? (
                        <div className="glass-panel current-shift-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(0,230,118,0.3)', background: 'linear-gradient(135deg, rgba(0,230,118,0.05) 0%, rgba(0,0,0,0.5) 100%)', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '5px', background: '#00E676', boxShadow: '0 0 15px rgba(0,230,118,0.5)' }}></div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                        <div className="pulse-dot" style={{ background: '#00E676', width: '8px', height: '8px', borderRadius: '50%' }}></div>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px', color: '#00E676' }}>CURRENT SHIFT</span>
                                        <span style={{ fontSize: '0.7rem', background: getTypeColor(currentShift.type), color: '#fff', padding: '2px 8px', borderRadius: '4px', marginLeft: '8px' }}>{currentShift.type}</span>
                                    </div>
                                    
                                    <div style={{ fontSize: '2.5rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '16px', letterSpacing: '2px' }}>
                                        <span style={{ color: '#888', fontSize: '1.8rem' }}>{currentShift.start}</span>
                                        <ArrowRight size={24} color="#555" />
                                        <span style={{ color: '#fff' }}>{currentTime}</span>
                                        <ArrowRight size={24} color="#555" />
                                        <span style={{ color: '#888', fontSize: '1.8rem' }}>{currentShift.end}</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' }}>
                                    <button className="btn-cyber clock-out-btn-hero" style={{ border: '1px solid #ef4444', color: '#ef4444', background: 'transparent', width: '140px', transition: 'all 0.2s' }} onClick={() => setIsClockOutModal(true)}>
                                        <Clock size={16} /> Clock Out
                                    </button>
                                    <button className="btn-cyber btn-outline" style={{ borderColor: 'rgba(245,158,11,0.4)', color: '#F59E0B', width: '140px' }} onClick={() => setIsBreakModal(true)}>
                                        <Coffee size={16} /> Request Break
                                    </button>
                                </div>
                            </div>
                            
                            <div style={{ marginTop: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: '0.75rem', color: '#888', marginBottom: '8px' }}>
                                    <span>{timeRemaining}</span>
                                </div>
                                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${shiftProgress}%`, height: '100%', background: '#00E676', borderRadius: '4px', transition: 'width 1s linear' }}></div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '24px', marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <MapPin size={16} color="#888" />
                                    <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Assigned: <strong style={{ color: '#fff' }}>{currentShift.zone}</strong></span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <RefreshCw size={16} color="#888" />
                                    <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Route: <strong style={{ color: '#fff' }}>{currentShift.route}</strong></span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>
                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#2979FF', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>CJ</div>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 'bold' }}>{currentShift.supervisor}</span>
                                        <span style={{ fontSize: '0.65rem', color: '#888' }}>Shift Supervisor</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px', textAlign: 'center', color: '#888' }}>
                            You are not currently on shift. Next shift: Wed 28 May, 08:00 AM
                        </div>
                    )}

                    {/* CALENDAR */}
                    <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden', borderLeft: '4px solid #2979FF' }}>
                        <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2979FF' }}></div>
                                <h2 style={{ margin: 0, fontSize: '1.1rem', letterSpacing: '1px' }}>SHIFT SCHEDULE</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <button className="icon-btn" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}><ChevronLeft size={16}/></button>
                                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', padding: '0 8px' }}>May 26 - Jun 1</span>
                                <button className="icon-btn" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}><ChevronRight size={16}/></button>
                                <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.1)', margin: '0 8px' }}></div>
                                <button onClick={() => setCalendarView(calendarView === 'Week' ? 'Month' : 'Week')} className="filter-chip" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid #fff', padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', color: '#fff', cursor: 'pointer' }}>
                                    {calendarView === 'Week' ? 'Month View' : 'Week View'}
                                </button>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.05)' }}>
                            {['Mon 26', 'Tue 27', 'Wed 28', 'Thu 29', 'Fri 30', 'Sat 31', 'Sun 1'].map((day, idx) => {
                                const isToday = idx === 1;
                                return (
                                    <div key={idx} style={{ background: isToday ? 'rgba(41,121,255,0.05)' : '#111', minHeight: '120px', padding: '12px', display: 'flex', flexDirection: 'column' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: isToday ? 'bold' : 'normal', color: isToday ? '#2979FF' : '#888', marginBottom: '12px' }}>{day} {isToday && '(Today)'}</div>
                                        
                                        {idx === 0 && (
                                            <div style={{ background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.3)', padding: '6px', borderRadius: '4px', cursor: 'pointer' }} onClick={() => { setSelectedShift(shiftHistory[0]); setIsDetailDrawer(true); }}>
                                                <div style={{ fontSize: '0.65rem', color: '#00E676', fontWeight: 'bold' }}>Day Shift ✓</div>
                                                <div style={{ fontSize: '0.7rem', color: '#ccc' }}>08:00 AM - 04:00 PM</div>
                                            </div>
                                        )}
                                        {idx === 1 && (
                                            <div style={{ background: 'rgba(41,121,255,0.2)', border: '1px solid #2979FF', padding: '6px', borderRadius: '4px', position: 'relative' }}>
                                                <div style={{ position: 'absolute', left: '-1px', top: '-1px', bottom: '-1px', width: '3px', background: '#2979FF' }}></div>
                                                <div style={{ fontSize: '0.65rem', color: '#2979FF', fontWeight: 'bold' }}>Day Shift (Live)</div>
                                                <div style={{ fontSize: '0.7rem', color: '#ccc' }}>08:00 AM - 04:00 PM</div>
                                                <div style={{ fontSize: '0.6rem', color: '#888', marginTop: '4px' }}>Zone B</div>
                                            </div>
                                        )}
                                        {idx === 2 && (
                                            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderLeft: '3px solid #2979FF', padding: '6px', borderRadius: '4px' }}>
                                                <div style={{ fontSize: '0.65rem', color: '#2979FF', fontWeight: 'bold' }}>Day Shift</div>
                                                <div style={{ fontSize: '0.7rem', color: '#ccc' }}>08:00 AM - 04:00 PM</div>
                                            </div>
                                        )}
                                        {idx === 3 && (
                                            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderLeft: '3px solid #3730a3', padding: '6px', borderRadius: '4px' }}>
                                                <div style={{ fontSize: '0.65rem', color: '#818cf8', fontWeight: 'bold' }}>Night Shift</div>
                                                <div style={{ fontSize: '0.7rem', color: '#ccc' }}>08:00 PM - 04:00 AM</div>
                                            </div>
                                        )}
                                        {idx === 4 && (
                                            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.2)', padding: '8px', borderRadius: '4px', textAlign: 'center', opacity: 0.7 }}>
                                                <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '4px' }}>Leave</div>
                                            </div>
                                        )}
                                        {(idx === 5 || idx === 6) && (
                                            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <span style={{ color: '#444', fontSize: '0.75rem' }}>—</span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* HISTORY TABLE */}
                    <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                        <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#888' }}></div>
                                <h2 style={{ margin: 0, fontSize: '1.1rem', letterSpacing: '1px' }}>SHIFT HISTORY</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {['This Week', 'This Month', 'Last Month', 'All Time'].map(f => (
                                    <button key={f} className="filter-chip" onClick={() => { setHistoryFilter(f); showToast(`Filter applied: ${f}`); }} style={{ background: f === historyFilter ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${f === historyFilter ? '#fff' : 'rgba(255,255,255,0.1)'}`, padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', color: f === historyFilter ? '#fff' : '#888', cursor: 'pointer', transition: 'all 0.2s' }}>{f}</button>
                                ))}
                            </div>
                        </div>
                        <div style={{ width: '100%', overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
                                <thead>
                                    <tr style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', background: '#111' }}>
                                        <th style={{ padding: '12px 24px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Date</th>
                                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Type</th>
                                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Time</th>
                                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Zone</th>
                                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Hours</th>
                                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>OVERTIME</th>
                                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Status</th>
                                        <th style={{ padding: '12px 24px', textAlign: 'right', borderBottom: '1px solid rgba(255,255,255,0.05)' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {shiftHistory.map(shift => (
                                        <tr key={shift.id} className="table-row-hover" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', opacity: shift.status === 'Absent' ? 0.6 : 1 }}>
                                            <td style={{ padding: '12px 24px', fontSize: '0.8rem', color: '#fff', borderLeft: `3px solid ${getStatusColor(shift.status)}` }}>{shift.date}</td>
                                            <td style={{ padding: '12px' }}>
                                                <span style={{ fontSize: '0.65rem', background: `${getTypeColor(shift.type)}22`, color: getTypeColor(shift.type), padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>{shift.type}</span>
                                            </td>
                                            <td style={{ padding: '12px', fontSize: '0.8rem', color: '#ccc', fontFamily: '"JetBrains Mono", monospace' }}>{shift.start}{shift.end ? ` - ${shift.end}` : ''}</td>
                                            <td style={{ padding: '12px', fontSize: '0.8rem', color: '#aaa' }}>{shift.zone}</td>
                                            <td style={{ padding: '12px', fontSize: '0.8rem', color: '#fff', fontWeight: 'bold' }}>{shift.hours}</td>
                                            <td style={{ padding: '12px' }}>
                                                {shift.ot !== '-' ? <span style={{ fontSize: '0.7rem', color: '#FF7043', background: 'rgba(255,112,67,0.1)', padding: '2px 6px', borderRadius: '4px' }}>{shift.ot}</span> : <span style={{ color: '#555' }}>—</span>}
                                            </td>
                                            <td style={{ padding: '12px' }}>
                                                <span style={{ fontSize: '0.75rem', color: getStatusColor(shift.status) }}>{shift.status}</span>
                                            </td>
                                            <td style={{ padding: '12px 24px', textAlign: 'right' }}>
                                                <button className="icon-btn" style={{ padding: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }} onClick={() => { setSelectedShift(shift); setIsDetailDrawer(true); }}><Eye size={14}/></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* THIS WEEK */}
                    <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                        <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}>THIS WEEK</h3>
                        </div>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                            {/* Donut Chart Mock */}
                            <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'conic-gradient(#2979FF 81%, rgba(255,255,255,0.05) 0)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                                <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#111', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>32.5</span>
                                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#888' }}>/ 40h</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.05)' }}></div>

                            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between' }}>
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: i > 2 ? 0.3 : 1 }}>
                                        <div style={{ fontSize: '0.7rem', color: i === 1 ? '#2979FF' : '#888', fontWeight: i === 1 ? 'bold' : 'normal' }}>{d}</div>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: i === 0 ? '#00E676' : i === 1 ? '#2979FF' : '#555' }}></div>
                                        <div style={{ fontSize: '0.65rem', color: '#aaa' }}>{i === 0 ? '8h' : i === 1 ? '4h' : '-'}</div>
                                    </div>
                                ))}
                            </div>
                            
                            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <div style={{ background: 'rgba(255,112,67,0.1)', border: '1px solid rgba(255,112,67,0.2)', padding: '8px 12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                                    <span style={{ color: '#FF7043' }}>Overtime</span>
                                    <span style={{ color: '#fff', fontWeight: 'bold' }}>2.5h this week</span>
                                </div>
                                <div style={{ padding: '8px 12px', fontSize: '0.75rem', color: '#00E676', textAlign: 'center' }}>
                                    ✓ On time 4/4 shifts
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* UPCOMING */}
                    <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                        <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#F59E0B' }}>UPCOMING</h3>
                            <span style={{ background: '#F59E0B', color: '#000', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 'bold' }}>3</span>
                        </div>
                        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {upcomingShifts.map((s, idx) => (
                                <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', borderLeft: `2px solid ${idx === 0 ? '#F59E0B' : 'rgba(255,255,255,0.1)'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                        <div style={{ fontSize: '0.65rem', color: '#F59E0B', textTransform: 'uppercase' }}>{s.rel}</div>
                                        <button className="btn-cyber btn-outline" style={{ padding: '2px 8px', fontSize: '0.6rem', color: '#ccc', borderColor: 'rgba(255,255,255,0.2)', borderRadius: '4px' }} onClick={() => { setSelectedShift(s); setIsSwapModal(true); }}>Swap Shift</button>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{s.date}</div>
                                        <span style={{ fontSize: '0.65rem', background: `${getTypeColor(s.type)}22`, color: getTypeColor(s.type), padding: '2px 6px', borderRadius: '4px' }}>{s.type}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#aaa' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{s.start} - {s.end}</span>
                                        <span>{s.zone}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* NOTICES */}
                    <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                        <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#fff' }}>NOTICES</h3>
                            <span style={{ background: '#444', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{notices.length}</span>
                        </div>
                        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {notices.map(n => (
                                <div key={n.id} style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', borderLeft: `2px solid ${n.type === 'swap' ? '#fff' : n.type === 'update' ? '#2979FF' : '#F59E0B'}` }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                        {n.type === 'swap' && (
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#333', color: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold', flexShrink: 0 }}>MT</div>
                                        )}
                                        <div style={{ fontSize: '0.8rem', color: '#ccc', lineHeight: '1.4' }}>
                                            {n.text.split('Approved').length > 1 ? (
                                                <span>{n.text.split('Approved')[0]} <span style={{ color: '#00E676', fontWeight: 'bold' }}>Approved</span></span>
                                            ) : n.text}
                                        </div>
                                    </div>
                                    {n.type === 'swap' && (
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '12px', paddingLeft: '34px' }}>
                                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.7rem', color: '#00E676', borderColor: 'rgba(0,230,118,0.3)' }} onClick={() => { showToast('Swap accepted'); setNotices(notices.filter(item => item.id !== n.id)); }}>Accept</button>
                                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.7rem', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }} onClick={() => { showToast('Swap declined', 'error'); setNotices(notices.filter(item => item.id !== n.id)); }}>Decline</button>
                                        </div>
                                    )}
                                    {n.type === 'update' && (
                                        <button className="btn-cyber btn-outline" style={{ marginTop: '12px', width: '100%', padding: '6px', fontSize: '0.7rem', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)' }}><Eye size={12} style={{marginRight: '6px'}}/> View Changes</button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* MODALS */}

            {/* Clock Out Modal */}
            {isClockOutModal && (
                <div className="modal-backdrop" onClick={() => setIsClockOutModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '450px', background: '#111', border: '1px solid rgba(239,68,68,0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={20}/> CLOCK OUT</h2>
                            <button onClick={() => setIsClockOutModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                            <div style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '8px' }}>Current Shift</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>{currentShift.type}</span>
                                <span style={{ fontSize: '1rem', fontFamily: '"JetBrains Mono", monospace', color: '#2979FF' }}>{currentShift.start} → {currentTime}</span>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '8px', textAlign: 'right' }}>Worked: 6.0h so far</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <div style={{ fontSize: '0.8rem', color: '#aaa', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>End of Shift Checklist</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {[
                                    { id: 'handover', label: 'Handed over to incoming guard' },
                                    { id: 'log', label: 'Incident log updated' },
                                    { id: 'equipment', label: 'Equipment returned' },
                                    { id: 'post', label: 'Post clear' }
                                ].map(item => (
                                    <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '8px', background: checklist[item.id] ? 'rgba(0,230,118,0.05)' : 'transparent', borderRadius: '6px', transition: 'background 0.2s' }}>
                                        <div style={{ width: '20px', height: '20px', borderRadius: '4px', border: `1px solid ${checklist[item.id] ? '#00E676' : '#555'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: checklist[item.id] ? '#00E676' : 'transparent' }}>
                                            {checklist[item.id] && <Check size={14} color="#000" />}
                                        </div>
                                        <input type="checkbox" hidden checked={checklist[item.id]} onChange={e => setChecklist({...checklist, [item.id]: e.target.checked})} />
                                        <span style={{ fontSize: '0.85rem', color: checklist[item.id] ? '#fff' : '#aaa' }}>{item.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Any handover notes (Optional)</label>
                            <textarea className="cyber-input" placeholder="Notes..." style={{ width: '100%', boxSizing: 'border-box', height: '60px', resize: 'none' }}></textarea>
                        </div>

                        <div style={{ fontSize: '0.75rem', color: '#ef4444', textAlign: 'center', fontStyle: 'italic', marginBottom: '16px', opacity: allChecked ? 0 : 1 }}>
                            Ensure all checkboxes are completed before clocking out
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsClockOutModal(false)}>Cancel</button>
                            <button className="btn-cyber clock-out-btn" style={{ flex: 2, padding: '12px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', fontWeight: 'bold', opacity: allChecked ? 1 : 0.5, cursor: allChecked ? 'pointer' : 'not-allowed' }} disabled={!allChecked} onClick={() => { showToast('Clocked out successfully'); setIsClockOutModal(false); setIsOnShift(false); }}>CONFIRM CLOCK OUT</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Request Break Modal */}
            {isBreakModal && (
                <div className="modal-backdrop" onClick={() => setIsBreakModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '450px', background: '#111', border: '1px solid rgba(245,158,11,0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#F59E0B', display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={20}/> REQUEST BREAK</h2>
                            <button onClick={() => setIsBreakModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Break Type</label>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {['Short (15m)', 'Meal (30m)', 'Extended (45m)'].map((t) => (
                                        <button key={t} onClick={() => setBreakType(t)} style={{ flex: 1, padding: '10px', borderRadius: '8px', fontSize: '0.8rem', background: t === breakType ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)', color: t === breakType ? '#F59E0B' : '#aaa', border: `1px solid ${t === breakType ? '#F59E0B' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', transition: 'all 0.2s' }}>{t}</button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Current Zone</label>
                                <input type="text" className="cyber-input" value="Zone B, Gate Area" readOnly style={{ width: '100%', boxSizing: 'border-box', color: '#888', background: 'rgba(0,0,0,0.5)' }} />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Handover Guard (Coverage)</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="cyber-input custom-select" style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                        <option>Select guard...</option>
                                        <option>M. Thompson</option>
                                        <option>J. Rivera</option>
                                    </select>
                                    <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Notes (Optional)</label>
                                <textarea className="cyber-input" placeholder="e.g. Taking break in staff room..." style={{ width: '100%', boxSizing: 'border-box', height: '60px', resize: 'none' }}></textarea>
                            </div>
                        </div>

                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsBreakModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: 'rgba(245,158,11,0.1)', border: '1px solid #F59E0B', color: '#F59E0B', fontWeight: 'bold' }} onClick={() => { showToast('Break requested'); setIsBreakModal(false); }}>REQUEST BREAK</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Swap Shift Modal */}
            {isSwapModal && (
                <div className="modal-backdrop" onClick={() => setIsSwapModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '450px', background: '#111', border: '1px solid rgba(41,121,255,0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}><RefreshCw size={20}/> REQUEST SHIFT SWAP</h2>
                            <button onClick={() => setIsSwapModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                            <div style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '8px' }}>Target Shift</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>{selectedShift?.date}</span>
                                <span style={{ fontSize: '0.9rem', color: '#2979FF' }}>{selectedShift?.start} - {selectedShift?.end}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Guard to swap with</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="cyber-input custom-select" style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                        <option>Select guard...</option>
                                        <option>J. Rivera</option>
                                        <option>M. Thompson</option>
                                        <option>L. Chen</option>
                                    </select>
                                    <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Reason (Optional)</label>
                                <textarea className="cyber-input" placeholder="e.g. Need to attend a family event..." style={{ width: '100%', boxSizing: 'border-box', height: '60px', resize: 'none' }}></textarea>
                            </div>
                        </div>

                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsSwapModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: 'rgba(41,121,255,0.1)', border: '1px solid #2979FF', color: '#2979FF', fontWeight: 'bold' }} onClick={() => { showToast('Swap request sent to guard'); setIsSwapModal(false); }}>SEND REQUEST</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Shift Detail Drawer */}
            <div className={`drawer-overlay ${isDetailDrawer ? 'open' : ''}`} onClick={() => setIsDetailDrawer(false)}>
                <div className={`drawer-content glass-panel ${isDetailDrawer ? 'open' : ''}`} onClick={e => e.stopPropagation()} style={{ width: '400px', background: '#0a0a0a', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                    {selectedShift && (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div>
                                    <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#fff' }}>{selectedShift.date}</h2>
                                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                                        <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: getTypeColor(selectedShift.type), background: `${getTypeColor(selectedShift.type)}22`, padding: '4px 8px', borderRadius: '4px' }}>{selectedShift.type}</span>
                                        <span style={{ fontSize: '0.7rem', color: getStatusColor(selectedShift.status), border: `1px solid ${getStatusColor(selectedShift.status)}`, padding: '4px 8px', borderRadius: '4px' }}>{selectedShift.status}</span>
                                    </div>
                                </div>
                                <button onClick={() => setIsDetailDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                            </div>

                            <div style={{ flex: 1, overflowY: 'auto' }} className="custom-scroll">
                                {/* Time Block */}
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Clock In</div>
                                            <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', color: '#fff' }}>{selectedShift.start}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Clock Out</div>
                                            <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', color: '#fff' }}>{selectedShift.end}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Total Hours</div>
                                            <div style={{ fontSize: '1rem', color: '#00BFA5', fontWeight: 'bold' }}>{selectedShift.hours}</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Overtime</div>
                                            <div style={{ fontSize: '1rem', color: selectedShift.ot !== '-' ? '#FF7043' : '#aaa' }}>{selectedShift.ot}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Assignment Block */}
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                            <MapPin size={16} color="#888" style={{ marginTop: '2px' }}/>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: '#888' }}>Zone</div>
                                                <div style={{ fontSize: '0.85rem', color: '#fff' }}>{selectedShift.zone}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                            <RefreshCw size={16} color="#888" style={{ marginTop: '2px' }}/>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: '#888' }}>Patrol Route</div>
                                                <div style={{ fontSize: '0.85rem', color: '#fff' }}>North Loop, Gate Check</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                            <User size={16} color="#888" style={{ marginTop: '2px' }}/>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: '#888' }}>Supervisor</div>
                                                <div style={{ fontSize: '0.85rem', color: '#fff' }}>C. Jensen</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Activity Summary */}
                                {selectedShift.status === 'Completed' && (
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
                                        <h4 style={{ margin: '0 0 12px 0', fontSize: '0.85rem', color: '#888' }}>Activity Summary</h4>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                            <div style={{ padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '6px' }}>
                                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Incidents</div>
                                                <div style={{ fontSize: '1rem', color: '#ef4444', fontWeight: 'bold' }}>2</div>
                                            </div>
                                            <div style={{ padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '6px' }}>
                                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Checkpoints</div>
                                                <div style={{ fontSize: '1rem', color: '#00BFA5', fontWeight: 'bold' }}>12/12</div>
                                            </div>
                                            <div style={{ padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '6px' }}>
                                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Broadcasts</div>
                                                <div style={{ fontSize: '1rem', color: '#2979FF', fontWeight: 'bold' }}>3</div>
                                            </div>
                                            <div style={{ padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '6px' }}>
                                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Distance</div>
                                                <div style={{ fontSize: '1rem', color: '#fff', fontWeight: 'bold' }}>4.2 km</div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Attendance Note */}
                                {(selectedShift.status === 'Late' || selectedShift.status === 'Absent') && (
                                    <div style={{ background: selectedShift.status === 'Late' ? 'rgba(245,158,11,0.05)' : 'rgba(239,68,68,0.05)', padding: '12px', borderRadius: '8px', borderLeft: `2px solid ${getStatusColor(selectedShift.status)}`, marginBottom: '16px' }}>
                                        <div style={{ fontSize: '0.8rem', color: getStatusColor(selectedShift.status), fontWeight: 'bold', marginBottom: '4px' }}>
                                            {selectedShift.status === 'Late' ? 'Clocked in 15m late' : 'Absent'}
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: '#ccc' }}>
                                            Reason: Transit delay reported to supervisor.
                                        </div>
                                    </div>
                                )}

                                {/* Timeline */}
                                {selectedShift.status === 'Completed' && (
                                    <div style={{ padding: '16px' }}>
                                        <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '16px' }}>Timeline</div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
                                            <div style={{ position: 'absolute', left: '5px', top: '10px', bottom: '10px', width: '2px', background: 'rgba(255,255,255,0.1)' }}></div>
                                            <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00E676', flexShrink: 0, marginTop: '4px' }}></div>
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', color: '#fff' }}>Clock In</div>
                                                    <div style={{ fontSize: '0.7rem', color: '#888' }}>{selectedShift.start}</div>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B', flexShrink: 0, marginTop: '4px' }}></div>
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', color: '#fff' }}>Meal Break</div>
                                                    <div style={{ fontSize: '0.7rem', color: '#888' }}>12:00 PM - 12:30 PM (30m)</div>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', flexShrink: 0, marginTop: '4px' }}></div>
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', color: '#fff' }}>Clock Out</div>
                                                    <div style={{ fontSize: '0.7rem', color: '#888' }}>{selectedShift.end}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* STYLES */}
            <style dangerouslySetInnerHTML={{__html: `
                .btn-cyber { padding: 10px 20px; border-radius: 8px; border: none; font-family: 'Inter', sans-serif; cursor: pointer; transition: all 0.2s; display: flex; alignItems: center; justifyContent: center; gap: 8px; }
                .btn-cyber:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.2); }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.1); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.05); }
                .glass-panel { background: rgba(20,20,20,0.8); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.05); }
                .cyber-input { background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); padding: 12px 16px; border-radius: 8px; color: #fff; font-family: 'Inter', sans-serif; outline: none; transition: border-color 0.2s; }
                .cyber-input:focus { border-color: #2979FF; }
                .icon-btn { background: none; border: none; color: #888; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; }
                .icon-btn:hover { color: #fff; transform: scale(1.1); }
                .table-row-hover:hover { background: rgba(255,255,255,0.02); }
                .custom-scroll::-webkit-scrollbar { height: 6px; width: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); z-index: 1000; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
                .drawer-overlay.open { opacity: 1; pointer-events: auto; }
                .drawer-content { position: fixed; top: 0; right: 0; bottom: 0; transform: translateX(100%); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 1001; }
                .drawer-content.open { transform: translateX(0); }
                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { box-sizing: border-box; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); animation: scaleUp 0.3s ease-out; }
                .clock-out-btn-hero:hover { background: rgba(239,68,68,0.1) !important; color: #ef4444 !important; }
                .clock-out-btn:hover:not(:disabled) { background: rgba(239,68,68,0.2) !important; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
            `}} />
        </div>
    );
};

export default MyShifts;
