import React, { useState, useEffect } from 'react';
import { 
    Users, 
    AlertTriangle, 
    CheckCircle, 
    XCircle, 
    Clock, 
    Activity, 
    ShieldAlert, 
    Wrench, 
    Navigation, 
    MessageSquare, 
    ChevronUp, 
    UserPlus, 
    Clock4, 
    Coffee, 
    Repeat, 
    Search,
    Filter,
    ArrowRight
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const ShiftRoster = () => {
    const { data: stats, actions } = useAdmin();
    const [shiftView, setShiftView] = useState('live'); // 'live' | 'next'
    const [searchTerm, setSearchTerm] = useState('');
    const [reassignModal, setReassignModal] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showOffDuty, setShowOffDuty] = useState(false);
    const [rightPanelTab, setRightPanelTab] = useState('exceptions'); // 'exceptions' | 'requests'
    const [toast, setToast] = useState(null);
    
    // Move mock data to state to make it mutable
    const [pendingRequests, setPendingRequests] = useState([
        { id: 'REQ-1', staff: 'Rajiv M.', role: 'Maintenance', type: 'Shift Swap', with: 'Sanjay Mishra', time: '10m ago', status: 'pending' },
        { id: 'REQ-2', staff: 'Anita Roy', role: 'Service Hub', type: 'Time-Off', reason: 'Personal', time: '25m ago', status: 'pending' }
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

    const isShiftActive = (shiftRange) => {
        if (!shiftRange) return false;
        const currentHour = currentTime.getHours();
        if (shiftRange.includes('08:00 - 20:00')) {
            return currentHour >= 8 && currentHour < 20;
        } else if (shiftRange.includes('20:00 - 08:00')) {
            return currentHour >= 20 || currentHour < 8;
        }
        return false;
    };

    const getRoleIcon = (role) => {
        switch(role) {
            case 'Valet': return <Activity size={16} color="#00E676" />;
            case 'Security': return <ShieldAlert size={16} color="#2979FF" />;
            case 'Maintenance': 
            case 'Cleaning':
            case 'Service Hub': return <Wrench size={16} color="#FFC107" />;
            default: return <Users size={16} />;
        }
    };

    // (Moved to state)

    const activeStaff = stats.shiftRoster?.filter(s => s.status === 'Clocked In' && isShiftActive(s.shift)) || [];
    const valetsActive = activeStaff.filter(s => s.role === 'Valet').length;
    const securityActive = activeStaff.filter(s => s.role === 'Security').length;
    const serviceActive = activeStaff.filter(s => s.role === 'Service Hub' || s.role === 'Maintenance' || s.role === 'Cleaning').length;

    const valetsTotal = 15;
    const securityTotal = 4;
    const serviceTotal = 5;

    const onBreak = stats.shiftRoster?.filter(s => s.status === 'On Break' && isShiftActive(s.shift)).length || 0;

    const baseStaffList = shiftView === 'live' 
        ? stats.shiftRoster?.filter(s => isShiftActive(s.shift))
        : stats.shiftRoster?.filter(s => !isShiftActive(s.shift));

    const displayStaff = baseStaffList?.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             (400 + s.id).toString().includes(searchTerm);
        
        const isOffline = s.status === 'Offline';
        if (!showOffDuty && isOffline) return false;
        
        return matchesSearch;
    });

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', alignItems: 'start' }}>
            {/* LEFT COLUMN: ROSTER */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* 1. TOP METRICS BAR */}
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                        <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold' }}>STAFFING HEALTH</div>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Activity size={16} color={valetsActive >= 12 ? "#00E676" : "#FFC107"} />
                                <span style={{ color: '#fff' }}>Valets: {valetsActive}/{valetsTotal} <span style={{ color: valetsActive >= 12 ? '#00E676' : '#FFC107', fontSize: '0.8rem' }}>({valetsActive >= 12 ? 'Optimal' : '⚠️ Low'})</span></span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <ShieldAlert size={16} color={securityActive >= securityTotal ? "#2979FF" : "#FF3D00"} />
                                <span style={{ color: '#fff' }}>Security: {securityActive}/{securityTotal} <span style={{ color: securityActive >= securityTotal ? '#2979FF' : '#FF3D00', fontSize: '0.8rem' }}>({securityActive >= securityTotal ? 'Max' : '⚠️ Understaffed'})</span></span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Wrench size={16} color={serviceActive >= 3 ? "#FFC107" : "#FF3D00"} />
                                <span style={{ color: '#fff' }}>Service: {serviceActive}/{serviceTotal} <span style={{ color: serviceActive >= 3 ? '#FFC107' : '#FF3D00', fontSize: '0.8rem' }}>({serviceActive >= 3 ? 'Ok' : '⚠️ Critical'})</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '20px', minWidth: '220px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                        <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>SHIFT COUNTDOWN</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            <Clock4 size={20} color="#E91E63" /> 01h 45m
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '20px', minWidth: '180px', background: 'rgba(255,193,7,0.05)', border: '1px solid rgba(255,193,7,0.2)', borderRadius: '16px' }}>
                        <div style={{ color: '#FFC107', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>ON BREAK</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            <Coffee size={20} color="#FFC107" /> {onBreak} Staff
                        </div>
                    </div>
                </div>

                {/* 2. LIVE ROSTER TABLE */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflow: 'hidden' }}>
                    
                    {/* TABLE HEADER & TOGGLE */}
                    <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Users size={20} color="#2979FF" /> Master Deployment Roster
                            </h2>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            {/* Off-Duty Toggle */}
                            <button 
                                onClick={() => setShowOffDuty(!showOffDuty)}
                                style={{ 
                                    padding: '8px 14px', 
                                    background: showOffDuty ? '#2979FF' : 'rgba(255,255,255,0.05)', 
                                    border: '1px solid rgba(255,255,255,0.1)', 
                                    borderRadius: '8px', 
                                    color: '#fff', 
                                    fontSize: '0.85rem', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: '8px', 
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Filter size={14} /> {showOffDuty ? 'Showing All' : 'Active Only'}
                            </button>

                            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                                <button 
                                    onClick={() => setShiftView('live')}
                                    style={{ padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', color: shiftView === 'live' ? '#fff' : '#888', background: shiftView === 'live' ? '#2979FF' : 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
                                >Live Shift</button>
                                <button 
                                    onClick={() => setShiftView('next')}
                                    style={{ padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', color: shiftView === 'next' ? '#fff' : '#888', background: shiftView === 'next' ? 'rgba(255,255,255,0.2)' : 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
                                >Upcoming</button>
                            </div>
                        </div>
                    </div>

                    {/* NEW SEARCH BAR (Moved above columns) */}
                    <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                            <input 
                                type="text" 
                                placeholder="Search Employee ID, Name, or Role..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ 
                                    background: 'rgba(255,255,255,0.03)', 
                                    border: '1px solid rgba(255,255,255,0.1)', 
                                    borderRadius: '12px', 
                                    padding: '10px 12px 10px 40px', 
                                    color: '#fff', 
                                    fontSize: '0.9rem', 
                                    width: '100%',
                                    outline: 'none',
                                    transition: 'all 0.3s ease'
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'rgba(41, 121, 255, 0.5)'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                            />
                        </div>
                    </div>

                    {/* TABLE UI */}
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '16px 24px' }}>Identity</th>
                                    <th style={{ padding: '16px 24px' }}>Zone</th>
                                    <th style={{ padding: '16px 24px' }}>Clock-In / Out</th>
                                    <th style={{ padding: '16px 24px' }}>Status</th>
                                    <th style={{ padding: '16px 24px' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayStaff?.map(staff => {
                                    const isFatigued = staff.fatigueLevel >= 8 && staff.status === 'Clocked In';
                                    const roleColor = staff.role === 'Valet' ? '#00E676' : staff.role === 'Security' ? '#2979FF' : '#FFC107';
                                    
                                    // Parse End Time
                                    const shiftEnd = staff.shift?.split(' - ')[1] || '---';
                                    const isPendingRequest = ['Rajiv M.', 'Anita Roy'].includes(staff.name); // Mock check

                                    return (
                                        <tr key={staff.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s', ':hover': { background: 'rgba(255,255,255,0.02)' } }}>
                                            <td style={{ padding: '16px 24px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `rgba(${roleColor === '#00E676'?'0,230,118':roleColor==='#2979FF'?'41,121,255':'255,193,7'}, 0.1)`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem', border: `1px solid rgba(${roleColor === '#00E676'?'0,230,118':roleColor==='#2979FF'?'41,121,255':'255,193,7'}, 0.2)` }}>
                                                        {staff.avatar}
                                                    </div>
                                                    <div>
                                                        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{staff.name}</div>
                                                        <div style={{ color: '#555', fontSize: '0.8rem' }}>EMP-{400 + staff.id} • {staff.role}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px 24px' }}>
                                                <div style={{ color: '#aaa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <Navigation size={14} /> {staff.zone || 'Unassigned'}
                                                </div>
                                            </td>
                                            <td style={{ 
                                                padding: '16px 24px',
                                                background: isFatigued ? 'rgba(255, 145, 0, 0.04)' : 'transparent' 
                                            }}>
                                                {staff.status === 'Offline' ? (
                                                    <div style={{ color: '#444', fontStyle: 'italic', fontSize: '0.85rem' }}>Off-Duty</div>
                                                ) : (
                                                    <div style={{ position: 'relative' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                            <div>
                                                                <div style={{ color: '#ddd', fontSize: '0.85rem', marginBottom: '2px' }}>{staff.clockInTime}</div>
                                                                <div style={{ color: '#555', fontSize: '0.7rem' }}>IN</div>
                                                            </div>
                                                            <ArrowRight size={12} color="#444" />
                                                            <div>
                                                                <div style={{ color: '#888', fontSize: '0.85rem', marginBottom: '2px' }}>{shiftEnd}</div>
                                                                <div style={{ color: '#555', fontSize: '0.7rem' }}>END</div>
                                                            </div>
                                                        </div>
                                                        <div style={{ 
                                                            color: isFatigued ? '#FF9100' : '#555', 
                                                            fontSize: '0.7rem',
                                                            display: 'flex', alignItems: 'center', gap: '4px',
                                                            marginTop: '6px',
                                                            fontWeight: isFatigued ? 'bold' : 'normal'
                                                        }}>
                                                            <Clock size={10} /> {staff.fatigueLevel}h active 
                                                            {isFatigued && <span style={{ color: '#FF3D00' }}>⚠️ FATIGUE WARNING</span>}
                                                        </div>
                                                    </div>
                                                )}
                                            </td>
                                            <td style={{ padding: '16px 24px' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                    {staff.status === 'Clocked In' && <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(0,230,118,0.1)', color: '#00E676', fontSize: '0.75rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676' }}></div> Active</span>}
                                                    {staff.status === 'On Break' && <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(255,193,7,0.1)', color: '#FFC107', fontSize: '0.75rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FFC107' }}></div> On Break (12m)</span>}
                                                    {staff.status === 'Offline' && <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', color: '#666', fontSize: '0.75rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', border: '1px solid #444' }}></div> Off-Duty</span>}
                                                    
                                                    {/* Pending Request Badge */}
                                                    {isPendingRequest && (
                                                        <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(255,145,0,0.1)', color: '#FF9100', fontSize: '0.7rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255,145,0,0.2)', width: 'fit-content' }}>
                                                            <Repeat size={10} /> Shift Pending
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px 24px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    {/* Request Shift Change Button */}
                                                    <button 
                                                        className="action-btn"
                                                        style={{ background: 'rgba(255,145,0,0.1)', border: '1px solid rgba(255,145,0,0.2)', color: '#FF9100', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                                        title="Request Shift Swap"
                                                        onClick={() => showToast(`Swap request broadcasted for ${staff.name}`, 'info')}
                                                    >
                                                        <Repeat size={16} />
                                                    </button>

                                                    <div style={{ position: 'relative' }}>
                                                        <button 
                                                            onClick={() => setReassignModal(reassignModal === staff.id ? null : staff.id)}
                                                            className="action-btn"
                                                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '6px 10px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                                                        >
                                                            Reassign <ChevronUp size={10} style={{ transform: reassignModal === staff.id ? 'rotate(0deg)' : 'rotate(180deg)' }} />
                                                        </button>

                                                        {reassignModal === staff.id && (
                                                            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '8px', zIndex: 100, width: '180px', boxShadow: '0 10px 30px rgba(0,0,0,0.8)' }}>
                                                                <div style={{ color: '#555', fontSize: '0.7rem', fontWeight: 'bold', padding: '4px 8px', textTransform: 'uppercase' }}>Assign Zone</div>
                                                                {['VIP Drop-off', 'Level B1', 'Level B2', 'Level B3', 'Exit Gate', 'Control Room'].map(zone => (
                                                                    <button 
                                                                        key={zone}
                                                                        onClick={() => {
                                                                            actions.updateStaff(staff.id, { zone });
                                                                            setReassignModal(null);
                                                                            showToast(`Moved ${staff.name} to ${zone}`);
                                                                        }}
                                                                        style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left', padding: '8px', color: '#ccc', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}
                                                                        onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                                                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                                                                    >
                                                                        Move to {zone}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <button 
                                                        className="action-btn" 
                                                        style={{ background: 'transparent', border: 'none', color: '#2979FF', cursor: 'pointer', padding: '6px' }}
                                                        onClick={() => showToast(`Direct signal sent to ${staff.name}`)}
                                                    >
                                                        <MessageSquare size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: REQUEST CONTROL CENTER */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflow: 'hidden' }}>
                    
                    {/* TABS HEADER */}
                    <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <button 
                            onClick={() => setRightPanelTab('exceptions')}
                            style={{ 
                                flex: 1, padding: '16px', background: 'transparent', border: 'none', 
                                borderBottom: rightPanelTab === 'exceptions' ? '2px solid #FFC107' : 'none',
                                color: rightPanelTab === 'exceptions' ? '#FFC107' : '#555',
                                fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                            }}
                        >
                            <AlertTriangle size={16} /> Exceptions
                        </button>
                        <button 
                            onClick={() => setRightPanelTab('requests')}
                            style={{ 
                                flex: 1, padding: '16px', background: 'transparent', border: 'none', 
                                borderBottom: rightPanelTab === 'requests' ? '2px solid #FF9100' : 'none',
                                color: rightPanelTab === 'requests' ? '#FF9100' : '#555',
                                fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                            }}
                        >
                            <Repeat size={16} /> Shift Requests
                        </button>
                    </div>

                    <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '500px' }}>
                        
                        {rightPanelTab === 'exceptions' && (
                            <>
                                 {localExceptions.map(exc => (
                                    <div key={exc.id} style={{ padding: '15px', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                    {exc.type === 'call-out' && <span style={{ background: 'rgba(255,61,0,0.1)', color: '#FF3D00', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>CALL-OUT</span>}
                                                    {exc.type === 'break' && <span style={{ background: 'rgba(255,193,7,0.1)', color: '#FFC107', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>BREAK</span>}
                                                    {exc.type === 'overtime' && <span style={{ background: 'rgba(41,121,255,0.1)', color: '#2979FF', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>OVERTIME</span>}
                                                    <span style={{ color: '#555', fontSize: '0.75rem' }}>{exc.time}</span>
                                                </div>
                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{exc.staff}</div>
                                                <div style={{ color: '#888', fontSize: '0.8rem' }}>{exc.reason}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            {exc.type === 'call-out' ? (
                                                <button 
                                                    onClick={() => {
                                                        setLocalExceptions(prev => prev.filter(e => e.id !== exc.id));
                                                        showToast(`Cover requested for ${exc.staff}`, 'info');
                                                    }}
                                                    style={{ flex: 1, background: '#FF3D00', border: 'none', color: '#fff', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                                                >
                                                    <UserPlus size={14} /> Request Cover
                                                </button>
                                            ) : (
                                                <>
                                                    <button 
                                                        onClick={() => {
                                                            setLocalExceptions(prev => prev.filter(e => e.id !== exc.id));
                                                            showToast(`Approved ${exc.type} for ${exc.staff}`);
                                                        }}
                                                        style={{ flex: 1, background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', color: '#00E676', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                    >
                                                        Approve
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            setLocalExceptions(prev => prev.filter(e => e.id !== exc.id));
                                                            showToast(`Denied ${exc.type} for ${exc.staff}`, 'error');
                                                        }}
                                                        style={{ flex: 1, background: 'rgba(255,61,0,0.05)', border: '1px solid rgba(255,61,0,0.1)', color: '#FF3D00', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                    >
                                                        Deny
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {localExceptions.length === 0 && (
                                    <div style={{ textAlign: 'center', color: '#333', marginTop: '40px' }}>
                                        <CheckCircle size={40} style={{ opacity: 0.1, marginBottom: '10px' }} />
                                        <p>All exceptions cleared</p>
                                    </div>
                                )}
                            </>
                        )}

                        {rightPanelTab === 'requests' && (
                            <>
                                {pendingRequests.map(req => (
                                    <div key={req.id} style={{ padding: '15px', borderRadius: '16px', background: 'rgba(255,145,0,0.03)', border: '1px solid rgba(255,145,0,0.1)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                    <span style={{ background: 'rgba(255,145,0,0.1)', color: '#FF9100', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>{req.type.toUpperCase()}</span>
                                                    <span style={{ color: '#555', fontSize: '0.75rem' }}>{req.time}</span>
                                                </div>
                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{req.staff}</div>
                                                {req.type === 'Shift Swap' ? (
                                                    <div style={{ color: '#aaa', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        Swap with <span style={{ color: '#FF9100', fontWeight: 'bold' }}>{req.with}</span>
                                                    </div>
                                                ) : (
                                                    <div style={{ color: '#aaa', fontSize: '0.8rem' }}>Reason: {req.reason}</div>
                                                )}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button 
                                                onClick={() => {
                                                    setPendingRequests(prev => prev.filter(p => p.id !== req.id));
                                                    showToast(`Shift swap approved for ${req.staff}`);
                                                }}
                                                style={{ flex: 1, background: '#FF9100', border: 'none', color: '#000', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                            >
                                                Approve
                                            </button>
                                            <button 
                                                onClick={() => {
                                                    setPendingRequests(prev => prev.filter(p => p.id !== req.id));
                                                    showToast(`Request rejected`, 'error');
                                                }}
                                                style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', padding: '8px', borderRadius: '8px', fontSize: '0.75rem', cursor: 'pointer' }}
                                            >
                                                <XCircle size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {pendingRequests.length === 0 && (
                                    <div style={{ textAlign: 'center', color: '#333', marginTop: '40px' }}>
                                        <Repeat size={40} style={{ opacity: 0.1, marginBottom: '10px' }} />
                                        <p>No pending shift requests</p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{ 
                    position: 'fixed', 
                    top: '24px', 
                    right: '24px', 
                    background: toast.type === 'error' ? '#FF3D00' : toast.type === 'info' ? '#2979FF' : '#00E676', 
                    color: '#fff', 
                    padding: '12px 24px', 
                    borderRadius: '12px', 
                    zIndex: 1000, 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    animation: 'slideIn 0.3s ease-out'
                }}>
                    {toast.type === 'error' ? <XCircle size={18} /> : <CheckCircle size={18} />}
                    {toast.message}
                </div>
            )}

            <style>{`
                @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                .action-btn:hover { background: rgba(255,255,255,0.1) !important; border-color: rgba(255,255,255,0.2) !important; transform: translateY(-1px); }
                .action-btn { transition: all 0.2s ease; }
            `}</style>
        </div>
    );
};

export default ShiftRoster;
