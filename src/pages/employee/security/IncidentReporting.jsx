import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    AlertTriangle, ShieldAlert, CheckCircle, Navigation, Clock, Search, ChevronDown, Download, AlertOctagon,
    MapPin, Eye, Edit2, CheckSquare, Plus, FileText, ArrowRight, User, Camera, Paperclip, X
} from 'lucide-react';

const IncidentReporting = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchIncidents).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [IncidentReporting]:", data);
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
    const currentUser = "K. Ramesh";
    const [incidents, setIncidents] = useState([
        { id: 'INC-0045', type: 'Suspicious Vehicle Loitering', zone: 'Level B2 Ramp', severity: 'Critical', status: 'In Progress', reporter: 'J. Smith', initials: 'JS', time: '14 mins ago', updates: [{ user: 'J. Smith', time: '14 mins ago', text: 'Vehicle MH-12-XY-9000 idling near VIP exit for 20 mins.' }, { user: 'Control Room', time: '12 mins ago', text: 'Assigned to K. Ramesh for investigation.' }] },
        { id: 'INC-0044', type: 'Medical Emergency', zone: 'Lobby', severity: 'High', status: 'Assigned', reporter: 'M. Patel', initials: 'MP', time: '22 mins ago', updates: [{ user: 'M. Patel', time: '22 mins ago', text: 'Visitor fainted near reception.' }] },
        { id: 'INC-0043', type: 'Lost Property', zone: 'Food Court', severity: 'Low', status: 'Resolved', reporter: 'K. Ramesh', initials: 'KR', time: '1 hr ago', updates: [{ user: 'K. Ramesh', time: '1 hr ago', text: 'Found lost wallet.' }, { user: 'K. Ramesh', time: '50 mins ago', text: 'Wallet returned to owner.' }] },
        { id: 'INC-0042', type: 'Unauthorized Access', zone: 'Level 4 IT', severity: 'Medium', status: 'Reported', reporter: 'A. Singh', initials: 'AS', time: '2 hrs ago', updates: [{ user: 'A. Singh', time: '2 hrs ago', text: 'Tailgating attempt at secure door.' }] },
        { id: 'INC-0041', type: 'Fire / Safety', zone: 'East Stairwell', severity: 'High', status: 'In Progress', reporter: 'K. Ramesh', initials: 'KR', time: '3 hrs ago', updates: [{ user: 'K. Ramesh', time: '3 hrs ago', text: 'Smoke detected.' }] },
        { id: 'INC-0040', type: 'Vehicle Incident', zone: 'Level B1', severity: 'Medium', status: 'Resolved', reporter: 'T. Lee', initials: 'TL', time: '4 hrs ago', updates: [{ user: 'T. Lee', time: '4 hrs ago', text: 'Fender bender.' }] },
    ]);

    const statChips = [
        { icon: <ShieldAlert size={18} />, label: 'Total Incidents', value: incidents.length, color: '#fff' },
        { icon: <AlertOctagon size={18} />, label: 'Critical', value: incidents.filter(i => i.severity === 'Critical' && i.status !== 'Resolved').length, color: '#ef4444' },
        { icon: <AlertTriangle size={18} />, label: 'High', value: incidents.filter(i => i.severity === 'High' && i.status !== 'Resolved').length, color: '#FF9100' },
        { icon: <AlertTriangle size={18} />, label: 'Medium', value: incidents.filter(i => i.severity === 'Medium' && i.status !== 'Resolved').length, color: '#FFC107' },
        { icon: <CheckCircle size={18} />, label: 'Resolved', value: incidents.filter(i => i.status === 'Resolved').length, color: '#00E676' },
        { icon: <FileText size={18} />, label: 'My Reports', value: incidents.filter(i => i.reporter === currentUser && i.status !== 'Resolved').length, color: '#2979FF' },
    ];

    const pipelineStages = ['Reported', 'Assigned', 'In Progress', 'Resolved'];
    const [activePipeline, setActivePipeline] = useState('All');
    
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const filters = ['All', 'Critical', 'High', 'Medium', 'Low', 'My Reports', 'Today', 'This Shift'];

    const filteredIncidents = incidents.filter(inc => {
        let matchesPipeline = activePipeline === 'All' || inc.status === activePipeline;
        let matchesFilter = true;
        
        if (['Critical', 'High', 'Medium', 'Low'].includes(activeFilter)) matchesFilter = inc.severity === activeFilter;
        else if (activeFilter === 'My Reports') matchesFilter = inc.reporter === currentUser;
        
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = inc.id.toLowerCase().includes(searchLower) || inc.type.toLowerCase().includes(searchLower) || inc.zone.toLowerCase().includes(searchLower);

        return matchesPipeline && matchesFilter && matchesSearch;
    });

    const getSeverityBadge = (severity) => {
        let color = '#00E676'; let bg = 'rgba(0,230,118,0.1)';
        if (severity === 'Critical') { color = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; }
        if (severity === 'High') { color = '#FF9100'; bg = 'rgba(255,145,0,0.1)'; }
        if (severity === 'Medium') { color = '#FFC107'; bg = 'rgba(255,193,7,0.1)'; }
        
        return <span style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '900', background: bg, color, display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}>
            {severity === 'Critical' && <div className="pulse-icon" style={{ width: '8px', height: '8px', borderRadius: '50%', background: color }}></div>}
            {severity.toUpperCase()}
        </span>;
    };

    const getStatusChip = (status) => {
        let color = '#888'; let bg = 'rgba(255,255,255,0.05)';
        if (status === 'Reported') { color = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; }
        if (status === 'Assigned') { color = '#FF9100'; bg = 'rgba(255,145,0,0.1)'; }
        if (status === 'In Progress') { color = '#2979FF'; bg = 'rgba(41,121,255,0.1)'; }
        if (status === 'Resolved') { color = '#00E676'; bg = 'rgba(0,230,118,0.05)'; }
        return <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', background: bg, color }}>{status}</span>;
    };

    // Modal States
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [isRaiseModalOpen, setIsRaiseModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isResolveModalOpen, setIsResolveModalOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // Form States
    const [newIncident, setNewIncident] = useState({ type: 'Suspicious Activity', severity: 'Medium', zone: 'Level G', desc: '', parties: '', plate: '', notify: false });
    const [updateText, setUpdateText] = useState('');
    const [nextStatus, setNextStatus] = useState('In Progress');
    const [resolveNotes, setResolveNotes] = useState('');
    const [resolveType, setResolveType] = useState('Handled on-site');
    const [quickRaiseData, setQuickRaiseData] = useState({ type: 'Suspicious Activity', severity: 'Medium', zone: 'Main Lobby' });

    // Actions
    const handleView = (inc) => { setSelectedIncident(inc); setIsDrawerOpen(true); };
    const handleUpdate = (inc) => { setSelectedIncident(inc); setNextStatus(inc.status); setIsUpdateModalOpen(true); };
    const handleResolve = (inc) => { setSelectedIncident(inc); setIsResolveModalOpen(true); };

    const confirmRaise = () => {
        if (!newIncident.desc) return showToast('Description is required', 'error');
        const inc = {
            id: `INC-00${Math.floor(Math.random() * 90) + 10}`,
            type: newIncident.type, zone: newIncident.zone, severity: newIncident.severity, status: 'Reported',
            reporter: currentUser, initials: currentUser.split(' ').map(n=>n[0]).join(''), time: 'Just now',
            updates: [{ user: currentUser, time: 'Just now', text: newIncident.desc }]
        };
        setIncidents([inc, ...incidents]);
        showToast(`Incident ${inc.id} Raised Successfully`, 'success');
        setIsRaiseModalOpen(false);
        setNewIncident({ type: 'Suspicious Activity', severity: 'Medium', zone: 'Level G', desc: '', parties: '', plate: '', notify: false });
    };

    const confirmQuickRaise = () => {
        const inc = {
            id: `INC-00${Math.floor(Math.random() * 90) + 10}`,
            type: quickRaiseData.type, zone: quickRaiseData.zone, severity: quickRaiseData.severity, status: 'Reported',
            reporter: currentUser, initials: currentUser.split(' ').map(n=>n[0]).join(''), time: 'Just now',
            updates: [{ user: currentUser, time: 'Just now', text: 'Quick raise submitted.' }]
        };
        setIncidents([inc, ...incidents]);
        showToast(`Quick Incident ${inc.id} Raised`, 'success');
    };

    const confirmUpdate = () => {
        if (!updateText) return showToast('Update note is required', 'error');
        setIncidents(incidents.map(inc => inc.id === selectedIncident?.id ? {
            ...inc, status: nextStatus, updates: [{ user: currentUser, time: 'Just now', text: updateText }, ...inc.updates]
        } : inc));
        showToast(`Incident ${selectedIncident?.id} Updated`, 'success');
        setIsUpdateModalOpen(false);
        setUpdateText('');
    };

    const confirmResolve = () => {
        if (!resolveNotes) return showToast('Resolution notes required', 'error');
        setIncidents(incidents.map(inc => inc.id === selectedIncident?.id ? {
            ...inc, status: 'Resolved', updates: [{ user: currentUser, time: 'Just now', text: `RESOLVED (${resolveType}): ${resolveNotes}` }, ...inc.updates]
        } : inc));
        showToast(`Incident ${selectedIncident?.id} Resolved`, 'success');
        setIsResolveModalOpen(false);
        setResolveNotes('');
        if (isDrawerOpen) setIsDrawerOpen(false);
    };

    const activeCritical = incidents.find(i => i.severity === 'Critical' && i.status !== 'Resolved') || incidents.find(i => i.severity === 'High' && i.status !== 'Resolved');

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
                    <div key={chip.label} className="glass-panel" style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px', border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`, flexShrink: 0, minWidth: '170px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${chip.color}22`, color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{chip.icon}</div>
                        <div><div style={{ fontSize: '0.7rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div><div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div></div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <ShieldAlert size={28} color="#ef4444" /> INCIDENT REPORTING
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => showToast('Exporting Incident Logs...', 'success')} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: 'transparent', color: '#888', border: '1px dashed rgba(255,255,255,0.2)' }}><Download size={18} /> EXPORT</button>
                    <button onClick={() => setIsRaiseModalOpen(true)} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: '#ef4444', color: '#fff' }}><AlertTriangle size={18} /> RAISE INCIDENT</button>
                </div>
            </div>

            {/* PIPELINE BAR */}
            <div className="glass-panel" style={{ borderRadius: '16px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
                {pipelineStages.map((stage, i) => {
                    let color = '#888'; let bg = 'transparent'; let border = 'rgba(255,255,255,0.1)';
                    if (activePipeline === stage) {
                        if (stage === 'Reported') { color = '#fff'; bg = '#ef4444'; border = '#ef4444'; }
                        if (stage === 'Assigned') { color = '#000'; bg = '#FF9100'; border = '#FF9100'; }
                        if (stage === 'In Progress') { color = '#fff'; bg = '#2979FF'; border = '#2979FF'; }
                        if (stage === 'Resolved') { color = '#000'; bg = '#00E676'; border = '#00E676'; }
                    }
                    const count = incidents.filter(inc => inc.status === stage).length;
                    
                    return (
                        <React.Fragment key={stage}>
                            <button className="btn-cyber" style={{ padding: '8px 20px', borderRadius: '24px', border: `1px solid ${border}`, background: bg, color: color, transition: 'all 0.2s', fontSize: '0.85rem' }} onClick={() => setActivePipeline(activePipeline === stage ? 'All' : stage)}>
                                {stage} ({count})
                            </button>
                            {i < pipelineStages.length - 1 && <ArrowRight size={16} color="#444" />}
                        </React.Fragment>
                    );
                })}
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION - TABLE */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '10px 16px', borderRadius: '12px', width: '400px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Search size={18} color="#888" />
                            <input placeholder="Search by ID, type, zone, description..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontSize: '0.9rem' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            {filters.map(f => (
                                <button key={f} onClick={() => { setActiveFilter(f); if (f === 'All') setActivePipeline('All'); }} style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', border: activeFilter === f ? '1px solid #2979FF' : '1px solid rgba(255,255,255,0.1)', background: activeFilter === f ? 'rgba(41, 121, 255, 0.2)' : 'transparent', color: activeFilter === f ? '#fff' : '#888', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'uppercase' }}>{f}</button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel" style={{ borderRadius: '16px', flex: 1, border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'auto' }}>
                            <table style={{ width: '100%', minWidth: '950px', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <thead style={{ position: 'sticky', top: 0, background: 'rgba(15,15,20,0.95)', zIndex: 10, backdropFilter: 'blur(10px)' }}>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        <th style={{ padding: '16px 24px', whiteSpace: 'nowrap' }}>INC ID</th>
                                        <th style={{ padding: '16px' }}>TYPE & ZONE</th>
                                        <th style={{ padding: '16px' }}>SEVERITY</th>
                                        <th style={{ padding: '16px' }}>STATUS</th>
                                        <th style={{ padding: '16px' }}>REPORTED BY</th>
                                        <th style={{ padding: '16px' }}>TIME</th>
                                        <th style={{ padding: '16px 24px 16px 16px', textAlign: 'right' }}>ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredIncidents.map((inc) => {
                                        let bColor = 'transparent'; let rowBg = 'transparent'; let cls = 'list-row';
                                        if (inc.status === 'Resolved') { bColor = '#00E676'; rowBg = 'rgba(0,0,0,0.3)'; }
                                        else if (inc.severity === 'Critical') { bColor = '#ef4444'; rowBg = 'rgba(239,68,68,0.05)'; cls += ' pulse-border'; }
                                        else if (inc.severity === 'High') bColor = '#FF9100';
                                        else if (inc.severity === 'Medium') bColor = '#FFC107';

                                        return (
                                            <tr key={inc.id} className={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: inc.status === 'Resolved' ? '#888' : '#fff', fontSize: '0.9rem', borderLeft: `4px solid ${bColor}`, background: rowBg }}>
                                                <td style={{ padding: '16px 24px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{inc.id}</td>
                                                <td style={{ padding: '16px' }}>
                                                    <div style={{ fontWeight: 'bold', color: inc.status === 'Resolved' ? '#888' : '#fff' }}>{inc.type}</div>
                                                    <div style={{ fontSize: '0.75rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> {inc.zone}</div>
                                                </td>
                                                <td style={{ padding: '16px' }}>{getSeverityBadge(inc.severity)}</td>
                                                <td style={{ padding: '16px' }}>{getStatusChip(inc.status)}</td>
                                                <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#fff' }}>{inc.initials}</div>
                                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{inc.reporter}</span>
                                                </td>
                                                <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: '#aaa', fontSize: '0.85rem' }}>{inc.time}</td>
                                                <td style={{ padding: '16px 24px 16px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                    <button className="btn-action" title="View Details" onClick={() => handleView(inc)}><Eye size={18}/></button>
                                                    {['Reported', 'Assigned'].includes(inc.status) && (
                                                        <>
                                                            <button className="btn-action" title="Update" onClick={() => handleUpdate(inc)}><Edit2 size={16}/></button>
                                                            <button className="btn-action" title="Add Note" onClick={() => handleUpdate(inc)}><FileText size={16}/></button>
                                                        </>
                                                    )}
                                                    {inc.status === 'In Progress' && (
                                                        <>
                                                            <button className="btn-action" title="Update" onClick={() => handleUpdate(inc)}><Edit2 size={16}/></button>
                                                            <button className="btn-action success" title="Resolve" onClick={() => handleResolve(inc)}><CheckCircle size={16}/></button>
                                                        </>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {filteredIncidents.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: '#888' }}>No incidents found.</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Active Incident Spotlight */}
                    {activeCritical ? (
                        <div className="glass-panel pulse-border" style={{ borderRadius: '16px', border: '1px solid #ef4444', background: 'linear-gradient(135deg, rgba(239,68,68,0.1) 0%, rgba(0,0,0,0.6) 100%)', padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: '#00E5FF', fontWeight: 'bold' }}>{activeCritical.id}</span>
                                {getSeverityBadge(activeCritical.severity)}
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>{activeCritical.type}</div>
                            <div style={{ fontSize: '0.9rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}><MapPin size={14}/> {activeCritical.zone}</div>
                            <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>Open for: {activeCritical.time.replace(' ago', '')}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold' }}>{activeCritical.initials}</div>
                                <span style={{ fontSize: '0.8rem', color: '#aaa' }}>{activeCritical.reporter}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button className="btn-cyber" style={{ flex: 1, padding: '8px', background: 'rgba(41,121,255,0.1)', color: '#2979FF', fontSize: '0.8rem' }} onClick={() => handleUpdate(activeCritical)}><Edit2 size={14}/> Update</button>
                                {activeCritical.status === 'In Progress' && <button className="btn-cyber" style={{ flex: 1, padding: '8px', background: 'rgba(0,230,118,0.1)', color: '#00E676', fontSize: '0.8rem' }} onClick={() => handleResolve(activeCritical)}><CheckCircle size={14}/> Mark Resolved</button>}
                            </div>
                        </div>
                    ) : (
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(0,230,118,0.3)', padding: '24px', textAlign: 'center' }}>
                            <CheckCircle size={40} color="#00E676" style={{ marginBottom: '16px' }} />
                            <div style={{ color: '#00E676', fontWeight: 'bold', letterSpacing: '1px' }}>NO CRITICAL INCIDENTS</div>
                        </div>
                    )}

                    {/* My Reports Card */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FileText size={16} color="#2979FF" /> MY REPORTS
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {incidents.filter(i => i.reporter === currentUser).slice(0, 3).map(inc => (
                                <div key={inc.id} style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', borderLeft: `3px solid ${inc.status === 'Resolved' ? '#00E676' : '#2979FF'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>{inc.id}</span>
                                        <span style={{ fontSize: '0.7rem', color: '#888' }}>{inc.time}</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>{inc.type}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        {getSeverityBadge(inc.severity)}
                                        {getStatusChip(inc.status)}
                                    </div>
                                </div>
                            ))}
                            {incidents.filter(i => i.reporter === currentUser).length === 0 && <div style={{ color: '#00E676', fontSize: '0.85rem', textAlign: 'center', padding: '16px', fontWeight: 'bold' }}>✅ No incidents reported this shift.</div>}
                        </div>
                        <div style={{ marginTop: '16px', textAlign: 'center' }}>
                            <button className="btn-cyber" onClick={() => { setActiveFilter('My Reports'); setActivePipeline('All'); }} style={{ background: 'transparent', color: '#888', fontSize: '0.8rem', width: '100%' }}>View All <ArrowRight size={14}/></button>
                        </div>
                    </div>

                    {/* Incident Type Breakdown */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>INCIDENT BREAKDOWN</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
                            {[
                                { label: 'Suspicious Activity', count: 8, max: 10 },
                                { label: 'Vehicle Incident', count: 6, max: 10 },
                                { label: 'Unauthorized Access', count: 4, max: 10 },
                                { label: 'Medical', count: 4, max: 10 },
                                { label: 'Lost Property', count: 3, max: 10 }
                            ].map(item => (
                                <div key={item.label}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.75rem', color: '#aaa' }}>
                                        <span>{item.label}</span>
                                        <span style={{ fontWeight: 'bold', color: '#fff' }}>{item.count}</span>
                                    </div>
                                    <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
                                        <div style={{ width: `${(item.count / item.max) * 100}%`, height: '100%', background: '#2979FF' }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Raise Card */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(239,68,68,0.2)', padding: '20px', background: 'rgba(239,68,68,0.02)' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#ef4444', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Plus size={16} /> QUICK RAISE
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <select className="cyber-input-small" style={{ background: '#111', padding: '8px 12px', fontSize: '0.85rem' }} value={quickRaiseData.type} onChange={e => setQuickRaiseData({...quickRaiseData, type: e.target.value})}>
                                <option>Suspicious Activity</option><option>Unauthorized Access</option><option>Vehicle Incident</option><option>Medical Emergency</option>
                            </select>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <select className="cyber-input-small" style={{ background: '#111', padding: '8px 12px', fontSize: '0.85rem' }} value={quickRaiseData.severity} onChange={e => setQuickRaiseData({...quickRaiseData, severity: e.target.value})}>
                                    <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
                                </select>
                                <select className="cyber-input-small" style={{ background: '#111', padding: '8px 12px', fontSize: '0.85rem' }} value={quickRaiseData.zone} onChange={e => setQuickRaiseData({...quickRaiseData, zone: e.target.value})}>
                                    <option>Level G</option><option>Main Lobby</option><option>Level B1</option><option>Level B2 Ramp</option><option>East Stairwell</option><option>Food Court</option><option>Level 4 IT</option>
                                </select>
                            </div>
                            <button className="btn-cyber" style={{ background: '#ef4444', color: '#fff', padding: '10px', fontSize: '0.9rem', marginTop: '4px' }} onClick={confirmQuickRaise}>🚨 Raise Now</button>
                        </div>
                    </div>

                </div>
            </div>

            {/* MODALS */}
            
            {/* Raise Incident Modal */}
            {isRaiseModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '600px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}><AlertTriangle size={20} /> RAISE INCIDENT</h3>
                            <button onClick={() => setIsRaiseModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                            <div>
                                <label className="detail-label">INCIDENT TYPE</label>
                                <select className="cyber-input-small" style={{ background: '#111' }} value={newIncident.type} onChange={e => setNewIncident({...newIncident, type: e.target.value})}>
                                    <option>Suspicious Activity</option><option>Unauthorized Access</option><option>Vehicle Incident</option><option>Medical Emergency</option><option>Fire / Safety</option><option>Lost Property</option><option>Assault / Fight</option><option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="detail-label">ZONE / LOCATION</label>
                                <select className="cyber-input-small" style={{ background: '#111' }} value={newIncident.zone} onChange={e => setNewIncident({...newIncident, zone: e.target.value})}>
                                    <option>Level G</option><option>Main Lobby</option><option>Level B1</option><option>Level B2 Ramp</option><option>East Stairwell</option><option>Food Court</option><option>Level 4 IT</option>
                                </select>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">SEVERITY</label>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    {['Critical', 'High', 'Medium', 'Low'].map(sev => {
                                        let tint = '';
                                        if (sev === 'Critical') tint = 'rgba(239,68,68,0.15)';
                                        if (sev === 'High') tint = 'rgba(255,145,0,0.15)';
                                        if (sev === 'Medium') tint = 'rgba(255,193,7,0.15)';
                                        if (sev === 'Low') tint = 'rgba(0,230,118,0.15)';

                                        let borderColor = 'rgba(255,255,255,0.1)';
                                        if (newIncident.severity === sev) {
                                            if (sev === 'Critical') borderColor = '#ef4444';
                                            if (sev === 'High') borderColor = '#FF9100';
                                            if (sev === 'Medium') borderColor = '#FFC107';
                                            if (sev === 'Low') borderColor = '#00E676';
                                        }

                                        return (
                                        <button key={sev} className="btn-cyber" style={{ flex: 1, padding: '8px', fontSize: '0.8rem', borderRadius: '20px', color: '#fff', border: newIncident.severity === sev ? '2px solid' : '1px solid', borderColor: borderColor, background: newIncident.severity === sev ? tint : `linear-gradient(0deg, ${tint}, transparent)` }} onClick={() => setNewIncident({...newIncident, severity: sev})}>{sev}</button>
                                    )})}
                                </div>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">DESCRIPTION (Min 20 chars)</label>
                                <textarea className="cyber-input-small custom-scroll" style={{ height: '80px', resize: 'none' }} placeholder="Provide detailed observation..." value={newIncident.desc} onChange={e => setNewIncident({...newIncident, desc: e.target.value})} />
                            </div>
                            <div><label className="detail-label">INVOLVED PARTIES (Optional)</label><input className="cyber-input-small" placeholder="Names/IDs" value={newIncident.parties} onChange={e => setNewIncident({...newIncident, parties: e.target.value})} /></div>
                            <div><label className="detail-label">VEHICLE PLATE (Optional)</label><input className="cyber-input-small" placeholder="MH-XX..." value={newIncident.plate} onChange={e => setNewIncident({...newIncident, plate: e.target.value})} /></div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <div onClick={() => showToast('Opening File Browser...', 'success')} style={{ height: '80px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', gap: '8px', cursor: 'pointer' }}><Paperclip size={20} /> Drag & Drop Photos</div>
                            </div>
                            <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                <input type="checkbox" checked={newIncident.notify || ['Critical', 'High'].includes(newIncident.severity)} onChange={e => setNewIncident({...newIncident, notify: e.target.checked})} style={{ width: '18px', height: '18px', accentColor: '#ef4444' }} />
                                <span style={{ fontSize: '0.85rem' }}>Notify Duty Manager immediately (Default for Critical/High)</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsRaiseModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#ef4444', color: '#fff' }} onClick={confirmRaise}>🚨 Submit Incident</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Update Incident Modal */}
            {isUpdateModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}><Edit2 size={20} /> UPDATE INCIDENT</h3>
                            <button onClick={() => setIsUpdateModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px', marginBottom: '20px', alignItems: 'center' }}>
                            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#00E5FF', fontWeight: 'bold' }}>{selectedIncident?.id}</span>
                            {getStatusChip(selectedIncident?.status)}
                        </div>
                        <label className="detail-label">UPDATE STATUS TO:</label>
                        <select className="cyber-input-small" style={{ background: '#111', marginBottom: '16px' }} value={nextStatus} onChange={e => setNextStatus(e.target.value)}>
                            {pipelineStages.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <label className="detail-label">UPDATE NOTES</label>
                        <textarea className="cyber-input-small custom-scroll" style={{ height: '100px', resize: 'none', marginBottom: '16px' }} placeholder="Add update or new information..." value={updateText} onChange={e => setUpdateText(e.target.value)} />
                        <div onClick={() => showToast('Opening Camera/File Browser...', 'success')} style={{ height: '60px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', gap: '8px', cursor: 'pointer', marginBottom: '24px' }}><Camera size={18} /> Attach Photo (Optional)</div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsUpdateModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff' }} onClick={confirmUpdate}>Submit Update</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Mark Resolved Modal */}
            {isResolveModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#00E676', display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle size={20} /> MARK RESOLVED</h3>
                            <button onClick={() => setIsResolveModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ background: 'rgba(0,230,118,0.1)', padding: '16px', borderRadius: '8px', marginBottom: '20px', borderLeft: '3px solid #00E676' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#00E5FF', fontWeight: 'bold' }}>{selectedIncident?.id}</div>
                            <div style={{ fontWeight: 'bold' }}>{selectedIncident?.type}</div>
                            <div style={{ fontSize: '0.8rem', color: '#aaa' }}><MapPin size={12}/> {selectedIncident?.zone}</div>
                        </div>
                        <label className="detail-label">RESOLUTION TYPE</label>
                        <select className="cyber-input-small" style={{ background: '#111', marginBottom: '16px' }} value={resolveType} onChange={e => setResolveType(e.target.value)}>
                            <option>Handled on-site</option><option>Handed to Manager</option><option>False alarm</option><option>Referred to external</option>
                        </select>
                        <label className="detail-label">RESOLUTION NOTES (Required)</label>
                        <textarea className="cyber-input-small custom-scroll" style={{ height: '100px', resize: 'none', marginBottom: '24px' }} placeholder="How was this resolved?..." value={resolveNotes} onChange={e => setResolveNotes(e.target.value)} />
                        
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsResolveModalOpen(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000' }} onClick={confirmResolve}>✅ Mark as Resolved</button>
                        </div>
                    </div>
                </div>
            )}

            {/* View Drawer */}
            {isDrawerOpen && selectedIncident && (
                <>
                    <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}></div>
                    <div className="drawer-content custom-scroll">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: '#00E5FF', fontWeight: '900' }}>{selectedIncident.id}</div>
                            <button onClick={() => setIsDrawerOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedIncident.type}</div>
                            {getSeverityBadge(selectedIncident.severity)}
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}><MapPin size={16}/> {selectedIncident.zone}</div>
                        
                        <div style={{ display: 'flex', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '32px' }}>
                            <div><div className="detail-label">STATUS</div>{getStatusChip(selectedIncident.status)}</div>
                            <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div><div className="detail-label">REPORTED BY</div><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><User size={14}/> {selectedIncident.reporter}</div></div>
                        </div>

                        <h4 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#888', letterSpacing: '1px' }}>TIMELINE</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', paddingLeft: '16px', borderLeft: '2px solid rgba(255,255,255,0.1)', marginBottom: '32px' }}>
                            {selectedIncident.updates.map((upd, i) => (
                                <div key={i} style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: i === 0 ? '#2979FF' : '#555', border: '2px solid #111' }}></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{upd.user}</span>
                                        <span style={{ fontSize: '0.75rem', color: '#888' }}>{upd.time}</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.4' }}>{upd.text}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                            {selectedIncident.status !== 'Resolved' && <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => { setIsDrawerOpen(false); handleUpdate(selectedIncident); }}><Edit2 size={16}/> Add Update</button>}
                            {selectedIncident.status === 'In Progress' && <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000' }} onClick={() => { setIsDrawerOpen(false); handleResolve(selectedIncident); }}><CheckCircle size={16}/> Resolve</button>}
                        </div>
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
                    {toast.type === 'success' ? <CheckCircle size={20} color="#00E676" /> : <AlertTriangle size={20} color="#ef4444" />}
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
                    0% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                    50% { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); box-shadow: 0 0 20px rgba(239,68,68,0.2); }
                    100% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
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
                .btn-action.success:hover { background: #00E676; border-color: #00E676; color: #000; }

                .btn-cyber { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; font-family: "JetBrains Mono", monospace; font-weight: bold; border-radius: 8px; transition: all 0.2s; border: none; }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); }

                .cyber-input-small { width: 100%; border: 1px solid rgba(255,255,255,0.15); padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem; font-family: "Inter", sans-serif; transition: all 0.3s; background: rgba(0,0,0,0.5); outline: none; }
                .cyber-input-small:focus { border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }

                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { width: 500px; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; }
                
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 2000; animation: fadeIn 0.3s ease-out; }
                .drawer-content { position: fixed; top: 0; right: 0; bottom: 0; width: 450px; background: rgba(15,15,20,0.95); border-left: 1px solid rgba(255,255,255,0.1); z-index: 2001; padding: 32px; box-shadow: -10px 0 30px rgba(0,0,0,0.5); animation: slideInRight 0.3s ease-out; display: flex; flex-direction: column; }
            `}</style>
        </div>
    );
};

export default IncidentReporting;
