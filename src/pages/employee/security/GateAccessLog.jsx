import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    ClipboardList, CheckCircle, XCircle, Flag, Car, Users, 
    Download, Calendar, Search, ChevronDown, ChevronLeft, ChevronRight,
    Navigation, ShieldAlert, AlertTriangle, Eye, Link, FileText, X, Camera
} from 'lucide-react';

const GateAccessLog = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchGateLogs).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [GateAccessLog]:", data);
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
    const [logs, setLogs] = useState([
        { id: 'GAL-1247', type: 'Vehicle', identity: 'MH12 AB 1234', gate: 'GT-01', direction: 'Entry', authStatus: 'Authorized', time: '02:02:11 PM' },
        { id: 'GAL-1246', type: 'Person', identity: 'Rahul Sharma', gate: 'GT-02', direction: 'Exit', authStatus: 'Authorized', time: '02:01:45 PM' },
        { id: 'GAL-1245', type: 'Vehicle', identity: 'DL4C AA 0000', gate: 'GT-01', direction: 'Entry', authStatus: 'Denied', time: '01:59:10 PM' },
        { id: 'GAL-1244', type: 'Person', identity: 'Unknown', gate: 'GT-03', direction: 'Entry', authStatus: 'Flagged', time: '01:58:22 PM' },
        { id: 'GAL-1243', type: 'Vehicle', identity: 'KA01 XY 9876', gate: 'GT-01', direction: 'Entry', authStatus: 'Manual Override', time: '01:55:01 PM' },
        { id: 'GAL-1242', type: 'Vehicle', identity: 'GJ05 BB 1122', gate: 'GT-02', direction: 'Exit', authStatus: 'Authorized', time: '01:50:11 PM' },
        { id: 'GAL-1241', type: 'Person', identity: 'Amit Patel', gate: 'GT-01', direction: 'Entry', authStatus: 'Authorized', time: '01:48:30 PM' },
        { id: 'GAL-1240', type: 'Vehicle', identity: 'TN09 CZ 4455', gate: 'GT-01', direction: 'Entry', authStatus: 'Flagged', time: '01:45:15 PM' },
        { id: 'GAL-1239', type: 'Vehicle', identity: 'MH02 EE 7777', gate: 'GT-01', direction: 'Entry', authStatus: 'Authorized', time: '01:40:05 PM' },
        { id: 'GAL-1238', type: 'Person', identity: 'Sneha Rao', gate: 'GT-03', direction: 'Exit', authStatus: 'Denied', time: '01:35:50 PM' },
    ]);

    const statChips = [
        { icon: <ClipboardList size={18} />, label: 'Total Logs', value: '1,247', color: '#fff' },
        { icon: <CheckCircle size={18} />, label: 'Authorized', value: '1,089', color: '#00E676' },
        { icon: <XCircle size={18} />, label: 'Denied', value: '98', color: '#ef4444' },
        { icon: <Flag size={18} />, label: 'Flagged', value: '23', color: '#FF9100' },
        { icon: <Car size={18} />, label: 'Vehicles', value: '891', color: '#2979FF' },
        { icon: <Users size={18} />, label: 'People', value: '356', color: '#9C27B0' },
    ];

    const flaggedEntries = logs.filter(l => l.authStatus === 'Flagged').slice(0, 5);

    const [activeFilter, setActiveFilter] = useState('All');
    const filters = ['All', 'Vehicle', 'Person', 'Authorized', 'Denied', 'Flagged', 'Today', 'This Shift'];

    const [searchQuery, setSearchQuery] = useState('');
    const [quickFlagInput, setQuickFlagInput] = useState('');
    const [selectedLog, setSelectedLog] = useState(null);

    const filteredLogs = logs.filter(log => {
        let matchesFilter = true;
        if (activeFilter === 'Vehicle' || activeFilter === 'Person') {
            matchesFilter = log.type === activeFilter;
        } else if (activeFilter !== 'All' && activeFilter !== 'Today' && activeFilter !== 'This Shift') {
            matchesFilter = log.authStatus === activeFilter;
        }

        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = 
            log.id.toLowerCase().includes(searchLower) || 
            log.identity.toLowerCase().includes(searchLower) ||
            log.gate.toLowerCase().includes(searchLower);

        return matchesFilter && matchesSearch;
    });

    // States for Modals/Drawers
    const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
    const [linkIncId, setLinkIncId] = useState('');
    const [logToLink, setLogToLink] = useState(null);

    const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
    const [noteContent, setNoteContent] = useState('');

    const handleFlagRow = (id, e) => {
        if (e) e.stopPropagation();
        setLogs(logs.map(l => l.id === id ? { ...l, authStatus: 'Flagged' } : l));
        showToast(`${id} flagged successfully`, 'warning');
    };

    const handleUnflagRow = (id, e) => {
        if (e) e.stopPropagation();
        setLogs(logs.map(l => l.id === id ? { ...l, authStatus: 'Authorized' } : l));
        showToast(`${id} unflagged`, 'success');
    };

    const handleQuickFlag = () => {
        if (!quickFlagInput) return;
        showToast(`Added ${quickFlagInput} to Watchlist`, 'warning');
        setQuickFlagInput('');
    };

    const handleManualDeny = () => {
        if (!quickFlagInput) return;
        showToast(`Manually Denied access for ${quickFlagInput}`, 'error');
        setQuickFlagInput('');
    };

    const exportLogs = () => {
        showToast('Exporting Gate Access Logs as CSV...', 'success');
        setTimeout(() => showToast('Gate_Access_Log_2026-05-23.csv downloaded', 'success'), 1500);
    };

    const openLinkModal = (log, e) => {
        if (e) e.stopPropagation();
        setLogToLink(log);
        setIsLinkModalOpen(true);
    };

    const submitLink = () => {
        showToast(`Linked ${logToLink?.id} to Incident ${linkIncId}`, 'success');
        setIsLinkModalOpen(false);
        setLinkIncId('');
    };

    const submitNote = () => {
        showToast(`Note attached to ${selectedLog?.id}`, 'success');
        setIsNoteModalOpen(false);
        setNoteContent('');
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ 
            display: 'flex', flexDirection: 'column', gap: '24px', 
            height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' 
        }}>
            
            {/* TOP BAR: HUD METRICS */}
            <div className="glass-panel" style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '16px 24px', borderRadius: '16px', flexShrink: 0,
                borderTop: '2px solid rgba(41,121,255,0.5)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ 
                            width: '12px', height: '12px', borderRadius: '50%', 
                            background: '#00E676', boxShadow: systemPulse ? '0 0 15px #00E676' : '0 0 5px #00E676',
                            transition: 'all 0.5s ease'
                        }}></div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM STATUS</div>
                            <div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>ALL CLEAR / SECURE</div>
                        </div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ACTIVE PATROLS</div>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Navigation size={16}/> 3 Guards Active
                        </div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ZONE B1 CAP</div>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#FF3D00', textShadow: '0 0 10px rgba(255,61,0,0.5)' }}>
                            B1: 98% (Diverting)
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                        ON DUTY: SECURITY
                    </div>
                    <div style={{ 
                        fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', 
                        color: '#2979FF', textShadow: '0 0 20px rgba(41,121,255,0.4)', letterSpacing: '2px'
                    }}>
                        {currentTime}
                    </div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className="glass-panel" style={{ 
                        padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px', 
                        border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`,
                        flexShrink: 0, minWidth: '180px'
                    }}>
                        <div style={{ 
                            width: '40px', height: '40px', borderRadius: '10px', background: `${chip.color}22`, 
                            color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' 
                        }}>
                            {chip.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div>
                            <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER ROW */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <ClipboardList size={28} color="#2979FF" /> GATE ACCESS LOG
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '8px 16px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <Calendar size={16} color="#888" />
                        <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 'bold' }}>May 23, 2026 - May 24, 2026</span>
                        <ChevronDown size={14} color="#888" />
                    </div>
                    <button onClick={exportLogs} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: 'transparent', color: '#888', border: '1px dashed rgba(255,255,255,0.2)' }}>
                        <Download size={18} /> EXPORT LOG
                    </button>
                </div>
            </div>

            {/* FILTER CHIPS ROW */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', flexShrink: 0 }}>
                {filters.map(f => (
                    <button 
                        key={f} onClick={() => setActiveFilter(f)}
                        style={{
                            padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold',
                            border: activeFilter === f ? '1px solid #2979FF' : '1px solid rgba(255,255,255,0.1)',
                            background: activeFilter === f ? 'rgba(41, 121, 255, 0.2)' : 'transparent',
                            color: activeFilter === f ? '#fff' : '#888',
                            cursor: 'pointer', transition: 'all 0.2s', textTransform: 'uppercase', letterSpacing: '1px'
                        }}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION - TABLE (3/4) */}
                <div className="glass-panel" style={{ borderRadius: '16px', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    
                    {/* Search & Sort */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.3)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '10px 16px', borderRadius: '12px', width: '400px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Search size={18} color="#888" />
                            <input 
                                placeholder="Search by plate, name, gate, ID..." 
                                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                                style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontSize: '0.9rem' }}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>
                            SORT BY: TIME <ChevronDown size={14}/>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'auto' }}>
                        <table style={{ width: '100%', minWidth: '950px', textAlign: 'left', borderCollapse: 'collapse' }}>
                            <thead style={{ position: 'sticky', top: 0, background: 'rgba(15,15,20,0.95)', zIndex: 10, backdropFilter: 'blur(10px)' }}>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    <th style={{ padding: '16px 24px', whiteSpace: 'nowrap' }}>LOG ID</th>
                                    <th style={{ padding: '16px' }}>TYPE</th>
                                    <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>IDENTITY</th>
                                    <th style={{ padding: '16px' }}>GATE</th>
                                    <th style={{ padding: '16px' }}>DIRECTION</th>
                                    <th style={{ padding: '16px' }}>AUTH STATUS</th>
                                    <th style={{ padding: '16px' }}>TIME</th>
                                    <th style={{ padding: '16px 32px 16px 16px', textAlign: 'right' }}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredLogs.map((log) => {
                                    const isDenied = log.authStatus === 'Denied';
                                    const isFlagged = log.authStatus === 'Flagged';
                                    const isOverride = log.authStatus === 'Manual Override';
                                    const isAuth = log.authStatus === 'Authorized';

                                    let borderColor = 'transparent';
                                    if (isDenied) borderColor = '#ef4444';
                                    if (isFlagged) borderColor = '#FF9100';
                                    if (isOverride) borderColor = '#f97316';

                                    return (
                                        <tr key={log.id} className={`list-row ${isFlagged ? 'pulse-border' : ''}`} style={{ 
                                            borderBottom: '1px solid rgba(255,255,255,0.02)', color: '#fff', fontSize: '0.9rem',
                                            borderLeft: `4px solid ${borderColor}`,
                                            background: isFlagged ? 'rgba(255,145,0,0.05)' : isDenied ? 'rgba(239,68,68,0.05)' : 'transparent'
                                        }}>
                                            <td style={{ padding: '16px 24px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{log.id}</td>
                                            <td style={{ padding: '16px' }}>
                                                <span style={{ 
                                                    padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content',
                                                    background: log.type === 'Vehicle' ? 'rgba(41,121,255,0.1)' : 'rgba(156,39,176,0.1)',
                                                    color: log.type === 'Vehicle' ? '#2979FF' : '#E040FB'
                                                }}>
                                                    {log.type === 'Vehicle' ? <Car size={12}/> : <Users size={12}/>} {log.type}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px', fontWeight: '900', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{log.identity}</td>
                                            <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: '#aaa' }}>{log.gate}</td>
                                            <td style={{ padding: '16px', fontWeight: 'bold', color: log.direction === 'Entry' ? '#00E676' : '#FF9100' }}>
                                                {log.direction === 'Entry' ? <span style={{ fontSize: '0.9rem' }}><strong style={{ fontSize: '1.2rem', verticalAlign: 'sub' }}>↑</strong> ENTRY</span> : <span style={{ fontSize: '0.9rem' }}><strong style={{ fontSize: '1.2rem', verticalAlign: 'sub' }}>↓</strong> EXIT</span>}
                                            </td>
                                            <td style={{ padding: '16px' }}>
                                                <span style={{ 
                                                    padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold',
                                                    background: isAuth ? 'rgba(0,230,118,0.1)' : isDenied ? 'rgba(239,68,68,0.1)' : isFlagged ? 'rgba(255,145,0,0.1)' : 'rgba(249,115,22,0.1)',
                                                    color: isAuth ? '#00E676' : isDenied ? '#ef4444' : isFlagged ? '#FF9100' : '#f97316',
                                                    display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content'
                                                }}>
                                                    {isAuth && <CheckCircle size={12}/>}
                                                    {isDenied && <XCircle size={12}/>}
                                                    {isFlagged && <Flag size={12} className={isFlagged ? 'pulse-icon' : ''}/>}
                                                    {isOverride && <AlertTriangle size={12}/>}
                                                    {log.authStatus.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: '#888', fontSize: '0.85rem' }}>{log.time}</td>
                                            <td style={{ padding: '16px 32px 16px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                <button onClick={() => setSelectedLog(log)} className="btn-action" title="View Details"><Eye size={18}/></button>
                                                {isFlagged ? (
                                                    <button onClick={(e) => handleUnflagRow(log.id, e)} className="btn-action" title="Unflag" style={{ color: '#FF9100', borderColor: '#FF9100' }}><Flag size={18} fill="#FF9100" /></button>
                                                ) : (
                                                    <button onClick={(e) => handleFlagRow(log.id, e)} className="btn-action warning" title="Flag"><Flag size={18}/></button>
                                                )}
                                                <button className="btn-action primary" title="Link Incident" onClick={(e) => openLinkModal(log, e)}><Link size={18}/></button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold' }}>Showing 1-10 of 1,247 entries</span>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <button className="btn-page"><ChevronLeft size={16} /> Prev</button>
                            <button className="btn-page active">1</button>
                            <button className="btn-page">2</button>
                            <button className="btn-page">3</button>
                            <span style={{ color: '#888', margin: '0 4px' }}>...</span>
                            <button className="btn-page">125</button>
                            <button className="btn-page">Next <ChevronRight size={16} /></button>
                        </div>
                    </div>
                </div>

                {/* RIGHT SECTION (1/4) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Access Stats Chart */}
                    <div className="glass-panel" style={{ borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ margin: '0 0 24px 0', fontSize: '0.9rem', fontWeight: '900', letterSpacing: '1px', alignSelf: 'flex-start' }}>ACCESS STATS</h3>
                        
                        {/* Simulated Donut Chart */}
                        <div style={{ position: 'relative', width: '140px', height: '140px', borderRadius: '50%', background: 'conic-gradient(#00E676 0% 87%, #ef4444 87% 95%, #FF9100 95% 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '110px', height: '110px', borderRadius: '50%', background: '#111218', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff' }}>1,247</div>
                                <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '1px' }}>TOTAL</div>
                            </div>
                        </div>

                        <div style={{ width: '100%', marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00E676' }}></div> Authorized</span> <strong>1,089</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div> Denied</span> <strong>98</strong></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}><span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FF9100' }}></div> Flagged</span> <strong>23</strong></div>
                        </div>
                    </div>

                    {/* Gate Load Card */}
                    <div className="glass-panel" style={{ borderRadius: '16px', padding: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ margin: '0 0 20px 0', fontSize: '0.9rem', fontWeight: '900', letterSpacing: '1px' }}>GATE LOAD</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '6px' }}><span>GT-01 North Entry</span> <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>423</span></div>
                                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ width: '85%', height: '100%', background: '#2979FF' }}></div></div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '6px' }}><span>GT-02 South VIP</span> <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>187</span></div>
                                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ width: '40%', height: '100%', background: '#2979FF' }}></div></div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '6px' }}><span>GT-03 Service</span> <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>94</span></div>
                                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}><div style={{ width: '20%', height: '100%', background: '#2979FF' }}></div></div>
                            </div>
                        </div>
                    </div>

                    {/* Flagged Entries Card */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255, 145, 0, 0.2)' }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255, 145, 0, 0.2)', background: 'linear-gradient(90deg, rgba(255,145,0,0.1) 0%, transparent 100%)' }}>
                            <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '900', color: '#FF9100', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
                                <Flag size={16} /> RECENT FLAGGED ENTRIES
                            </h3>
                        </div>
                        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {flaggedEntries.map(flag => (
                                <div key={flag.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', borderLeft: '3px solid #FF9100' }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold', marginBottom: '4px' }}>{flag.id}</div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{flag.identity}</div>
                                    </div>
                                    <button onClick={() => setSelectedLog(flag)} className="btn-cyber btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>REVIEW</button>
                                </div>
                            ))}
                            {flaggedEntries.length === 0 && <div style={{ color: '#888', fontSize: '0.85rem', textAlign: 'center', padding: '16px' }}>No flagged entries today.</div>}
                        </div>
                        <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                            <button onClick={() => setActiveFilter('Flagged')} style={{ background: 'none', border: 'none', color: '#2979FF', fontSize: '0.8rem', fontWeight: 'bold', textDecoration: 'none', cursor: 'pointer' }}>View All Flagged →</button>
                        </div>
                    </div>

                    {/* Quick Flag Card */}
                    <div className="glass-panel" style={{ borderRadius: '16px', padding: '24px', border: '1px solid rgba(239, 68, 68, 0.2)', background: 'linear-gradient(180deg, rgba(239,68,68,0.05) 0%, transparent 100%)' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444' }}>
                            <ShieldAlert size={16} /> QUICK ACTIONS
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <input 
                                placeholder="Enter Plate or Name..." 
                                value={quickFlagInput} onChange={e => setQuickFlagInput(e.target.value)}
                                className="cyber-input-small" style={{ background: 'rgba(0,0,0,0.5)' }}
                            />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <button onClick={handleQuickFlag} className="btn-cyber btn-danger" style={{ width: '100%', padding: '14px', fontSize: '0.9rem' }}><Flag size={16}/> WATCHLIST</button>
                                <button onClick={handleManualDeny} className="btn-cyber btn-warning" style={{ width: '100%', padding: '14px', fontSize: '0.9rem' }}><XCircle size={16}/> DENY</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* DETAIL DRAWER */}
            {selectedLog && (
                <div style={{
                    position: 'fixed', top: '80px', right: 0, bottom: 0, width: '450px',
                    background: 'rgba(15, 15, 20, 0.95)', borderLeft: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '-10px 0 30px rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)',
                    zIndex: 1000, display: 'flex', flexDirection: 'column',
                    animation: 'slideInRight 0.3s ease-out'
                }}>
                    <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(0, 229, 255, 0.1)', color: '#00E5FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {selectedLog.type === 'Vehicle' ? <Car size={20}/> : <Users size={20}/>}
                            </div>
                            <div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', letterSpacing: '1px' }}>{selectedLog.id}</div>
                                <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>{selectedLog.time} · May 23, 2026</div>
                            </div>
                        </div>
                        <button onClick={() => setSelectedLog(null)} className="btn-action"><X size={20}/></button>
                    </div>
                    
                    <div className="custom-scroll" style={{ padding: '24px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {/* Status Alert */}
                        <div style={{ 
                            padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px',
                            background: selectedLog.authStatus === 'Authorized' ? 'rgba(0,230,118,0.1)' : selectedLog.authStatus === 'Denied' ? 'rgba(239,68,68,0.1)' : selectedLog.authStatus === 'Flagged' ? 'rgba(255,145,0,0.1)' : 'rgba(249,115,22,0.1)',
                            border: `1px solid ${selectedLog.authStatus === 'Authorized' ? '#00E676' : selectedLog.authStatus === 'Denied' ? '#ef4444' : selectedLog.authStatus === 'Flagged' ? '#FF9100' : '#f97316'}`
                        }}>
                            {selectedLog.authStatus === 'Authorized' && <CheckCircle size={24} color="#00E676"/>}
                            {selectedLog.authStatus === 'Denied' && <XCircle size={24} color="#ef4444"/>}
                            {selectedLog.authStatus === 'Flagged' && <Flag size={24} color="#FF9100"/>}
                            {selectedLog.authStatus === 'Manual Override' && <AlertTriangle size={24} color="#f97316"/>}
                            <div>
                                <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Current Status</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: '900', color: '#fff' }}>{selectedLog.authStatus}</div>
                            </div>
                        </div>

                        {/* Image Placeholder */}
                        <div style={{ height: '200px', borderRadius: '12px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', color: '#555' }}>
                            <Camera size={48} />
                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px' }}>{selectedLog.type === 'Vehicle' ? 'ANPR CAPTURE' : 'FACE MATCH CAPTURE'}</div>
                        </div>

                        {/* Details Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="detail-box">
                                <div className="detail-label">IDENTITY</div>
                                <div className="detail-value">{selectedLog.identity}</div>
                            </div>
                            <div className="detail-box">
                                <div className="detail-label">GATE</div>
                                <div className="detail-value">{selectedLog.gate}</div>
                            </div>
                            <div className="detail-box">
                                <div className="detail-label">DIRECTION</div>
                                <div className="detail-value">{selectedLog.direction}</div>
                            </div>
                            <div className="detail-box">
                                <div className="detail-label">METHOD</div>
                                <div className="detail-value">{selectedLog.type === 'Vehicle' ? 'ANPR Automatic' : 'ID Scan'}</div>
                            </div>
                            <div className="detail-box" style={{ gridColumn: 'span 2' }}>
                                <div className="detail-label">GUARD ON DUTY</div>
                                <div className="detail-value">G. Miller (Shield-4A)</div>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <button className="btn-cyber btn-outline-warning" onClick={() => { handleFlagRow(selectedLog.id); setSelectedLog({...selectedLog, authStatus: 'Flagged'}); }} style={{ padding: '12px' }}>
                            <Flag size={16}/> FLAG THIS ENTRY
                        </button>
                        <button className="btn-cyber btn-outline" onClick={() => openLinkModal(selectedLog)} style={{ padding: '12px' }}>
                            <Link size={16}/> LINK TO INCIDENT
                        </button>
                        <button className="btn-cyber btn-outline" onClick={() => setIsNoteModalOpen(true)} style={{ padding: '12px' }}>
                            <FileText size={16}/> ADD NOTE
                        </button>
                    </div>
                </div>
            )}

            {/* LINK INCIDENT MODAL */}
            {isLinkModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Link size={20} /> LINK TO INCIDENT
                            </h3>
                            <button onClick={() => setIsLinkModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '16px' }}>
                            Select an incident to link log <strong>{logToLink?.id}</strong>.
                        </div>
                        <input 
                            autoFocus placeholder="Incident ID (e.g. INC-0042)" 
                            value={linkIncId} onChange={(e) => setLinkIncId(e.target.value)}
                            className="cyber-input-small" style={{ marginBottom: '16px', background: 'rgba(0,0,0,0.5)' }}
                        />
                        <button onClick={submitLink} className="btn-cyber" style={{ width: '100%', padding: '16px', fontSize: '1rem', background: '#2979FF', color: '#fff' }}>
                            CONFIRM LINK
                        </button>
                    </div>
                </div>
            )}

            {/* ADD NOTE MODAL */}
            {isNoteModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <FileText size={20} /> ADD NOTE TO LOG
                            </h3>
                            <button onClick={() => setIsNoteModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <textarea 
                            autoFocus placeholder="Type your note here..." 
                            value={noteContent} onChange={(e) => setNoteContent(e.target.value)}
                            className="cyber-input-small custom-scroll" style={{ height: '120px', resize: 'none', marginBottom: '16px', background: 'rgba(0,0,0,0.5)' }}
                        />
                        <button onClick={submitNote} className="btn-cyber" style={{ width: '100%', padding: '16px', fontSize: '1rem', background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
                            SAVE NOTE
                        </button>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
                    background: toast.type === 'success' ? 'rgba(0, 230, 118, 0.2)' : toast.type === 'warning' ? 'rgba(255, 145, 0, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    border: `1px solid ${toast.type === 'success' ? '#00E676' : toast.type === 'warning' ? '#FF9100' : '#ef4444'}`,
                    backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px',
                    color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', animation: 'slideInRight 0.3s ease-out'
                }}>
                    <CheckCircle size={20} color={toast.type === 'success' ? '#00E676' : toast.type === 'warning' ? '#FF9100' : '#ef4444'} />
                    {toast.message}
                </div>
            )}

            <style>{`
                .glass-panel {
                    background: rgba(15, 15, 20, 0.7);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                }
                
                .custom-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }

                .fade-in { animation: fadeIn 0.4s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                
                @keyframes slideInRight { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }

                .pulse-icon { animation: pulseOpacity 2s infinite alternate; }
                @keyframes pulseOpacity { from { opacity: 0.4; } to { opacity: 1; } }

                .pulse-border { animation: pulseBorder 2s infinite alternate; }
                @keyframes pulseBorder { 
                    0%, 100% { border-color: #FF9100; background: rgba(255, 145, 0, 0.05); } 
                    50% { border-color: rgba(255, 145, 0, 0.3); background: transparent; } 
                }

                .btn-cyber {
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                    border-radius: 8px; font-weight: 900; letter-spacing: 1px;
                    cursor: pointer; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    text-transform: uppercase; outline: none; border: none;
                }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1) !important; border-color: rgba(255,255,255,0.4) !important; }
                .btn-danger { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.4); color: #ef4444; }
                .btn-danger:hover { background: rgba(239, 68, 68, 0.2); box-shadow: 0 0 20px rgba(239, 68, 68, 0.2); transform: translateY(-2px); }
                .btn-warning { background: rgba(255, 145, 0, 0.1); border: 1px solid rgba(255, 145, 0, 0.4); color: #FF9100; }
                .btn-warning:hover { background: rgba(255, 145, 0, 0.2); box-shadow: 0 0 20px rgba(255, 145, 0, 0.2); transform: translateY(-2px); }
                .btn-outline-warning { background: transparent; border: 1px solid rgba(255, 145, 0, 0.3); color: #FF9100; }
                .btn-outline-warning:hover { background: rgba(255, 145, 0, 0.15); border-color: #FF9100; }

                .list-row:hover { background: rgba(255,255,255,0.05) !important; }

                .btn-action {
                    width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
                    color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;
                }
                .btn-action:hover { background: rgba(255,255,255,0.15); transform: scale(1.05); }
                .btn-action.warning:hover { background: #FF9100; border-color: #FF9100; color: #fff; }
                .btn-action.primary:hover { background: #2979FF; border-color: #2979FF; color: #fff; }

                .btn-page {
                    background: transparent; border: 1px solid rgba(255,255,255,0.1); color: #fff;
                    padding: 6px 12px; border-radius: 8px; cursor: pointer; font-size: 0.85rem; font-weight: bold; transition: all 0.2s;
                    display: flex; align-items: center; gap: 4px;
                }
                .btn-page:hover { background: rgba(255,255,255,0.1); }
                .btn-page.active { background: #2979FF; border-color: #2979FF; }

                .cyber-input-small {
                    width: 100%; border: 1px solid rgba(255,255,255,0.15);
                    padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem;
                    font-family: "Inter", sans-serif; transition: all 0.3s;
                }
                .cyber-input-small:focus { outline: none; border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }

                /* Modals */
                .modal-backdrop {
                    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
                    display: flex; align-items: center; justify-content: center; z-index: 2000;
                    animation: fadeIn 0.2s ease-out;
                }
                .modal-content {
                    width: 500px; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                }

                .detail-box { background: rgba(0,0,0,0.4); padding: 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05); }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; }
                .detail-value { font-size: 0.95rem; font-weight: bold; color: #fff; }
            `}</style>
        </div>
    );
};

export default GateAccessLog;
