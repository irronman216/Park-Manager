import React, { useState } from 'react';
import {
    TrendingUp, Users, Award, Star, Clock, AlertTriangle,
    CheckCircle, Search, Filter, ChevronRight, Zap,
    ArrowUp, ArrowDown, ArrowRight, MoreHorizontal, X, MessageSquare,
    Flag, UserPlus, Calendar, BarChart2, ShieldAlert, Check, ChevronDown,
    FileText, User, MessageCircle, AlertCircle
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const StaffPerformance = () => {
    const { data: globalData, actions } = useAdmin();

    // UI State
    const [period, setPeriod] = useState('This Week');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');
    const [sortBy, setSortBy] = useState('Rating');
    const [expandedRowId, setExpandedRowId] = useState(null);
    const [profileModal, setProfileModal] = useState(null);
    const [profileTab, setProfileTab] = useState('Overview');
    const [chartMetric, setChartMetric] = useState('Rating');
    const [toast, setToast] = useState(null);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    // Role Colors
    const getRoleColor = (role) => {
        if (role === 'Valet') return '#E91E63'; // Pink
        if (role === 'Security') return '#2979FF'; // Blue
        if (role === 'Service Hub' || role === 'Service') return '#00E676'; // Green
        if (role === 'Maintenance') return '#00B0FF'; // Light Blue
        return '#888';
    };

    // Mock Data
    const mockStaffData = [
        { id: 401, name: 'Anil Kumar', role: 'Valet', avatar: 'AK', rating: 4.9, reviews: 142, attendance: 98, lates: 0, tasksDone: 156, tasksAssigned: 158, incidents: 0, trend: 'up', isFlagged: false, isTop: true, rank: 1, status: 'Active Today', score: 94 },
        { id: 403, name: 'Priya S.', role: 'Service Hub', avatar: 'PS', rating: 4.8, reviews: 98, attendance: 99, lates: 0, tasksDone: 88, tasksAssigned: 90, incidents: 0, trend: 'up', isFlagged: false, isTop: true, rank: 2, status: 'Active Today', score: 92 },
        { id: 402, name: 'Suresh V.', role: 'Security', avatar: 'SV', rating: 4.7, reviews: 45, attendance: 95, lates: 1, tasksDone: 65, tasksAssigned: 65, incidents: 0, trend: 'flat', isFlagged: false, isTop: true, rank: 3, status: 'Off Duty', score: 89 },
        { id: 410, name: 'Vikram Singh', role: 'Security', avatar: 'VS', rating: 4.5, reviews: 32, attendance: 90, lates: 2, tasksDone: 55, tasksAssigned: 58, incidents: 0, trend: 'up', isFlagged: false, isTop: false, status: 'Active Today', score: 85 },
        { id: 408, name: 'Ramesh Patel', role: 'Maintenance', avatar: 'RP', rating: 4.2, reviews: 24, attendance: 88, lates: 3, tasksDone: 42, tasksAssigned: 50, incidents: 0, trend: 'down', isFlagged: false, isTop: false, status: 'Active Today', score: 78 },
        { id: 404, name: 'Rahul Mishra', role: 'Valet', avatar: 'RM', rating: 3.8, reviews: 85, attendance: 75, lates: 5, tasksDone: 110, tasksAssigned: 140, incidents: 1, trend: 'down', isFlagged: true, flagReason: 'LATE PATTERN', flagDate: 'May 16', isTop: false, status: 'Active Today', score: 62 },
        { id: 409, name: 'Anita Roy', role: 'Service Hub', avatar: 'AR', rating: 3.5, reviews: 40, attendance: 82, lates: 2, tasksDone: 70, tasksAssigned: 95, incidents: 2, trend: 'down', isFlagged: true, flagReason: 'INCIDENT', flagDate: 'May 14', isTop: false, status: 'Off Duty', score: 58 },
    ];

    let filteredStaff = [...mockStaffData];
    if (filterRole !== 'All') {
        if (filterRole === 'Flagged') filteredStaff = filteredStaff.filter(s => s.isFlagged);
        else if (filterRole === 'Top Performers') filteredStaff = filteredStaff.filter(s => s.isTop);
        else filteredStaff = filteredStaff.filter(s => s.role.includes(filterRole));
    }
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredStaff = filteredStaff.filter(s => s.name.toLowerCase().includes(term) || s.role.toLowerCase().includes(term) || s.id.toString().includes(term));
    }
    filteredStaff.sort((a, b) => {
        if (sortBy === 'Rating') return b.rating - a.rating;
        if (sortBy === 'Attendance') return b.attendance - a.attendance;
        if (sortBy === 'Tasks Completed') return b.tasksDone - a.tasksDone;
        if (sortBy === 'Late Arrivals') return b.lates - a.lates;
        if (sortBy === 'Name A–Z') return a.name.localeCompare(b.name);
        return 0;
    });

    const topPerformers = mockStaffData.filter(s => s.isTop).sort((a, b) => a.rank - b.rank);
    const flaggedStaff = mockStaffData.filter(s => s.isFlagged);

    const statsMap = {
        'Today': { rating: '4.8', lates: '1 Today', tasks: '92%', flagged: flaggedStaff.length },
        'This Week': { rating: '4.2', lates: '3 This Week', tasks: '89%', flagged: flaggedStaff.length },
        'This Month': { rating: '4.4', lates: '12 This Month', tasks: '86%', flagged: flaggedStaff.length + 1 },
        'Custom Range': { rating: '4.5', lates: '5 Selected', tasks: '90%', flagged: flaggedStaff.length }
    };
    const currentStats = statsMap[period] || statsMap['This Week'];

    const renderGauge = (value, total, color, label, size = 120, strokeWidth = 8) => {
        const radius = (size - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        const dashOffset = circumference - (value / total) * circumference;
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', width: size, height: size }}>
                <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} fill="none" />
                    <circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={strokeWidth} fill="none" strokeDasharray={circumference} strokeDashoffset={dashOffset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>
                        {label === 'Rating' ? value.toFixed(1) : `${Math.round((value / total) * 100)}%`}
                    </span>
                    {label === 'Rating' && <span style={{ fontSize: '0.65rem', color: '#888' }}>/ 5.0</span>}
                </div>
            </div>
        );
    };

    const getChartPoints = (role) => {
        const offset = period === 'Today' ? 5 : period === 'This Month' ? -5 : 0;
        let pointsArray = [];
        for (let i=0; i<6; i++) {
            const x = [0, 20, 40, 60, 80, 100][i];
            let y;
            if (chartMetric === 'Rating') {
                if (role === 'Valet') y = [50, 40, 45, 30, 35, 20][i];
                else if (role === 'Security') y = [60, 55, 60, 50, 45, 50][i];
                else y = [30, 25, 35, 20, 15, 10][i];
            } else if (chartMetric === 'Attendance') {
                if (role === 'Valet') y = [20, 30, 25, 10, 15, 5][i];
                else if (role === 'Security') y = [30, 25, 40, 20, 35, 15][i];
                else y = [10, 20, 15, 5, 25, 30][i];
            } else { // Tasks
                if (role === 'Valet') y = [80, 70, 75, 60, 65, 50][i];
                else if (role === 'Security') y = [90, 85, 90, 80, 75, 80][i];
                else y = [60, 55, 65, 50, 45, 40][i];
            }
            y += offset;
            pointsArray.push(`${x},${y}`);
        }
        return pointsArray.join(' ');
    };

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0 }}>Staff Performance</h1>
                        <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>ON DUTY: MANAGER</span>
                    </div>
                    <p style={{ color: '#888', margin: 0, fontSize: '1rem' }}>Team ratings, attendance, and productivity insights</p>
                </div>

                <div style={{ position: 'relative' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '4px', display: 'flex' }}>
                        {['Today', 'This Week', 'This Month', 'Custom Range'].map(p => (
                            <button key={p} onClick={() => { setPeriod(p); if (p === 'Custom Range') setShowDatePicker(!showDatePicker); else setShowDatePicker(false); }} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: period === p ? '#fff' : 'transparent', color: period === p ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.85rem' }}>{p}</button>
                        ))}
                    </div>
                    {showDatePicker && (
                        <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px', zIndex: 100, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', width: '250px' }}>
                            <h4 style={{ margin: '0 0 12px 0', color: '#fff', fontSize: '0.9rem' }}>Select Custom Range</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div>
                                    <label style={{ color: '#888', fontSize: '0.75rem', display: 'block', marginBottom: '4px' }}>Start Date</label>
                                    <input type="date" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none', colorScheme: 'dark' }} defaultValue="2026-05-01" />
                                </div>
                                <div>
                                    <label style={{ color: '#888', fontSize: '0.75rem', display: 'block', marginBottom: '4px' }}>End Date</label>
                                    <input type="date" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none', colorScheme: 'dark' }} defaultValue="2026-05-19" />
                                </div>
                                <button onClick={() => { setShowDatePicker(false); showToast('Date range applied'); }} style={{ marginTop: '8px', background: '#E91E63', color: '#fff', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Apply Filter</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* QUICK STAT CHIPS */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                <div style={{ background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Star size={16} color="#00E676" /> <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>Avg Team Rating: <span style={{ color: '#00E676' }}>{currentStats.rating}</span></span>
                </div>
                <div style={{ background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={16} color="#FFC107" /> <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>Late Arrivals: <span style={{ color: '#FFC107' }}>{currentStats.lates}</span></span>
                </div>
                <div style={{ background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle size={16} color="#00E676" /> <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>Task Completion: <span style={{ color: '#00E676' }}>{currentStats.tasks}</span></span>
                </div>
                <div style={{ background: 'rgba(233, 30, 99, 0.1)', border: '1px solid rgba(233, 30, 99, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldAlert size={16} color="#E91E63" /> <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>Flagged Staff: <span style={{ color: '#E91E63' }}>{currentStats.flagged}</span></span>
                </div>
            </div>

            {/* MAIN 2-COLUMN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>

                {/* LEFT COLUMN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* LEADERBOARD STRIP */}
                    <div style={{ display: 'flex', gap: '16px' }}>
                        {topPerformers.map(staff => {
                            const roleColor = getRoleColor(staff.role);
                            const isMVP = staff.rank === 1;
                            const badgeColor = isMVP ? '#FFD700' : staff.rank === 2 ? '#C0C0C0' : '#CD7F32';
                            return (
                                <div key={staff.id} className="glass-card" style={{ flex: 1, background: isMVP ? 'linear-gradient(135deg, rgba(255,215,0,0.05) 0%, rgba(0,0,0,0.4) 100%)' : 'rgba(0,0,0,0.4)', borderRadius: '16px', padding: '16px', border: `1px solid ${isMVP ? 'rgba(255,215,0,0.3)' : 'rgba(255,255,255,0.05)'}`, borderBottom: `3px solid ${roleColor}`, position: 'relative', overflow: 'hidden' }}>
                                    {isMVP && <Award size={80} color="#FFD700" style={{ position: 'absolute', right: '-10px', top: '-10px', opacity: 0.1, transform: 'rotate(15deg)' }} />}

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: `rgba(${roleColor === '#E91E63' ? '233,30,99' : roleColor === '#2979FF' ? '41,121,255' : '0,230,118'}, 0.1)`, border: `1px solid ${roleColor}`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem' }}>
                                                {staff.avatar}
                                            </div>
                                            <div>
                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>{staff.name}</div>
                                                <div style={{ color: roleColor, fontSize: '0.75rem', fontWeight: '600' }}>{staff.role}</div>
                                            </div>
                                        </div>
                                        <div style={{ background: badgeColor, color: '#000', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '0.8rem', boxShadow: `0 0 10px ${badgeColor}` }}>
                                            #{staff.rank}
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Star size={16} color="#FFD700" fill="#FFD700" /> {staff.rating.toFixed(1)} Rating
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* MAIN TABLE */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <div style={{ position: 'relative', width: '300px' }}>
                                    <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                    <input type="text" placeholder="Search by name, ID, or role..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 16px 10px 42px', borderRadius: '12px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ color: '#888', fontSize: '0.8rem' }}>Sort by:</span>
                                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', borderRadius: '8px', outline: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <option>Rating</option>
                                        <option>Attendance</option>
                                        <option>Tasks Completed</option>
                                        <option>Late Arrivals</option>
                                        <option>Name A–Z</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {['All', 'Valet', 'Security', 'Service', 'Maintenance', 'Flagged', 'Top Performers'].map(f => (
                                    <button key={f} onClick={() => setFilterRole(f)} style={{ padding: '6px 14px', borderRadius: '20px', border: filterRole === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: filterRole === f ? (f === 'Flagged' ? 'rgba(233,30,99,0.2)' : 'rgba(255,255,255,0.1)') : 'transparent', color: filterRole === f ? (f === 'Flagged' ? '#E91E63' : '#fff') : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', fontWeight: filterRole === f ? 'bold' : 'normal' }}>{f}</button>
                                ))}
                            </div>
                        </div>

                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        <th style={{ padding: '16px 20px' }}>Identity</th>
                                        <th style={{ padding: '16px 20px' }}>Attendance</th>
                                        <th style={{ padding: '16px 20px' }}>Tasks</th>
                                        <th style={{ padding: '16px 20px' }}>Rating</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'center' }}>Incidents</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'center' }}>Trend</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStaff.map(staff => {
                                        const roleColor = getRoleColor(staff.role);
                                        const isExpanded = expandedRowId === staff.id;

                                        return (
                                            <React.Fragment key={staff.id}>
                                                <tr onClick={() => setExpandedRowId(isExpanded ? null : staff.id)} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: staff.isFlagged ? 'rgba(233,30,99,0.03)' : 'transparent', borderLeft: staff.isFlagged ? '3px solid #E91E63' : staff.isTop ? '3px solid #FFD700' : `3px solid ${roleColor}`, cursor: 'pointer', transition: 'all 0.2s' }} className="staff-row">
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: `rgba(${roleColor === '#E91E63' ? '233,30,99' : roleColor === '#2979FF' ? '41,121,255' : '0,230,118'}, 0.1)`, border: `1px solid ${roleColor}`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.85rem' }}>{staff.avatar}</div>
                                                            <div>
                                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{staff.name}</div>
                                                                <div style={{ color: '#888', fontSize: '0.7rem', display: 'flex', gap: '6px', alignItems: 'center' }}>
                                                                    <span>EMP-{staff.id}</span>
                                                                    <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#444' }}></span>
                                                                    <span style={{ color: roleColor }}>{staff.role}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold' }}>{staff.attendance}%</span>
                                                            <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                                                <div style={{ width: `${staff.attendance}%`, height: '100%', background: staff.attendance > 90 ? '#00E676' : staff.attendance > 80 ? '#FFC107' : '#FF3D00' }}></div>
                                                            </div>
                                                        </div>
                                                        <div style={{ color: staff.lates > 0 ? '#FFC107' : '#888', fontSize: '0.7rem', marginTop: '4px' }}>{staff.lates} late this week</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold' }}>{staff.tasksDone} <span style={{ color: '#666', fontWeight: 'normal' }}>/ {staff.tasksAssigned}</span></div>
                                                        <div style={{ color: '#00E676', fontSize: '0.7rem', marginTop: '4px', background: 'rgba(0,230,118,0.1)', display: 'inline-block', padding: '2px 6px', borderRadius: '10px' }}>{Math.round((staff.tasksDone / staff.tasksAssigned) * 100)}% comp.</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                            <Star size={14} fill={staff.rating > 4 ? "#00E676" : staff.rating > 3 ? "#FFC107" : "#FF3D00"} color={staff.rating > 4 ? "#00E676" : staff.rating > 3 ? "#FFC107" : "#FF3D00"} />
                                                            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{staff.rating.toFixed(1)}</span>
                                                        </div>
                                                        <div style={{ color: '#888', fontSize: '0.7rem', marginTop: '4px' }}>{staff.reviews} reviews</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'center' }}>
                                                        <span style={{ color: staff.incidents > 0 ? '#FF3D00' : '#888', fontSize: '0.9rem', fontWeight: 'bold' }}>{staff.incidents}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'center' }}>
                                                        {staff.trend === 'up' ? <TrendingUp size={18} color="#00E676" /> : staff.trend === 'down' ? <TrendingUp size={18} color="#FF3D00" style={{ transform: 'scaleY(-1)' }} /> : <ArrowRight size={18} color="#888" />}
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                        <button onClick={(e) => { e.stopPropagation(); setProfileModal(staff); }} style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', marginRight: '8px' }} className="btn-hover">Profile</button>
                                                        <button onClick={(e) => { e.stopPropagation(); }} style={{ background: 'transparent', border: 'none', color: '#666', cursor: 'pointer', padding: '4px' }}><MoreHorizontal size={16} /></button>
                                                    </td>
                                                </tr>
                                                {/* EXPANDED ROW DETAIL */}
                                                {isExpanded && (
                                                    <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                        <td colSpan="7" style={{ padding: '20px' }}>
                                                            <div style={{ display: 'flex', gap: '24px' }}>
                                                                {/* Attendance Mini Calendar */}
                                                                <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                                                    <h4 style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> 30-Day Attendance</h4>
                                                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '4px' }}>
                                                                        {Array.from({ length: 30 }).map((_, i) => {
                                                                            let bg = '#00E676';
                                                                            if (staff.isFlagged && i > 25) bg = '#FF3D00'; // Mock absences
                                                                            else if (i % 8 === 0) bg = '#FFC107'; // Mock lates
                                                                            else if (i % 7 === 0) bg = '#333'; // Off days
                                                                            return <div key={i} style={{ aspectRatio: '1', background: bg, borderRadius: '2px', opacity: bg === '#333' ? 0.5 : 0.8 }} title={bg === '#00E676' ? 'On time' : bg === '#FFC107' ? 'Late' : 'Absent/Off'}></div>
                                                                        })}
                                                                    </div>
                                                                </div>

                                                                {/* Recent Feedback */}
                                                                <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                                                    <h4 style={{ margin: '0 0 12px 0', fontSize: '0.8rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '6px' }}><MessageCircle size={14} /> Recent Feedback</h4>
                                                                    <div style={{ fontSize: '0.8rem', color: '#aaa', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                                        {staff.rating > 4 ? (
                                                                            <>
                                                                                <div style={{ display: 'flex', gap: '8px' }}><Star size={12} color="#00E676" fill="#00E676" /> <span style={{ color: '#fff' }}>"Very fast and polite."</span></div>
                                                                                <div style={{ display: 'flex', gap: '8px' }}><Star size={12} color="#00E676" fill="#00E676" /> <span style={{ color: '#fff' }}>"Great service!"</span></div>
                                                                            </>
                                                                        ) : (
                                                                            <div style={{ display: 'flex', gap: '8px' }}><Star size={12} color="#FF3D00" fill="#FF3D00" /> <span style={{ color: '#fff' }}>"Waited too long."</span></div>
                                                                        )}
                                                                    </div>
                                                                </div>

                                                                {/* Quick Actions */}
                                                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center' }}>
                                                                    <button onClick={() => showToast('Scheduling 1:1...')} style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} className="btn-hover"><Calendar size={14} /> Schedule 1:1</button>
                                                                    <button onClick={() => showToast('Opening review draft...')} style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} className="btn-hover"><FileText size={14} /> Write Review</button>
                                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                                        <button onClick={() => showToast('Staff Commended')} style={{ flex: 1, padding: '8px', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: '8px', color: '#00E676', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }} className="btn-hover"><Award size={14} /> Commend</button>
                                                                        <button onClick={() => showToast('Flagged for review', 'error')} style={{ flex: 1, padding: '8px', background: 'rgba(233,30,99,0.1)', border: '1px solid rgba(233,30,99,0.2)', borderRadius: '8px', color: '#E91E63', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }} className="btn-hover"><Flag size={14} /> Flag</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* FULL WIDTH BOTTOM: PERFORMANCE TRENDS CHART */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}><BarChart2 size={18} color="#00E676" /> Performance Trends</h3>
                            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                                {['Rating', 'Attendance', 'Tasks'].map(m => (
                                    <button key={m} onClick={() => setChartMetric(m)} style={{ padding: '6px 12px', background: chartMetric === m ? '#333' : 'transparent', border: 'none', borderRadius: '4px', color: chartMetric === m ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>{m}</button>
                                ))}
                            </div>
                        </div>

                        {/* MOCK SVG LINE CHART */}
                        <div style={{ display: 'flex', gap: '12px', paddingBottom: '32px', position: 'relative' }}>
                            {/* Y-axis labels */}
                            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#666', fontSize: '0.7rem', height: '180px', textAlign: 'right' }}>
                                {chartMetric === 'Rating' ? (
                                    <><span>5.0 ★</span><span>4.5 ★</span><span>4.0 ★</span><span>3.5 ★</span><span>3.0 ★</span></>
                                ) : chartMetric === 'Attendance' ? (
                                    <><span>100 %</span><span>95 %</span><span>90 %</span><span>85 %</span><span>80 %</span></>
                                ) : (
                                    <><span>200</span><span>150</span><span>100</span><span>50</span><span>0</span></>
                                )}
                            </div>
                            
                            <div style={{ flex: 1, position: 'relative', height: '180px' }}>
                                {/* Grid lines */}
                                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, borderTop: '1px dashed rgba(255,255,255,0.1)' }}></div>
                                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, borderTop: '1px dashed rgba(255,255,255,0.1)' }}></div>
                                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderTop: '1px dashed rgba(255,255,255,0.1)' }}></div>

                                <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
                                    {/* Lines */}
                                    <polyline points={getChartPoints('Valet')} fill="none" stroke="#E91E63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.3s ease' }} />
                                    <polyline points={getChartPoints('Security')} fill="none" stroke="#2979FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.3s ease' }} />
                                    <polyline points={getChartPoints('Service')} fill="none" stroke="#00E676" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.3s ease' }} />
                                    
                                    {/* Dots for better visibility */}
                                    {[0, 20, 40, 60, 80, 100].map((x, i) => {
                                        const valetY = parseFloat(getChartPoints('Valet').split(' ')[i].split(',')[1]);
                                        const secY = parseFloat(getChartPoints('Security').split(' ')[i].split(',')[1]);
                                        const srvY = parseFloat(getChartPoints('Service').split(' ')[i].split(',')[1]);
                                        return (
                                            <g key={i}>
                                                <circle cx={x} cy={valetY} r="1.5" fill="#E91E63" style={{ transition: 'all 0.3s ease' }} />
                                                <circle cx={x} cy={secY} r="1.5" fill="#2979FF" style={{ transition: 'all 0.3s ease' }} />
                                                <circle cx={x} cy={srvY} r="1.5" fill="#00E676" style={{ transition: 'all 0.3s ease' }} />
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* X-axis labels */}
                            <div style={{ position: 'absolute', bottom: '8px', left: '42px', right: 0, display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '0.7rem' }}>
                                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                            </div>
                        </div>

                        {/* Legend */}
                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#ccc' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#E91E63' }}></span> Valet</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#ccc' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2979FF' }}></span> Security</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#ccc' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676' }}></span> Service</div>
                        </div>
                    </div>

                </div>

                {/* RIGHT COLUMN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* PANEL 1: TEAM OVERVIEW RINGS */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '1rem', color: '#fff', alignSelf: 'flex-start' }}>Overview Rings</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                            {renderGauge(91, 100, '#00E676', 'Attendance', 100, 6)}
                            <div style={{ color: '#ccc', fontSize: '0.8rem', fontWeight: 'bold' }}>Attendance Rate</div>
                            <div style={{ color: '#00E676', fontSize: '0.7rem' }}>↑ +2% vs last week</div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                            {renderGauge(89, 100, '#00E676', 'Task', 100, 6)}
                            <div style={{ color: '#ccc', fontSize: '0.8rem', fontWeight: 'bold' }}>Task Completion</div>
                            <div style={{ color: '#00E676', fontSize: '0.7rem' }}>↑ +5% vs last week</div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                            {renderGauge(4.2, 5.0, '#FFC107', 'Rating', 100, 6)}
                            <div style={{ color: '#ccc', fontSize: '0.8rem', fontWeight: 'bold' }}>Customer Satisfaction</div>
                            <div style={{ color: '#FF3D00', fontSize: '0.7rem' }}>↓ -0.1 vs last week</div>
                        </div>
                    </div>

                    {/* PANEL 2: ATTENDANCE HEATMAP */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            Attendance Heatmap
                            <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: 'normal' }}>Last 5 Weeks</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '4px', color: '#666', fontSize: '0.65rem', textAlign: 'center' }}>
                                <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                            </div>
                            {Array.from({ length: 5 }).map((_, weekIdx) => (
                                <div key={weekIdx} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                                    {Array.from({ length: 7 }).map((_, dayIdx) => {
                                        // Mock pattern: weekends darker, some random reds
                                        let intensity = Math.random();
                                        let bg = `rgba(0, 230, 118, ${0.3 + intensity * 0.7})`; // green base
                                        if (dayIdx === 0 && intensity < 0.3) bg = '#FFC107'; // amber mondays
                                        if (weekIdx === 2 && dayIdx === 4) bg = '#FF3D00'; // one bad day
                                        return (
                                            <div key={dayIdx} style={{ aspectRatio: '1', background: bg, borderRadius: '4px', cursor: 'pointer' }} title={`Week ${5 - weekIdx}, Day ${dayIdx + 1}`}></div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.65rem', color: '#888' }}>
                            <span>Less</span>
                            <div style={{ display: 'flex', gap: '2px' }}>
                                <div style={{ width: '10px', height: '10px', background: 'rgba(0, 230, 118, 0.2)', borderRadius: '2px' }}></div>
                                <div style={{ width: '10px', height: '10px', background: 'rgba(0, 230, 118, 0.6)', borderRadius: '2px' }}></div>
                                <div style={{ width: '10px', height: '10px', background: 'rgba(0, 230, 118, 1)', borderRadius: '2px' }}></div>
                            </div>
                            <span>More</span>
                        </div>
                    </div>

                    {/* PANEL 3: FLAGGED STAFF ALERT */}
                    <div className="glass-card" style={{ background: 'rgba(233,30,99,0.05)', borderRadius: '20px', border: '1px solid rgba(233,30,99,0.2)', padding: '20px', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #E91E63, transparent)' }}></div>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#E91E63', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={18} /> Action Required</h3>

                        {flaggedStaff.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {flaggedStaff.map(staff => (
                                    <div key={staff.id} style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#fff' }}>{staff.avatar}</div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold' }}>{staff.name}</div>
                                                <div style={{ color: '#888', fontSize: '0.7rem' }}>{staff.flagDate}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'inline-block', background: 'rgba(233,30,99,0.2)', color: '#E91E63', fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', marginBottom: '12px', letterSpacing: '0.5px' }}>{staff.flagReason}</div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button onClick={() => setProfileModal(staff)} style={{ flex: 1, padding: '6px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer' }}>Review</button>
                                            <button onClick={() => showToast('Flag Cleared')} style={{ flex: 1, padding: '6px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#ccc', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer' }}>Clear</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ padding: '20px', textAlign: 'center', color: '#00E676', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <CheckCircle size={24} /> No flagged staff this period ✓
                            </div>
                        )}
                    </div>

                    {/* PANEL 4: RECENT REVIEWS FEED */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}><Star size={18} color="#FFC107" /> Recent Feedback</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', flex: 1 }}>
                            {[
                                { rating: 5, type: 'Customer', name: 'Anil Kumar', comment: 'Super fast retrieval, very polite.', time: '2h ago' },
                                { rating: 4, type: 'Manager', name: 'Suresh V.', comment: 'Handled gate rush well.', time: '4h ago' },
                                { rating: 2, type: 'Customer', name: 'Rahul Mishra', comment: 'Car had a scratch.', time: '1d ago' },
                                { rating: 5, type: 'Customer', name: 'Priya S.', comment: 'Helpful with directions.', time: '1d ago' }
                            ].map((rev, idx) => (
                                <div key={idx} style={{ borderBottom: idx !== 3 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: idx !== 3 ? '16px' : '0' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star key={i} size={12} fill={i < rev.rating ? (rev.rating > 3 ? '#00E676' : rev.rating === 3 ? '#FFC107' : '#FF3D00') : 'transparent'} color={i < rev.rating ? (rev.rating > 3 ? '#00E676' : rev.rating === 3 ? '#FFC107' : '#FF3D00') : '#444'} />
                                            ))}
                                        </div>
                                        <span style={{ fontSize: '0.65rem', color: '#666' }}>{rev.time}</span>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '4px' }}><span style={{ color: '#fff', fontWeight: 'bold' }}>{rev.name}</span> · <span style={{ color: '#888' }}>{rev.type}</span></div>
                                    <div style={{ fontSize: '0.8rem', color: '#aaa', fontStyle: 'italic' }}>"{rev.comment}"</div>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => showToast('Opening all reviews...')} style={{ width: '100%', marginTop: '16px', padding: '10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.8rem', cursor: 'pointer' }} className="btn-hover">View All Reviews</button>
                    </div>

                </div>
            </div>

            {/* INDIVIDUAL STAFF PROFILE MODAL */}
            {profileModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end', animation: 'fadeIn 0.2s' }}>
                    <div style={{ width: '600px', background: '#0a0a0a', height: '100%', borderLeft: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>

                        {/* Profile Header */}
                        <div style={{ padding: '32px 32px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
                            <button onClick={() => setProfileModal(null)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}><X size={16} /></button>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `rgba(${getRoleColor(profileModal.role) === '#E91E63' ? '233,30,99' : getRoleColor(profileModal.role) === '#2979FF' ? '41,121,255' : '0,230,118'}, 0.1)`, border: `2px solid ${getRoleColor(profileModal.role)}`, color: getRoleColor(profileModal.role), display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '2rem' }}>
                                    {profileModal.avatar}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h2 style={{ margin: '0 0 4px 0', color: '#fff', fontSize: '1.8rem' }}>{profileModal.name}</h2>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#888', fontSize: '0.9rem', marginBottom: '8px' }}>
                                        <span style={{ color: getRoleColor(profileModal.role), fontWeight: 'bold' }}>{profileModal.role}</span>
                                        <span>EMP-{profileModal.id}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: profileModal.status === 'Active Today' ? '#00E676' : '#888' }}><span style={{ fontSize: '1rem' }}>●</span> {profileModal.status}</span>
                                    </div>
                                    {profileModal.isFlagged && <span style={{ background: 'rgba(233,30,99,0.1)', color: '#E91E63', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(233,30,99,0.2)' }}>FLAGGED: {profileModal.flagReason}</span>}
                                </div>
                                <div>
                                    {renderGauge(profileModal.score, 100, profileModal.score > 85 ? '#00E676' : profileModal.score > 70 ? '#FFC107' : '#FF3D00', 'Score', 80, 6)}
                                </div>
                            </div>
                        </div>

                        {/* Profile Tabs */}
                        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '0 32px' }}>
                            {['Overview', 'Attendance', 'Tasks', 'Reviews', 'Notes'].map(tab => (
                                <button key={tab} onClick={() => setProfileTab(tab)} style={{ padding: '16px 20px', background: 'transparent', border: 'none', borderBottom: profileTab === tab ? `2px solid ${getRoleColor(profileModal.role)}` : '2px solid transparent', color: profileTab === tab ? '#fff' : '#888', fontWeight: profileTab === tab ? 'bold' : 'normal', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem' }}>{tab}</button>
                            ))}
                        </div>

                        {/* Profile Content */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
                            {profileTab === 'Overview' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Attendance Rate</div>
                                            <div style={{ fontSize: '1.8rem', color: '#fff', fontWeight: 'bold' }}>{profileModal.attendance}%</div>
                                        </div>
                                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Average Rating</div>
                                            <div style={{ fontSize: '1.8rem', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><Star size={20} color="#FFC107" fill="#FFC107" /> {profileModal.rating.toFixed(1)}</div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 style={{ margin: '0 0 12px 0', color: '#ccc' }}>Quick Actions</h4>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                            <button onClick={() => showToast('Messaging ' + profileModal.name)} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><MessageSquare size={16} color="#2979FF" /> Message Staff</button>
                                            <button onClick={() => showToast('Scheduled 1:1')} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><Calendar size={16} color="#00E676" /> Schedule 1:1</button>
                                            <button onClick={() => showToast('Commendation logged')} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><Award size={16} color="#FFC107" /> Commend</button>
                                            <button onClick={() => showToast('Flagged for review', 'error')} style={{ padding: '12px', background: 'rgba(233,30,99,0.1)', border: '1px solid rgba(233,30,99,0.3)', color: '#E91E63', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><Flag size={16} /> Flag for Review</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {profileTab === 'Attendance' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <h4 style={{ margin: 0, color: '#fff' }}>Monthly Attendance Log</h4>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                            <span style={{ color: '#fff' }}>May 18, 2026</span>
                                            <span style={{ color: '#00E676' }}>On Time (08:00 AM)</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                                            <span style={{ color: '#fff' }}>May 17, 2026</span>
                                            <span style={{ color: '#FFC107' }}>Late (08:15 AM)</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: '#fff' }}>May 16, 2026</span>
                                            <span style={{ color: '#00E676' }}>On Time (07:55 AM)</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {profileTab === 'Tasks' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <h4 style={{ margin: 0, color: '#fff' }}>Recent Tasks Completed</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {['Retrieved vehicle B-402', 'Assisted guest at front desk', 'Zone inspection completed'].map((t, i) => (
                                            <div key={i} style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <CheckCircle size={16} color="#00E676" />
                                                <span style={{ color: '#ccc', fontSize: '0.85rem' }}>{t}</span>
                                                <span style={{ marginLeft: 'auto', color: '#666', fontSize: '0.75rem' }}>{2 + i}h ago</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {profileTab === 'Reviews' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <h4 style={{ margin: 0, color: '#fff' }}>Customer Feedback</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px' }}>
                                            <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                                                <Star size={14} color="#00E676" fill="#00E676" /><Star size={14} color="#00E676" fill="#00E676" /><Star size={14} color="#00E676" fill="#00E676" /><Star size={14} color="#00E676" fill="#00E676" /><Star size={14} color="#00E676" fill="#00E676" />
                                            </div>
                                            <p style={{ margin: '0 0 8px 0', color: '#ccc', fontSize: '0.85rem', fontStyle: 'italic' }}>"Very helpful and fast service. Highly recommend!"</p>
                                            <span style={{ color: '#666', fontSize: '0.7rem' }}>- Guest • 2 days ago</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {profileTab === 'Notes' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <h4 style={{ margin: 0, color: '#fff' }}>Manager Notes (Private)</h4>
                                    <textarea rows="4" placeholder={`Add a note about ${profileModal.name}...`} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '12px', color: '#fff', outline: 'none', resize: 'none', fontSize: '0.85rem' }}></textarea>
                                    <button onClick={() => showToast('Note saved')} style={{ alignSelf: 'flex-end', padding: '8px 16px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Save Note</button>
                                </div>
                            )}
                        </div>

                        {/* Profile Footer */}
                        <div style={{ padding: '24px 32px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                            <button onClick={() => showToast('Exporting PDF Report...')} style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid #444', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} className="btn-hover"><FileText size={18} /> Export Full Report</button>
                        </div>

                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: toast.type === 'error' ? '#FF3D00' : toast.type === 'info' ? '#2979FF' : '#00E676', color: '#fff', padding: '12px 24px', borderRadius: '12px', zIndex: 1000, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', animation: 'slideUp 0.3s ease-out' }}>
                    {toast.type === 'error' ? <X size={18} /> : <Check size={18} />}
                    {toast.msg}
                </div>
            )}

            <style>{`
                @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
                .btn-hover:hover { background: rgba(255,255,255,0.15) !important; border-color: rgba(255,255,255,0.3) !important; transform: translateY(-1px); }
                .staff-row:hover { background: rgba(255,255,255,0.03) !important; }
            `}</style>
        </div>
    );
};

export default StaffPerformance;
