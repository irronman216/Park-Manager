import React, { useState, useEffect } from 'react';
import { 
    Users, AlertTriangle, CheckCircle, XCircle, Clock, Activity, ShieldAlert, Wrench, 
    Navigation, MessageSquare, ChevronUp, UserPlus, Clock4, Coffee, Repeat, Search,
    Filter, ArrowRight, MoreHorizontal, Check, Plus, X, Inbox, Bell, Moon
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const ShiftRoster = () => {
    const { data: stats, actions } = useAdmin();
    
    // UI State
    const [shiftView, setShiftView] = useState('live'); // 'live' | 'upcoming'
    const [filterRole, setFilterRole] = useState('All');
    const [sortBy, setSortBy] = useState('zone');
    const [searchTerm, setSearchTerm] = useState('');
    const [rightPanelTab, setRightPanelTab] = useState('exceptions');
    const [toast, setToast] = useState(null);

    // Modals State
    const [reassignModal, setReassignModal] = useState(null);
    const [breakModal, setBreakModal] = useState(null);
    const [messageModal, setMessageModal] = useState(null);
    const [overflowMenu, setOverflowMenu] = useState(null);
    
    // Modal Interaction States
    const [breakType, setBreakType] = useState('Standard 15m');
    const [reassignReason, setReassignReason] = useState([]);
    const [messagePriority, setMessagePriority] = useState('Info');
    const [messageText, setMessageText] = useState('');
    
    // Publish State
    const [publishModal, setPublishModal] = useState(false);
    const [isPublished, setIsPublished] = useState(false);

    // Add Staff Modal State
    const [addStaffModal, setAddStaffModal] = useState(false);
    const [addStaffSearch, setAddStaffSearch] = useState('');
    const [addStaffRoleFilter, setAddStaffRoleFilter] = useState('All');
    const [selectedStaffIds, setSelectedStaffIds] = useState([]);
    const [addStaffZone, setAddStaffZone] = useState('');
    const [addStaffTime, setAddStaffTime] = useState('20:00');

    // Mock Requests & Exceptions
    const [pendingRequests, setPendingRequests] = useState([
        { id: 'REQ-1', staff: 'Rajiv M.', role: 'Maintenance', type: 'Shift Swap', with: 'Sanjay Mishra', time: '10m ago', status: 'pending' },
        { id: 'REQ-2', staff: 'Anita Roy', role: 'Service Hub', type: 'Early Leave', reason: 'Personal Appointment', time: '25m ago', status: 'pending' },
        { id: 'REQ-3', staff: 'Amit Sharma', role: 'Valet', type: 'Pickup', reason: 'Extra Shift', time: '1h ago', status: 'pending' }
    ]);
    const [localExceptions, setLocalExceptions] = useState([]);

    useEffect(() => {
        if (stats.shiftExceptions) {
            setLocalExceptions(stats.shiftExceptions);
        }
    }, [stats.shiftExceptions]);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // Role Colors (Pink for Valet, Blue for Security, Green for Service)
    const getRoleColor = (role) => {
        if (role === 'Valet') return '#E91E63'; // Pink
        if (role === 'Security') return '#2979FF'; // Blue
        return '#00E676'; // Green for Service Hub / Maintenance
    };

    const getZoneColor = (zone) => {
        if (!zone) return 'rgba(255,255,255,0.05)';
        if (zone.includes('VIP')) return 'rgba(233,30,99,0.15)'; // Pinkish
        if (zone.includes('Gate')) return 'rgba(41,121,255,0.15)'; // Blueish
        if (zone.includes('Control')) return 'rgba(255,193,7,0.15)'; // Yellowish
        return 'rgba(0,230,118,0.1)'; // Greenish default
    };

    const isShiftActive = (shiftRange) => {
        if (!shiftRange) return false;
        const currentHour = new Date().getHours();
        if (shiftRange.includes('08:00 - 20:00')) return currentHour >= 8 && currentHour < 20;
        if (shiftRange.includes('20:00 - 08:00')) return currentHour >= 20 || currentHour < 8;
        return false;
    };

    // Data Processing
    const allStaff = stats.shiftRoster || [];
    const activeStaffList = allStaff.filter(s => s.status !== 'Offline' && isShiftActive(s.shift));
    const valetsActive = activeStaffList.filter(s => s.role === 'Valet').length;
    const securityActive = activeStaffList.filter(s => s.role === 'Security').length;
    const serviceActive = activeStaffList.filter(s => ['Service Hub', 'Maintenance', 'Cleaning'].includes(s.role)).length;
    
    const totalOnDuty = activeStaffList.length;
    const totalScheduled = allStaff.filter(s => isShiftActive(s.shift)).length;
    const onBreak = activeStaffList.filter(s => s.status === 'On Break').length;

    const fillRatio = totalScheduled > 0 ? totalOnDuty / totalScheduled : 0;
    const ringColor = fillRatio >= 0.8 ? '#00E676' : fillRatio >= 0.6 ? '#FFC107' : '#FF3D00';

    // Upcoming Staff Mock Data Injection
    const [upcomingStaff, setUpcomingStaff] = useState(
        allStaff.filter(s => !isShiftActive(s.shift)).map(s => ({
            ...s,
            upcomingStatus: s.id % 3 === 0 ? 'Unconfirmed' : s.id % 2 === 0 ? 'Pending' : 'Confirmed'
        }))
    );
    
    const hasUnconfirmed = !isPublished && upcomingStaff.some(s => s.upcomingStatus === 'Unconfirmed');
    const unconfirmedCount = upcomingStaff.filter(s => s.upcomingStatus === 'Unconfirmed').length;

    // Filter & Sort Logic
    let displayStaff = allStaff.filter(s => shiftView === 'live' ? isShiftActive(s.shift) : !isShiftActive(s.shift));
    
    if (filterRole !== 'All') {
        if (filterRole === 'On Break') displayStaff = displayStaff.filter(s => s.status === 'On Break');
        else if (filterRole === 'Inactive') displayStaff = displayStaff.filter(s => s.status === 'Offline');
        else displayStaff = displayStaff.filter(s => s.role === filterRole || (filterRole === 'Service' && ['Service Hub', 'Maintenance', 'Cleaning'].includes(s.role)));
    }

    if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        displayStaff = displayStaff.filter(s => 
            s.name.toLowerCase().includes(lowerSearch) || 
            s.role.toLowerCase().includes(lowerSearch) || 
            (400 + s.id).toString().includes(lowerSearch)
        );
    }

    displayStaff.sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'zone') return (a.zone || '').localeCompare(b.zone || '');
        if (sortBy === 'role') return a.role.localeCompare(b.role);
        if (sortBy === 'clock-in') return (b.clockInTime || '').localeCompare(a.clockInTime || '');
        if (sortBy === 'status') return a.status.localeCompare(b.status);
        return 0;
    });

    const mockZones = [
        { name: 'VIP Drop-off', req: 6, curr: 4, nightAssigned: 2 },
        { name: 'Entry Gate A', req: 4, curr: 4, nightAssigned: 4 },
        { name: 'Level B1', req: 8, curr: 7, nightAssigned: 3 },
        { name: 'Control Room', req: 2, curr: 2, nightAssigned: 1 }
    ];

    const unreadExceptions = localExceptions.length;
    const currentHourDecimal = new Date().getHours() + (new Date().getMinutes() / 60);
    const timelinePercent = Math.max(0, Math.min(100, ((currentHourDecimal - 8) / 12) * 100));

    const handlePublishRoster = () => {
        setUpcomingStaff(prev => prev.map(s => {
            if (s.upcomingStatus === 'Pending') return { ...s, upcomingStatus: 'Confirmed' };
            return s;
        }));
        setIsPublished(true);
        setPublishModal(false);
        showToast(`Night Shift roster published · ${upcomingStaff.length} staff notified`);
    };

    // Available staff for 'Add to Upcoming Roster' modal
    let availableStaff = allStaff.filter(s => !upcomingStaff.some(u => u.id === s.id));
    if (addStaffRoleFilter !== 'All') {
        availableStaff = availableStaff.filter(s => s.role === addStaffRoleFilter || (addStaffRoleFilter === 'Service' && ['Service Hub', 'Maintenance', 'Cleaning'].includes(s.role)));
    }
    if (addStaffSearch) {
        const lowerSearch = addStaffSearch.toLowerCase();
        availableStaff = availableStaff.filter(s => 
            s.name.toLowerCase().includes(lowerSearch) || 
            s.role.toLowerCase().includes(lowerSearch) || 
            (400 + s.id).toString().includes(lowerSearch)
        );
    }

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '40px' }}>
            
            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0 }}>Shift Roster & Deployment</h1>
                        <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>ON DUTY: MANAGER</span>
                    </div>
                    <p style={{ color: '#888', margin: 0, fontSize: '1rem' }}>Live staffing, breaks, and sector assignments</p>
                    
                    {/* STAFFING HEALTH BAR */}
                    <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                        <div style={{ background: 'rgba(255, 193, 7, 0.1)', color: '#FFC107', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', border: '1px solid rgba(255, 193, 7, 0.2)' }}>Valets: {valetsActive}/15 ⚠ Low</div>
                        <div style={{ background: 'rgba(255, 61, 0, 0.1)', color: '#FF3D00', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', border: '1px solid rgba(255, 61, 0, 0.2)' }}>Security: {securityActive}/4 ⚠ Understaffed</div>
                        <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', border: '1px solid rgba(0, 230, 118, 0.2)' }}>Service: {serviceActive}/5 ✓ Ok</div>
                        <div style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#ccc', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', border: '1px solid rgba(255, 255, 255, 0.1)' }}>On Break: {onBreak}</div>
                    </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 16px', borderRadius: '30px', fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', letterSpacing: '1px' }}>
                    SHIFT 02 · MORNING · 08:00–20:00
                </div>
            </div>

            {/* TOP 4 STAT CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' }}>
                <div className="glass-card" style={{ padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                        <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>Total On Duty</div>
                        <div style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold' }}>{totalOnDuty}<span style={{ color: '#555', fontSize: '1.2rem' }}>/{totalScheduled}</span></div>
                    </div>
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', border: `4px solid ${ringColor}`, borderTopColor: 'transparent', transform: 'rotate(45deg)' }}></div>
                </div>
                
                <div className="glass-card" style={{ padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                        <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>On Break</div>
                        <div style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold' }}>{onBreak} Staff</div>
                    </div>
                    <Coffee size={32} color="#FFC107" opacity={0.8} />
                </div>

                <div className="glass-card" style={{ padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(233,30,99,0.3)', boxShadow: '0 0 15px rgba(233,30,99,0.15)' }}>
                    <div>
                        <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>Shift Ends In</div>
                        <div style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold', color: '#E91E63' }}>01h 45m</div>
                    </div>
                    <Clock4 size={32} color="#E91E63" opacity={0.9} />
                </div>

                <div className="glass-card" style={{ padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                        <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>Pending Requests</div>
                        <div style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold' }}>{pendingRequests.length}</div>
                    </div>
                    <div style={{ background: 'rgba(255, 145, 0, 0.2)', padding: '10px', borderRadius: '12px' }}>
                        <Inbox size={24} color="#FF9100" />
                    </div>
                </div>
            </div>

            {/* MAIN 2-COLUMN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT COLUMN: MASTER DEPLOYMENT ROSTER */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    
                    <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                <input 
                                    type="text" 
                                    placeholder="Search by Employee ID, Name, or Role..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px 16px 12px 42px', borderRadius: '12px', color: '#fff', outline: 'none' }}
                                />
                                {searchTerm && <X size={14} onClick={() => setSearchTerm('')} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#666', cursor: 'pointer' }} />}
                            </div>
                            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '4px' }}>
                                <button onClick={() => setShiftView('live')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: shiftView === 'live' ? '#fff' : 'transparent', color: shiftView === 'live' ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>Live Shift</button>
                                <button onClick={() => setShiftView('upcoming')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: shiftView === 'upcoming' ? '#fff' : 'transparent', color: shiftView === 'upcoming' ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>Upcoming</button>
                            </div>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {['All', 'Valet', 'Security', 'Service', 'On Break', 'Inactive'].map(f => (
                                    <button 
                                        key={f} onClick={() => setFilterRole(f)}
                                        style={{ padding: '6px 14px', borderRadius: '20px', border: filterRole === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: filterRole === f ? 'rgba(255,255,255,0.1)' : 'transparent', color: filterRole === f ? '#fff' : '#888', fontSize: '0.8rem', cursor: 'pointer' }}
                                    >{f}</button>
                                ))}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.8rem' }}>
                                Sort by:
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                                    <option value="zone">Zone</option>
                                    <option value="role">Role</option>
                                    <option value="clock-in">Clock-in Time</option>
                                    <option value="status">Status</option>
                                    <option value="name">Name A-Z</option>
                                </select>
                            </div>
                        </div>
                        <div style={{ color: '#888', fontSize: '0.75rem', marginTop: '12px' }}>Showing {displayStaff.length} of {allStaff.length} staff</div>
                    </div>

                    <div style={{ overflowX: 'auto', flex: 1, position: 'relative' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)', color: '#bbb', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '16px 20px' }}>Identity</th>
                                    <th style={{ padding: '16px 20px' }}>Zone</th>
                                    <th style={{ padding: '16px 20px' }}>{shiftView === 'live' ? 'Clock-In / Out' : 'Scheduled In'}</th>
                                    <th style={{ padding: '16px 20px' }}>Status</th>
                                    <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(shiftView === 'live' ? displayStaff : upcomingStaff).map((staff, idx) => {
                                    const roleColor = getRoleColor(staff.role);
                                    const isOvertime = staff.fatigueLevel >= 8 && staff.status === 'Clocked In';
                                    const isInactive = staff.status === 'Offline';
                                    const isOnBreak = staff.status === 'On Break';

                                    let statusColor = '#00E676';
                                    let statusText = 'Active';
                                    
                                    if (shiftView === 'upcoming') {
                                        if (staff.upcomingStatus === 'Confirmed') { statusColor = '#00E676'; statusText = 'Confirmed ✓'; }
                                        else if (staff.upcomingStatus === 'Pending') { statusColor = '#FFC107'; statusText = 'Pending ⏳'; }
                                        else { statusColor = '#FF3D00'; statusText = 'Unconfirmed ✗'; }
                                    } else {
                                        if (isOvertime) { statusColor = '#FF9100'; statusText = 'Overtime'; }
                                        else if (isOnBreak) { statusColor = '#FFC107'; statusText = 'On Break'; }
                                        else if (isInactive) { statusColor = '#666'; statusText = 'Inactive'; }
                                    }

                                    const rowStyle = {
                                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                                        background: shiftView === 'live' && isOvertime ? 'rgba(255,145,0,0.02)' : shiftView === 'upcoming' && staff.upcomingStatus === 'Unconfirmed' ? 'rgba(255,61,0,0.05)' : idx % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent',
                                        opacity: isInactive && shiftView === 'live' ? 0.6 : 1,
                                        borderLeft: shiftView === 'live' && isOvertime ? `3px solid #FF9100` : `3px solid ${roleColor}`,
                                        transition: 'all 0.2s ease',
                                    };

                                    return (
                                        <tr key={staff.id} style={rowStyle} className="roster-row">
                                            <td style={{ padding: '16px 20px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: `rgba(${roleColor==='#E91E63'?'233,30,99':roleColor==='#2979FF'?'41,121,255':'0,230,118'}, 0.1)`, border: `1px solid ${roleColor}`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                                        {staff.avatar}
                                                    </div>
                                                    <div>
                                                        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>{staff.name}</div>
                                                        <div style={{ color: '#888', fontSize: '0.75rem', marginTop: '2px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                                                            <span>EMP-{400 + staff.id}</span>
                                                            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#444' }}></span>
                                                            <span style={{ color: roleColor }}>{staff.role}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px 20px' }}>
                                                {staff.zone ? (
                                                    <span style={{ display: 'inline-block', maxWidth: '140px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', background: getZoneColor(staff.zone), border: '1px solid rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.8rem', color: '#eee', verticalAlign: 'middle' }}>{staff.zone.replace('Zone ', '')}</span>
                                                ) : <span style={{ color: '#555', fontStyle: 'italic' }}>Unassigned</span>}
                                            </td>
                                            <td style={{ padding: '16px 20px' }}>
                                                {shiftView === 'upcoming' ? (
                                                    <span style={{ color: '#ccc', fontSize: '0.85rem' }}>20:00</span>
                                                ) : isInactive ? (
                                                    <span style={{ color: '#666', fontSize: '0.8rem' }}>Not Clocked In</span>
                                                ) : (
                                                    <div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.85rem' }}>
                                                            <span>{staff.clockInTime}</span>
                                                            <ArrowRight size={12} color="#555" />
                                                            <span>{staff.shift?.split(' - ')[1] || '20:00'}</span>
                                                        </div>
                                                        <div style={{ color: isOvertime ? '#FF9100' : '#888', fontSize: '0.75rem', marginTop: '4px' }}>
                                                            {staff.fatigueLevel}h active
                                                        </div>
                                                    </div>
                                                )}
                                            </td>
                                            <td style={{ padding: '16px 20px' }}>
                                                {shiftView === 'live' ? (
                                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.3)', border: `1px solid rgba(255,255,255,0.1)`, padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', color: statusColor }}>
                                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor }}></div>
                                                        {statusText}
                                                    </span>
                                                ) : (
                                                    <span style={{ color: statusColor, fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        {statusText}
                                                    </span>
                                                )}
                                            </td>
                                            <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                                                    {shiftView === 'live' ? (
                                                        <>
                                                            <button onClick={() => { setReassignModal(staff); setReassignReason([]); }} className="action-btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Reassign Zone"><RefreshCw size={14} /></button>
                                                            <button 
                                                                onClick={() => {
                                                                    if (isOnBreak) {
                                                                        actions.updateStaff(staff.id, { status: 'Clocked In' });
                                                                        showToast(`Ended break for ${staff.name}`, 'success');
                                                                    } else {
                                                                        setBreakModal(staff);
                                                                        setBreakType('Standard 15m');
                                                                    }
                                                                }}
                                                                className="action-btn"
                                                                style={{ background: isOnBreak ? 'rgba(255,193,7,0.1)' : 'rgba(255,255,255,0.05)', border: isOnBreak ? '1px solid rgba(255,193,7,0.3)' : '1px solid rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', color: isOnBreak ? '#FFC107' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: isOnBreak ? '6px' : '0' }} title={isOnBreak ? "End Break" : "Start Break"}
                                                            >
                                                                <Coffee size={14} />
                                                                {isOnBreak && <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>End Break</span>}
                                                            </button>
                                                            <button onClick={() => { setMessageModal(staff); setMessagePriority('Info'); setMessageText(''); }} className="action-btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Message"><MessageSquare size={14} /></button>
                                                        </>
                                                    ) : null}
                                                    
                                                    <div style={{ position: 'relative' }}>
                                                        <button onClick={() => setOverflowMenu(overflowMenu === staff.id + shiftView ? null : staff.id + shiftView)} className="action-btn" style={{ background: 'transparent', border: 'none', padding: '6px', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><MoreHorizontal size={16} /></button>
                                                        {overflowMenu === staff.id + shiftView && (
                                                            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', width: '180px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '8px', zIndex: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                                                                {shiftView === 'live' ? (
                                                                    <>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Navigating to profile...'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>View Full Profile</button>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Marked as Late', 'error'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Mark as Late</button>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Released Early'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Early Release</button>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Flagged for Review'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Flag for Review</button>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Opening history...'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>View Shift History</button>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Reminder Sent', 'success'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#2979FF', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px', fontWeight: 'bold' }}>Send Reminder</button>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Opening Zone Editor'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Edit Zone Assignment</button>
                                                                        <button onClick={() => { setOverflowMenu(null); showToast('Removed from Roster', 'error'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#FF3D00', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Remove from Roster</button>
                                                                    </>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* PANEL 1: EXCEPTIONS & REQUESTS */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', maxHeight: '420px' }}>
                        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <button onClick={() => setRightPanelTab('exceptions')} style={{ flex: 1, padding: '16px', background: 'transparent', border: 'none', borderBottom: rightPanelTab === 'exceptions' ? '2px solid #fff' : '2px solid transparent', color: rightPanelTab === 'exceptions' ? '#fff' : '#666', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}>
                                Exceptions {unreadExceptions > 0 && <span style={{ background: '#FF3D00', color: '#fff', width: '18px', height: '18px', borderRadius: '50%', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unreadExceptions}</span>}
                            </button>
                            <button onClick={() => setRightPanelTab('requests')} style={{ flex: 1, padding: '16px', background: 'transparent', border: 'none', borderBottom: rightPanelTab === 'requests' ? '2px solid #fff' : '2px solid transparent', color: rightPanelTab === 'requests' ? '#fff' : '#666', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>
                                Shift Requests
                            </button>
                        </div>

                        <div style={{ padding: '16px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {rightPanelTab === 'exceptions' ? (
                                localExceptions.length > 0 ? localExceptions.map(exc => (
                                    <div key={exc.id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px', transition: 'all 0.3s ease' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', background: exc.type==='call-out'?'rgba(255,61,0,0.1)':'rgba(255,193,7,0.1)', color: exc.type==='call-out'?'#FF3D00':'#FFC107', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{exc.type}</span>
                                            <span style={{ fontSize: '0.7rem', color: '#666' }}>{exc.time}</span>
                                        </div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{exc.staff}</div>
                                        <div style={{ fontSize: '0.8rem', color: '#aaa', marginBottom: '12px' }}>{exc.reason}</div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            {exc.type === 'call-out' ? (
                                                <button onClick={() => { setLocalExceptions(prev => prev.filter(e => e.id !== exc.id)); showToast('Cover requested'); }} style={{ flex: 1, background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.2)', color: '#FF3D00', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Request Cover</button>
                                            ) : (
                                                <>
                                                    <button onClick={() => { setLocalExceptions(prev => prev.filter(e => e.id !== exc.id)); showToast(`Approved for ${exc.staff}`); }} style={{ flex: 1, background: '#00E676', border: 'none', color: '#000', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Approve</button>
                                                    <button onClick={() => { const reason = prompt("Reason for denial (optional)"); setLocalExceptions(prev => prev.filter(e => e.id !== exc.id)); showToast('Request denied', 'error'); }} style={{ flex: 1, background: 'rgba(255,61,0,0.1)', border: 'none', color: '#FF3D00', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Deny</button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                )) : <div style={{ color: '#555', textAlign: 'center', padding: '20px', fontSize: '0.85rem' }}>No pending exceptions</div>
                            ) : (
                                pendingRequests.length > 0 ? pendingRequests.map(req => (
                                    <div key={req.id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', background: 'rgba(41,121,255,0.1)', color: '#2979FF', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{req.type}</span>
                                            <span style={{ fontSize: '0.7rem', color: '#666' }}>{req.time}</span>
                                        </div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{req.staff}</div>
                                        <div style={{ fontSize: '0.8rem', color: '#aaa', marginBottom: '12px' }}>{req.type === 'Shift Swap' ? `Swap with ${req.with}` : req.reason}</div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button onClick={() => { setPendingRequests(prev => prev.filter(p => p.id !== req.id)); showToast('Approved'); }} style={{ flex: 1, background: '#2979FF', border: 'none', color: '#fff', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Approve</button>
                                            <button onClick={() => { setPendingRequests(prev => prev.filter(p => p.id !== req.id)); showToast('Denied', 'error'); }} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Deny</button>
                                        </div>
                                    </div>
                                )) : <div style={{ color: '#555', textAlign: 'center', padding: '20px', fontSize: '0.85rem' }}>No pending requests</div>
                            )}
                        </div>
                    </div>
                    
                    {/* PANEL 2: ZONE COVERAGE */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', margin: '0 0 16px 0' }}>Zone Coverage</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {mockZones.map(z => {
                                const ratio = z.curr / z.req;
                                const barColor = ratio >= 1 ? '#00E676' : ratio >= 0.6 ? '#FFC107' : '#FF3D00';
                                return (
                                    <div key={z.name}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: barColor }}></div>
                                                <span style={{ color: '#ccc' }}>{z.name}</span>
                                            </div>
                                            <span style={{ color: '#fff', fontWeight: 'bold' }}>{z.curr}/{z.req}</span>
                                        </div>
                                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${Math.min(100, ratio * 100)}%`, background: barColor, borderRadius: '3px' }}></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <button onClick={() => setAddStaffModal(true)} className="add-staff-btn" style={{ width: '100%', marginTop: '20px', background: 'rgba(255,255,255,0.1)', border: '1px dashed rgba(255,255,255,0.3)', padding: '10px', borderRadius: '10px', color: '#fff', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}>
                            <Plus size={16} /> Add Staff to Zone
                        </button>
                    </div>

                    {/* PANEL 3: TIMELINE */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', margin: '0 0 16px 0' }}>Shift Timeline</h3>
                        <div style={{ position: 'relative', marginTop: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '0.65rem', marginBottom: '8px', marginLeft: '80px' }}>
                                <span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span>
                            </div>
                            
                            <div style={{ position: 'relative' }}>
                                {/* Current Time Indicator */}
                                <div style={{ position: 'absolute', top: -5, bottom: -5, left: `calc(80px + ${timelinePercent}%)`, width: '2px', background: '#E91E63', zIndex: 1 }}>
                                    <div style={{ position: 'absolute', top: -4, left: -3, width: '8px', height: '8px', borderRadius: '50%', background: '#E91E63' }}></div>
                                </div>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {activeStaffList.slice(0, 6).map(staff => {
                                        const isOnBreak = staff.status === 'On Break';
                                        const isOvertime = staff.fatigueLevel >= 8 && !isOnBreak;
                                        const fillPercent = Math.min(100, (staff.fatigueLevel / 12) * 100);
                                        
                                        return (
                                            <div key={staff.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ width: '70px', fontSize: '0.7rem', color: '#888', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{staff.name}</div>
                                                <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative' }}>
                                                    {isOnBreak ? (
                                                        <>
                                                            <div style={{ position: 'absolute', left: 0, width: `${Math.max(0, timelinePercent - 10)}%`, height: '100%', background: '#00E676', borderRadius: '3px 0 0 3px' }}></div>
                                                            <div style={{ position: 'absolute', left: `${Math.max(0, timelinePercent - 10)}%`, width: '10%', height: '100%', background: '#FFC107', borderRadius: '3px' }}></div>
                                                        </>
                                                    ) : isOvertime ? (
                                                        <>
                                                            <div style={{ position: 'absolute', left: 0, width: '66%', height: '100%', background: '#00E676', borderRadius: '3px 0 0 3px' }}></div>
                                                            <div style={{ position: 'absolute', left: '66%', width: `${fillPercent - 66}%`, height: '100%', background: '#FF9100', borderRadius: '0 3px 3px 0' }}></div>
                                                        </>
                                                    ) : (
                                                        <div style={{ position: 'absolute', left: 0, width: `${timelinePercent}%`, height: '100%', background: '#00E676', borderRadius: '3px' }}></div>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* SECTION DIVIDER */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '40px 0', position: 'relative' }}>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.1) 80%, transparent)', position: 'absolute', left: 0, right: 0 }}></div>
                <div style={{ background: '#0a0a0a', padding: '0 20px', color: '#666', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '2px', position: 'relative', zIndex: 1 }}>
                    ── NEXT SHIFT ──
                </div>
            </div>

            {/* BOTTOM SECTION: UPCOMING SHIFT PREVIEW */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Moon size={20} color="#E91E63" /> Upcoming Shift Preview
                        </h2>
                        <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>20:00–08:00 · NIGHT SHIFT</span>
                        <span style={{ color: '#888', fontSize: '0.85rem' }}>· {upcomingStaff.length} Scheduled</span>
                    </div>
                    
                    <div style={{ position: 'relative' }} className="publish-btn-container">
                        <button 
                            onClick={() => { if (!isPublished) setPublishModal(true); }} 
                            style={{ 
                                background: isPublished ? 'rgba(0, 230, 118, 0.1)' : hasUnconfirmed ? 'rgba(255,193,7,0.1)' : '#E91E63', 
                                border: isPublished ? '1px solid rgba(0,230,118,0.3)' : hasUnconfirmed ? '1px solid rgba(255,193,7,0.5)' : 'none', 
                                color: isPublished ? '#00E676' : hasUnconfirmed ? '#FFC107' : '#fff', 
                                padding: '10px 20px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 'bold', 
                                cursor: isPublished ? 'default' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {isPublished ? <Check size={16} /> : hasUnconfirmed ? <AlertTriangle size={16} /> : null} 
                            {isPublished ? 'Roster Published' : 'Publish Roster'}
                        </button>
                        {hasUnconfirmed && !isPublished && (
                            <div className="publish-tooltip" style={{ position: 'absolute', bottom: '100%', right: '0', marginBottom: '8px', width: '200px', background: '#1a1a1a', border: '1px solid #333', padding: '8px 12px', borderRadius: '8px', fontSize: '0.75rem', color: '#ccc', textAlign: 'center', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s', zIndex: 10 }}>
                                {unconfirmedCount} staff member{unconfirmedCount > 1 ? 's have' : ' has'} not confirmed their shift
                            </div>
                        )}
                    </div>
                </div>

                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                <th style={{ padding: '12px 20px' }}>Identity</th>
                                <th style={{ padding: '12px 20px' }}>Role</th>
                                <th style={{ padding: '12px 20px' }}>Scheduled In</th>
                                <th style={{ padding: '12px 20px' }}>Assigned Zone</th>
                                <th style={{ padding: '12px 20px' }}>Status</th>
                                <th style={{ padding: '12px 20px', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {upcomingStaff.slice(0, 3).map(staff => {
                                const roleColor = getRoleColor(staff.role);
                                const isUnconfirmed = staff.upcomingStatus === 'Unconfirmed';
                                return (
                                    <tr key={staff.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: isUnconfirmed ? 'rgba(255,61,0,0.05)' : 'transparent' }}>
                                        <td style={{ padding: '12px 20px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `rgba(${roleColor==='#E91E63'?'233,30,99':roleColor==='#2979FF'?'41,121,255':'0,230,118'}, 0.1)`, border: `1px solid ${roleColor}`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>
                                                    {staff.avatar}
                                                </div>
                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' }}>{staff.name}</div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '12px 20px', color: roleColor, fontSize: '0.85rem' }}>{staff.role}</td>
                                        <td style={{ padding: '12px 20px', color: '#aaa', fontSize: '0.85rem' }}>20:00</td>
                                        <td style={{ padding: '12px 20px', color: '#aaa', fontSize: '0.85rem' }}>{staff.zone || 'Pending'}</td>
                                        <td style={{ padding: '12px 20px' }}>
                                            <span style={{ color: staff.upcomingStatus === 'Confirmed' ? '#00E676' : staff.upcomingStatus === 'Pending' ? '#FFC107' : '#FF3D00', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                {staff.upcomingStatus === 'Confirmed' ? 'Confirmed ✓' : staff.upcomingStatus === 'Pending' ? 'Pending ⏳' : 'Unconfirmed ✗'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '12px 20px', textAlign: 'right' }}>
                                            <div style={{ position: 'relative', display: 'inline-block' }}>
                                                <button onClick={() => setOverflowMenu(overflowMenu === staff.id + 'up' ? null : staff.id + 'up')} className="action-btn" style={{ background: 'transparent', border: 'none', padding: '6px', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><MoreHorizontal size={16} /></button>
                                                {overflowMenu === staff.id + 'up' && (
                                                    <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', width: '180px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '8px', zIndex: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', textAlign: 'left' }}>
                                                        <button onClick={() => { setOverflowMenu(null); showToast('Reminder Sent', 'success'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#2979FF', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px', fontWeight: 'bold' }}>Send Reminder</button>
                                                        <button onClick={() => { setOverflowMenu(null); showToast('Opening Zone Editor'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Edit Zone Assignment</button>
                                                        <button onClick={() => { setOverflowMenu(null); showToast('Removed from Roster', 'error'); }} style={{ width: '100%', background: 'none', border: 'none', color: '#FF3D00', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>Remove from Roster</button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {/* Add to Upcoming Row */}
                            <tr>
                                <td colSpan="6" style={{ padding: '16px 20px' }}>
                                    <button onClick={() => setAddStaffModal(true)} style={{ width: '100%', padding: '12px', background: 'transparent', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '8px', color: '#888', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }} className="add-staff-btn">
                                        <Plus size={16} /> Add to Upcoming Roster
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODALS */}
            
            {/* Reassign Modal */}
            {reassignModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ background: '#1a1a1a', padding: '24px', borderRadius: '16px', width: '400px', border: '1px solid #333' }}>
                        <h3 style={{ marginTop: 0, color: '#fff' }}>Reassign Staff</h3>
                        <div style={{ color: '#aaa', marginBottom: '16px', fontSize: '0.9rem' }}>{reassignModal.name} · <span style={{ color: getRoleColor(reassignModal.role) }}>{reassignModal.role}</span> · Current: {reassignModal.zone || 'None'}</div>
                        
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Reassign To</label>
                            <select id="reassignSelect" style={{ width: '100%', padding: '10px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' }}>
                                {mockZones.map(z => <option key={z.name} value={z.name}>{z.name} ({z.curr}/{z.req} Staff)</option>)}
                            </select>
                        </div>
                        
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Reason (Optional)</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {['Understaffed Zone', 'VIP Request', 'Break Cover', 'Incident Response'].map(r => {
                                    const isSelected = reassignReason.includes(r);
                                    return (
                                        <button key={r} onClick={() => setReassignReason(prev => isSelected ? prev.filter(x => x !== r) : [...prev, r])} style={{ background: isSelected ? 'rgba(233,30,99,0.15)' : 'rgba(255,255,255,0.05)', border: isSelected ? '1px solid #E91E63' : '1px solid rgba(255,255,255,0.1)', color: isSelected ? '#fff' : '#ccc', padding: '6px 12px', borderRadius: '16px', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>{r}</button>
                                    );
                                })}
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                            <input type="checkbox" id="notifyStaff" defaultChecked style={{ cursor: 'pointer' }} />
                            <label htmlFor="notifyStaff" style={{ color: '#888', fontSize: '0.85rem', cursor: 'pointer' }}>Notify staff on ServiceHUB</label>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setReassignModal(null)} style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={() => {
                                const newZone = document.getElementById('reassignSelect').value;
                                actions.updateStaff(reassignModal.id, { zone: newZone });
                                setReassignModal(null);
                                showToast(`Moved ${reassignModal.name} to ${newZone}`);
                            }} style={{ flex: 1, padding: '10px', background: '#E91E63', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Confirm Reassign</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Break Modal */}
            {breakModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ background: '#1a1a1a', padding: '24px', borderRadius: '16px', width: '350px', border: '1px solid #333' }}>
                        <h3 style={{ marginTop: 0, color: '#fff' }}>Start Break</h3>
                        <div style={{ color: '#aaa', marginBottom: '16px', fontSize: '0.9rem' }}>{breakModal.name}</div>
                        
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Break Type</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {['Standard 15m', 'Extended 30m', 'Custom'].map((t) => {
                                    const isSelected = breakType === t;
                                    return (
                                        <button key={t} onClick={() => setBreakType(t)} style={{ flex: 1, background: isSelected ? 'rgba(255,193,7,0.1)' : 'rgba(255,255,255,0.05)', border: isSelected ? '1px solid rgba(255,193,7,0.3)' : '1px solid rgba(255,255,255,0.1)', color: isSelected ? '#FFC107' : '#ccc', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>{t}</button>
                                    );
                                })}
                            </div>
                        </div>

                        <div style={{ marginBottom: breakType === 'Custom' ? '16px' : '24px' }}>
                            <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Start Time</label>
                            <input type="time" defaultValue={new Date().toTimeString().slice(0,5)} style={{ width: '100%', padding: '10px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' }} />
                        </div>

                        {breakType === 'Custom' && (
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Duration (minutes)</label>
                                <input type="number" min="5" max="120" defaultValue="45" style={{ width: '100%', padding: '10px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' }} />
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setBreakModal(null)} style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={() => {
                                actions.updateStaff(breakModal.id, { status: 'On Break' });
                                setBreakModal(null);
                                showToast(`${breakModal.name} is on break`);
                            }} style={{ flex: 1, padding: '10px', background: '#FFC107', border: 'none', color: '#000', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Start Break</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Message Modal */}
            {messageModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ background: '#1a1a1a', padding: '24px', borderRadius: '16px', width: '400px', border: '1px solid #333' }}>
                        <h3 style={{ marginTop: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}><MessageSquare size={18} /> Message Staff</h3>
                        <div style={{ color: '#fff', marginBottom: '16px', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px' }}>To: <strong>{messageModal.name}</strong></div>
                        
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Priority</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button onClick={() => setMessagePriority('Info')} style={{ flex: 1, background: messagePriority === 'Info' ? 'rgba(41,121,255,0.1)' : 'rgba(255,255,255,0.05)', border: messagePriority === 'Info' ? '1px solid rgba(41,121,255,0.3)' : '1px solid rgba(255,255,255,0.1)', color: messagePriority === 'Info' ? '#2979FF' : '#ccc', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>Info</button>
                                <button onClick={() => setMessagePriority('Urgent')} style={{ flex: 1, background: messagePriority === 'Urgent' ? 'rgba(255,61,0,0.1)' : 'rgba(255,255,255,0.05)', border: messagePriority === 'Urgent' ? '1px solid rgba(255,61,0,0.3)' : '1px solid rgba(255,255,255,0.1)', color: messagePriority === 'Urgent' ? '#FF3D00' : '#ccc', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>Urgent</button>
                            </div>
                        </div>

                        <textarea rows="4" placeholder="Type message..." value={messageText} onChange={(e) => setMessageText(e.target.value)} style={{ width: '100%', padding: '12px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none', marginBottom: '12px', resize: 'none' }}></textarea>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                            {['Report to post', 'Break approved', 'Zone change incoming', 'Manager needs you'].map(t => (
                                <button key={t} onClick={() => setMessageText(prev => prev ? `${prev} ${t}` : t)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#ccc', padding: '4px 10px', borderRadius: '12px', fontSize: '0.7rem', cursor: 'pointer', transition: 'all 0.2s' }}>{t}</button>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setMessageModal(null)} style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={() => { setMessageModal(null); showToast(`Message sent to ${messageModal.name}`); }} style={{ flex: 1, padding: '10px', background: '#2979FF', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Send Message</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Publish Confirmation Modal */}
            {publishModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ background: '#1a1a1a', padding: '24px', borderRadius: '16px', width: '400px', border: '1px solid #333', textAlign: 'center' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(233,30,99,0.1)', color: '#E91E63', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                            <CheckCircle size={32} />
                        </div>
                        <h3 style={{ marginTop: 0, color: '#fff', marginBottom: '12px' }}>Publish Upcoming Roster?</h3>
                        <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '24px', lineHeight: '1.5' }}>
                            You are about to notify {upcomingStaff.length} staff members of their upcoming shift.<br />
                            {hasUnconfirmed && <span style={{ color: '#FFC107', display: 'block', marginTop: '8px' }}>⚠ Warning: {unconfirmedCount} staff member{unconfirmedCount > 1 ? 's have' : ' has'} not confirmed.</span>}
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setPublishModal(false)} style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={handlePublishRoster} style={{ flex: 1, padding: '12px', background: '#E91E63', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Confirm & Publish</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Staff to Upcoming Roster Modal */}
            {addStaffModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ background: '#1a1a1a', padding: '24px', borderRadius: '16px', width: '500px', border: '1px solid #333', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginTop: 0, color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>Add Staff to Night Shift</h3>
                        <div style={{ color: '#888', fontSize: '0.85rem', marginBottom: '20px' }}>20:00–08:00 · Add extra coverage</div>
                        
                        <div style={{ marginBottom: '16px', display: 'flex', gap: '12px' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>Assign Zone</label>
                                <select value={addStaffZone} onChange={(e) => setAddStaffZone(e.target.value)} style={{ width: '100%', padding: '10px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' }}>
                                    <option value="" disabled>Select Zone...</option>
                                    {mockZones.map(z => <option key={z.name} value={z.name}>{z.name} · {z.nightAssigned}/{z.req} assigned</option>)}
                                </select>
                            </div>
                            <div style={{ width: '120px' }}>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>Scheduled In</label>
                                <input type="time" value={addStaffTime} onChange={(e) => setAddStaffTime(e.target.value)} style={{ width: '100%', padding: '10px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none' }} />
                            </div>
                        </div>

                        <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>Select Staff</label>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                            {['All', 'Valet', 'Security', 'Maintenance', 'Service'].map(r => (
                                <button key={r} onClick={() => setAddStaffRoleFilter(r)} style={{ padding: '4px 10px', borderRadius: '12px', background: addStaffRoleFilter === r ? 'rgba(255,255,255,0.1)' : 'transparent', border: addStaffRoleFilter === r ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', color: addStaffRoleFilter === r ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer' }}>{r}</button>
                            ))}
                        </div>
                        <div style={{ position: 'relative', marginBottom: '12px' }}>
                            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                            <input type="text" placeholder="Search staff..." value={addStaffSearch} onChange={(e) => setAddStaffSearch(e.target.value)} style={{ width: '100%', padding: '10px 10px 10px 36px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '8px', outline: 'none', fontSize: '0.85rem' }} />
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid #333', minHeight: '150px', maxHeight: '250px', marginBottom: '20px' }}>
                            {availableStaff.length > 0 ? availableStaff.map(s => {
                                const roleColor = getRoleColor(s.role);
                                const isChecked = selectedStaffIds.includes(s.id);
                                return (
                                    <div key={s.id} onClick={() => setSelectedStaffIds(prev => isChecked ? prev.filter(id => id !== s.id) : [...prev, s.id])} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #222', cursor: 'pointer', background: isChecked ? 'rgba(255,255,255,0.05)' : 'transparent' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <input type="checkbox" checked={isChecked} readOnly style={{ cursor: 'pointer' }} />
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `rgba(${roleColor==='#E91E63'?'233,30,99':roleColor==='#2979FF'?'41,121,255':'0,230,118'}, 0.1)`, border: `1px solid ${roleColor}`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>{s.avatar}</div>
                                            <div>
                                                <div style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{s.name}</div>
                                                <div style={{ color: '#888', fontSize: '0.75rem' }}>EMP-{400+s.id} · <span style={{ color: roleColor }}>{s.role}</span></div>
                                            </div>
                                        </div>
                                        <span style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: '#aaa' }}>{s.status === 'Offline' ? 'Off Duty' : 'Available'}</span>
                                    </div>
                                );
                            }) : <div style={{ padding: '20px', textAlign: 'center', color: '#666', fontSize: '0.85rem' }}>No matching staff found.</div>}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                            <input type="checkbox" id="notifyUpcoming" defaultChecked style={{ cursor: 'pointer' }} />
                            <label htmlFor="notifyUpcoming" style={{ color: '#888', fontSize: '0.85rem', cursor: 'pointer' }}>Notify employee on ServiceHUB</label>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setAddStaffModal(false)} style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            <button 
                                onClick={() => {
                                    if (selectedStaffIds.length === 0) return showToast('Please select staff first', 'error');
                                    if (!addStaffZone) return showToast('Please select a zone', 'error');
                                    
                                    const newlyAdded = allStaff.filter(s => selectedStaffIds.includes(s.id)).map(s => ({
                                        ...s,
                                        zone: addStaffZone,
                                        upcomingStatus: 'Pending'
                                    }));
                                    setUpcomingStaff([...upcomingStaff, ...newlyAdded]);
                                    setSelectedStaffIds([]);
                                    setAddStaffZone('');
                                    setAddStaffSearch('');
                                    setAddStaffModal(false);
                                    showToast(`${newlyAdded.length} staff added to roster`);
                                }} 
                                style={{ flex: 1, padding: '12px', background: '#E91E63', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                            >Add to Roster</button>
                        </div>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: toast.type === 'error' ? '#FF3D00' : toast.type === 'info' ? '#2979FF' : '#00E676', color: '#fff', padding: '12px 24px', borderRadius: '12px', zIndex: 1000, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', animation: 'slideUp 0.3s ease-out' }}>
                    {toast.type === 'error' ? <XCircle size={18} /> : <CheckCircle size={18} />}
                    {toast.message}
                </div>
            )}

            <style>{`
                @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                .action-btn:hover { background: rgba(255,255,255,0.1) !important; border-color: rgba(255,255,255,0.2) !important; transform: translateY(-1px); }
                .action-btn { transition: all 0.2s ease; }
                .roster-row:hover { background: rgba(255,255,255,0.03) !important; }
                .add-staff-btn:hover { background: rgba(255,255,255,0.15) !important; border-color: rgba(255,255,255,0.5) !important; }
                
                .publish-btn-container:hover .publish-tooltip { opacity: 1 !important; }
            `}</style>

        </div>
    );
};

// Need this to avoid undefined icon error
const RefreshCw = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
);

export default ShiftRoster;
