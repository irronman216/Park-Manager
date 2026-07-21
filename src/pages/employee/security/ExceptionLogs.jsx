import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    AlertTriangle, ShieldAlert, Activity, CheckCircle, Clock, X, FileText, 
    Link as LinkIcon, Camera, User, ChevronDown, Filter, BarChart2, AlertCircle,
    Users, Crosshair, Search, Map, CheckSquare, Download, Eye
} from 'lucide-react';

const ExceptionLogs = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchExceptionLogs).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [ExceptionLogs]:", data);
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
    const [exceptions, setExceptions] = useState([
        { id: 'EXC-8842', type: 'Access Violation', desc: 'Unauthorized entry attempt at Gate B', location: 'Gate B', severity: 'Critical', source: 'ANPR', time: Date.now() - 1500000, linkedInc: 'INC-0042', linkedOvr: null, status: 'Open', confidence: 98, detectedBy: 'System', method: 'ANPR Cam 04' },
        { id: 'EXC-8841', type: 'Override Abuse', desc: 'Override duration exceeded policy limit (1h)', location: 'Door D-04', severity: 'High', source: 'Auto-Detected', time: Date.now() - 3600000, linkedInc: null, linkedOvr: 'OVR-0010', status: 'Under Review', confidence: 100, detectedBy: 'System', method: 'Access Control Link' },
        { id: 'EXC-8840', type: 'Tailgating', desc: 'Multiple persons detected on single swipe', location: 'Zone A North', severity: 'High', source: 'Camera', time: Date.now() - 7200000, linkedInc: null, linkedOvr: null, status: 'Open', confidence: 85, detectedBy: 'System AI', method: 'Cam Z-A-12' },
        { id: 'EXC-8839', type: 'Watchlist Match', desc: 'Vehicle matched Banned list (Partial match)', location: 'Parking L1', severity: 'Critical', source: 'ANPR', time: Date.now() - 14400000, linkedInc: 'INC-0041', linkedOvr: null, status: 'Escalated', confidence: 75, detectedBy: 'System', method: 'ANPR Cam 18' },
        { id: 'EXC-8838', type: 'Policy Breach', desc: 'Guard patrol route deviation detected', location: 'Zone C', severity: 'Medium', source: 'Auto-Detected', time: Date.now() - 18000000, linkedInc: null, linkedOvr: null, status: 'Open', confidence: 100, detectedBy: 'System', method: 'Guard Tracker' },
        { id: 'EXC-8837', type: 'System Anomaly', desc: 'Gate barrier sensor offline for 2 mins', location: 'Main Gate', severity: 'Low', source: 'System', time: Date.now() - 25000000, linkedInc: null, linkedOvr: null, status: 'Resolved', confidence: 100, detectedBy: 'System Health', method: 'Ping Timeout' },
    ]);

    // STATS
    const totalCount = exceptions.length;
    const criticalCount = exceptions.filter(e => e.severity === 'Critical' && e.status !== 'Resolved').length;
    const highCount = exceptions.filter(e => e.severity === 'High' && e.status !== 'Resolved').length;
    const autoCount = exceptions.filter(e => e.source !== 'Manual Flag' && e.source !== 'Guard Report').length;
    const linkedCount = exceptions.filter(e => e.linkedInc || e.linkedOvr).length;
    const resolvedCount = exceptions.filter(e => e.status === 'Resolved').length;

    const statChips = [
        { label: 'Total Exceptions', value: totalCount, color: '#888' },
        { label: 'Critical', value: criticalCount, color: '#ef4444', pulse: criticalCount > 0 },
        { label: 'High', value: highCount, color: '#FF9800' },
        { label: 'Auto-Flagged', value: autoCount, color: '#FFC107' },
        { label: 'Linked to Incidents', value: linkedCount, color: '#2979FF' },
        { label: 'Resolved', value: resolvedCount, color: '#00E676', dimmed: true },
    ];

    // FILTERS
    const [filterType, setFilterType] = useState('All');
    const [filterSeverityTime, setFilterSeverityTime] = useState('This Shift');

    // MODAL STATES
    const [isViewDrawer, setIsViewDrawer] = useState(false);
    const [isLinkModal, setIsLinkModal] = useState(false);
    const [isResolveModal, setIsResolveModal] = useState(false);
    const [isEscalateModal, setIsEscalateModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedForBatch, setSelectedForBatch] = useState([]);

    // FORMS
    const [resolveForm, setResolveForm] = useState({ type: 'Acknowledged', notes: '' });
    const [escalateForm, setEscalateForm] = useState({ to: 'Shift Supervisor', reason: '', urgency: 'Normal' });
    const [linkForm, setLinkForm] = useState({ mode: 'Link Existing', targetInc: '' });
    const [batchResolveType, setBatchResolveType] = useState('False Positive');
    const [isBatchResolveModal, setIsBatchResolveModal] = useState(false);
    const [isExportMenu, setIsExportMenu] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: true })), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatElapsed = (ms) => {
        const diff = Date.now() - ms;
        const hrs = Math.floor(diff / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        if (hrs > 24) return `${Math.floor(hrs/24)}d ago`;
        if (hrs > 0) return `${hrs}h ago`;
        if (mins < 1) return 'Just now';
        return `${mins}m ago`;
    };

    const getTypeDetails = (type) => {
        switch(type) {
            case 'Access Violation': return { icon: <ShieldAlert size={14} />, color: '#ef4444' };
            case 'System Anomaly': return { icon: <Activity size={14} />, color: '#2979FF' };
            case 'Policy Breach': return { icon: <FileText size={14} />, color: '#FF9800' };
            case 'Override Abuse': return { icon: <AlertTriangle size={14} />, color: '#FFC107' };
            case 'Tailgating': return { icon: <Users size={14} />, color: '#9C27B0' };
            case 'Watchlist Match': return { icon: <Crosshair size={14} />, color: '#ef4444' };
            default: return { icon: <AlertCircle size={14} />, color: '#888' };
        }
    };

    const getSeverityColor = (sev) => {
        if (sev === 'Critical') return '#ef4444';
        if (sev === 'High') return '#FF9800';
        if (sev === 'Medium') return '#FFC107';
        return '#aaa'; // Low
    };

    const filteredExceptions = exceptions.filter(e => {
        if (filterType !== 'All' && filterType !== 'Unresolved' && e.type !== filterType) return false;
        if (filterType === 'Unresolved' && e.status === 'Resolved') return false;
        if (['Critical', 'High', 'Medium', 'Low'].includes(filterSeverityTime) && e.severity !== filterSeverityTime) return false;
        // Time filters mock
        return true;
    });

    const lowMedPending = exceptions.filter(e => (e.severity === 'Low' || e.severity === 'Medium') && e.status !== 'Resolved');

    const handleBatchResolve = () => {
        if (selectedForBatch.length === 0) return;
        setIsBatchResolveModal(false);
        const newStatus = batchResolveType === 'Escalated to Incident' ? 'Escalated' : 'Resolved';
        setExceptions(exceptions.map(e => selectedForBatch.includes(e.id) ? { ...e, status: newStatus } : e));
        setSelectedForBatch([]);
        showToast(`${selectedForBatch.length} exceptions marked ${newStatus.toLowerCase()}`, 'success');
    };

    const handleResolve = () => {
        setExceptions(exceptions.map(e => e.id === selectedItem.id ? { ...e, status: 'Resolved' } : e));
        showToast('Exception resolved successfully', 'success');
        setIsResolveModal(false);
        setIsViewDrawer(false);
    };

    const handleEscalate = () => {
        setExceptions(exceptions.map(e => e.id === selectedItem.id ? { ...e, status: 'Escalated' } : e));
        showToast('Exception escalated to ' + escalateForm.to, 'success');
        setIsEscalateModal(false);
        setIsViewDrawer(false);
    };

    const handleLink = () => {
        setExceptions(exceptions.map(e => e.id === selectedItem.id ? { ...e, linkedInc: linkForm.mode === 'Link Existing' ? (linkForm.targetInc || 'INC-0099') : 'INC-0100' } : e));
        showToast('Successfully linked to incident', 'success');
        setIsLinkModal(false);
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' }}>
            
            {/* TOP BAR */}
            <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderRadius: '16px', flexShrink: 0, borderTop: '2px solid rgba(255,193,7,0.5)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FFC107', boxShadow: '0 0 15px #FFC107', animation: 'pulseIcon 2s infinite' }}></div>
                        <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM AUDIT</div><div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#FFC107' }}>EXCEPTIONS DETECTED</div></div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', color: '#FFC107', textShadow: '0 0 20px rgba(255,193,7,0.4)', letterSpacing: '2px' }}>{currentTime}</div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className={`glass-panel ${chip.pulse ? 'pulse-border-red-strong' : ''}`} style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '4px', border: `1px solid ${chip.color}33`, background: `linear-gradient(135deg, rgba(255,255,255,0.02), ${chip.color}${chip.dimmed ? '05' : '11'})`, flexShrink: 0, minWidth: '160px', opacity: chip.dimmed ? 0.7 : 1 }}>
                        <div style={{ fontSize: '0.7rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: chip.color }}>{chip.value}</div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
                    <AlertCircle size={28} color="#FFC107" /> EXCEPTION LOGS
                </h1>
                <div style={{ position: 'relative' }}>
                    <button className="btn-cyber btn-outline" style={{ padding: '8px 16px', borderRadius: '12px', fontSize: '0.85rem' }} onClick={() => setIsExportMenu(!isExportMenu)}><Download size={16} /> Export Log</button>
                    {isExportMenu && (
                        <div className="glass-panel fade-in" style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', width: '200px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', zIndex: 100, display: 'flex', flexDirection: 'column' }}>
                            <button className="btn-cyber" style={{ width: '100%', padding: '10px 16px', justifyContent: 'flex-start', background: 'transparent', borderRadius: 0, borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: '#ccc' }} onClick={() => { setIsExportMenu(false); showToast('CSV Export Started', 'success'); }}>Export as CSV</button>
                            <button className="btn-cyber" style={{ width: '100%', padding: '10px 16px', justifyContent: 'flex-start', background: 'transparent', borderRadius: 0, borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: '#ccc' }} onClick={() => { setIsExportMenu(false); showToast('Generating PDF...', 'success'); }}>Export as PDF</button>
                            <button className="btn-cyber" style={{ width: '100%', padding: '10px 16px', justifyContent: 'flex-start', background: 'transparent', borderRadius: 0, borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: '#ccc' }} onClick={() => { setIsExportMenu(false); }}>Export This Shift Only</button>
                            <button className="btn-cyber" style={{ width: '100%', padding: '10px 16px', justifyContent: 'flex-start', background: 'transparent', borderRadius: 0, fontSize: '0.8rem', color: '#FFC107' }} onClick={() => setIsExportMenu(false)}>Export Custom Range</button>
                        </div>
                    )}
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Exception Log Table */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,193,7,0.3)', overflow: 'hidden', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {/* Filter Row 1 */}
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                                    {['All', 'Access Violation', 'System Anomaly', 'Policy Breach', 'Override Abuse', 'Tailgating', 'Watchlist Match', 'Unresolved'].map(f => (
                                        <button key={f} onClick={() => setFilterType(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', background: filterType === f ? '#2979FF' : 'transparent', border: `1px solid ${filterType === f ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, color: filterType === f ? '#fff' : '#888', cursor: 'pointer', whiteSpace: 'nowrap' }}>{f}</button>
                                    ))}
                                </div>
                                {/* Filter Row 2 */}
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', alignItems: 'center', paddingBottom: '4px' }} className="custom-scroll">
                                    {['Critical', 'High', 'Medium', 'Low'].map(f => (
                                        <button key={f} onClick={() => setFilterSeverityTime(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', background: filterSeverityTime === f ? '#2979FF' : 'transparent', border: `1px solid ${filterSeverityTime === f ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, color: filterSeverityTime === f ? '#fff' : '#888', cursor: 'pointer' }}>{f}</button>
                                    ))}
                                    <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)', margin: '0 8px' }}></div>
                                    {['Today', 'This Shift', 'Last 24h', 'Custom Range'].map(f => (
                                        <button key={f} onClick={() => setFilterSeverityTime(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', background: filterSeverityTime === f ? '#2979FF' : 'transparent', border: `1px solid ${filterSeverityTime === f ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, color: filterSeverityTime === f ? '#fff' : '#888', cursor: 'pointer' }}>{f}</button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        <div className="custom-scroll" style={{ overflowY: 'auto', overflowX: 'auto' }}>
                            {filteredExceptions.length === 0 ? (
                                <div style={{ padding: '40px', textAlign: 'center', color: '#888', fontStyle: 'italic' }}>No exceptions match the current filters. <span style={{ color: '#FFC107', cursor: 'pointer' }} onClick={()=>{setFilterType('All'); setFilterSeverityTime('This Shift');}}>Clear Filters</span></div>
                            ) : (
                                <table style={{ width: '100%', minWidth: '1000px', textAlign: 'left', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                                    <thead style={{ background: 'rgba(0,0,0,0.4)', position: 'sticky', top: 0, zIndex: 10 }}>
                                        <tr style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '10px 16px', whiteSpace: 'nowrap', width: '100px' }}>ID</th>
                                            <th style={{ padding: '10px', width: '160px' }}>TYPE</th>
                                            <th style={{ padding: '10px' }}>DESCRIPTION</th>
                                            <th style={{ padding: '10px', width: '110px' }}>ZONE/GATE</th>
                                            <th style={{ padding: '10px', width: '90px' }}>SEVERITY</th>
                                            <th style={{ padding: '10px', width: '110px' }}>SOURCE</th>
                                            <th style={{ padding: '10px', whiteSpace: 'nowrap', width: '90px' }}>TIME</th>
                                            <th style={{ padding: '10px', width: '100px' }}>LINKED</th>
                                            <th style={{ padding: '10px', width: '100px' }}>STATUS</th>
                                            <th style={{ padding: '10px 16px', textAlign: 'right', width: '120px' }}>ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredExceptions.map(e => {
                                            const isResolved = e.status === 'Resolved';
                                            const isCritical = e.severity === 'Critical' && !isResolved;
                                            const sevColor = getSeverityColor(e.severity);
                                            const typeObj = getTypeDetails(e.type);
                                            
                                            let rowBorderClass = '';
                                            if (isCritical) rowBorderClass = 'pulse-border-red';
                                            else if (!isResolved && e.severity === 'High') rowBorderClass = 'border-orange';
                                            else if (!isResolved && e.severity === 'Medium') rowBorderClass = 'border-amber';
                                            
                                            return (
                                                <tr key={e.id} className={`list-row ${rowBorderClass}`} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: '#fff', fontSize: '0.85rem', opacity: isResolved ? 0.5 : 1, borderLeft: isResolved ? '4px solid transparent' : (isCritical ? '' : `4px solid ${sevColor}`) }}>
                                                    <td style={{ padding: '10px 16px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold', fontSize: '0.75rem' }}>{e.id}</td>
                                                    <td style={{ padding: '10px', whiteSpace: 'nowrap' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: typeObj.color }}>
                                                            {typeObj.icon} <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{e.type}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '10px', color: '#aaa', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={e.desc}>{e.desc}</td>
                                                    <td style={{ padding: '10px' }}><span style={{ padding: '2px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', fontSize: '0.7rem', display: 'inline-block', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={e.location}>{e.location}</span></td>
                                                    <td style={{ padding: '10px' }}>
                                                        <span style={{ color: sevColor, fontWeight: 'bold', fontSize: '0.75rem' }}>{e.severity}</span>
                                                    </td>
                                                    <td style={{ padding: '10px' }}><span style={{ fontSize: '0.7rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', display: 'inline-block', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.source.includes('Auto') ? 'Auto' : e.source}</span></td>
                                                    <td style={{ padding: '10px', color: '#aaa', fontSize: '0.75rem' }}>{formatElapsed(e.time)}</td>
                                                    <td style={{ padding: '10px' }}>
                                                        {e.linkedInc ? <span style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.3)', color: '#FFC107', fontSize: '0.7rem', fontFamily: '"JetBrains Mono", monospace' }}>{e.linkedInc}</span> : 
                                                         e.linkedOvr ? <span style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)', color: '#00E5FF', fontSize: '0.7rem', fontFamily: '"JetBrains Mono", monospace' }}>{e.linkedOvr}</span> :
                                                         <span style={{ color: '#444', opacity: 0.5 }}>—</span>}
                                                    </td>
                                                    <td style={{ padding: '10px' }}>
                                                        <span style={{ color: e.status === 'Open' ? '#FFC107' : e.status === 'Resolved' ? '#00E676' : e.status === 'Escalated' ? '#ef4444' : '#2979FF', fontSize: '0.75rem', fontWeight: 'bold' }}>{e.status}</span>
                                                    </td>
                                                    <td style={{ padding: '10px 16px' }}>
                                                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                                                            <button className="icon-btn-small" title="View Detail" onClick={() => { setSelectedItem(e); setIsViewDrawer(true); }}><Eye size={14}/></button>
                                                            {!isResolved && <button className="icon-btn-small" style={{ color: '#FFC107' }} title="Link Record" onClick={() => { setSelectedItem(e); setIsLinkModal(true); }}><LinkIcon size={14}/></button>}
                                                            {!isResolved && <button className="icon-btn-small" style={{ color: '#00E676' }} title="Resolve" onClick={() => { setSelectedItem(e); setIsResolveModal(true); }}><CheckCircle size={14}/></button>}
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

                    {/* Exception Patterns Section */}
                    <div>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px', color: '#888' }}>
                            <BarChart2 size={18} /> EXCEPTION PATTERNS
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                            {/* Card A - Volume */}
                            <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>EXCEPTION VOLUME (12H)</div>
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '60px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px' }}>
                                    {[2,4,1,8,3,5,2,1,0,3,7,2].map((v, i) => (
                                        <div key={i} style={{ flex: 1, height: `${v*10}%`, background: v > 6 ? '#ef4444' : v > 3 ? '#FF9800' : '#FFC107', borderRadius: '2px 2px 0 0', minHeight: '2px' }}></div>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', color: '#666', marginTop: '4px' }}><span>12h ago</span><span>Now</span></div>
                            </div>
                            
                            {/* Card B - Top Types */}
                            <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>TOP EXCEPTION TYPES</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {[
                                        { name: 'Access Violation', pct: 34, color: '#ef4444' },
                                        { name: 'Tailgating', pct: 22, color: '#9C27B0' },
                                        { name: 'Policy Breach', pct: 18, color: '#FF9800' }
                                    ].map(t => (
                                        <div key={t.name}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '2px' }}><span>{t.name}</span><span style={{ color: t.color }}>{t.pct}%</span></div>
                                            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: `${t.pct}%`, height: '100%', background: t.color, borderRadius: '2px' }}></div></div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Card C - Zone Heatmap */}
                            <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>ZONE HEATMAP</div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', height: '50px', flex: 1 }}>
                                    <div style={{ background: 'rgba(239,68,68,0.6)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold', color: '#fff' }}>Gate B</div>
                                    <div style={{ background: 'rgba(239,68,68,0.2)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#ccc' }}>Zone A</div>
                                    <div style={{ background: 'rgba(239,68,68,0.4)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#fff' }}>Parking</div>
                                    <div style={{ background: 'rgba(239,68,68,0.1)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#888' }}>Zone C</div>
                                    <div style={{ background: 'rgba(239,68,68,0.8)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold', color: '#fff' }}>VIP</div>
                                    <div style={{ background: 'rgba(239,68,68,0.1)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#888' }}>Zone B</div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '0.6rem', color: '#888' }}>
                                    <span>Low</span>
                                    <div style={{ flex: 1, height: '4px', background: 'linear-gradient(90deg, rgba(239,68,68,0.1), rgba(239,68,68,0.8))', borderRadius: '2px' }}></div>
                                    <span>High</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Critical Exceptions Card */}
                    <div className="glass-panel pulse-border-red-strong" style={{ borderRadius: '16px', border: '1px solid #ef4444', padding: '20px', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#ef4444', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            CRITICAL <span style={{ background: '#ef4444', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{criticalCount}</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {exceptions.filter(e => e.severity === 'Critical' && e.status !== 'Resolved').map(e => (
                                <div key={e.id} style={{ padding: '12px', background: 'rgba(239,68,68,0.05)', borderRadius: '8px', borderLeft: '3px solid #ef4444' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>{e.id}</span>
                                        <span style={{ fontSize: '0.7rem', color: e.time > Date.now() - 3600000 ? '#ef4444' : '#888', fontWeight: 'bold' }}>{formatElapsed(e.time)}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: '#ef4444', marginBottom: '4px' }}>
                                        {getTypeDetails(e.type).icon} {e.type}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '12px', lineHeight: '1.4' }}>{e.desc}</div>
                                    <div style={{ display: 'flex', gap: '6px' }}>
                                        <button className="btn-cyber" style={{ flex: 1, padding: '4px', fontSize: '0.7rem', background: 'rgba(41,121,255,0.1)', color: '#2979FF', border: 'none' }} onClick={() => { setSelectedItem(e); setIsViewDrawer(true); }}>View</button>
                                        <button className="btn-cyber" style={{ flex: 1, padding: '4px', fontSize: '0.7rem', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: 'none' }} onClick={() => { setSelectedItem(e); setIsEscalateModal(true); }}>Escalate</button>
                                        <button className="btn-cyber" style={{ flex: 1, padding: '4px', fontSize: '0.7rem', background: 'rgba(0,230,118,0.1)', color: '#00E676', border: 'none' }} onClick={() => { setSelectedItem(e); setIsResolveModal(true); }}>Resolve</button>
                                    </div>
                                </div>
                            ))}
                            {criticalCount === 0 && <div style={{ color: '#00E676', fontSize: '0.85rem', padding: '12px', background: 'rgba(0,230,118,0.05)', borderRadius: '8px' }}>No critical exceptions this shift ✓</div>}
                        </div>
                    </div>

                    {/* Auto-Flag Summary */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,193,7,0.3)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#FFC107', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            AUTO-FLAGGED <span style={{ background: '#FFC107', color: '#000', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{autoCount}</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {exceptions.filter(e => e.source !== 'Manual Flag' && e.source !== 'Guard Report').slice(0,3).map(e => (
                                <div key={e.id} style={{ display: 'flex', gap: '12px', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', borderLeft: '2px solid #FFC107', paddingLeft: '10px' }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '4px' }}>
                                            <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.05)', padding: '2px 4px', borderRadius: '4px', color: '#aaa' }}>{e.source}</span>
                                            <span style={{ fontSize: '0.65rem', color: '#666' }}>{formatElapsed(e.time)}</span>
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: '#ddd' }}>{e.desc}</div>
                                    </div>
                                    <button className="btn-cyber" style={{ background: 'rgba(255,193,7,0.1)', color: '#FFC107', border: 'none', fontSize: '0.7rem', padding: '4px 8px', height: 'fit-content' }} onClick={() => { setSelectedItem(e); setIsViewDrawer(true); }}>Review</button>
                                </div>
                            ))}
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '16px' }}>
                            <span style={{ fontSize: '0.75rem', color: '#FFC107', textDecoration: 'underline', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => {
                                setFilterType('All'); setFilterSeverityTime('This Shift'); document.querySelector('.security-dashboard').scrollTo({top: 0, behavior: 'smooth'});
                            }}>View all auto-flagged →</span>
                        </div>
                    </div>

                    {/* Quick Resolve Panel */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>QUICK RESOLVE</h3>
                        <div style={{ fontSize: '0.8rem', color: '#aaa', marginBottom: '16px' }}><strong style={{ color: '#FFC107' }}>{lowMedPending.length} Low / Medium exceptions</strong> pending review</div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', maxHeight: '150px', overflowY: 'auto' }} className="custom-scroll">
                            {lowMedPending.slice(0,3).map(e => (
                                <label key={e.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '6px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', borderLeft: selectedForBatch.includes(e.id) ? '2px solid #FFC107' : '2px solid transparent' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '16px', height: '16px', borderRadius: '4px', border: selectedForBatch.includes(e.id) ? '1px solid #FFC107' : '1px solid rgba(255,255,255,0.3)', background: selectedForBatch.includes(e.id) ? '#FFC107' : 'rgba(0,0,0,0.5)' }}>
                                        {selectedForBatch.includes(e.id) && <CheckSquare size={12} color="#000" strokeWidth={3} />}
                                    </div>
                                    <input type="checkbox" style={{ display: 'none' }} checked={selectedForBatch.includes(e.id)} onChange={(ev) => {
                                        if (ev.target.checked) setSelectedForBatch([...selectedForBatch, e.id]);
                                        else setSelectedForBatch(selectedForBatch.filter(id => id !== e.id));
                                    }} />
                                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.7rem', color: '#00E5FF' }}>{e.id}</span>
                                    <span style={{ fontSize: '0.7rem', color: '#888', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.type}</span>
                                </label>
                            ))}
                        </div>
                        
                        <div style={{ marginBottom: '16px', position: 'relative' }}>
                            <select className="cyber-input-small custom-select" style={{ background: '#111', fontSize: '0.8rem', padding: '8px', appearance: 'none', WebkitAppearance: 'none' }} value={batchResolveType} onChange={(e) => setBatchResolveType(e.target.value)}>
                                <option>False Positive</option>
                                <option>Acknowledged</option>
                                <option>Escalated to Incident</option>
                                <option>No Action Required</option>
                            </select>
                            <ChevronDown size={14} color="#888" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                        </div>
                        
                        <button className={`btn-cyber ${selectedForBatch.length > 0 ? (batchResolveType === 'Escalated to Incident' ? 'pulse-glow-red' : 'pulse-glow-amber') : ''}`} style={{ width: '100%', padding: '12px', background: selectedForBatch.length > 0 ? (batchResolveType === 'Escalated to Incident' ? '#ef4444' : '#FFC107') : 'rgba(255,255,255,0.1)', color: selectedForBatch.length > 0 ? (batchResolveType === 'Escalated to Incident' ? '#fff' : '#000') : '#666', fontWeight: 'bold', cursor: selectedForBatch.length > 0 ? 'pointer' : 'not-allowed' }} onClick={() => { if(selectedForBatch.length > 0) setIsBatchResolveModal(true); }}>{batchResolveType === 'Escalated to Incident' ? 'ESCALATE SELECTED' : 'RESOLVE SELECTED'}</button>
                        <div style={{ fontSize: '0.65rem', color: '#666', textAlign: 'center', marginTop: '12px' }}>Resolving marks them as reviewed and logs your badge ID</div>
                    </div>

                </div>
            </div>

            {/* MODALS */}
            
            {/* View Detail Drawer */}
            {isViewDrawer && selectedItem && (
                <>
                    <div className="drawer-overlay" onClick={() => setIsViewDrawer(false)}></div>
                    <div className="drawer-content custom-scroll">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', color: '#00E5FF', fontWeight: '900' }}>{selectedItem.id}</div>
                                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', background: `${getTypeDetails(selectedItem.type).color}22`, color: getTypeDetails(selectedItem.type).color, padding: '4px 8px', borderRadius: '4px' }}>
                                        {getTypeDetails(selectedItem.type).icon} {selectedItem.type}
                                    </span>
                                    <span style={{ fontSize: '0.75rem', background: `${getSeverityColor(selectedItem.severity)}22`, color: getSeverityColor(selectedItem.severity), padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                                        {selectedItem.severity}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setIsViewDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>

                        {selectedItem.source.includes('Auto') && selectedItem.status === 'Open' && (
                            <div style={{ background: 'rgba(255,193,7,0.1)', border: '1px solid #FFC107', color: '#FFC107', padding: '12px', borderRadius: '8px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                                <AlertTriangle size={16} /> AUTO-FLAGGED — Pending Review
                            </div>
                        )}

                        <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '24px' }}>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '16px', lineHeight: '1.4' }}>{selectedItem.desc}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.85rem' }}><Map size={16}/> {selectedItem.location} <span style={{ margin: '0 8px' }}>•</span> <Clock size={16}/> {new Date(selectedItem.time).toLocaleTimeString()}</div>
                        </div>

                        <h4 className="detail-label">DETECTION DETAILS</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Source</div>
                                <div style={{ fontSize: '0.85rem' }}>{selectedItem.source}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Detected By</div>
                                <div style={{ fontSize: '0.85rem' }}>{selectedItem.detectedBy}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Method</div>
                                <div style={{ fontSize: '0.85rem' }}>{selectedItem.method}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Confidence Score</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: `${selectedItem.confidence}%`, height: '100%', background: '#FFC107', borderRadius: '2px' }}></div></div>
                                    <span style={{ fontSize: '0.85rem', color: '#FFC107' }}>{selectedItem.confidence}%</span>
                                </div>
                            </div>
                        </div>

                        <h4 className="detail-label">EVIDENCE</h4>
                        <div style={{ background: 'rgba(0,0,0,0.5)', height: '150px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px', color: '#666', marginBottom: '24px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                            <Camera size={32} />
                            <div style={{ fontSize: '0.85rem' }}>Camera Snapshot Unavailable</div>
                            <button className="btn-cyber btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem', marginTop: '8px' }} onClick={() => showToast('Footage request sent to Operations', 'success')}>Request Footage</button>
                        </div>

                        <h4 className="detail-label">LINKED RECORDS</h4>
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
                            {selectedItem.linkedInc && <span style={{ padding: '6px 12px', borderRadius: '6px', background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.3)', color: '#FFC107', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}><LinkIcon size={14}/> {selectedItem.linkedInc}</span>}
                            {selectedItem.linkedOvr && <span style={{ padding: '6px 12px', borderRadius: '6px', background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)', color: '#00E5FF', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}><LinkIcon size={14}/> {selectedItem.linkedOvr}</span>}
                            {!selectedItem.linkedInc && !selectedItem.linkedOvr && <span style={{ color: '#666', fontSize: '0.85rem', fontStyle: 'italic' }}>No linked records found.</span>}
                        </div>

                        <div style={{ marginTop: 'auto', display: 'flex', gap: '12px' }}>
                            {selectedItem.source.includes('Auto') && selectedItem.status === 'Open' ? (
                                <>
                                    <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }} onClick={() => {
                                        setExceptions(exceptions.map(e => e.id === selectedItem.id ? { ...e, status: 'Resolved' } : e));
                                        showToast('Dismissed as False Positive', 'success');
                                        setIsViewDrawer(false);
                                    }}>Dismiss as False Positive</button>
                                    <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: 'rgba(255,193,7,0.1)', color: '#FFC107', border: '1px solid #FFC107', fontWeight: 'bold' }} onClick={() => {
                                        setExceptions(exceptions.map(e => e.id === selectedItem.id ? { ...e, status: 'Under Review' } : e));
                                        showToast('Flag Confirmed', 'success');
                                        setIsViewDrawer(false);
                                    }}>Confirm Flag</button>
                                </>
                            ) : (
                                <>
                                    {selectedItem.status !== 'Resolved' && <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#FFC107', borderColor: 'rgba(255,193,7,0.3)' }} onClick={() => setIsLinkModal(true)}>Link</button>}
                                    {selectedItem.status !== 'Resolved' && <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }} onClick={() => setIsEscalateModal(true)}>Escalate</button>}
                                    {selectedItem.status !== 'Resolved' && <button className="btn-cyber pulse-glow-amber" style={{ flex: 2, padding: '12px', background: '#00E676', color: '#000', fontWeight: 'bold' }} onClick={() => setIsResolveModal(true)}>MARK RESOLVED</button>}
                                </>
                            )}
                        </div>
                    </div>
                </>
            )}

            {/* Link Modal */}
            {isLinkModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>LINK EXCEPTION</h3>
                            <button onClick={() => setIsLinkModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', marginBottom: '24px', fontSize: '1.2rem', textAlign: 'center' }}>{selectedItem.id}</div>

                        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                            <button className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.85rem', background: linkForm.mode === 'Link Existing' ? 'rgba(41,121,255,0.2)' : 'transparent', border: `1px solid ${linkForm.mode === 'Link Existing' ? '#2979FF' : 'rgba(255,255,255,0.2)'}`, color: linkForm.mode === 'Link Existing' ? '#2979FF' : '#888' }} onClick={() => setLinkForm({...linkForm, mode: 'Link Existing'})}>Link Existing</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.85rem', background: linkForm.mode === 'Raise New' ? 'rgba(41,121,255,0.2)' : 'transparent', border: `1px solid ${linkForm.mode === 'Raise New' ? '#2979FF' : 'rgba(255,255,255,0.2)'}`, color: linkForm.mode === 'Raise New' ? '#2979FF' : '#888' }} onClick={() => setLinkForm({...linkForm, mode: 'Raise New'})}>Raise New</button>
                        </div>

                        {linkForm.mode === 'Link Existing' && (
                            <div style={{ marginBottom: '32px' }}>
                                <label className="detail-label">SEARCH INCIDENT OR OVERRIDE</label>
                                <div style={{ position: 'relative' }}>
                                    <input type="text" className="cyber-input-small" placeholder="E.g. INC-0042" value={linkForm.targetInc} onChange={e => setLinkForm({...linkForm, targetInc: e.target.value})} />
                                    <Search size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsLinkModal(false)}>Cancel</button>
                            <button className="btn-cyber pulse-glow-blue" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff', fontWeight: 'bold' }} onClick={handleLink}>CONFIRM LINK</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Resolve Modal */}
            {isResolveModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '500px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#00E676', display: 'flex', alignItems: 'center', gap: '12px' }}>RESOLVE EXCEPTION</h3>
                            <button onClick={() => setIsResolveModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontSize: '0.85rem', marginBottom: '4px' }}>{selectedItem.id}</div>
                            <div style={{ fontWeight: 'bold', color: getTypeDetails(selectedItem.type).color, marginBottom: '8px', fontSize: '0.9rem' }}>{selectedItem.type}</div>
                            <div style={{ fontSize: '0.85rem', color: '#ccc' }}>{selectedItem.desc}</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">RESOLUTION TYPE</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {['False Positive', 'Acknowledged', 'Escalated', 'No Action'].map(t => (
                                    <button key={t} className="btn-cyber" style={{ padding: '8px 12px', fontSize: '0.8rem', background: resolveForm.type === t ? 'rgba(0,230,118,0.2)' : 'transparent', border: `1px solid ${resolveForm.type === t ? '#00E676' : 'rgba(255,255,255,0.2)'}`, color: resolveForm.type === t ? '#00E676' : '#888' }} onClick={() => setResolveForm({...resolveForm, type: t})}>{t}</button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">RESOLUTION NOTES {resolveForm.type === 'Escalated' && <span style={{ color: '#ef4444' }}>*</span>}</label>
                            <textarea className="cyber-input-small custom-scroll" style={{ height: '80px', resize: 'none' }} placeholder="Add explanation or findings..." value={resolveForm.notes} onChange={e => setResolveForm({...resolveForm, notes: e.target.value})}></textarea>
                        </div>
                        
                        <div style={{ marginBottom: '32px', fontSize: '0.75rem', color: '#888' }}>
                            Resolved by: <span style={{ color: '#fff', fontWeight: 'bold' }}>Logged-in Guard (Badge #9921)</span>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsResolveModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000', fontWeight: 'bold' }} onClick={handleResolve}>MARK RESOLVED</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Escalate Modal */}
            {isEscalateModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px', border: '1px solid rgba(239,68,68,0.5)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}>ESCALATE EXCEPTION</h3>
                            <button onClick={() => setIsEscalateModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(239,68,68,0.1)', borderLeft: '3px solid #ef4444', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontSize: '0.85rem', marginBottom: '4px' }}>{selectedItem.id}</div>
                            <div style={{ fontSize: '0.9rem', color: '#fff' }}>{selectedItem.desc}</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">ESCALATE TO</label>
                            <div style={{ position: 'relative' }}>
                                <select className="cyber-input-small custom-select" style={{ background: '#111', appearance: 'none', WebkitAppearance: 'none', paddingRight: '32px' }} value={escalateForm.to} onChange={e => setEscalateForm({...escalateForm, to: e.target.value})}>
                                    <option>Shift Supervisor</option>
                                    <option>Operations Manager</option>
                                    <option>Admin / IT</option>
                                </select>
                                <ChevronDown size={16} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">REASON FOR ESCALATION</label>
                            <textarea className="cyber-input-small custom-scroll" style={{ height: '80px', resize: 'none' }} placeholder="Why does this need higher review?" value={escalateForm.reason} onChange={e => setEscalateForm({...escalateForm, reason: e.target.value})}></textarea>
                        </div>
                        
                        <div style={{ marginBottom: '32px' }}>
                            <label className="detail-label">URGENCY</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: escalateForm.urgency === 'Normal' ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${escalateForm.urgency === 'Normal' ? '#fff' : 'rgba(255,255,255,0.2)'}`, color: escalateForm.urgency === 'Normal' ? '#fff' : '#888' }} onClick={() => setEscalateForm({...escalateForm, urgency: 'Normal'})}>Normal</button>
                                <button className="btn-cyber" style={{ flex: 1, padding: '10px', fontSize: '0.8rem', background: escalateForm.urgency === 'Urgent' ? 'rgba(239,68,68,0.2)' : 'transparent', border: `1px solid ${escalateForm.urgency === 'Urgent' ? '#ef4444' : 'rgba(255,255,255,0.2)'}`, color: escalateForm.urgency === 'Urgent' ? '#ef4444' : '#888' }} onClick={() => setEscalateForm({...escalateForm, urgency: 'Urgent'})}>Urgent</button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsEscalateModal(false)}>Cancel</button>
                            <button className="btn-cyber pulse-glow-red" style={{ flex: 1, padding: '12px', background: '#ef4444', color: '#fff', fontWeight: 'bold' }} onClick={handleEscalate}>ESCALATE</button>
                        </div>
                    </div>
                </div>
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
                    {toast.type === 'success' ? <CheckCircle size={20} color="#00E676" /> : <AlertCircle size={20} color="#ef4444" />}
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
                
                .list-row:hover { background: rgba(255,255,255,0.05) !important; }

                .pulse-border-red { animation: pulseBorderRed 2s infinite; }
                @keyframes pulseBorderRed {
                    0% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: inset 2px 0 10px rgba(239,68,68,0); }
                    50% { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); box-shadow: inset 2px 0 20px rgba(239,68,68,0.1); }
                    100% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: inset 2px 0 10px rgba(239,68,68,0); }
                }
                
                .pulse-border-red-strong { animation: pulseBorderRedStrong 2s infinite; }
                @keyframes pulseBorderRedStrong {
                    0% { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 0 15px rgba(239,68,68,0.2); }
                    50% { border-color: #ef4444; box-shadow: 0 0 30px rgba(239,68,68,0.6); }
                    100% { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 0 15px rgba(239,68,68,0.2); }
                }

                .border-orange { border-left-color: #FF9800 !important; }
                .border-amber { border-left-color: #FFC107 !important; }

                .icon-btn-small { width: 28px; height: 28px; border-radius: 6px; border: none; background: rgba(255,255,255,0.05); color: #aaa; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
                .icon-btn-small:hover { background: rgba(255,255,255,0.15); color: #fff; transform: translateY(-2px); }

                .btn-cyber { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; font-family: "JetBrains Mono", monospace; border-radius: 8px; transition: all 0.2s; border: none; }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); }

                .cyber-input-small { width: 100%; border: 1px solid rgba(255,255,255,0.15); padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem; font-family: "Inter", sans-serif; transition: all 0.3s; background: rgba(0,0,0,0.5); outline: none; }
                .cyber-input-small:focus { border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }

                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { box-sizing: border-box; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
                .modal-content::-webkit-scrollbar { width: 6px; }
                .modal-content::-webkit-scrollbar-track { background: transparent; }
                .modal-content::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; text-transform: uppercase; }
                
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 2000; animation: fadeIn 0.3s ease-out; }
                .drawer-content { box-sizing: border-box; position: fixed; top: 0; right: 0; bottom: 0; width: 450px; background: rgba(15,15,20,0.95); border-left: 1px solid rgba(255,255,255,0.1); z-index: 2001; padding: 32px; box-shadow: -10px 0 30px rgba(0,0,0,0.5); animation: slideInRight 0.3s ease-out; display: flex; flex-direction: column; overflow-y: auto; }

                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                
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
                .pulse-glow-blue { animation: pulseGlowBlue 2s infinite; }
                @keyframes pulseGlowBlue {
                    0% { box-shadow: 0 0 10px rgba(41, 121, 255, 0.2); }
                    50% { box-shadow: 0 0 20px rgba(41, 121, 255, 0.6); }
                    100% { box-shadow: 0 0 10px rgba(41, 121, 255, 0.2); }
                }
                .pulse-icon { animation: pulseIcon 2s infinite; }
                @keyframes pulseIcon {
                    0% { opacity: 0.5; transform: scale(0.9); }
                    50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px currentColor; }
                    100% { opacity: 0.5; transform: scale(0.9); }
                }
            `}</style>
        </div>
    );
};

export default ExceptionLogs;
