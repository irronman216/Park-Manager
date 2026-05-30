import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    Users, CheckCircle, Clock, AlertTriangle, UserPlus, Download,
    Search, ChevronDown, User, Briefcase, Wrench, Package, Calendar,
    Camera, MapPin, Flag, X, Navigation, XCircle, Eye, ClipboardList
} from 'lucide-react';

const VisitorManagement = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchVisitors).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [VisitorManagement]:", data);
            }
        });
    }, []);

    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: true }));
    const [systemPulse, setSystemPulse] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: true }));
            setSystemPulse(p => !p);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // MOCK DATA
    const [visitors, setVisitors] = useState([
        { id: 'VIS-0045', name: 'Alex Johnson', avatar: 'AJ', avatarColor: '#2979FF', type: 'Walk-In', host: 'Sarah Connor', hostRole: 'Manager', purpose: 'Meeting', checkIn: '02:02 PM', checkOut: '—', status: 'Inside', expectedTime: '—', overstayDuration: null },
        { id: 'VIS-0044', name: 'Maria Garcia', avatar: 'MG', avatarColor: '#00E676', type: 'Pre-Registered', host: 'David Kim', hostRole: 'Admin', purpose: 'Interview', checkIn: '01:30 PM', checkOut: '—', status: 'Inside', expectedTime: '—', overstayDuration: null },
        { id: 'VIS-0043', name: 'Delivery FedEx', avatar: 'DF', avatarColor: '#FF9100', type: 'Walk-In', host: 'Front Desk', hostRole: 'Reception', purpose: 'Delivery', checkIn: '01:15 PM', checkOut: '01:25 PM', status: 'Checked Out', expectedTime: '—', overstayDuration: null },
        { id: 'VIS-0042', name: 'Robert Chen', avatar: 'RC', avatarColor: '#ef4444', type: 'Pre-Registered', host: 'Lisa Wong', hostRole: 'IT Support', purpose: 'Maintenance', checkIn: '10:30 AM', checkOut: '—', status: 'Overstay', expectedTime: '—', overstayDuration: '2h 15m' },
        { id: 'VIS-0041', name: 'James Smith', avatar: 'JS', avatarColor: '#9C27B0', type: 'Pre-Registered', host: 'Emma Davis', hostRole: 'HR', purpose: 'Event', checkIn: '—', checkOut: '—', status: 'Expected', expectedTime: '02:30 PM', overstayDuration: null },
        { id: 'VIS-0040', name: 'Unknown Walk-in', avatar: 'UW', avatarColor: '#555', type: 'Walk-In', host: 'N/A', hostRole: '—', purpose: 'Meeting', checkIn: '12:45 PM', checkOut: '—', status: 'Denied Entry', expectedTime: '—', overstayDuration: null },
        { id: 'VIS-0039', name: 'Amanda Lewis', avatar: 'AL', avatarColor: '#FF3D00', type: 'Walk-In', host: 'Sarah Connor', hostRole: 'Manager', purpose: 'Meeting', checkIn: '09:00 AM', checkOut: '—', status: 'Overstay', expectedTime: '—', overstayDuration: '3h 45m' },
        { id: 'VIS-0038', name: 'Michael Brown', avatar: 'MB', avatarColor: '#2979FF', type: 'Pre-Registered', host: 'David Kim', hostRole: 'Admin', purpose: 'Meeting', checkIn: '—', checkOut: '—', status: 'Expected', expectedTime: '03:00 PM', overstayDuration: null },
    ]);

    const statChips = [
        { icon: <Users size={18} />, label: 'Total Today', value: '47', color: '#fff' },
        { icon: <Users size={18} />, label: 'Currently Inside', value: '12', color: '#2979FF' },
        { icon: <CheckCircle size={18} />, label: 'Checked Out', value: '31', color: '#00E676' },
        { icon: <Clock size={18} />, label: 'Expected', value: '8', color: '#FF9100' },
        { icon: <AlertTriangle size={18} />, label: 'Overstay', value: '3', color: '#ef4444' },
        { icon: <Navigation size={18} />, label: 'Walk-ins', value: '19', color: '#9C27B0' },
    ];

    const [activeFilter, setActiveFilter] = useState('All');
    const filters = ['All', 'Pre-Registered', 'Walk-In', 'Inside', 'Checked Out', 'Overstay', 'Today', 'This Shift'];

    const [searchQuery, setSearchQuery] = useState('');
    
    // Modal States
    const [selectedVisitor, setSelectedVisitor] = useState(null);
    const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
    const [isCheckOutModalOpen, setIsCheckOutModalOpen] = useState(false);
    const [isPreRegModalOpen, setIsPreRegModalOpen] = useState(false);
    const [isFlagModalOpen, setIsFlagModalOpen] = useState(false);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

    // Form States
    const [newPreReg, setNewPreReg] = useState({ name: '', time: '', host: '', purpose: 'Meeting' });
    const [preRegId, setPreRegId] = useState('');
    const [flagReason, setFlagReason] = useState('Not responding to contact');
    const [flagNotes, setFlagNotes] = useState('');

    const filteredVisitors = visitors.filter(vis => {
        let matchesFilter = true;
        if (activeFilter === 'Pre-Registered' || activeFilter === 'Walk-In') matchesFilter = vis.type === activeFilter;
        else if (['Inside', 'Checked Out', 'Overstay', 'Expected'].includes(activeFilter)) matchesFilter = vis.status === activeFilter;

        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = 
            vis.id.toLowerCase().includes(searchLower) || 
            vis.name.toLowerCase().includes(searchLower) ||
            vis.host.toLowerCase().includes(searchLower) ||
            vis.purpose.toLowerCase().includes(searchLower);

        return matchesFilter && matchesSearch;
    });

    const expectedArrivals = visitors.filter(v => v.status === 'Expected').sort((a, b) => a.expectedTime.localeCompare(b.expectedTime));
    const overstayAlerts = visitors.filter(v => v.status === 'Overstay');

    const getPurposeBadge = (purpose) => {
        let color = '#2979FF'; let bg = 'rgba(41,121,255,0.1)'; let icon = <Briefcase size={12}/>;
        if (purpose === 'Maintenance') { color = '#00E676'; bg = 'rgba(0,230,118,0.1)'; icon = <Wrench size={12}/>; }
        if (purpose === 'Delivery') { color = '#FF9100'; bg = 'rgba(255,145,0,0.1)'; icon = <Package size={12}/>; }
        if (purpose === 'Interview') { color = '#9C27B0'; bg = 'rgba(156,39,176,0.1)'; icon = <User size={12}/>; }
        if (purpose === 'Event') { color = '#E91E63'; bg = 'rgba(233,30,99,0.1)'; icon = <Calendar size={12}/>; }
        return <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content', background: bg, color }}>{icon} {purpose}</span>;
    };

    const getStatusBadge = (status) => {
        let color = '#888'; let bg = 'rgba(255,255,255,0.1)'; let dot = false;
        if (status === 'Inside') { color = '#2979FF'; bg = 'rgba(41,121,255,0.1)'; dot = true; }
        if (status === 'Checked Out') { color = '#00E676'; bg = 'rgba(0,230,118,0.1)'; }
        if (status === 'Expected') { color = '#FF9100'; bg = 'rgba(255,145,0,0.1)'; }
        if (status === 'Overstay') { color = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; dot = true; }
        if (status === 'Denied Entry') { color = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; }

        return (
            <span style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', background: bg, color, display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}>
                {dot && <div className={status === 'Overstay' ? 'pulse-icon' : ''} style={{ width: '8px', height: '8px', borderRadius: '50%', background: color }}></div>}
                {status.toUpperCase()}
            </span>
        );
    };

    // Actions
    const handleCheckIn = (vis) => { setSelectedVisitor(vis); setIsCheckInModalOpen(true); };
    const handleCheckOut = (vis) => { setSelectedVisitor(vis); setIsCheckOutModalOpen(true); };
    const handleFlag = (vis) => { setSelectedVisitor(vis); setIsFlagModalOpen(true); };
    
    const handleLocate = (vis) => { showToast(`Locating ${vis.name}... Last seen near Main Lobby`, 'success'); };
    const handleViewDetails = (vis) => { setSelectedVisitor(vis); setIsDetailsModalOpen(true); };
    const handleCancelExpected = (vis) => { setVisitors(visitors.filter(v => v.id !== vis.id)); showToast(`Cancelled expected visit for ${vis.name}`, 'success'); };

    const confirmCheckIn = () => {
        setVisitors(visitors.map(v => v.id === selectedVisitor?.id ? { ...v, status: 'Inside', checkIn: currentTime } : v));
        showToast(`${selectedVisitor?.name} Checked In`, 'success');
        setIsCheckInModalOpen(false);
    };

    const confirmCheckOut = () => {
        setVisitors(visitors.map(v => v.id === selectedVisitor?.id ? { ...v, status: 'Checked Out', checkOut: currentTime } : v));
        showToast(`${selectedVisitor?.name} Checked Out`, 'success');
        setIsCheckOutModalOpen(false);
    };

    const confirmFlag = () => {
        setVisitors(visitors.map(v => v.id === selectedVisitor?.id ? { ...v, status: 'Overstay' } : v));
        showToast(`Manager alerted regarding ${selectedVisitor?.id} for: ${flagReason}`, 'error');
        setIsFlagModalOpen(false);
        setFlagReason('Not responding to contact');
        setFlagNotes('');
    };

    const confirmPreReg = () => {
        if (!newPreReg.name) return showToast('Visitor Name is required', 'error');
        const newVis = {
            id: preRegId || `VIS-00${Math.floor(Math.random() * 90) + 10}`,
            name: newPreReg.name,
            avatar: newPreReg.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U',
            avatarColor: '#2979FF',
            type: 'Pre-Registered',
            host: newPreReg.host || 'General',
            hostRole: 'Staff',
            purpose: newPreReg.purpose || 'Meeting',
            checkIn: '—',
            checkOut: '—',
            status: 'Expected',
            expectedTime: newPreReg.time || '03:00 PM',
            overstayDuration: null
        };
        setVisitors([...visitors, newVis]);
        showToast(`Visitor Pre-Registered: ${newVis.name}`, 'success');
        setIsPreRegModalOpen(false);
        setNewPreReg({ name: '', time: '', host: '', purpose: 'Meeting' });
        setPreRegId('');
    };

    const generateId = () => setPreRegId(`VIS-00${Math.floor(Math.random() * 90) + 10}`);

    const exportLogs = () => {
        showToast('Exporting Visitor Logs...', 'success');
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' }}>
            
            {/* TOP BAR */}
            <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderRadius: '16px', flexShrink: 0, borderTop: '2px solid rgba(41,121,255,0.5)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00E676', boxShadow: systemPulse ? '0 0 15px #00E676' : '0 0 5px #00E676', transition: 'all 0.5s ease' }}></div>
                        <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM STATUS</div><div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>ALL CLEAR / SECURE</div></div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ACTIVE PATROLS</div><div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}><Navigation size={16}/> 3 Guards Active</div></div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ZONE B1 CAP</div><div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#FF3D00', textShadow: '0 0 10px rgba(255,61,0,0.5)' }}>B1: 98% (Diverting)</div></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>ON DUTY: SECURITY</div>
                    <div style={{ fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', color: '#2979FF', textShadow: '0 0 20px rgba(41,121,255,0.4)', letterSpacing: '2px' }}>{currentTime}</div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className="glass-panel" style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px', border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`, flexShrink: 0, minWidth: '180px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${chip.color}22`, color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{chip.icon}</div>
                        <div><div style={{ fontSize: '0.7rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div><div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div></div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Users size={28} color="#2979FF" /> VISITOR MANAGEMENT
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={exportLogs} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: 'transparent', color: '#888', border: '1px dashed rgba(255,255,255,0.2)' }}><Download size={18} /> EXPORT</button>
                    <button onClick={() => setIsPreRegModalOpen(true)} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: '#2979FF', color: '#fff' }}><UserPlus size={18} /> PRE-REGISTER VISITOR</button>
                </div>
            </div>

            {/* FILTER CHIPS */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', flexShrink: 0 }}>
                {filters.map(f => (
                    <button key={f} onClick={() => setActiveFilter(f)} style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', border: activeFilter === f ? '1px solid #2979FF' : '1px solid rgba(255,255,255,0.1)', background: activeFilter === f ? 'rgba(41, 121, 255, 0.2)' : 'transparent', color: activeFilter === f ? '#fff' : '#888', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'uppercase', letterSpacing: '1px' }}>{f}</button>
                ))}
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION - TABLE */}
                <div className="glass-panel" style={{ borderRadius: '16px', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.3)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '10px 16px', borderRadius: '12px', width: '400px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Search size={18} color="#888" />
                            <input placeholder="Search by name, host, purpose, ID..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontSize: '0.9rem' }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>
                            SORT BY: STATUS <ChevronDown size={14}/>
                        </div>
                    </div>

                    <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'auto' }}>
                        <table style={{ width: '100%', minWidth: '950px', textAlign: 'left', borderCollapse: 'collapse' }}>
                            <thead style={{ position: 'sticky', top: 0, background: 'rgba(15,15,20,0.95)', zIndex: 10, backdropFilter: 'blur(10px)' }}>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '16px 24px', whiteSpace: 'nowrap' }}>VIS ID</th>
                                    <th style={{ padding: '16px' }}>VISITOR NAME</th>
                                    <th style={{ padding: '16px' }}>HOST</th>
                                    <th style={{ padding: '16px' }}>PURPOSE</th>
                                    <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>CHECK-IN</th>
                                    <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>CHECK-OUT</th>
                                    <th style={{ padding: '16px' }}>STATUS</th>
                                    <th style={{ padding: '16px 24px 16px 16px', textAlign: 'right' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredVisitors.map((vis) => {
                                    let bColor = 'transparent'; let rowBg = 'transparent'; let cls = 'list-row';
                                    if (vis.status === 'Overstay') { bColor = '#ef4444'; rowBg = 'rgba(239,68,68,0.05)'; cls += ' pulse-border'; }
                                    else if (vis.status === 'Inside') bColor = '#2979FF';
                                    else if (vis.status === 'Expected') bColor = '#FF9100';
                                    else if (vis.status === 'Checked Out') { rowBg = 'rgba(0,0,0,0.2)'; }
                                    else if (vis.status === 'Denied Entry') bColor = '#ef4444';

                                    return (
                                        <tr key={vis.id} className={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: vis.status === 'Checked Out' ? '#888' : '#fff', fontSize: '0.9rem', borderLeft: `4px solid ${bColor}`, background: rowBg }}>
                                            <td style={{ padding: '16px 24px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{vis.id}</td>
                                            <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: vis.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold', color: '#fff' }}>{vis.avatar}</div>
                                                <span style={{ fontWeight: '900', letterSpacing: '0.5px' }}>{vis.name}</span>
                                            </td>
                                            <td style={{ padding: '16px' }}>
                                                <div style={{ fontWeight: 'bold' }}>{vis.host}</div>
                                                <div style={{ fontSize: '0.7rem', color: '#888' }}>{vis.hostRole}</div>
                                            </td>
                                            <td style={{ padding: '16px' }}>{getPurposeBadge(vis.purpose)}</td>
                                            <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: '#aaa' }}>{vis.checkIn}</td>
                                            <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: '#aaa' }}>{vis.checkOut}</td>
                                            <td style={{ padding: '16px' }}>{getStatusBadge(vis.status)}</td>
                                            <td style={{ padding: '16px 24px 16px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                {vis.status === 'Inside' && (
                                                    <>
                                                        <button className="btn-cyber" onClick={() => handleCheckOut(vis)} style={{ background: '#00E676', color: '#000', padding: '6px 12px', fontSize: '0.75rem' }}>Check Out</button>
                                                        <button className="btn-action warning" onClick={() => handleFlag(vis)}><Flag size={16}/></button>
                                                    </>
                                                )}
                                                {vis.status === 'Denied Entry' && (
                                                    <>
                                                        <button className="btn-action" title="View Details" onClick={() => handleViewDetails(vis)}><Eye size={18}/></button>
                                                        <button className="btn-action warning" onClick={() => handleFlag(vis)}><Flag size={16}/></button>
                                                    </>
                                                )}
                                                {vis.status === 'Expected' && (
                                                    <>
                                                        <button className="btn-cyber" style={{ background: '#2979FF', color: '#fff', padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => handleCheckIn(vis)}>Check In</button>
                                                        <button className="btn-action" style={{ color: '#ef4444', borderColor: 'transparent' }} onClick={() => handleCancelExpected(vis)}><X size={16}/></button>
                                                    </>
                                                )}
                                                {vis.status === 'Overstay' && (
                                                    <>
                                                        <button className="btn-cyber btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => handleLocate(vis)}><MapPin size={14}/> Locate</button>
                                                        <button className="btn-cyber btn-danger" onClick={() => handleFlag(vis)} style={{ padding: '6px 12px', fontSize: '0.75rem' }}><Flag size={14}/> Flag</button>
                                                    </>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Stats Ring */}
                    <div className="glass-panel" style={{ borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ position: 'relative', width: '160px', height: '160px', borderRadius: '50%', background: 'conic-gradient(#2979FF 0% 60%, rgba(255,255,255,0.1) 60% 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '130px', height: '130px', borderRadius: '50%', background: '#111218', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#2979FF' }}>12</div>
                                <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '1px' }}>INSIDE</div>
                            </div>
                        </div>
                        <div style={{ width: '100%', marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#888' }}>Pre-Registered:</span> <strong>7</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#888' }}>Walk-ins:</span> <strong>5</strong></div>
                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.2)', margin: '8px 0', width: '100%' }}></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#FF9100' }}>Expected Today:</span> <strong style={{ color: '#FF9100' }}>8</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#ef4444' }}>Overstay:</span> <strong style={{ color: '#ef4444' }}>3</strong></div>
                        </div>
                    </div>

                    {/* Expected Arrivals */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '900', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
                                <Clock size={16} color="#FF9100" /> EXPECTED ARRIVALS
                            </h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            {expectedArrivals.map((vis, i) => (
                                <div key={vis.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < expectedArrivals.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', borderLeft: vis.expectedTime < currentTime ? '3px solid #FF9100' : '3px solid transparent' }}>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: vis.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>{vis.avatar}</div>
                                        <div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{vis.name}</div>
                                            <div style={{ fontSize: '0.75rem', fontFamily: '"JetBrains Mono", monospace', color: '#aaa' }}>{vis.expectedTime}</div>
                                        </div>
                                    </div>
                                    <button className="btn-cyber" style={{ background: 'rgba(41,121,255,0.1)', color: '#2979FF', padding: '4px 10px', fontSize: '0.7rem' }} onClick={() => handleCheckIn(vis)}>Check In</button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Overstay Alerts */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(239,68,68,0.2)' }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(239,68,68,0.2)', background: 'linear-gradient(90deg, rgba(239,68,68,0.1) 0%, transparent 100%)' }}>
                            <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '900', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
                                <AlertTriangle size={16} /> OVERSTAY ALERTS
                            </h3>
                        </div>
                        <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {overstayAlerts.map(vis => (
                                <div key={vis.id} className="pulse-border" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '8px', padding: '12px', borderLeft: '3px solid #ef4444' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontSize: '0.75rem', fontWeight: 'bold' }}>{vis.id}</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#ef4444' }}>Overstay: {vis.overstayDuration}</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '4px' }}>{vis.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#aaa', marginBottom: '12px' }}>Inside since: {vis.checkIn}</div>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem' }} onClick={() => handleLocate(vis)}><MapPin size={14}/> Locate</button>
                                        <button className="btn-cyber btn-danger" style={{ flex: 1, padding: '6px', fontSize: '0.75rem' }} onClick={() => handleFlag(vis)}>Flag</button>
                                    </div>
                                </div>
                            ))}
                            {overstayAlerts.length === 0 && <div style={{ color: '#00E676', fontSize: '0.85rem', textAlign: 'center', padding: '16px', fontWeight: 'bold' }}>✅ No overstays currently.</div>}
                        </div>
                    </div>

                    {/* Today's Summary */}
                    <div className="glass-panel" style={{ borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>TODAY'S SUMMARY</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#888' }}>Peak hour:</span> <strong>2:00 PM - 3:00 PM</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#888' }}>Busiest gate:</span> <strong>GT-01 North</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#888' }}>Avg duration:</span> <strong>1h 23m</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#888' }}>Denied today:</span> <strong>4</strong></div>
                        </div>
                    </div>

                </div>
            </div>

            {/* MODALS */}
            
            {/* Check In Modal */}
            {isCheckInModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}><UserPlus size={20} /> CHECK IN VISITOR</h3>
                            <button onClick={() => setIsCheckInModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            <div><label className="detail-label">VISITOR NAME</label><input className="cyber-input-small" defaultValue={selectedVisitor?.name} /></div>
                            <div><label className="detail-label">PHONE NUMBER</label><input className="cyber-input-small" placeholder="+1..." /></div>
                            <div><label className="detail-label">HOST STAFF</label><input className="cyber-input-small" defaultValue={selectedVisitor?.host} /></div>
                            <div><label className="detail-label">PURPOSE</label><input className="cyber-input-small" defaultValue={selectedVisitor?.purpose} /></div>
                            <div><label className="detail-label">ID PROOF TYPE</label><input className="cyber-input-small" placeholder="License / Passport" /></div>
                            <div><label className="detail-label">EXPECTED DURATION</label><input className="cyber-input-small" placeholder="e.g. 2 hours" /></div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <div style={{ height: '100px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', gap: '8px', cursor: 'pointer' }}><Camera size={24} /> Capture Photo</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsCheckInModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff' }} onClick={confirmCheckIn}><CheckCircle size={18}/> Check In</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Check Out Modal */}
            {isCheckOutModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#00E676', display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={20} /> CONFIRM CHECK OUT</h3>
                            <button onClick={() => setIsCheckOutModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>{selectedVisitor?.name}</div>
                            <div style={{ color: '#aaa', fontSize: '0.85rem' }}>Checked in at {selectedVisitor?.checkIn} (Duration: ~1h 30m)</div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsCheckOutModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000' }} onClick={confirmCheckOut}>Confirm Check Out</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Pre-Register Modal */}
            {isPreRegModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}><UserPlus size={20} /> PRE-REGISTER VISITOR</h3>
                            <button onClick={() => setIsPreRegModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            <div><label className="detail-label">VISITOR NAME</label><input className="cyber-input-small" placeholder="John Doe" value={newPreReg.name} onChange={e => setNewPreReg({...newPreReg, name: e.target.value})} /></div>
                            <div><label className="detail-label">EXPECTED ARRIVAL TIME</label><input type="time" className="cyber-input-small" style={{ colorScheme: 'dark' }} value={newPreReg.time} onChange={e => setNewPreReg({...newPreReg, time: e.target.value})} /></div>
                            <div><label className="detail-label">HOST STAFF</label><input className="cyber-input-small" placeholder="Staff Name" value={newPreReg.host} onChange={e => setNewPreReg({...newPreReg, host: e.target.value})} /></div>
                            <div><label className="detail-label">PURPOSE</label>
                                <select className="cyber-input-small" style={{ backgroundColor: '#111' }} value={newPreReg.purpose} onChange={e => setNewPreReg({...newPreReg, purpose: e.target.value})}>
                                    <option value="Meeting">Meeting</option>
                                    <option value="Interview">Interview</option>
                                    <option value="Delivery">Delivery</option>
                                    <option value="Maintenance">Maintenance</option>
                                    <option value="Event">Event</option>
                                </select>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <button className="btn-cyber btn-outline" onClick={generateId} style={{ width: '100%', padding: '12px', borderStyle: 'dashed', borderColor: preRegId ? '#00E676' : 'rgba(255,255,255,0.2)', color: preRegId ? '#00E676' : '#fff' }}><ClipboardList size={18}/> {preRegId ? `Pass Generated: ${preRegId}` : 'Generate Entry Pass (VIS ID)'}</button>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsPreRegModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff' }} onClick={confirmPreReg}>Save Registration</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Flag Modal */}
            {isFlagModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}><AlertTriangle size={20} /> FLAG VISITOR</h3>
                            <button onClick={() => setIsFlagModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '16px', borderRadius: '8px', marginBottom: '16px', borderLeft: '3px solid #ef4444' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold' }}>{selectedVisitor?.id}</div>
                            <div style={{ fontWeight: 'bold' }}>{selectedVisitor?.name}</div>
                            {selectedVisitor?.status === 'Overstay' && <div style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px' }}>Overstaying by {selectedVisitor?.overstayDuration}</div>}
                        </div>
                        <label className="detail-label">REASON</label>
                        <select className="cyber-input-small" style={{ marginBottom: '16px', backgroundColor: '#111' }} value={flagReason} onChange={e => setFlagReason(e.target.value)}>
                            <option>Not responding to contact</option>
                            <option>Suspicious behavior</option>
                            <option>Exceeded permitted area</option>
                            <option>Other</option>
                        </select>
                        <label className="detail-label">NOTES</label>
                        <textarea className="cyber-input-small custom-scroll" style={{ height: '80px', resize: 'none', marginBottom: '24px' }} placeholder="Additional context..." value={flagNotes} onChange={e => setFlagNotes(e.target.value)} />
                        
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsFlagModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber btn-danger" style={{ flex: 1, padding: '12px' }} onClick={confirmFlag}><Flag size={18}/> Flag & Alert Manager</button>
                        </div>
                    </div>
                </div>
            )}

            {/* View Details Modal */}
            {isDetailsModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}><User size={20} /> VISITOR DETAILS</h3>
                            <button onClick={() => setIsDetailsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'center' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: selectedVisitor?.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{selectedVisitor?.avatar}</div>
                            <div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{selectedVisitor?.name}</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold', fontSize: '0.85rem' }}>{selectedVisitor?.id}</div>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px', fontSize: '0.9rem' }}>
                            <div><div className="detail-label">STATUS</div><div>{getStatusBadge(selectedVisitor?.status)}</div></div>
                            <div><div className="detail-label">PURPOSE</div><div>{getPurposeBadge(selectedVisitor?.purpose)}</div></div>
                            <div><div className="detail-label">HOST</div><div style={{ color: '#fff' }}>{selectedVisitor?.host}</div></div>
                            <div><div className="detail-label">CHECK IN</div><div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#aaa' }}>{selectedVisitor?.checkIn}</div></div>
                        </div>
                        <button className="btn-cyber btn-outline" style={{ width: '100%', padding: '12px' }} onClick={() => setIsDetailsModalOpen(false)}>Close Window</button>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
                    background: toast.type === 'success' ? 'rgba(0, 230, 118, 0.2)' : toast.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 145, 0, 0.2)',
                    border: `1px solid ${toast.type === 'success' ? '#00E676' : toast.type === 'error' ? '#ef4444' : '#FF9100'}`,
                    backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px',
                    color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', animation: 'slideInRight 0.3s ease-out'
                }}>
                    {toast.type === 'success' ? <CheckCircle size={20} color="#00E676" /> : toast.type === 'error' ? <XCircle size={20} color="#ef4444" /> : <AlertTriangle size={20} color="#FF9100" />}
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

                .pulse-border { animation: pulseBorder 2s infinite; }
                @keyframes pulseBorder {
                    0% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); }
                    50% { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); }
                    100% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); }
                }

                .pulse-icon { animation: pulseIcon 2s infinite; }
                @keyframes pulseIcon {
                    0% { opacity: 0.5; transform: scale(0.9); }
                    50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px currentColor; }
                    100% { opacity: 0.5; transform: scale(0.9); }
                }

                @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

                .list-row:hover { background: rgba(255,255,255,0.05) !important; }

                .btn-action { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
                .btn-action:hover { background: rgba(255,255,255,0.15); transform: scale(1.05); }
                .btn-action.warning:hover { background: #FF9100; border-color: #FF9100; color: #fff; }
                .btn-action.danger:hover { background: #ef4444; border-color: #ef4444; color: #fff; }

                .btn-cyber { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; font-family: "JetBrains Mono", monospace; font-weight: bold; border-radius: 8px; transition: all 0.2s; border: none; }
                .btn-danger { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }
                .btn-danger:hover { background: #ef4444; color: #fff; box-shadow: 0 0 15px rgba(239,68,68,0.4); }
                
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); }

                .cyber-input-small { width: 100%; border: 1px solid rgba(255,255,255,0.15); padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem; font-family: "Inter", sans-serif; transition: all 0.3s; background: rgba(0,0,0,0.5); }
                .cyber-input-small:focus { outline: none; border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }

                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { width: 500px; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; }
            `}</style>
        </div>
    );
};

export default VisitorManagement;
