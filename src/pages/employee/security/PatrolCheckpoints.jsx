import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    ShieldAlert, CheckCircle, Navigation, Map, MapPin, Eye, Edit2, Plus, 
    Star, Clock, FileText, CheckSquare, X, Info, Shield, Radio, Activity,
    User, ChevronRight, AlertTriangle, MessageSquare, Route, ChevronDown, Wifi,
    Target, Megaphone, XCircle
} from 'lucide-react';

const PatrolCheckpoints = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchPatrols).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [PatrolCheckpoints]:", data);
            }
        });
    }, []);

    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: true }));
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // MOCK DATA
    const [patrols, setPatrols] = useState([
        { id: 'PAT-0142', guardName: 'S. Kumar', initials: 'SK', route: 'North Loop', started: '02:00 PM', checkpoints: 8, completed: 5, lastCheckIn: Date.now() - 300000, status: 'On Patrol' },
        { id: 'PAT-0141', guardName: 'M. Chen', initials: 'MC', route: 'Gate → Parking', started: '01:30 PM', checkpoints: 5, completed: 5, lastCheckIn: Date.now() - 10000, status: 'Completed' },
        { id: 'PAT-0140', guardName: 'J. Smith', initials: 'JS', route: 'Zone B → VIP', started: '02:15 PM', checkpoints: 6, completed: 2, lastCheckIn: Date.now() - 1500000, status: 'Overdue' },
        { id: 'PAT-0139', guardName: 'A. Patel', initials: 'AP', route: 'Full Circuit', started: '01:00 PM', checkpoints: 12, completed: 7, lastCheckIn: Date.now() - 900000, status: 'Off Route' },
    ]);

    const [checkpoints, setCheckpoints] = useState([
        { id: 'CHK-0045', location: 'Gate B Entry', zone: 'Gate Area', lastScanned: '03:20 PM', scannedBy: 'S. Kumar', frequency: 'Every 30 min', status: 'Completed' },
        { id: 'CHK-0046', location: 'Parking Level 2', zone: 'Parking', lastScanned: '02:30 PM', scannedBy: 'M. Chen', frequency: 'Every 1 hr', status: 'Due Soon' },
        { id: 'CHK-0047', location: 'VIP Corridor', zone: 'VIP Wing', lastScanned: '01:00 PM', scannedBy: 'Unassigned', frequency: 'Every 2 hr', status: 'Overdue', overdueBy: '30 min' },
        { id: 'CHK-0048', location: 'Zone A North', zone: 'Zone A', lastScanned: '03:10 PM', scannedBy: 'A. Patel', frequency: 'Every 1 hr', status: 'Completed' },
        { id: 'CHK-0049', location: 'Zone B South', zone: 'Zone B', lastScanned: '02:15 PM', scannedBy: 'J. Smith', frequency: 'Every 30 min', status: 'Overdue', overdueBy: '45 min' },
        { id: 'CHK-0050', location: 'Zone C East', zone: 'Zone C', lastScanned: '02:50 PM', scannedBy: 'S. Kumar', frequency: 'Every 1 hr', status: 'Due Soon' },
    ]);

    const [guardsOnGround, setGuardsOnGround] = useState([
        { name: 'S. Kumar', initials: 'SK', id: 'PAT-0142', zone: 'Zone A', lastCheckIn: Date.now() - 300000, status: 'Active' },
        { name: 'J. Smith', initials: 'JS', id: 'PAT-0140', zone: 'Zone B', lastCheckIn: Date.now() - 1500000, status: 'Unresponsive' },
        { name: 'A. Patel', initials: 'AP', id: 'PAT-0139', zone: 'Zone C', lastCheckIn: Date.now() - 900000, status: 'Idle' },
        { name: 'K. Ramesh', initials: 'KR', id: '---', zone: 'Gate Area', lastCheckIn: Date.now() - 60000, status: 'Active' },
    ]);

    const [recentCheckIns, setRecentCheckIns] = useState([
        { id: 1, name: 'S. Kumar', initials: 'SK', time: '03:25:10 PM', location: 'Gate B Entry', incident: null },
        { id: 2, name: 'A. Patel', initials: 'AP', time: '03:10:45 PM', location: 'Zone A North', incident: 'INC-0042' },
        { id: 3, name: 'S. Kumar', initials: 'SK', time: '02:55:20 PM', location: 'Perimeter Wall 1', incident: null },
        { id: 4, name: 'M. Chen', initials: 'MC', time: '02:30:00 PM', location: 'Parking Level 2', incident: null },
    ]);

    // DYNAMIC STATS
    const activePatrolsCount = patrols.filter(p => p.status === 'On Patrol' || p.status === 'Off Route' || p.status === 'Overdue').length;
    const completedCheckpointsCount = checkpoints.filter(c => c.status === 'Completed').length;
    const overdueCheckpointsCount = checkpoints.filter(c => c.status === 'Overdue').length;

    const statChips = [
        { icon: <Route size={18} />, label: 'Active Patrols', value: activePatrolsCount, color: '#2979FF', pulse: true },
        { icon: <User size={18} />, label: 'Guards On Ground', value: guardsOnGround.length, color: '#2979FF' },
        { icon: <CheckCircle size={18} />, label: 'Checkpoints Completed', value: completedCheckpointsCount, color: '#00E676' },
        { icon: <AlertTriangle size={18} />, label: 'Overdue Checkpoints', value: overdueCheckpointsCount, color: '#ef4444', pulse: overdueCheckpointsCount > 0 },
        { icon: <ShieldAlert size={18} />, label: 'Incidents Raised', value: 3, color: '#FFC107' },
        { icon: <Activity size={18} />, label: 'Avg Response', value: '4m 12s', color: '#888' },
    ];

    // MODAL STATES
    const [isAssignModal, setIsAssignModal] = useState(false);
    const [isViewDrawer, setIsViewDrawer] = useState(false);
    const [isAlertModal, setIsAlertModal] = useState(false);
    const [isDispatchModal, setIsDispatchModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    // FILTER STATE
    const [checkpointFilter, setCheckpointFilter] = useState('All');

    // FORM STATES
    const [assignForm, setAssignForm] = useState({ guard: '', route: 'North Loop', start: 'Now', notes: '' });
    const [alertForm, setAlertForm] = useState({ type: 'Check In Request', message: 'Please check in immediately.' });
    const [dispatchForm, setDispatchForm] = useState({ guard: '', priority: 'Normal' });

    // FORCE RE-RENDER FOR TIMERS
    const [, setTick] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => {
            setTick(t => t + 1);
            setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: true }));
            
            // Randomly add a new check-in every 15-20 seconds to simulate live feed
            if (Math.random() < 0.05) {
                const realisticLocations = ['Gate A Plaza', 'Main Lobby', 'Zone B Corridor', 'Perimeter Fence 2', 'Roof Access Point'];
                const loc = realisticLocations[Math.floor(Math.random()*realisticLocations.length)];
                const newId = Date.now();
                setRecentCheckIns(prev => [{
                    id: newId, name: 'M. Chen', initials: 'MC', time: new Date().toLocaleTimeString('en-US', { hour12: true }), location: loc, incident: null
                }, ...prev].slice(0, 10)); // Keep only last 10
            }
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatElapsed = (ms) => {
        const diff = Date.now() - ms;
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return 'Just now';
        return `${mins}m ago`;
    };

    const getElapsedColor = (ms) => {
        const diff = Date.now() - ms;
        if (diff > 1200000) return '#ef4444'; // > 20 mins red
        if (diff > 600000) return '#FFC107'; // > 10 mins amber
        return '#fff';
    };

    const getZoneColor = (zoneName) => {
        switch(zoneName) {
            case 'Zone A': return '#00E676';
            case 'Zone B': return '#ef4444';
            case 'Zone C': return '#FFC107';
            case 'Zone D': return '#00E676';
            case 'Gate Area': return '#00E676';
            case 'Parking': return '#FFC107';
            case 'VIP Wing': return '#ef4444';
            default: return '#888';
        }
    };

    const handleAssignPatrol = () => {
        if (!assignForm.guard) return showToast('Guard selection required', 'error');
        setPatrols([{ id: `PAT-01${43 + patrols.length}`, guardName: assignForm.guard, initials: assignForm.guard.split(' ').map(n=>n[0]).join(''), route: assignForm.route, started: 'Just now', checkpoints: 8, completed: 0, lastCheckIn: Date.now(), status: 'On Patrol' }, ...patrols]);
        showToast('Patrol assigned successfully', 'success');
        setIsAssignModal(false);
    };

    const handleSendAlert = () => {
        showToast('Alert sent to ' + selectedItem.guardName, 'success');
        setIsAlertModal(false);
    };

    const handleDispatch = () => {
        if (!dispatchForm.guard) return showToast('Guard selection required', 'error');
        showToast('Guard dispatched to ' + selectedItem.location, 'success');
        setIsDispatchModal(false);
    };

    const renderProgressBar = (completed, total) => {
        const percentage = (completed / total) * 100;
        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '120px' }}>
                <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden', display: 'flex' }}>
                    <div style={{ width: `${percentage}%`, background: percentage === 100 ? '#00E676' : '#2979FF', transition: 'width 0.3s' }}></div>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#888', width: '30px', textAlign: 'right' }}>{completed}/{total}</span>
            </div>
        );
    };

    const filteredCheckpoints = checkpoints.filter(c => {
        if (checkpointFilter === 'All' || checkpointFilter === 'This Shift') return true;
        if (checkpointFilter === 'Completed') return c.status === 'Completed';
        if (checkpointFilter === 'Pending') return c.status === 'Due Soon';
        if (checkpointFilter === 'Overdue') return c.status === 'Overdue';
        return true;
    });

    const renderZoneMap = () => {
        const zones = [
            { id: 'z1', name: 'Zone A', type: 'zone', status: 'green', guards: ['AP'] },
            { id: 'z2', name: 'Zone B', type: 'zone', status: 'red', guards: ['JS'] },
            { id: 'z3', name: 'Zone C', type: 'zone', status: 'amber', guards: [] },
            { id: 'z7', name: 'Zone D', type: 'zone', status: 'green', guards: [] },
            { id: 'z4', name: 'Gate Area', type: 'gate', status: 'green', guards: ['KR'], colSpan: 2 }, // Wider
            { id: 'z5', name: 'Parking', type: 'parking', status: 'amber', guards: [] },
            { id: 'z6', name: 'VIP Wing', type: 'vip', status: 'red', guards: [] },
        ];

        const getStatusColor = (status) => {
            if (status === 'green') return '#00E676';
            if (status === 'amber') return '#FFC107';
            if (status === 'red') return '#ef4444';
            return '#888';
        };

        return (
            <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(41,121,255,0.3)', padding: '20px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(239,68,68,0.1)', padding: '4px 12px', borderRadius: '12px', border: '1px solid rgba(239,68,68,0.3)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', animation: 'pulseIcon 2s infinite' }}></div>
                    <span style={{ fontSize: '0.7rem', color: '#ef4444', fontWeight: 'bold', letterSpacing: '1px' }}>LIVE MAP</span>
                </div>
                
                <h3 style={{ margin: '0 0 20px 0', fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Map size={20} color="#2979FF" /> TACTICAL OVERVIEW
                </h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', minHeight: '200px' }}>
                    {zones.map(z => (
                        <div key={z.id} style={{ 
                            background: `linear-gradient(135deg, rgba(255,255,255,0.02), ${getStatusColor(z.status)}11)`,
                            border: `1px solid ${getStatusColor(z.status)}44`,
                            borderRadius: '12px', padding: '16px', position: 'relative',
                            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                            gridColumn: z.colSpan ? `span ${z.colSpan}` : 'span 1'
                        }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{z.name}</div>
                            <div style={{ display: 'flex', gap: '4px' }}>
                                {z.guards.length > 0 ? z.guards.map((g, i) => (
                                    <div key={i} className="pulse-border-blue-strong" style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#2979FF', color: '#fff', fontSize: '0.6rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #111' }}>
                                        {g}
                                    </div>
                                )) : <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', fontStyle: 'italic', marginTop: '8px' }}>No guard</div>}
                            </div>
                            <div style={{ position: 'absolute', top: '12px', right: '12px', width: '8px', height: '8px', borderRadius: '50%', background: getStatusColor(z.status), boxShadow: `0 0 8px ${getStatusColor(z.status)}` }}></div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '16px', marginTop: '20px', fontSize: '0.75rem', color: '#888' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#2979FF' }}></div> Active Guard</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00E676' }}></div> Completed</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FFC107' }}></div> Due Soon</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div> Overdue</div>
                </div>
            </div>
        );
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' }}>
            
            {/* TOP BAR */}
            <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderRadius: '16px', flexShrink: 0, borderTop: '2px solid rgba(41,121,255,0.5)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#2979FF', boxShadow: '0 0 15px #2979FF', animation: 'pulseIcon 2s infinite' }}></div>
                        <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>OPERATIONS STATUS</div><div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#2979FF' }}>PATROLS ACTIVE</div></div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>ON DUTY: SECURITY</div>
                    <div style={{ fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', color: '#2979FF', textShadow: '0 0 20px rgba(41,121,255,0.4)', letterSpacing: '2px' }}>{currentTime}</div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className={`glass-panel ${chip.pulse && chip.value > 0 ? (chip.color === '#ef4444' ? 'pulse-border-red-strong' : 'pulse-border-blue-strong') : ''}`} style={{ padding: '10px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px', border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`, flexShrink: 0, minWidth: '175px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${chip.color}22`, color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{chip.icon}</div>
                        <div><div style={{ fontSize: '0.65rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div><div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div></div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
                    <Route size={28} color="#2979FF" /> PATROL & CHECKPOINTS
                </h1>
                <button onClick={() => setIsAssignModal(true)} className="btn-cyber pulse-glow-blue" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: '#2979FF', color: '#fff', fontWeight: 'bold' }}><Plus size={18} /> Assign Patrol</button>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Live Patrol Map */}
                    {renderZoneMap()}

                    {/* Active Patrols Table */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(41,121,255,0.3)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2979FF', boxShadow: '0 0 10px #2979FF' }}></div>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '900', letterSpacing: '1px' }}>ACTIVE PATROLS</h3>
                        </div>
                        <div className="custom-scroll" style={{ overflowY: 'auto', overflowX: 'auto' }}>
                            {patrols.length === 0 ? (
                                <div style={{ padding: '40px', textAlign: 'center', color: '#888', border: '1px dashed rgba(41,121,255,0.2)', margin: '20px', borderRadius: '12px' }}>
                                    No active patrols assigned. All guards at base.
                                </div>
                            ) : (
                                <table style={{ width: '100%', minWidth: '850px', textAlign: 'left', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                                    <thead style={{ background: 'rgba(0,0,0,0.3)' }}>
                                        <tr style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '12px 20px', whiteSpace: 'nowrap', width: '10%' }}>ID</th>
                                            <th style={{ padding: '12px', width: '15%' }}>GUARD</th>
                                            <th style={{ padding: '12px', width: '15%' }}>ROUTE</th>
                                            <th style={{ padding: '12px', width: '10%' }}>STARTED</th>
                                            <th style={{ padding: '12px', width: '15%' }}>CHECKPOINTS</th>
                                            <th style={{ padding: '12px', whiteSpace: 'nowrap', width: '11%' }}>LAST PING</th>
                                            <th style={{ padding: '12px', whiteSpace: 'nowrap', width: '12%' }}>STATUS</th>
                                            <th style={{ padding: '12px 20px 12px 12px', textAlign: 'right', width: '12%' }}>ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {patrols.map((p) => {
                                            const isOverdue = p.status === 'Overdue';
                                            const isOffRoute = p.status === 'Off Route';
                                            const isCompleted = p.status === 'Completed';
                                            const isPatrol = p.status === 'On Patrol';
                                            
                                            const borderColor = isOverdue ? '#ef4444' : isOffRoute ? '#FFC107' : isCompleted ? '#00E676' : '#2979FF';
                                            const bgColor = isOverdue ? 'rgba(239,68,68,0.05)' : isOffRoute ? 'rgba(255,193,7,0.05)' : isCompleted ? 'rgba(0,230,118,0.02)' : 'rgba(41,121,255,0.02)';
                                            const rowClass = isOverdue ? 'pulse-border-red' : isOffRoute ? 'pulse-border-amber' : isPatrol ? 'pulse-border-blue' : '';
                                            
                                            return (
                                                <tr key={p.id} className={`list-row ${rowClass}`} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: '#fff', fontSize: '0.9rem', borderLeft: `4px solid ${borderColor}`, background: bgColor, opacity: isCompleted ? 0.6 : 1 }}>
                                                    <td style={{ padding: '16px 20px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold' }}>{p.id}</td>
                                                    <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                                                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold' }}>{p.initials}</div>
                                                        <span style={{ fontSize: '0.85rem' }}>{p.guardName}</span>
                                                    </td>
                                                    <td style={{ padding: '16px', fontWeight: 'bold', color: '#ccc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={p.route}>{p.route}</td>
                                                    <td style={{ padding: '16px', color: '#888' }}>{p.started}</td>
                                                    <td style={{ padding: '16px' }}>{renderProgressBar(p.completed, p.checkpoints)}</td>
                                                    <td style={{ padding: '16px', color: getElapsedColor(p.lastCheckIn), fontWeight: 'bold' }}>{formatElapsed(p.lastCheckIn)}</td>
                                                    <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                                                        <span style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', background: `${borderColor}22`, color: borderColor, border: `1px solid ${borderColor}66`, display: 'inline-block' }}>
                                                            {p.status}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px 16px 12px' }}>
                                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center' }}>
                                                            <button className="icon-btn" title="View Detail" onClick={() => { setSelectedItem(p); setIsViewDrawer(true); }}><Eye size={16}/></button>
                                                            {!isCompleted && (
                                                                <>
                                                                    <button className="icon-btn" style={{ color: '#2979FF' }} title="Locate Guard"><Target size={16}/></button>
                                                                    <button className="icon-btn" style={{ color: isOverdue ? '#ef4444' : '#FFC107' }} title="Alert Guard" onClick={() => { setSelectedItem(p); setIsAlertModal(true); }}><Megaphone size={16}/></button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* Checkpoint Status Grid */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FFC107', boxShadow: '0 0 10px #FFC107' }}></div>
                                CHECKPOINT STATUS
                            </h3>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {['All', 'Completed', 'Pending', 'Overdue', 'This Shift'].map((f, i) => (
                                    <button key={i} onClick={() => setCheckpointFilter(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', background: checkpointFilter === f ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${checkpointFilter === f ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: checkpointFilter === f ? '#fff' : '#888', cursor: 'pointer', fontFamily: '"Inter", sans-serif' }}>{f}</button>
                                ))}
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                            {filteredCheckpoints.map(c => {
                                const isCompleted = c.status === 'Completed';
                                const isOverdue = c.status === 'Overdue';
                                const color = isCompleted ? '#00E676' : isOverdue ? '#ef4444' : '#FFC107';
                                const zoneColor = getZoneColor(c.zone);
                                
                                return (
                                    <div key={c.id} className={`glass-panel ${isOverdue ? 'pulse-border-red' : ''}`} style={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', borderLeft: `4px solid ${color}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                                        <div style={{ padding: '16px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'center' }}>
                                                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF', fontWeight: 'bold' }}>{c.id}</span>
                                                <span style={{ fontSize: '0.65rem', background: `${zoneColor}22`, padding: '2px 8px', borderRadius: '10px', color: zoneColor, border: `1px solid ${zoneColor}66` }}>{c.zone}</span>
                                            </div>
                                            <div style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '12px' }}>{c.location}</div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>
                                                <span>Last Scanned:</span>
                                                <span style={{ color: '#ccc' }}>{c.lastScanned} ({c.scannedBy})</span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#888' }}>
                                                <span>Frequency:</span>
                                                <span style={{ color: '#ccc' }}>{c.frequency}</span>
                                            </div>
                                        </div>
                                        <div className={isOverdue ? "pulse-bg-red" : ""} style={{ background: `${color}22`, padding: '8px 16px', fontSize: '0.75rem', fontWeight: 'bold', color: color, textAlign: 'center', borderTop: `1px solid ${color}44` }}>
                                            {isCompleted ? 'Completed on time' : isOverdue ? `Overdue by ${c.overdueBy}` : 'Due in 10 min'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Guard Status List */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(41,121,255,0.3)', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#2979FF', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            ON GROUND <span style={{ background: '#2979FF', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{guardsOnGround.length}</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {guardsOnGround.sort((a,b) => a.status === 'Unresponsive' ? -1 : 1).map((g, i) => {
                                const isUnresponsive = g.status === 'Unresponsive';
                                const isIdle = g.status === 'Idle';
                                const statusColor = isUnresponsive ? '#ef4444' : isIdle ? '#FFC107' : '#00E676';
                                
                                return (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderLeft: `2px solid ${isUnresponsive ? '#ef4444' : 'transparent'}`, animation: isUnresponsive ? 'pulseBorderRed 2s infinite' : 'none' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ position: 'relative' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>{g.initials}</div>
                                                <div style={{ position: 'absolute', bottom: '0', right: '0', width: '8px', height: '8px', borderRadius: '50%', background: statusColor, border: '2px solid #111' }}></div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{g.name}</div>
                                                <div style={{ fontSize: '0.65rem', color: g.id === '---' ? '#FFC107' : '#888', fontFamily: '"JetBrains Mono", monospace' }}>{g.id === '---' ? 'No Patrol' : g.id}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                                            <span style={{ fontSize: '0.65rem', background: 'rgba(41,121,255,0.1)', color: '#2979FF', padding: '2px 6px', borderRadius: '4px' }}>{g.zone}</span>
                                            <span style={{ fontSize: '0.7rem', color: getElapsedColor(g.lastCheckIn), fontWeight: isUnresponsive || isIdle ? 'bold' : 'normal' }}>{formatElapsed(g.lastCheckIn)}</span>
                                        </div>
                                        <button className="btn-cyber btn-outline" style={{ fontSize: '0.7rem', padding: '4px 8px', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)', marginLeft: '8px', fontWeight: 'normal' }} title="Ping Guard">Ping</button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Overdue Alerts */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(239,68,68,0.3)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#ef4444', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            OVERDUE <span style={{ background: '#ef4444', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{overdueCheckpointsCount}</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {checkpoints.filter(c => c.status === 'Overdue').map(c => (
                                <div key={c.id} className="pulse-border-red" style={{ padding: '12px', background: 'rgba(239,68,68,0.05)', borderRadius: '8px', borderLeft: '3px solid #ef4444' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>{c.id}</span>
                                        <span style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: 'bold' }}>Overdue by {c.overdueBy}</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>{c.location}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '12px' }}>Assigned: <span style={{ color: '#FFC107' }}>{c.scannedBy}</span></div>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderColor: '#2979FF', color: '#2979FF' }} onClick={() => { setSelectedItem(c); setIsDispatchModal(true); }}>Dispatch</button>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => showToast('Incident raised', 'success')}>Raise Incident</button>
                                    </div>
                                </div>
                            ))}
                            {overdueCheckpointsCount === 0 && <div style={{ color: '#00E676', fontSize: '0.85rem', fontStyle: 'italic', padding: '12px', background: 'rgba(0,230,118,0.05)', borderRadius: '8px' }}>All checkpoints cleared this shift ✓</div>}
                        </div>
                    </div>

                    {/* Recent Check-ins Feed */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(0,230,118,0.3)', padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#00E676', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676', animation: 'pulseIcon 2s infinite' }}></div>
                            RECENT CHECK-INS
                        </h3>
                        <div className="custom-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', flex: 1, maxHeight: '300px', paddingBottom: '30px' }}>
                            {recentCheckIns.map((ci, index) => (
                                <div key={ci.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderLeft: '2px solid rgba(0,230,118,0.3)', animation: index === 0 ? 'slideDown 0.3s ease-out' : 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,230,118,0.1)', color: '#00E676', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>{ci.initials}</div>
                                        <div>
                                            <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{ci.location}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#888' }}>
                                                {ci.name}
                                                {ci.incident && <span style={{ marginLeft: '8px', padding: '2px 6px', borderRadius: '4px', background: 'rgba(255,193,7,0.2)', border: '1px solid rgba(255,193,7,0.5)', color: '#FFC107', fontSize: '0.65rem', fontWeight: 'bold', fontFamily: '"JetBrains Mono", monospace' }}>{ci.incident}</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '0.7rem', color: '#666' }}>{ci.time}</div>
                                </div>
                            ))}
                            {recentCheckIns.length === 0 && <div style={{ color: '#888', fontSize: '0.85rem', fontStyle: 'italic', textAlign: 'center', marginTop: '20px' }}>Waiting for first check-in...</div>}
                        </div>
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40px', background: 'linear-gradient(transparent, rgba(15,15,20,0.9))', borderRadius: '0 0 16px 16px', pointerEvents: 'none' }}></div>
                    </div>

                </div>
            </div>

            {/* MODALS */}
            
            {/* Assign Patrol Modal */}
            {isAssignModal && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '500px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Route size={20} /> ASSIGN PATROL
                            </h3>
                            <button onClick={() => setIsAssignModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                            <div>
                                <label className="detail-label">GUARD</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="cyber-input-small custom-select" style={{ background: '#111', appearance: 'none', WebkitAppearance: 'none', paddingRight: '32px' }} value={assignForm.guard} onChange={e => setAssignForm({...assignForm, guard: e.target.value})}>
                                        <option value="">Select Guard...</option>
                                        <option value="S. Kumar">S. Kumar (Available)</option>
                                        <option value="M. Chen">M. Chen (Available)</option>
                                        <option value="A. Patel">A. Patel (Off Duty)</option>
                                    </select>
                                    <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                            
                            <div>
                                <label className="detail-label">ROUTE</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                    {['North Loop', 'South Loop', 'Full Circuit', 'Custom'].map(r => (
                                        <button key={r} className="btn-cyber" style={{ padding: '8px', fontSize: '0.8rem', background: assignForm.route === r ? 'rgba(41,121,255,0.2)' : 'transparent', border: `1px solid ${assignForm.route === r ? '#2979FF' : 'rgba(255,255,255,0.2)'}`, color: assignForm.route === r ? '#2979FF' : '#888' }} onClick={() => setAssignForm({...assignForm, route: r})}>{r}</button>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <label className="detail-label">START TIME</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button className="btn-cyber" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: assignForm.start === 'Now' ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${assignForm.start === 'Now' ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: assignForm.start === 'Now' ? '#fff' : '#888' }} onClick={() => setAssignForm({...assignForm, start: 'Now'})}>Now (Immediate)</button>
                                    <button className="btn-cyber" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', background: assignForm.start === 'Scheduled' ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${assignForm.start === 'Scheduled' ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: assignForm.start === 'Scheduled' ? '#fff' : '#888' }} onClick={() => setAssignForm({...assignForm, start: 'Scheduled'})}>Scheduled</button>
                                </div>
                            </div>

                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <label className="detail-label">CHECKPOINTS INCLUDED (8)</label>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '100px', overflowY: 'auto' }} className="custom-scroll">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}><CheckSquare size={14} color="#2979FF"/> CHK-0045 - Gate B Entry</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}><CheckSquare size={14} color="#2979FF"/> CHK-0048 - Zone A North</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}><CheckSquare size={14} color="#2979FF"/> CHK-0051 - Perimeter Wall 1</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#888' }}>+ 5 more checkpoints...</div>
                                </div>
                            </div>
                            
                            <div>
                                <label className="detail-label">NOTES FOR GUARD</label>
                                <textarea className="cyber-input-small custom-scroll" style={{ height: '60px', resize: 'none' }} placeholder="Optional instructions..." value={assignForm.notes} onChange={e => setAssignForm({...assignForm, notes: e.target.value})}></textarea>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsAssignModal(false)}>Cancel</button>
                            <button className="btn-cyber pulse-glow-blue" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff', fontWeight: 'bold' }} onClick={handleAssignPatrol}>ASSIGN</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Alert Guard Modal */}
            {isAlertModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#FFC107', display: 'flex', alignItems: 'center', gap: '12px' }}>Alert Guard</h3>
                            <button onClick={() => setIsAlertModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 'bold' }}>{selectedItem.initials}</div>
                            <div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedItem.guardName}</div>
                                <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{selectedItem.route} · Last ping {formatElapsed(selectedItem.lastCheckIn)}</div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">ALERT TYPE</label>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {['Check In Request', 'Return to Base', 'Emergency'].map(t => (
                                    <button key={t} className="btn-cyber" style={{ padding: '10px', fontSize: '0.85rem', justifyContent: 'flex-start', background: alertForm.type === t ? (t==='Emergency' ? 'rgba(239,68,68,0.2)' : 'rgba(255,193,7,0.2)') : 'transparent', border: `1px solid ${alertForm.type === t ? (t==='Emergency' ? '#ef4444' : '#FFC107') : 'rgba(255,255,255,0.2)'}`, color: alertForm.type === t ? (t==='Emergency' ? '#ef4444' : '#FFC107') : '#fff' }} onClick={() => setAlertForm({...alertForm, type: t})}>{t}</button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <label className="detail-label">MESSAGE</label>
                            <textarea className="cyber-input-small custom-scroll" style={{ height: '60px', resize: 'none' }} value={alertForm.message} onChange={e => setAlertForm({...alertForm, message: e.target.value})}></textarea>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsAlertModal(false)}>Cancel</button>
                            <button className={`btn-cyber ${alertForm.type === 'Emergency' ? 'pulse-glow-red' : 'pulse-glow-amber'}`} style={{ flex: 1, padding: '12px', background: alertForm.type === 'Emergency' ? '#ef4444' : '#FFC107', color: alertForm.type === 'Emergency' ? '#fff' : '#000', fontWeight: 'bold' }} onClick={handleSendAlert}>SEND ALERT</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Dispatch Guard Modal */}
            {isDispatchModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px', border: '1px solid rgba(41,121,255,0.5)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>Dispatch Guard</h3>
                            <button onClick={() => setIsDispatchModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(239,68,68,0.1)', borderLeft: '3px solid #ef4444', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontSize: '0.85rem' }}>{selectedItem.id}</span>
                                <span style={{ color: '#ef4444', fontSize: '0.85rem', fontWeight: 'bold' }}>Overdue by {selectedItem.overdueBy}</span>
                            </div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedItem.location}</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">AVAILABLE GUARDS</label>
                            <div style={{ position: 'relative' }}>
                                <select className="cyber-input-small custom-select" style={{ background: '#111', appearance: 'none', WebkitAppearance: 'none', paddingRight: '32px' }} value={dispatchForm.guard} onChange={e => setDispatchForm({...dispatchForm, guard: e.target.value})}>
                                    <option value="">Select Guard...</option>
                                    <option value="A. Patel">A. Patel (Idle)</option>
                                    <option value="M. Chen">M. Chen (Completed patrol)</option>
                                </select>
                                <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                            </div>
                        </div>
                        
                        <div style={{ marginBottom: '32px' }}>
                            <label className="detail-label">PRIORITY</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: dispatchForm.priority === 'Normal' ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${dispatchForm.priority === 'Normal' ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: dispatchForm.priority === 'Normal' ? '#fff' : '#888' }} onClick={() => setDispatchForm({...dispatchForm, priority: 'Normal'})}>Normal</button>
                                <button className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: dispatchForm.priority === 'Urgent' ? 'rgba(239,68,68,0.2)' : 'transparent', border: `1px solid ${dispatchForm.priority === 'Urgent' ? '#ef4444' : 'rgba(255,255,255,0.2)'}`, color: dispatchForm.priority === 'Urgent' ? '#ef4444' : '#888' }} onClick={() => setDispatchForm({...dispatchForm, priority: 'Urgent'})}>Urgent</button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsDispatchModal(false)}>Cancel</button>
                            <button className="btn-cyber pulse-glow-blue" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff', fontWeight: 'bold' }} onClick={handleDispatch}>DISPATCH</button>
                        </div>
                    </div>
                </div>
            )}

            {/* View Detail Drawer */}
            {isViewDrawer && selectedItem && (
                <>
                    <div className="drawer-overlay" onClick={() => setIsViewDrawer(false)}></div>
                    <div className="drawer-content custom-scroll">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: '#00E5FF', fontWeight: '900' }}>{selectedItem.id}</div>
                                <div style={{ color: '#aaa', fontSize: '0.85rem' }}>{selectedItem.guardName} · {selectedItem.route}</div>
                            </div>
                            <button onClick={() => setIsViewDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '32px' }}>
                            <div className="glass-panel" style={{ padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div className="detail-label">STARTED</div>
                                <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>{selectedItem.started}</div>
                            </div>
                            <div className="glass-panel" style={{ padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div className="detail-label">PROGRESS</div>
                                <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF' }}>{Math.round((selectedItem.completed/selectedItem.checkpoints)*100)}%</div>
                            </div>
                        </div>

                        <h4 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#888', letterSpacing: '1px' }}>CHECKPOINT TIMELINE</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', paddingLeft: '16px', borderLeft: '2px solid rgba(255,255,255,0.1)', marginBottom: '32px' }}>
                            
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#00E676', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#fff' }}>Gate B Entry</span>
                                    <span style={{ fontSize: '0.75rem', color: '#888' }}>02:15 PM</span>
                                </div>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#00E676', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#fff' }}>Parking Level 2</span>
                                    <span style={{ fontSize: '0.75rem', color: '#888' }}>02:40 PM</span>
                                </div>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#FFC107', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#fff' }}>VIP Corridor</span>
                                    <span style={{ fontSize: '0.75rem', color: '#FFC107' }}>03:05 PM (Late)</span>
                                </div>
                                <div style={{ marginTop: '4px' }}><span style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(255,193,7,0.1)', color: '#FFC107', fontSize: '0.65rem', fontFamily: '"JetBrains Mono", monospace' }}>INC-0042</span></div>
                            </div>
                            {selectedItem.status === 'Overdue' && (
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', border: '2px solid #111' }}></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#ef4444' }}>Zone B South</span>
                                        <span style={{ fontSize: '0.75rem', color: '#ef4444' }}>Missed</span>
                                    </div>
                                </div>
                            )}
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#444', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#666' }}>Zone C East</span>
                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>Upcoming</span>
                                </div>
                            </div>
                        </div>

                        {selectedItem.status !== 'Completed' && (
                            <button className="btn-cyber pulse-border-red" style={{ width: '100%', padding: '12px', marginTop: 'auto', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderColor: '#ef4444' }} onClick={() => { showToast('Patrol ended manually', 'success'); setIsViewDrawer(false); }}>End Patrol</button>
                        )}
                        {selectedItem.status === 'Completed' && (
                            <button className="btn-cyber btn-outline" style={{ width: '100%', padding: '12px', marginTop: 'auto' }} onClick={() => setIsViewDrawer(false)}>Close</button>
                        )}
                    </div>
                </>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
                    background: toast.type === 'success' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    border: `1px solid ${toast.type === 'success' ? '#00E676' : '#ef4444'}`,
                    backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px',
                    color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', animation: 'slideInRight 0.3s ease-out'
                }}>
                    {toast.type === 'success' ? <CheckCircle size={20} color="#00E676" /> : <XCircle size={20} color="#ef4444" />}
                    {toast.message}
                </div>
            )}

            <style>{`
                .glass-panel { background: rgba(15, 15, 20, 0.7); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
                .custom-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
                .fade-in { animation: fadeIn 0.4s ease-out; }

                .pulse-border-blue { animation: pulseBorderBlue 2s infinite; }
                @keyframes pulseBorderBlue {
                    0% { border-left-color: rgba(41, 121, 255, 0.2); background: rgba(41, 121, 255, 0.02); box-shadow: 0 0 10px rgba(41,121,255,0); }
                    50% { border-left-color: #2979FF; background: rgba(41, 121, 255, 0.08); box-shadow: 0 0 20px rgba(41,121,255,0.2); }
                    100% { border-left-color: rgba(41, 121, 255, 0.2); background: rgba(41, 121, 255, 0.02); box-shadow: 0 0 10px rgba(41,121,255,0); }
                }

                .pulse-border-amber { animation: pulseBorderAmber 2s infinite; }
                @keyframes pulseBorderAmber {
                    0% { border-left-color: rgba(255, 193, 7, 0.2); background: rgba(255, 193, 7, 0.02); box-shadow: 0 0 10px rgba(255,193,7,0); }
                    50% { border-left-color: #FFC107; background: rgba(255, 193, 7, 0.08); box-shadow: 0 0 20px rgba(255,193,7,0.2); }
                    100% { border-left-color: rgba(255, 193, 7, 0.2); background: rgba(255, 193, 7, 0.02); box-shadow: 0 0 10px rgba(255,193,7,0); }
                }

                .pulse-border-red { animation: pulseBorderRed 2s infinite; }
                @keyframes pulseBorderRed {
                    0% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                    50% { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); box-shadow: 0 0 20px rgba(239,68,68,0.2); }
                    100% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                }
                
                .pulse-bg-red { animation: pulseBgRed 2s infinite; }
                @keyframes pulseBgRed {
                    0% { background-color: rgba(239, 68, 68, 0.1); }
                    50% { background-color: rgba(239, 68, 68, 0.3); }
                    100% { background-color: rgba(239, 68, 68, 0.1); }
                }

                .pulse-border-red-strong { animation: pulseBorderRedStrong 2s infinite; }
                @keyframes pulseBorderRedStrong {
                    0% { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 0 15px rgba(239,68,68,0.2); }
                    50% { border-color: #ef4444; box-shadow: 0 0 30px rgba(239,68,68,0.6); }
                    100% { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 0 15px rgba(239,68,68,0.2); }
                }

                .pulse-border-blue-strong { animation: pulseBorderBlueStrong 2s infinite; }
                @keyframes pulseBorderBlueStrong {
                    0% { border-color: rgba(41, 121, 255, 0.4); box-shadow: 0 0 15px rgba(41,121,255,0.2); }
                    50% { border-color: #2979FF; box-shadow: 0 0 30px rgba(41,121,255,0.6); }
                    100% { border-color: rgba(41, 121, 255, 0.4); box-shadow: 0 0 15px rgba(41,121,255,0.2); }
                }

                .pulse-glow-blue { animation: pulseGlowBlue 2s infinite; }
                @keyframes pulseGlowBlue {
                    0% { box-shadow: 0 0 10px rgba(41, 121, 255, 0.2); }
                    50% { box-shadow: 0 0 20px rgba(41, 121, 255, 0.6); }
                    100% { box-shadow: 0 0 10px rgba(41, 121, 255, 0.2); }
                }
                
                .pulse-glow-amber { animation: pulseGlowAmber 2s infinite; }
                @keyframes pulseGlowAmber {
                    0% { box-shadow: 0 0 10px rgba(255,193,7,0.2); }
                    50% { box-shadow: 0 0 20px rgba(255,193,7,0.6); }
                    100% { box-shadow: 0 0 10px rgba(255,193,7,0.2); }
                }

                .pulse-glow-red { animation: pulseGlowRed 2s infinite; }
                @keyframes pulseGlowRed {
                    0% { box-shadow: 0 0 10px rgba(239,68,68,0.2); }
                    50% { box-shadow: 0 0 20px rgba(239,68,68,0.6); }
                    100% { box-shadow: 0 0 10px rgba(239,68,68,0.2); }
                }

                .pulse-icon { animation: pulseIcon 2s infinite; }
                @keyframes pulseIcon {
                    0% { opacity: 0.5; transform: scale(0.9); }
                    50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px currentColor; }
                    100% { opacity: 0.5; transform: scale(0.9); }
                }

                @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                @keyframes slideDown { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

                .list-row:hover { background: rgba(255,255,255,0.05) !important; }

                .icon-btn { width: 32px; height: 32px; border-radius: 50%; border: none; background: rgba(255,255,255,0.03); color: #aaa; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
                .icon-btn:hover { background: rgba(255,255,255,0.1); color: #fff; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }

                .btn-action { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
                .btn-action:hover { background: rgba(255,255,255,0.15); transform: scale(1.05); }

                .btn-cyber { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; font-family: "JetBrains Mono", monospace; border-radius: 8px; transition: all 0.2s; border: none; }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); }

                .cyber-input-small { width: 100%; border: 1px solid rgba(255,255,255,0.15); padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem; font-family: "Inter", sans-serif; transition: all 0.3s; background: rgba(0,0,0,0.5); outline: none; }
                .cyber-input-small:focus { border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }

                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { width: 500px; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
                .modal-content::-webkit-scrollbar { width: 6px; }
                .modal-content::-webkit-scrollbar-track { background: transparent; }
                .modal-content::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; text-transform: uppercase; }
                
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 2000; animation: fadeIn 0.3s ease-out; }
                .drawer-content { position: fixed; top: 0; right: 0; bottom: 0; width: 450px; background: rgba(15,15,20,0.95); border-left: 1px solid rgba(255,255,255,0.1); z-index: 2001; padding: 32px; box-shadow: -10px 0 30px rgba(0,0,0,0.5); animation: slideInRight 0.3s ease-out; display: flex; flex-direction: column; }
            `}</style>
        </div>
    );
};

export default PatrolCheckpoints;
