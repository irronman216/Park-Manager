import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    ShieldAlert, CheckCircle, Navigation, Search, Download,
    MapPin, Eye, Edit2, Plus, Star, Clock, FileText, CheckSquare, X, Info, 
    Unlock, Lock, History, ChevronDown, ChevronUp, Check, XCircle
} from 'lucide-react';

const ManualOverrides = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchOverrides).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [ManualOverrides]:", data);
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
    const [overrides, setOverrides] = useState([
        { id: 'OVR-0012', type: 'Gate', target: 'GT-01 Main Gate', reason: 'VVIP Convoy Route', authorizedBy: 'Admin', initials: 'AD', expiresAt: Date.now() + 180000, status: 'Active', duration: '15 min' },
        { id: 'OVR-0011', type: 'Zone', target: 'Zone B1', reason: 'Maintenance work', authorizedBy: 'K. Ramesh', initials: 'KR', expiresAt: Date.now() + 720000, status: 'Active', duration: '1 hr' },
        { id: 'OVR-0010', type: 'Door', target: 'Door D-04', reason: 'Contractor access', authorizedBy: 'Manager', initials: 'MG', expiresAt: Date.now() + 3540000, status: 'Active', duration: '2 hr' },
        { id: 'OVR-0009', type: 'Elevator', target: 'Service Lift 2', reason: 'Heavy equipment move', authorizedBy: 'K. Ramesh', initials: 'KR', expiresAt: Date.now() - 1000, status: 'Expired', duration: '30 min' },
    ]);

    const [pendingApprovals, setPendingApprovals] = useState([
        { id: 'OVR-0013', type: 'Zone', requestedBy: 'J. Smith', initials: 'JS', timeAgo: '5 min ago', reason: 'Water leak isolation' },
    ]);

    const [history, setHistory] = useState([
        { id: 'OVR-0008', type: 'Barrier', target: 'Exit Boom 1', reason: 'Sensor fault bypass', authorizedBy: 'System', initials: 'SYS', expiresAt: 'Expired', status: 'Expired', duration: '15 min' },
        { id: 'OVR-0007', type: 'Door', target: 'Server Room', reason: 'Emergency access', authorizedBy: 'Manager', initials: 'MG', expiresAt: 'Revoked', status: 'Revoked', duration: '1 hr' },
    ]);

    const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);

    // DYNAMIC STATS
    const activeOverrides = overrides.filter(o => o.status === 'Active');
    const gatesOverridden = activeOverrides.filter(o => o.type === 'Gate').length;
    const zonesUnlocked = activeOverrides.filter(o => o.type === 'Zone').length;
    const expiresSoon = activeOverrides.filter(o => (o.expiresAt - Date.now()) < 900000).length;
    const totalToday = overrides.length + history.length + pendingApprovals.length;

    const statChips = [
        { icon: <Unlock size={18} />, label: 'Active Overrides', value: activeOverrides.length, color: '#FFC107' },
        { icon: <ShieldAlert size={18} />, label: 'Gates Overridden', value: gatesOverridden, color: '#2979FF' },
        { icon: <MapPin size={18} />, label: 'Zones Unlocked', value: zonesUnlocked, color: '#FF9100' },
        { icon: <Clock size={18} />, label: 'Expires Soon', value: expiresSoon, color: '#ef4444', pulse: true },
        { icon: <FileText size={18} />, label: 'Pending Approval', value: pendingApprovals.length, color: '#9C27B0' },
        { icon: <History size={18} />, label: 'Total Today', value: totalToday, color: '#888' },
    ];

    // MODAL STATES
    const [isNewOverrideModal, setIsNewOverrideModal] = useState(false);
    const [isExtendModal, setIsExtendModal] = useState(false);
    const [isRevokeModal, setIsRevokeModal] = useState(false);
    const [isViewDrawer, setIsViewDrawer] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    // FORM STATES
    const [newOverride, setNewOverride] = useState({ type: 'Gate', target: '', reason: '', duration: '15 min', requiresApproval: false, notifyGuards: true });
    const [extendDuration, setExtendDuration] = useState('+15 min');
    const [revokeReason, setRevokeReason] = useState('Threat Resolved');

    // HELPER FUNCTIONS
    const formatTimeLeft = (ms) => {
        if (ms <= 0) return 'Expired';
        const mins = Math.floor(ms / 60000);
        const secs = Math.floor((ms % 60000) / 1000);
        return `${mins}m ${secs}s`;
    };

    const getTypeColor = (type) => {
        if (type === 'Gate') return '#2979FF';
        if (type === 'Zone') return '#FF9100';
        if (type === 'Door') return '#00E676';
        if (type === 'Barrier') return '#FFC107';
        if (type === 'Elevator') return '#9C27B0';
        return '#888';
    };

    // FORCE RE-RENDER FOR TIMERS
    const [, setTick] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => {
            setTick(t => t + 1);
            
            // Auto-expire
            setOverrides(prev => prev.map(o => {
                if (o.status === 'Active' && o.expiresAt - Date.now() <= 0) {
                    return { ...o, status: 'Expired' };
                }
                return o;
            }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleQuickOverride = () => {
        if (!newOverride.target || !newOverride.reason) return showToast('Target and Reason required', 'error');
        if (newOverride.requiresApproval || newOverride.type === 'Zone' || newOverride.type === 'Elevator') {
            setPendingApprovals([{ id: `OVR-00${14 + overrides.length}`, type: newOverride.type, requestedBy: currentUser, initials: 'KR', timeAgo: 'Just now', reason: newOverride.reason }, ...pendingApprovals]);
            showToast('Override request sent for approval', 'success');
        } else {
            const durationMs = newOverride.duration === '15 min' ? 900000 : newOverride.duration === '30 min' ? 1800000 : newOverride.duration === '1 hr' ? 3600000 : 7200000;
            setOverrides([{ id: `OVR-00${14 + overrides.length}`, type: newOverride.type, target: newOverride.target, reason: newOverride.reason, authorizedBy: currentUser, initials: 'KR', expiresAt: Date.now() + durationMs, status: 'Active', duration: newOverride.duration }, ...overrides]);
            showToast('Manual override activated', 'success');
        }
        setNewOverride({ type: 'Gate', target: '', reason: '', duration: '15 min', requiresApproval: false, notifyGuards: true });
        setIsNewOverrideModal(false);
    };

    const handleExtend = () => {
        const addMs = extendDuration === '+15 min' ? 900000 : extendDuration === '+30 min' ? 1800000 : 3600000;
        setOverrides(overrides.map(o => o.id === selectedItem.id ? { ...o, expiresAt: o.expiresAt + addMs } : o));
        showToast('Override extended', 'success');
        setIsExtendModal(false);
    };

    const handleRevoke = () => {
        setOverrides(overrides.map(o => o.id === selectedItem.id ? { ...o, status: 'Revoked' } : o));
        setHistory([{ ...selectedItem, status: 'Revoked' }, ...history]);
        showToast('Override revoked immediately', 'success');
        setIsRevokeModal(false);
        if (isViewDrawer) setIsViewDrawer(false);
    };

    const handleApprove = (id) => {
        const p = pendingApprovals.find(p => p.id === id);
        setPendingApprovals(pendingApprovals.filter(p => p.id !== id));
        setOverrides([{ id: p.id, type: p.type, target: 'Target Auto', reason: p.reason, authorizedBy: currentUser, initials: 'KR', expiresAt: Date.now() + 1800000, status: 'Active', duration: '30 min' }, ...overrides]);
        showToast('Approval granted', 'success');
    };

    const handleDeny = (id) => {
        setPendingApprovals(pendingApprovals.filter(p => p.id !== id));
        showToast('Request denied', 'error');
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' }}>
            
            {/* TOP BAR */}
            <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderRadius: '16px', flexShrink: 0, borderTop: '2px solid rgba(255,193,7,0.5)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: activeOverrides.length > 0 ? '#FFC107' : '#00E676', boxShadow: activeOverrides.length > 0 ? '0 0 15px #FFC107' : '0 0 5px #00E676', transition: 'all 0.5s ease', animation: activeOverrides.length > 0 ? 'pulseIcon 2s infinite' : 'none' }}></div>
                        <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM STATUS</div><div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: activeOverrides.length > 0 ? '#FFC107' : '#fff' }}>{activeOverrides.length > 0 ? 'MANUAL OVERRIDES ACTIVE' : 'ALL CLEAR / SECURE'}</div></div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(255, 193, 7, 0.1)', color: '#FFC107', border: '1px solid rgba(255, 193, 7, 0.3)', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>ON DUTY: SECURITY</div>
                    <div style={{ fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', color: '#FFC107', textShadow: '0 0 20px rgba(255,193,7,0.4)', letterSpacing: '2px' }}>{currentTime}</div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className={`glass-panel ${chip.pulse && chip.value > 0 ? 'pulse-border-red-strong' : ''}`} style={{ padding: '10px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px', border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`, flexShrink: 0, minWidth: '150px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${chip.color}22`, color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{chip.icon}</div>
                        <div><div style={{ fontSize: '0.65rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div><div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div></div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
                    <Unlock size={28} color="#FFC107" /> MANUAL OVERRIDES
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => showToast('Exporting Log...', 'success')} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: 'transparent', color: '#888', border: '1px dashed rgba(255,255,255,0.2)' }}><Download size={18} /> EXPORT LOG</button>
                    <button onClick={() => setIsNewOverrideModal(true)} className="btn-cyber pulse-glow-amber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: '#FFC107', color: '#000', fontWeight: 'bold' }}><Plus size={18} /> New Override</button>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Active Overrides Table */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,193,7,0.3)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FFC107', boxShadow: '0 0 10px #FFC107' }}></div>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '900', letterSpacing: '1px' }}>ACTIVE OVERRIDES</h3>
                        </div>
                        <div className="custom-scroll" style={{ overflowY: 'auto', overflowX: 'auto' }}>
                            {activeOverrides.length === 0 ? (
                                <div style={{ padding: '40px', textAlign: 'center', color: '#888', border: '1px dashed rgba(255,193,7,0.2)', margin: '20px', borderRadius: '12px' }}>
                                    No active overrides. System running on automated controls.
                                </div>
                            ) : (
                                <table style={{ width: '100%', minWidth: '850px', textAlign: 'left', borderCollapse: 'collapse' }}>
                                    <thead style={{ background: 'rgba(0,0,0,0.3)' }}>
                                        <tr style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '12px 20px', whiteSpace: 'nowrap' }}>ID</th>
                                            <th style={{ padding: '12px' }}>TYPE</th>
                                            <th style={{ padding: '12px' }}>TARGET</th>
                                            <th style={{ padding: '12px' }}>REASON</th>
                                            <th style={{ padding: '12px' }}>AUTHORIZED BY</th>
                                            <th style={{ padding: '12px' }}>EXPIRES</th>
                                            <th style={{ padding: '12px 20px 12px 12px', textAlign: 'right' }}>ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {activeOverrides.map((o) => {
                                            const timeLeft = o.expiresAt - Date.now();
                                            const isExpiringSoon = timeLeft > 0 && timeLeft < 300000; // < 5 min
                                            
                                            return (
                                                <tr key={o.id} className={`list-row ${isExpiringSoon ? 'pulse-border-red' : 'pulse-border-amber'}`} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: '#fff', fontSize: '0.9rem', borderLeft: `4px solid ${isExpiringSoon ? '#ef4444' : '#FFC107'}`, background: isExpiringSoon ? 'rgba(239,68,68,0.05)' : 'rgba(255,193,7,0.02)' }}>
                                                    <td style={{ padding: '16px 20px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold' }}>{o.id}</td>
                                                    <td style={{ padding: '16px' }}>
                                                        <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', background: `${getTypeColor(o.type)}33`, color: getTypeColor(o.type), border: `1px solid ${getTypeColor(o.type)}66` }}>
                                                            {o.type}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '16px', fontWeight: 'bold' }}>{o.target}</td>
                                                    <td style={{ padding: '16px', maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#aaa' }} title={o.reason}>{o.reason}</td>
                                                    <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                                                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold' }}>{o.initials}</div>
                                                        <span style={{ fontSize: '0.85rem' }}>{o.authorizedBy}</span>
                                                    </td>
                                                    <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: isExpiringSoon ? '#ef4444' : (timeLeft < 900000 ? '#FFC107' : '#00E676'), fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                                                        {formatTimeLeft(timeLeft)}
                                                    </td>
                                                    <td style={{ padding: '16px 20px 16px 12px' }}>
                                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center' }}>
                                                            <button className="btn-action" style={{ width: '30px', height: '30px' }} title="View" onClick={() => { setSelectedItem(o); setIsViewDrawer(true); }}><Eye size={14}/></button>
                                                            <button className="btn-cyber btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem', borderColor: '#FFC107', color: '#FFC107' }} onClick={() => { setSelectedItem(o); setIsExtendModal(true); }}>Extend</button>
                                                            <button className="btn-cyber btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => { setSelectedItem(o); setIsRevokeModal(true); }}>Revoke</button>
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

                    {/* Override History Log */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                        <button style={{ width: '100%', padding: '16px 20px', background: 'transparent', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', cursor: 'pointer' }} onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}>
                            <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px', color: '#888' }}>OVERRIDE HISTORY</h3>
                            {isHistoryExpanded ? <ChevronUp size={20} color="#888"/> : <ChevronDown size={20} color="#888"/>}
                        </button>
                        
                        {isHistoryExpanded && (
                            <div className="custom-scroll" style={{ overflowY: 'auto', overflowX: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                <table style={{ width: '100%', minWidth: '800px', textAlign: 'left', borderCollapse: 'collapse' }}>
                                    <thead style={{ background: 'rgba(0,0,0,0.3)' }}>
                                        <tr style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '12px 20px' }}>ID</th>
                                            <th style={{ padding: '12px' }}>TYPE</th>
                                            <th style={{ padding: '12px' }}>TARGET</th>
                                            <th style={{ padding: '12px' }}>STATUS</th>
                                            <th style={{ padding: '12px 20px 12px 12px', textAlign: 'right' }}>ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[...overrides.filter(o => o.status !== 'Active'), ...history].map((o) => (
                                            <tr key={o.id} className="list-row" style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: '#888', fontSize: '0.9rem', opacity: 0.7 }}>
                                                <td style={{ padding: '12px 20px', fontFamily: '"JetBrains Mono", monospace' }}>{o.id}</td>
                                                <td style={{ padding: '12px' }}>{o.type}</td>
                                                <td style={{ padding: '12px' }}>{o.target}</td>
                                                <td style={{ padding: '12px' }}>
                                                    <span style={{ color: o.status === 'Revoked' ? '#ef4444' : '#888' }}>{o.status}</span>
                                                </td>
                                                <td style={{ padding: '12px 20px 12px 12px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                    <button className="btn-action" title="View" onClick={() => { setSelectedItem(o); setIsViewDrawer(true); }}><Eye size={16}/></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Quick Override */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,193,7,0.3)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#FFC107', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Unlock size={16} /> RAISE OVERRIDE
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label className="detail-label">OVERRIDE TYPE</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                                    {['Gate', 'Zone', 'Door', 'Barrier', 'Elevator'].map(t => (
                                        <button key={t} className="btn-cyber" style={{ padding: '6px', fontSize: '0.75rem', background: newOverride.type === t ? 'rgba(255,193,7,0.2)' : 'transparent', border: `1px solid ${newOverride.type === t ? '#FFC107' : 'rgba(255,255,255,0.2)'}`, color: newOverride.type === t ? '#FFC107' : '#888' }} onClick={() => setNewOverride({...newOverride, type: t})}>{t}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="detail-label">TARGET</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="cyber-input-small custom-select" style={{ background: '#111', paddingRight: '32px', appearance: 'none', WebkitAppearance: 'none' }} value={newOverride.target} onChange={e => setNewOverride({...newOverride, target: e.target.value})}>
                                        <option value="">Select Target...</option>
                                        <option value="GT-01 Main Gate">GT-01 Main Gate</option>
                                        <option value="Zone B1">Zone B1</option>
                                        <option value="Door D-04">Door D-04</option>
                                    </select>
                                    <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                            <div>
                                <label className="detail-label">REASON</label>
                                <input className="cyber-input-small" placeholder="Brief reason..." value={newOverride.reason} onChange={e => setNewOverride({...newOverride, reason: e.target.value})} />
                            </div>
                            <div>
                                <label className="detail-label">DURATION</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {['15 min', '30 min', '1 hr', '2 hr', 'Custom'].map(d => (
                                        <button key={d} className="btn-cyber" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', background: newOverride.duration === d ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${newOverride.duration === d ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: newOverride.duration === d ? '#fff' : '#888' }} onClick={() => setNewOverride({...newOverride, duration: d})}>{d}</button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer' }} onClick={() => setNewOverride({...newOverride, requiresApproval: !newOverride.requiresApproval})}>
                                <span style={{ fontSize: '0.85rem' }}>Requires Approval</span>
                                <div style={{ width: '36px', height: '20px', borderRadius: '10px', background: newOverride.requiresApproval ? '#FFC107' : 'rgba(255,255,255,0.2)', position: 'relative', transition: 'all 0.3s' }}>
                                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: newOverride.requiresApproval ? '#000' : '#888', position: 'absolute', top: '2px', left: newOverride.requiresApproval ? '18px' : '2px', transition: 'all 0.3s' }}></div>
                                </div>
                            </div>
                            <button className="btn-cyber pulse-glow-amber" style={{ background: '#FFC107', color: '#000', padding: '12px', fontSize: '0.9rem' }} onClick={handleQuickOverride}>ACTIVATE OVERRIDE</button>
                            <div style={{ fontSize: '0.65rem', color: '#888', textAlign: 'center', fontStyle: 'italic' }}>*All overrides are logged and time-stamped</div>
                        </div>
                    </div>

                    {/* Expiry Alerts */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(239,68,68,0.3)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#ef4444', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            EXPIRING SOON <span style={{ background: '#ef4444', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{expiresSoon}</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {activeOverrides.filter(o => (o.expiresAt - Date.now()) < 900000).map(o => {
                                const timeLeft = o.expiresAt - Date.now();
                                const isCritical = timeLeft < 300000;
                                return (
                                    <div key={o.id} style={{ padding: '12px', background: isCritical ? 'rgba(239,68,68,0.05)' : 'rgba(255,193,7,0.05)', borderRadius: '8px', borderLeft: `3px solid ${isCritical ? '#ef4444' : '#FFC107'}` }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>{o.id}</span>
                                                <span style={{ padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', background: `${getTypeColor(o.type)}33`, color: getTypeColor(o.type) }}>{o.type}</span>
                                            </div>
                                            <span style={{ fontSize: '0.75rem', color: isCritical ? '#ef4444' : '#FFC107', fontWeight: 'bold' }}>Expires in {Math.floor(timeLeft / 60000)}m</span>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '12px' }}>{o.target}</div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderColor: '#FFC107', color: '#FFC107' }} onClick={() => { setSelectedItem(o); setIsExtendModal(true); }}>Extend</button>
                                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => { setSelectedItem(o); setIsRevokeModal(true); }}>Revoke</button>
                                        </div>
                                    </div>
                                );
                            })}
                            {expiresSoon === 0 && <div style={{ color: '#888', fontSize: '0.85rem', fontStyle: 'italic' }}>No overrides expiring soon.</div>}
                        </div>
                    </div>

                    {/* Pending Approvals */}
                    <div className="glass-panel pulse-border-purple" style={{ borderRadius: '16px', border: '1px solid rgba(156,39,176,0.3)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#9C27B0', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            PENDING APPROVAL <span style={{ background: '#9C27B0', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{pendingApprovals.length}</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {pendingApprovals.map(p => (
                                <div key={p.id} style={{ padding: '12px', background: 'rgba(156,39,176,0.1)', borderRadius: '8px', borderLeft: '3px solid #9C27B0' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>{p.id}</span>
                                        <span style={{ fontSize: '0.65rem', color: '#666' }}>{p.timeAgo}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                        <span style={{ padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', background: '#9C27B0', color: '#fff' }}>{p.type}</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{p.requestedBy}</span>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: '#aaa', marginBottom: '12px' }}>{p.reason}</div>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderColor: '#00E676', color: '#00E676' }} onClick={() => handleApprove(p.id)}>Approve</button>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.75rem', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => handleDeny(p.id)}>Deny</button>
                                    </div>
                                </div>
                            ))}
                            {pendingApprovals.length === 0 && <div style={{ color: '#00E676', fontSize: '0.85rem', fontStyle: 'italic' }}>All clear — no pending approvals.</div>}
                        </div>
                    </div>

                </div>
            </div>

            {/* MODALS */}
            
            {/* New Override Modal (Full) */}
            {isNewOverrideModal && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '600px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#FFC107', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Unlock size={20} /> NEW MANUAL OVERRIDE
                            </h3>
                            <button onClick={() => setIsNewOverrideModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">OVERRIDE TYPE</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {['Gate', 'Zone', 'Door', 'Barrier', 'Elevator'].map(t => (
                                        <button key={t} className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: newOverride.type === t ? 'rgba(255,193,7,0.2)' : 'transparent', border: `1px solid ${newOverride.type === t ? '#FFC107' : 'rgba(255,255,255,0.2)'}`, color: newOverride.type === t ? '#FFC107' : '#888' }} onClick={() => setNewOverride({...newOverride, type: t})}>{t}</button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">TARGET</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="cyber-input-small custom-select" style={{ background: '#111', paddingRight: '32px', appearance: 'none', WebkitAppearance: 'none' }} value={newOverride.target} onChange={e => setNewOverride({...newOverride, target: e.target.value})}>
                                        <option value="">Select Target...</option>
                                        <option value="GT-01 Main Gate">GT-01 Main Gate</option>
                                        <option value="Zone B1">Zone B1</option>
                                        <option value="Door D-04">Door D-04</option>
                                    </select>
                                    <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">REASON</label>
                                <textarea className="cyber-input-small custom-scroll" style={{ height: '60px', resize: 'none' }} placeholder="Provide detailed justification..." value={newOverride.reason} onChange={e => setNewOverride({...newOverride, reason: e.target.value})}></textarea>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">DURATION</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {['15 min', '30 min', '1 hr', '2 hr', 'Custom'].map(d => (
                                        <button key={d} className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: newOverride.duration === d ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${newOverride.duration === d ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: newOverride.duration === d ? '#fff' : '#888' }} onClick={() => setNewOverride({...newOverride, duration: d})}>{d}</button>
                                    ))}
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer' }} onClick={() => setNewOverride({...newOverride, requiresApproval: !newOverride.requiresApproval})}>
                                <span style={{ fontSize: '0.85rem' }}>Requires Supervisor Approval</span>
                                <div style={{ width: '36px', height: '20px', borderRadius: '10px', background: newOverride.requiresApproval ? '#FFC107' : 'rgba(255,255,255,0.2)', position: 'relative', transition: 'all 0.3s' }}>
                                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: newOverride.requiresApproval ? '#000' : '#888', position: 'absolute', top: '2px', left: newOverride.requiresApproval ? '18px' : '2px', transition: 'all 0.3s' }}></div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer' }} onClick={() => setNewOverride({...newOverride, notifyGuards: !newOverride.notifyGuards})}>
                                <span style={{ fontSize: '0.85rem' }}>Notify Nearby Guards</span>
                                <div style={{ width: '36px', height: '20px', borderRadius: '10px', background: newOverride.notifyGuards ? '#FFC107' : 'rgba(255,255,255,0.2)', position: 'relative', transition: 'all 0.3s' }}>
                                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: newOverride.notifyGuards ? '#000' : '#888', position: 'absolute', top: '2px', left: newOverride.notifyGuards ? '18px' : '2px', transition: 'all 0.3s' }}></div>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsNewOverrideModal(false)}>Cancel</button>
                            <button className="btn-cyber pulse-glow-amber" style={{ flex: 1, padding: '12px', background: '#FFC107', color: '#000', fontWeight: 'bold' }} onClick={handleQuickOverride}>ACTIVATE OVERRIDE</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Extend Modal */}
            {isExtendModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#FFC107', display: 'flex', alignItems: 'center', gap: '12px' }}>Extend Override</h3>
                            <button onClick={() => setIsExtendModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>{selectedItem.id}</span>
                                <span style={{ color: '#aaa' }}>Current Expiry: {new Date(selectedItem.expiresAt).toLocaleTimeString()}</span>
                            </div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedItem.target}</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">EXTENSION DURATION</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {['+15 min', '+30 min', '+1 hr'].map(d => (
                                    <button key={d} className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: extendDuration === d ? 'rgba(255,193,7,0.2)' : 'transparent', border: `1px solid ${extendDuration === d ? '#FFC107' : 'rgba(255,255,255,0.2)'}`, color: extendDuration === d ? '#FFC107' : '#888' }} onClick={() => setExtendDuration(d)}>{d}</button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <label className="detail-label">REASON FOR EXTENSION</label>
                            <input className="cyber-input-small" placeholder="Required..." />
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsExtendModal(false)}>Cancel</button>
                            <button className="btn-cyber pulse-glow-amber" style={{ flex: 1, padding: '12px', background: '#FFC107', color: '#000', fontWeight: 'bold' }} onClick={handleExtend}>EXTEND</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Revoke Modal */}
            {isRevokeModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px', border: '1px solid rgba(239,68,68,0.5)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}>Revoke Override</h3>
                            <button onClick={() => setIsRevokeModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <p style={{ color: '#ccc', marginBottom: '24px', fontSize: '0.95rem', lineHeight: '1.5' }}>
                            Are you sure you want to revoke <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>{selectedItem.id}</span> for <strong>{selectedItem.target}</strong>?
                        </p>

                        <div style={{ marginBottom: '32px' }}>
                            <label className="detail-label" style={{ color: '#ef4444' }}>REASON FOR REVOKE</label>
                            <div style={{ position: 'relative' }}>
                                <select className="cyber-input-small custom-select" style={{ background: '#111', borderColor: '#ef4444', appearance: 'none', WebkitAppearance: 'none', paddingRight: '32px' }} value={revokeReason} onChange={e => setRevokeReason(e.target.value)}>
                                    <option>Threat Resolved</option>
                                    <option>Unauthorized</option>
                                    <option>Expired Policy</option>
                                    <option>Other</option>
                                </select>
                                <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                            </div>
                        </div>

                        <p style={{ color: '#ef4444', marginBottom: '32px', fontSize: '0.8rem', textAlign: 'center', fontWeight: 'bold' }}>
                            *This will immediately re-engage automated controls
                        </p>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsRevokeModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#ef4444', color: '#fff', fontWeight: 'bold' }} onClick={handleRevoke}>REVOKE OVERRIDE</button>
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
                                <div style={{ color: '#aaa', fontSize: '0.85rem' }}>{selectedItem.type} · {selectedItem.target}</div>
                            </div>
                            <button onClick={() => setIsViewDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '32px' }}>
                            <div><div className="detail-label">REASON</div><div style={{ color: '#fff' }}>{selectedItem.reason}</div></div>
                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                                <div><div className="detail-label">AUTHORIZED BY</div><div style={{ color: '#fff' }}>{selectedItem.authorizedBy}</div></div>
                                <div><div className="detail-label">DURATION</div><div style={{ color: '#fff' }}>{selectedItem.duration}</div></div>
                            </div>
                        </div>

                        <h4 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#888', letterSpacing: '1px' }}>TIMELINE</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', paddingLeft: '16px', borderLeft: '2px solid rgba(255,255,255,0.1)', marginBottom: '32px' }}>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#00E676', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>Raised</span>
                                </div>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#00E676', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>Active</span>
                                </div>
                            </div>
                            {selectedItem.status === 'Revoked' && (
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', border: '2px solid #111' }}></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#ef4444' }}>Revoked</span>
                                    </div>
                                </div>
                            )}
                            {selectedItem.status === 'Expired' && (
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#888', border: '2px solid #111' }}></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#888' }}>Expired</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {selectedItem.status === 'Active' && (
                            <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                                <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', borderColor: '#FFC107', color: '#FFC107' }} onClick={() => setIsExtendModal(true)}>Extend</button>
                                <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', borderColor: '#ef4444', color: '#ef4444' }} onClick={() => setIsRevokeModal(true)}>Revoke</button>
                            </div>
                        )}
                        {selectedItem.status !== 'Active' && (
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

                .pulse-border-amber { animation: pulseBorderAmber 2s infinite; }
                @keyframes pulseBorderAmber {
                    0% { border-left-color: rgba(255, 193, 7, 0.2); background: rgba(255, 193, 7, 0.02); box-shadow: 0 0 10px rgba(255,193,7,0); }
                    50% { border-left-color: #FFC107; background: rgba(255, 193, 7, 0.08); box-shadow: 0 0 20px rgba(255,193,7,0.2); }
                    100% { border-left-color: rgba(255, 193, 7, 0.2); background: rgba(255, 193, 7, 0.02); box-shadow: 0 0 10px rgba(255,193,7,0); }
                }

                .pulse-glow-amber { animation: pulseGlowAmber 2s infinite; }
                @keyframes pulseGlowAmber {
                    0% { box-shadow: 0 0 10px rgba(255,193,7,0.2); }
                    50% { box-shadow: 0 0 20px rgba(255,193,7,0.6); }
                    100% { box-shadow: 0 0 10px rgba(255,193,7,0.2); }
                }

                .pulse-border-red { animation: pulseBorderRed 2s infinite; }
                @keyframes pulseBorderRed {
                    0% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                    50% { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); box-shadow: 0 0 20px rgba(239,68,68,0.2); }
                    100% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                }
                
                .pulse-border-red-strong { animation: pulseBorderRedStrong 2s infinite; }
                @keyframes pulseBorderRedStrong {
                    0% { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 0 15px rgba(239,68,68,0.2); }
                    50% { border-color: #ef4444; box-shadow: 0 0 30px rgba(239,68,68,0.6); }
                    100% { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 0 15px rgba(239,68,68,0.2); }
                }

                .pulse-border-purple { animation: pulseBorderPurple 2s infinite; }
                @keyframes pulseBorderPurple {
                    0% { border-left-color: rgba(156, 39, 176, 0.2); background: rgba(156, 39, 176, 0.02); box-shadow: 0 0 10px rgba(156,39,176,0); }
                    50% { border-left-color: #9C27B0; background: rgba(156, 39, 176, 0.08); box-shadow: 0 0 20px rgba(156,39,176,0.2); }
                    100% { border-left-color: rgba(156, 39, 176, 0.2); background: rgba(156, 39, 176, 0.02); box-shadow: 0 0 10px rgba(156,39,176,0); }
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

                .btn-cyber { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; font-family: "JetBrains Mono", monospace; border-radius: 8px; transition: all 0.2s; border: none; }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); }

                .cyber-input-small { width: 100%; border: 1px solid rgba(255,255,255,0.15); padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem; font-family: "Inter", sans-serif; transition: all 0.3s; background: rgba(0,0,0,0.5); outline: none; }
                .cyber-input-small:focus { border-color: #FFC107; box-shadow: 0 0 10px rgba(255,193,7,0.2); }

                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { width: 500px; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
                .modal-content::-webkit-scrollbar { width: 6px; }
                .modal-content::-webkit-scrollbar-track { background: transparent; }
                .modal-content::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; }
                
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 2000; animation: fadeIn 0.3s ease-out; }
                .drawer-content { position: fixed; top: 0; right: 0; bottom: 0; width: 450px; background: rgba(15,15,20,0.95); border-left: 1px solid rgba(255,255,255,0.1); z-index: 2001; padding: 32px; box-shadow: -10px 0 30px rgba(0,0,0,0.5); animation: slideInRight 0.3s ease-out; display: flex; flex-direction: column; }
            `}</style>
        </div>
    );
};

export default ManualOverrides;
