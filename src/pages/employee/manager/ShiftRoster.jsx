import React, { useState, useEffect } from 'react';
import { 
    Users, AlertTriangle, CheckCircle, XCircle, Clock, Activity, ShieldAlert, Wrench, 
    Navigation, MessageSquare, ChevronUp, UserPlus, Clock4, Coffee, Repeat, Search,
    Filter, ArrowRight, MoreHorizontal, Check, Plus, X, Inbox, Bell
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
        if (sortBy === 'zone') return (a.zone || '').localeCompare(b.zone || '');
        if (sortBy === 'role') return a.role.localeCompare(b.role);
        if (sortBy === 'clock-in') return (b.clockInTime || '').localeCompare(a.clockInTime || '');
        return 0;
    });

    const mockZones = [
        { name: 'VIP Drop-off', req: 6, curr: 4 },
        { name: 'Entry Gate A', req: 4, curr: 4 },
        { name: 'Level B1', req: 8, curr: 7 },
        { name: 'Control Room', req: 2, curr: 2 }
    ];

    const unreadExceptions = localExceptions.length;
    const currentHourDecimal = new Date().getHours() + (new Date().getMinutes() / 60);
    const timelinePercent = Math.max(0, Math.min(100, ((currentHourDecimal - 8) / 12) * 100));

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
                                <button onClick={() => setShiftView('live')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: shiftView === 'live' ? '#fff' : 'transparent', color: shiftView === 'live' ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer' }}>Live Shift</button>
                                <button onClick={() => setShiftView('upcoming')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: shiftView === 'upcoming' ? '#fff' : 'transparent', color: shiftView === 'upcoming' ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer' }}>Upcoming</button>
                            </div>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '8px' }}>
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
                                </select>
                            </div>
                        </div>
                    </div>

                    <div style={{ overflowX: 'auto', flex: 1 }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.1)', color: '#bbb', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '16px 20px' }}>Identity</th>
                                    <th style={{ padding: '16px 20px' }}>Zone</th>
                                    <th style={{ padding: '16px 20px' }}>Clock-In / Out</th>
                                    <th style={{ padding: '16px 20px' }}>Status</th>
                                    <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayStaff.map((staff, idx) => {
                                    const roleColor = getRoleColor(staff.role);
                                    const isOvertime = staff.fatigueLevel >= 8 && staff.status === 'Clocked In';
                                    const isInactive = staff.status === 'Offline';
                                    const isOnBreak = staff.status === 'On Break';

                                    let statusColor = '#00E676';
                                    let statusText = 'Active';
                                    if (isOvertime) { statusColor = '#FF9100'; statusText = 'Overtime'; }
                                    else if (isOnBreak) { statusColor = '#FFC107'; statusText = 'On Break'; }
                                    else if (isInactive) { statusColor = '#666'; statusText = 'Inactive'; }

                                    const rowStyle = {
                                        borderBottom: '1px solid rgba(255,255,255,0.02)',
                                        background: isOvertime ? 'rgba(255,145,0,0.02)' : idx % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent',
                                        opacity: isInactive ? 0.6 : 1,
                                        borderLeft: isOvertime ? `3px solid #FF9100` : `3px solid ${roleColor}`,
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
                                                    <span style={{ background: getZoneColor(staff.zone), border: '1px solid rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.8rem', color: '#eee' }}>{staff.zone}</span>
                                                ) : <span style={{ color: '#555', fontStyle: 'italic' }}>Unassigned</span>}
                                            </td>
                                            <td style={{ padding: '16px 20px' }}>
                                                {isInactive ? (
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
                                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.3)', border: `1px solid rgba(255,255,255,0.1)`, padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', color: statusColor }}>
                                                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor }}></div>
                                                    {statusText}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                                                    <div style={{ position: 'relative' }}>
                                                        <button 
                                                            onClick={() => setReassignModal(reassignModal === staff.id ? null : staff.id)}
                                                            className="action-btn"
                                                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Reassign Zone"
                                                        ><RefreshCw size={14} /></button>
                                                        
                                                        {/* Simple Reassign Dropdown inline for demo */}
                                                        {reassignModal === staff.id && (
                                                            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', width: '160px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '8px', zIndex: 10 }}>
                                                                <div style={{ color: '#888', fontSize: '0.7rem', marginBottom: '8px', padding: '0 8px' }}>ASSIGN ZONE</div>
                                                                {mockZones.map(z => (
                                                                    <button key={z.name} onClick={() => { actions.updateStaff(staff.id, { zone: z.name }); setReassignModal(null); showToast(`Moved to ${z.name}`); }} style={{ width: '100%', background: 'none', border: 'none', color: '#fff', textAlign: 'left', padding: '8px', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '6px' }}>{z.name}</button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <button 
                                                        onClick={() => {
                                                            const newStatus = isOnBreak ? 'Clocked In' : 'On Break';
                                                            actions.updateStaff(staff.id, { status: newStatus });
                                                            showToast(isOnBreak ? `Ended break for ${staff.name}` : `${staff.name} is on break`, isOnBreak ? 'success' : 'info');
                                                        }}
                                                        className="action-btn"
                                                        style={{ background: isOnBreak ? 'rgba(255,193,7,0.1)' : 'rgba(255,255,255,0.05)', border: isOnBreak ? '1px solid rgba(255,193,7,0.3)' : '1px solid rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', color: isOnBreak ? '#FFC107' : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title={isOnBreak ? "End Break" : "Start Break"}
                                                    ><Coffee size={14} /></button>

                                                    <button className="action-btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Message"><MessageSquare size={14} /></button>
                                                    <button className="action-btn" style={{ background: 'transparent', border: 'none', padding: '6px', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><MoreHorizontal size={16} /></button>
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
                                    <div key={exc.id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px' }}>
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
                                                    <button onClick={() => { setLocalExceptions(prev => prev.filter(e => e.id !== exc.id)); showToast('Approved'); }} style={{ flex: 1, background: '#00E676', border: 'none', color: '#000', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Approve</button>
                                                    <button onClick={() => { setLocalExceptions(prev => prev.filter(e => e.id !== exc.id)); showToast('Denied', 'error'); }} style={{ flex: 1, background: 'rgba(255,61,0,0.1)', border: 'none', color: '#FF3D00', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Deny</button>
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
                        <button className="add-staff-btn" style={{ width: '100%', marginTop: '20px', background: 'rgba(255,255,255,0.1)', border: '1px dashed rgba(255,255,255,0.3)', padding: '10px', borderRadius: '10px', color: '#fff', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}>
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

            {/* BOTTOM SECTION: UPCOMING SHIFT PREVIEW */}
            <div style={{ marginTop: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', margin: 0 }}>Upcoming Shift Preview (20:00 - 08:00)</h2>
                    <button style={{ background: '#2979FF', border: 'none', color: '#fff', padding: '10px 20px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>Publish Roster</button>
                </div>
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                <th style={{ padding: '12px 20px' }}>Name</th>
                                <th style={{ padding: '12px 20px' }}>Role</th>
                                <th style={{ padding: '12px 20px' }}>Scheduled In</th>
                                <th style={{ padding: '12px 20px' }}>Assigned Zone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {allStaff.filter(s => !isShiftActive(s.shift)).slice(0, 3).map(staff => (
                                <tr key={staff.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '12px 20px', color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' }}>{staff.name}</td>
                                    <td style={{ padding: '12px 20px', color: getRoleColor(staff.role), fontSize: '0.85rem' }}>{staff.role}</td>
                                    <td style={{ padding: '12px 20px', color: '#aaa', fontSize: '0.85rem' }}>20:00</td>
                                    <td style={{ padding: '12px 20px', color: '#aaa', fontSize: '0.85rem' }}>{staff.zone || 'Pending'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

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
            `}</style>

        </div>
    );
};

// Need this to avoid undefined icon error
const RefreshCw = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
);

export default ShiftRoster;
