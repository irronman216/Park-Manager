import React, { useState } from 'react';
import { 
    AlertTriangle, ShieldAlert, Activity, Flame, Wrench, UserX,
    Search, ChevronDown, Clock, CheckCircle, AlertCircle, Plus, Map, 
    X, Download, ArrowRight, UserPlus, ImageIcon, Check, History, Zap, ChevronRight
} from 'lucide-react';

export default function IncidentCommand() {
    // --------------------------------------------------------
    // STATE
    // --------------------------------------------------------
    const [viewMode, setViewMode] = useState('pipeline'); // 'pipeline' or 'heatmap'
    const [stageFilter, setStageFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [severityFilter, setSeverityFilter] = useState('All');
    const [showResolvedHistory, setShowResolvedHistory] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [modal, setModal] = useState(null); // 'raise', 'assign', 'escalate', 'resolve'
    const [toast, setToast] = useState(null);
    const [activeTab, setActiveTab] = useState('Details');
    
    // MOCK DATA
    const initialIncidents = [
        { id: 'INC-1042', type: 'Security', icon: ShieldAlert, color: '#2979FF', zone: 'North Gate', severity: 'Critical', status: 'Escalated', assignedTo: { name: 'Vikram Singh', avatar: 'VS', role: 'Security', state: 'On Scene' }, reportedAt: '12m ago', reporter: 'System Alert', reporterType: 'SYSTEM', desc: 'Unauthorized vehicle pushed through boom barrier. Driver refused to stop.', timer: 720 },
        { id: 'INC-1041', type: 'Medical', icon: Activity, color: '#E91E63', zone: 'Level B2', severity: 'High', status: 'In Progress', assignedTo: { name: 'Priya S.', avatar: 'PS', role: 'Medical', state: 'En Route' }, reportedAt: '18m ago', reporter: 'Staff Report', reporterType: 'STAFF', desc: 'Customer feeling faint near elevator C. Needs assistance.', timer: 1080 },
        { id: 'INC-1040', type: 'Equipment', icon: Wrench, color: '#00B0FF', zone: 'Level 1', severity: 'Medium', status: 'Assigned', assignedTo: { name: 'Ramesh P.', avatar: 'RP', role: 'Maintenance', state: 'Assigned' }, reportedAt: '25m ago', reporter: 'Sensor Node', reporterType: 'SENSOR', desc: 'Ticket dispenser offline at Entry 2. Flashing red error code.', timer: 1500 },
        { id: 'INC-1039', type: 'Staff Issue', icon: UserX, color: '#9C27B0', zone: 'Service Hub', severity: 'Low', status: 'Reported', assignedTo: null, reportedAt: '4m ago', reporter: 'Manager', reporterType: 'MANAGER', desc: 'Valet delay exceeding 20 minutes for ticket #4029.', timer: 240 },
        { id: 'INC-1038', type: 'Fire/Safety', icon: Flame, color: '#FF3D00', zone: 'Level B1', severity: 'Critical', status: 'Resolved', assignedTo: { name: 'Suresh V.', avatar: 'SV', role: 'Security', state: 'Completed' }, reportedAt: '2h ago', reporter: 'Smoke Detector', reporterType: 'SENSOR', desc: 'Smoke alarm triggered in B1 section 4. False alarm.', timer: 7200, resolvedAt: '1h 30m ago', resolvedBy: 'Manager' },
        { id: 'INC-1037', type: 'Unauthorized', icon: AlertTriangle, color: '#FFC107', zone: 'Roof Level', severity: 'High', status: 'Resolved', assignedTo: { name: 'Anil K.', avatar: 'AK', role: 'Security', state: 'Completed' }, reportedAt: '3h ago', reporter: 'CCTV', reporterType: 'SYSTEM', desc: 'Teens skateboarding on roof deck.', timer: 9000, resolvedAt: '2h 15m ago', resolvedBy: 'Vikram Singh' },
    ];
    
    const [incidents] = useState(initialIncidents);

    // --------------------------------------------------------
    // THEME & HELPERS
    // --------------------------------------------------------
    const STATUS_COLORS = {
        'Reported': '#FFC107', // Amber
        'Assigned': '#2979FF', // Blue
        'In Progress': '#9C27B0', // Purple
        'Escalated': '#FF9100', // Orange
        'Resolved': '#00E676', // Green
    };
    
    const SEV_COLORS = {
        'Critical': '#FF3D00',
        'High': '#FF9100',
        'Medium': '#FFC107', // Amber
        'Low': '#555555'
    };

    const REPORTER_COLORS = {
        'SYSTEM': '#2979FF',
        'STAFF': '#00E676',
        'SENSOR': '#00B0FF',
        'MANAGER': '#E91E63'
    };

    const showMsg = (msg, type='success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    // --------------------------------------------------------
    // DERIVED DATA
    // --------------------------------------------------------
    const activeIncidents = incidents.filter(i => i.status !== 'Resolved');
    const resolvedIncidents = incidents.filter(i => i.status === 'Resolved');
    
    const counts = {
        reported: activeIncidents.filter(i => i.status === 'Reported').length,
        assigned: activeIncidents.filter(i => i.status === 'Assigned').length,
        inProgress: activeIncidents.filter(i => i.status === 'In Progress').length,
        escalated: activeIncidents.filter(i => i.status === 'Escalated').length,
        resolved: resolvedIncidents.length,
    };

    let filtered = activeIncidents;
    if (stageFilter !== 'All') filtered = filtered.filter(i => i.status === stageFilter);
    if (typeFilter !== 'All') filtered = filtered.filter(i => i.type === typeFilter);
    if (severityFilter !== 'All') filtered = filtered.filter(i => i.severity === severityFilter);
    if (search) {
        const lower = search.toLowerCase();
        filtered = filtered.filter(i => i.id.toLowerCase().includes(lower) || i.type.toLowerCase().includes(lower) || i.zone.toLowerCase().includes(lower) || i.desc.toLowerCase().includes(lower));
    }

    const spotlight = activeIncidents.find(i => i.severity === 'Critical' || i.status === 'Escalated') || activeIncidents[0];

    // Donut chart logic
    const typeDistribution = {};
    activeIncidents.forEach(i => { typeDistribution[i.type] = (typeDistribution[i.type] || 0) + 1; });
    const donutData = Object.keys(typeDistribution).map(k => ({ type: k, count: typeDistribution[k], color: initialIncidents.find(i => i.type === k)?.color || '#fff' }));
    let cumulativePercent = 0;
    
    // --------------------------------------------------------
    // RENDER COMPONENTS
    // --------------------------------------------------------
    const renderPipelineStage = (label, status, count) => {
        const isActive = stageFilter === status;
        const color = STATUS_COLORS[status];
        
        return (
            <div onClick={() => setStageFilter(isActive ? 'All' : status)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', opacity: stageFilter === 'All' || isActive ? 1 : 0.5, transition: 'all 0.2s', padding: '12px', background: isActive ? `rgba(255,255,255,0.08)` : 'transparent', borderRadius: '12px', border: isActive ? `1px solid ${color}44` : '1px solid transparent' }} className="pipeline-stage">
                <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: isActive ? '#fff' : '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', transition: 'color 0.2s' }}>{label}</div>
                {count > 0 ? (
                    <div style={{ background: `${color}22`, color: color, padding: '4px 16px', borderRadius: '20px', fontSize: '1.2rem', fontWeight: '900', border: `1px solid ${color}44`, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {count} {isActive && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, animation: 'pulse 2s infinite' }} />}
                    </div>
                ) : (
                    <div style={{ background: `transparent`, color: '#666', padding: '4px 16px', borderRadius: '20px', fontSize: '1.2rem', fontWeight: '900', border: `1px dashed #444`, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        0
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>
            
            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0, color: '#fff' }}>Incident Command</h1>
                        <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>ON DUTY: MANAGER</span>
                    </div>
                    <p style={{ color: '#888', margin: 0, fontSize: '1rem' }}>Log, track, and resolve live facility incidents</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => showMsg('Exporting Incident Log...')} style={{ padding: '8px 16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }} className="btn-hover">
                        <Download size={14}/> Export Log
                    </button>
                    
                    <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.1)', margin: '0 8px' }}></div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#FF3D00', fontSize: '0.9rem', fontWeight: 'bold' }}>🔴 Active: {activeIncidents.length}</span>
                        </div>
                        <div style={{ background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#FFC107', fontSize: '0.9rem', fontWeight: 'bold' }}>🟡 Reported: {counts.reported}</span>
                        </div>
                        <div style={{ background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.2)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#00E676', fontSize: '0.9rem', fontWeight: 'bold' }}>✓ Resolved: {counts.resolved}</span>
                        </div>
                    </div>
                    
                    <button onClick={() => setModal('raise')} style={{ background: '#E91E63', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 0 15px rgba(233, 30, 99, 0.4)' }} className="btn-hover pulse-button">
                        <Plus size={18} /> Raise Incident
                    </button>
                </div>
            </div>

            {/* TOGGLE TABS */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '24px' }}>
                <button onClick={() => setViewMode('pipeline')} style={{ padding: '12px 24px', background: 'transparent', border: 'none', borderBottom: viewMode === 'pipeline' ? '2px solid #E91E63' : '2px solid transparent', color: viewMode === 'pipeline' ? '#fff' : '#888', fontWeight: viewMode === 'pipeline' ? 'bold' : 'normal', cursor: 'pointer', fontSize: '0.9rem' }}>Command Pipeline</button>
                <button onClick={() => setViewMode('heatmap')} style={{ padding: '12px 24px', background: 'transparent', border: 'none', borderBottom: viewMode === 'heatmap' ? '2px solid #E91E63' : '2px solid transparent', color: viewMode === 'heatmap' ? '#fff' : '#888', fontWeight: viewMode === 'heatmap' ? 'bold' : 'normal', cursor: 'pointer', fontSize: '0.9rem' }}>Zone Risk Heatmap</button>
            </div>

            {viewMode === 'pipeline' ? (
                <>
                    {/* PIPELINE SECTION */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                        {renderPipelineStage('Reported', 'Reported', counts.reported)}
                        <ChevronRight size={24} color="#666" />
                        {renderPipelineStage('Assigned', 'Assigned', counts.assigned)}
                        <ChevronRight size={24} color="#666" />
                        {renderPipelineStage('In Progress', 'In Progress', counts.inProgress)}
                        <ChevronRight size={24} color="#666" />
                        {renderPipelineStage('Escalated', 'Escalated', counts.escalated)}
                        <ChevronRight size={24} color="#666" />
                        {renderPipelineStage('Resolved', 'Resolved', counts.resolved)}
                    </div>

                    {/* MAIN 2-COLUMN LAYOUT */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                        
                        {/* LEFT COLUMN: FILTERS & MAIN TABLE */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                                
                                {/* Filters */}
                                <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                        <div style={{ position: 'relative', width: '300px' }}>
                                            <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                            <input type="text" placeholder="Search by ID, zone, or staff..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 16px 10px 42px', borderRadius: '12px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <span style={{ color: '#888', fontSize: '0.8rem' }}>Severity:</span>
                                            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                                                {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => (
                                                    <button key={s} onClick={() => setSeverityFilter(s)} style={{ padding: '6px 12px', background: severityFilter === s ? (s==='Critical' ? '#FF3D00' : s==='High' ? '#FF9100' : s==='Medium' ? '#FFC107' : s==='Low' ? '#444' : '#444') : 'transparent', border: 'none', borderRadius: '4px', color: severityFilter === s ? (s==='Medium' ? '#000' : '#fff') : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', fontWeight: severityFilter === s ? 'bold' : 'normal' }}>{s}</button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {['All', 'Security', 'Medical', 'Equipment', 'Fire/Safety', 'Staff Issue', 'Unauthorized'].map(t => (
                                            <button key={t} onClick={() => setTypeFilter(t)} style={{ padding: '6px 14px', borderRadius: '20px', border: typeFilter === t ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: typeFilter === t ? 'rgba(255,255,255,0.1)' : 'transparent', color: typeFilter === t ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>{t}</button>
                                        ))}
                                    </div>
                                </div>

                                {/* Table */}
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                        <thead>
                                            <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <th style={{ padding: '16px 20px' }}>ID</th>
                                                <th style={{ padding: '16px 20px' }}>Type & Zone</th>
                                                <th style={{ padding: '16px 20px' }}>Severity</th>
                                                <th style={{ padding: '16px 20px' }}>Status</th>
                                                <th style={{ padding: '16px 20px' }}>Assigned To</th>
                                                <th style={{ padding: '16px 20px' }}>Reported</th>
                                                <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filtered.map(inc => {
                                                const Icon = inc.icon;
                                                const isCritical = inc.severity === 'Critical';
                                                const isUnassigned = !inc.assignedTo;
                                                const isEscalated = inc.status === 'Escalated';
                                                
                                                let rowBg = 'transparent';
                                                let leftBorder = 'transparent';
                                                if (isCritical) { rowBg = 'rgba(255,61,0,0.03)'; leftBorder = '#FF3D00'; }
                                                else if (isEscalated) { leftBorder = '#FF9100'; }
                                                else if (isUnassigned) { leftBorder = '#FFC107'; }
                                                
                                                return (
                                                    <tr key={inc.id} onClick={() => setSelectedIncident(inc)} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: rowBg, borderLeft: `3px solid ${leftBorder}`, cursor: 'pointer', transition: 'all 0.2s' }} className="staff-row" title={inc.desc}>
                                                        <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: '900', letterSpacing: '0.5px' }}>{inc.id}</td>
                                                        <td style={{ padding: '16px 20px' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                <div style={{ background: `${inc.color}22`, color: inc.color, padding: '6px', borderRadius: '8px' }}><Icon size={16} /></div>
                                                                <div>
                                                                    <div style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{inc.type}</div>
                                                                    <div style={{ color: '#888', fontSize: '0.75rem', marginTop: '2px' }}>{inc.zone}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '16px 20px' }}>
                                                            <span style={{ 
                                                                color: inc.severity === 'Low' ? '#ddd' : (inc.severity === 'Medium' ? '#000' : '#fff'), 
                                                                background: inc.severity === 'Low' ? '#333' : SEV_COLORS[inc.severity], 
                                                                padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' 
                                                            }}>
                                                                {inc.severity}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '16px 20px' }}>
                                                            <span style={{ color: STATUS_COLORS[inc.status], fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: STATUS_COLORS[inc.status] }} /> {inc.status}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '16px 20px' }}>
                                                            {inc.assignedTo ? (
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#fff' }}>{inc.assignedTo.avatar}</div>
                                                                    <div>
                                                                        <div style={{ color: '#ccc', fontSize: '0.85rem', fontWeight: 'bold' }}>{inc.assignedTo.name}</div>
                                                                        <div style={{ color: '#888', fontSize: '0.7rem' }}>{inc.assignedTo.role}</div>
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <div style={{ color: '#FFC107', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FFC107', animation: 'pulse 1.5s infinite' }}></div>
                                                                    <AlertCircle size={14} /> Unassigned
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td style={{ padding: '16px 20px' }}>
                                                            <div style={{ color: '#fff', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}><Clock size={12}/> {inc.reportedAt}</div>
                                                            <div style={{ color: '#888', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <span style={{ background: `${REPORTER_COLORS[inc.reporterType]}22`, color: REPORTER_COLORS[inc.reporterType], padding: '2px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 'bold' }}>{inc.reporterType}</span>
                                                                {inc.reporter}
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                            <button onClick={(e) => { e.stopPropagation(); setSelectedIncident(inc); }} style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', marginRight: '8px' }} className="btn-hover">View</button>
                                                            <button onClick={(e) => { e.stopPropagation(); setModal('assign'); }} style={{ background: 'transparent', border: 'none', color: isUnassigned ? '#FFC107' : '#666', cursor: 'pointer', padding: '6px', borderRadius: '4px' }} className="btn-hover" title="Assign Responder"><UserPlus size={16} /></button>
                                                            <button onClick={(e) => { e.stopPropagation(); setModal('escalate'); }} style={{ background: 'transparent', border: 'none', color: '#FF9100', cursor: 'pointer', padding: '6px', borderRadius: '4px', marginLeft: '4px' }} className="btn-hover" title="Quick Escalate"><Zap size={16} /></button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                            {filtered.length === 0 && (
                                                <tr>
                                                    <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>No active incidents matching filters.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            
                            {/* BOTTOM LOG */}
                            <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                                <div onClick={() => setShowResolvedHistory(!showResolvedHistory)} style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }} className="staff-row">
                                    <div style={{ color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><History size={18} color="#00E676" /> Resolved Incident Log ({resolvedIncidents.length})</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <ChevronDown size={16} color="#888" style={{ transform: showResolvedHistory ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'all 0.3s' }} />
                                    </div>
                                </div>
                                {showResolvedHistory && (
                                    <div style={{ overflowX: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', opacity: 0.7 }}>
                                            <thead>
                                                <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                    <th style={{ padding: '12px 20px' }}>ID</th>
                                                    <th style={{ padding: '12px 20px' }}>Type</th>
                                                    <th style={{ padding: '12px 20px' }}>Severity</th>
                                                    <th style={{ padding: '12px 20px' }}>Resolved By</th>
                                                    <th style={{ padding: '12px 20px' }}>Closed At</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {resolvedIncidents.map(inc => (
                                                    <tr key={inc.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', borderLeft: `3px solid #00E676` }}>
                                                        <td style={{ padding: '12px 20px', fontFamily: 'monospace', color: '#fff', fontSize: '0.8rem' }}><strike>{inc.id}</strike></td>
                                                        <td style={{ padding: '12px 20px', color: '#ccc', fontSize: '0.8rem' }}>{inc.type}</td>
                                                        <td style={{ padding: '12px 20px', fontSize: '0.8rem' }}><strike style={{ color: SEV_COLORS[inc.severity] }}>{inc.severity}</strike></td>
                                                        <td style={{ padding: '12px 20px', color: '#ccc', fontSize: '0.8rem' }}>{inc.resolvedBy}</td>
                                                        <td style={{ padding: '12px 20px', color: '#888', fontSize: '0.8rem' }}>{inc.resolvedAt}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* RIGHT COLUMN */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {/* Panel 1: Spotlight */}
                            {spotlight && (
                                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.6)', borderRadius: '20px', border: `1px solid ${SEV_COLORS[spotlight.severity]}44`, padding: '24px', position: 'relative', overflow: 'hidden', boxShadow: spotlight.severity === 'Critical' ? '0 0 40px rgba(255,61,0,0.1)' : 'none' }}>
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(90deg, ${SEV_COLORS[spotlight.severity]}, transparent)` }}></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ color: spotlight.severity === 'Medium' ? '#000' : '#fff', background: SEV_COLORS[spotlight.severity], padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>{spotlight.severity.toUpperCase()}</span>
                                            <span style={{ color: '#00B0FF', fontWeight: '900', fontFamily: 'monospace', letterSpacing: '0.5px' }}>{spotlight.id}</span>
                                        </div>
                                        <div style={{ color: '#FF3D00', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14}/> Open for 24m</div>
                                    </div>
                                    
                                    <h3 style={{ margin: '0 0 8px 0', color: '#fff', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}><spotlight.icon size={20} color={spotlight.color} /> {spotlight.type} at {spotlight.zone}</h3>
                                    <p style={{ color: '#fff', fontSize: '1.05rem', lineHeight: '1.5', margin: '0 0 20px 0' }}>{spotlight.desc}</p>
                                    
                                    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>RESPONDER</div>
                                            {spotlight.assignedTo ? (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold', color: '#fff' }}>{spotlight.assignedTo.avatar}</div>
                                                    <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 'bold' }}>{spotlight.assignedTo.name}</span>
                                                </div>
                                            ) : (
                                                <span style={{ color: '#FFC107', fontWeight: 'bold', fontSize: '0.9rem' }}>⚠ UNASSIGNED</span>
                                            )}
                                        </div>
                                        {spotlight.assignedTo && (
                                            <span style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(0, 230, 118, 0.3)' }}>{spotlight.assignedTo.state}</span>
                                        )}
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <button onClick={() => { setSelectedIncident(spotlight); setModal('assign'); }} style={{ padding: '12px', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.3)', color: '#2979FF', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }} className="btn-hover">{spotlight.assignedTo ? 'Reassign' : 'Assign Responder'}</button>
                                        <button onClick={() => { setSelectedIncident(spotlight); setModal('escalate'); }} style={{ padding: '12px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.3)', color: '#FF3D00', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }} className="btn-hover">Escalate</button>
                                        <button onClick={() => setSelectedIncident(spotlight)} style={{ gridColumn: 'span 2', padding: '14px', background: '#fff', border: 'none', color: '#000', borderRadius: '8px', fontWeight: '900', cursor: 'pointer', fontSize: '0.95rem' }} className="btn-hover">View Full Details</button>
                                        <button onClick={() => { setSelectedIncident(spotlight); setModal('resolve'); }} style={{ gridColumn: 'span 2', padding: '12px', background: 'transparent', border: '1px solid #00E676', color: '#00E676', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem' }} className="btn-hover">Mark Resolved...</button>
                                    </div>
                                </div>
                            )}

                            {/* Panel 2: Breakdown */}
                            <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                                <h3 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', color: '#fff' }}>Incident Types</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                                    <div style={{ position: 'relative', width: '140px', height: '140px' }}>
                                        <svg width="140" height="140" viewBox="0 0 100 100">
                                            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                                            {donutData.map((d, i) => {
                                                const percent = d.count / activeIncidents.length;
                                                const dash = percent * 251.2; // 2 * pi * 40
                                                const offset = 251.2 - cumulativePercent * 251.2;
                                                cumulativePercent += percent;
                                                return (
                                                    <circle key={i} cx="50" cy="50" r="40" fill="none" stroke={d.color} strokeWidth="14" strokeDasharray={`${dash} ${251.2 - dash}`} strokeDashoffset={offset} transform="rotate(-90 50 50)" style={{ transition: 'all 1s ease-out', cursor: 'pointer' }} className="donut-segment" >
                                                        <title>{d.type}: {Math.round(percent * 100)}% ({d.count})</title>
                                                    </circle>
                                                );
                                            })}
                                        </svg>
                                        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                                            <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#fff' }}>{activeIncidents.length}</div>
                                            <div style={{ fontSize: '0.65rem', color: '#888', fontWeight: 'bold' }}>TOTAL</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                                        {donutData.map((d, i) => (
                                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '10px', height: '10px', borderRadius: '50%', background: d.color }} /> <span style={{ color: '#ccc' }}>{d.type}</span></div>
                                                <span style={{ color: '#fff', fontWeight: 'bold' }}>{d.count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Panel 3: Response Tracker */}
                            <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                                <h3 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', color: '#fff' }}>Response Time Tracker</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '0.85rem', color: '#ccc' }}>Avg Response Time</span>
                                            <span style={{ fontSize: '0.9rem', color: '#FF9100', fontWeight: 'bold' }}>4m 20s</span>
                                        </div>
                                        <div style={{ position: 'relative', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: '70%', height: '100%', background: '#FF9100' }}></div>
                                            {/* Target Tick at ~ 50% for 3m vs 6m max */}
                                            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '2px', background: '#fff', zIndex: 2, boxShadow: '0 0 5px rgba(0,0,0,0.5)' }}></div>
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: '#666', marginTop: '6px', textAlign: 'right' }}>Target: 3m</div>
                                    </div>
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '0.85rem', color: '#ccc' }}>Avg Resolution Time</span>
                                            <span style={{ fontSize: '0.9rem', color: '#00E676', fontWeight: 'bold' }}>12m</span>
                                        </div>
                                        <div style={{ position: 'relative', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: '60%', height: '100%', background: '#00E676' }}></div>
                                            {/* Target Tick at 75% for 15m vs 20m max */}
                                            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '75%', width: '2px', background: '#fff', zIndex: 2, boxShadow: '0 0 5px rgba(0,0,0,0.5)' }}></div>
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: '#666', marginTop: '6px', textAlign: 'right' }}>Target: 15m</div>
                                    </div>
                                    <div style={{ background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.2)', padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.85rem', color: '#FF3D00', fontWeight: 'bold' }}>Unassigned &gt; 5min</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <span style={{ fontSize: '1.4rem', color: '#FF3D00', fontWeight: '900' }}>1</span>
                                            <button onClick={() => setStageFilter('Reported')} style={{ background: 'transparent', border: '1px solid #FF3D00', color: '#FF3D00', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }} className="btn-hover">
                                                View &rarr;
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                /* HEATMAP VIEW */
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h2 style={{ color: '#fff', marginBottom: '8px' }}>Zone Risk Heatmap</h2>
                    <p style={{ color: '#888', marginBottom: '40px' }}>Historical incident frequency by zone for the current month.</p>
                    
                    <div style={{ width: '100%', maxWidth: '800px', aspectRatio: '16/9', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px dashed rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                        {/* Mock SVG Floorplan Heatmap */}
                        <svg width="100%" height="100%" viewBox="0 0 800 450">
                            <rect x="50" y="50" width="300" height="150" fill="rgba(0,230,118,0.2)" stroke="#333" strokeWidth="2" />
                            <text x="200" y="125" fill="#fff" fontSize="14" textAnchor="middle">Level 1 (Low Risk)</text>

                            <rect x="50" y="220" width="300" height="150" fill="rgba(255,61,0,0.4)" stroke="#333" strokeWidth="2" />
                            <text x="200" y="295" fill="#fff" fontSize="14" textAnchor="middle">Level B1 (High Risk)</text>

                            <rect x="380" y="50" width="150" height="320" fill="rgba(255,193,7,0.3)" stroke="#333" strokeWidth="2" />
                            <text x="455" y="210" fill="#fff" fontSize="14" textAnchor="middle">Service Hub</text>

                            <rect x="560" y="50" width="200" height="100" fill="rgba(255,61,0,0.6)" stroke="#333" strokeWidth="2" />
                            <text x="660" y="105" fill="#fff" fontSize="14" textAnchor="middle">North Gate (Critical)</text>

                            <rect x="560" y="170" width="200" height="200" fill="rgba(0,230,118,0.1)" stroke="#333" strokeWidth="2" />
                            <text x="660" y="270" fill="#fff" fontSize="14" textAnchor="middle">South Gate</text>
                        </svg>
                    </div>
                </div>
            )}

            {/* SIDE PANEL: INCIDENT DETAILS */}
            {selectedIncident && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end', animation: 'fadeIn 0.2s' }}>
                    <div style={{ width: '600px', background: '#0a0a0a', height: '100%', borderLeft: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                        
                        {/* Header */}
                        <div style={{ padding: '32px 32px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
                            <button onClick={() => setSelectedIncident(null)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }} className="btn-hover"><X size={16} /></button>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                <span style={{ fontFamily: 'monospace', color: '#00B0FF', fontSize: '1.2rem', fontWeight: '900', letterSpacing: '0.5px' }}>{selectedIncident.id}</span>
                                <span style={{ background: `${selectedIncident.color}22`, color: selectedIncident.color, padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}><selectedIncident.icon size={14}/> {selectedIncident.type}</span>
                                <span style={{ background: selectedIncident.severity === 'Low' ? '#333' : SEV_COLORS[selectedIncident.severity], color: selectedIncident.severity === 'Medium' ? '#000' : (selectedIncident.severity === 'Low' ? '#ddd' : '#fff'), padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>{selectedIncident.severity.toUpperCase()}</span>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: '#888', fontSize: '0.8rem' }}>Status:</span>
                                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', color: STATUS_COLORS[selectedIncident.status], fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} className="btn-hover">
                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: STATUS_COLORS[selectedIncident.status] }} /> {selectedIncident.status} <ChevronDown size={14} color="#666"/>
                                    </div>
                                </div>
                                <div style={{ color: selectedIncident.status === 'Resolved' ? '#00E676' : '#FF3D00', fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Clock size={16}/> {selectedIncident.status === 'Resolved' ? 'Closed' : 'Open: 24m 12s'}
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '0 32px' }}>
                            {['Details', 'Timeline', 'Responders', 'Evidence', 'Resolution'].map(tab => (
                                <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '16px 20px', background: 'transparent', border: 'none', borderBottom: activeTab === tab ? `2px solid #E91E63` : '2px solid transparent', color: activeTab === tab ? '#fff' : '#888', fontWeight: activeTab === tab ? 'bold' : 'normal', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem' }}>
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
                            {activeTab === 'Details' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                    <div>
                                        <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Description</div>
                                        <div style={{ color: '#fff', fontSize: '1.05rem', lineHeight: '1.6', background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>{selectedIncident.desc}</div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Location</div>
                                            <div style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><Map size={18} color="#2979FF" /> {selectedIncident.zone}</div>
                                        </div>
                                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '8px' }}>Reporter</div>
                                            <div style={{ fontSize: '1rem', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ background: `${REPORTER_COLORS[selectedIncident.reporterType]}22`, color: REPORTER_COLORS[selectedIncident.reporterType], padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem' }}>{selectedIncident.reporterType}</span>
                                                {selectedIncident.reporter}
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 12px 0', color: '#ccc' }}>Quick Actions</h4>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                            <button onClick={() => setModal('assign')} style={{ padding: '12px', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.3)', color: '#2979FF', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><UserPlus size={16} /> Assign Staff</button>
                                            <button onClick={() => setModal('escalate')} style={{ padding: '12px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.3)', color: '#FF3D00', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><AlertTriangle size={16} /> Escalate</button>
                                            <button onClick={() => { setActiveTab('Timeline'); showMsg('Enter note in timeline'); }} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><Plus size={16} /> Add Update</button>
                                            <button onClick={() => { setActiveTab('Resolution'); setModal('resolve'); }} style={{ padding: '12px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', color: '#00E676', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover"><CheckCircle size={16} /> Mark Resolved</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {activeTab === 'Timeline' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <input type="text" placeholder="Add a timeline update..." style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                                        <button onClick={() => showMsg('Update logged')} style={{ background: '#E91E63', color: '#fff', border: 'none', padding: '0 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Post</button>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0', position: 'relative' }}>
                                        <div style={{ position: 'absolute', left: '15px', top: '10px', bottom: '10px', width: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }}></div>
                                        {[
                                            { time: '18:28', user: 'Manager', msg: 'Escalated severity to Critical. Notified Admin.', type: 'alert' },
                                            { time: '18:19', user: 'Vikram Singh', msg: 'On my way to zone. ETA 2 mins.', type: 'msg' },
                                            { time: '18:16', user: 'System', msg: 'Assigned to Vikram Singh.', type: 'sys' },
                                            { time: '18:14', user: 'System', msg: 'Incident automatically reported.', type: 'sys' }
                                        ].map((t, i) => (
                                            <div key={i} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1, paddingBottom: '24px' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#111', border: `2px solid ${t.type === 'alert' ? '#FF3D00' : t.type === 'msg' ? '#2979FF' : '#444'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: t.type === 'alert' ? '#FF3D00' : t.type === 'msg' ? '#2979FF' : '#444' }} />
                                                </div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                        <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' }}>{t.user}</span>
                                                        <span style={{ color: '#666', fontSize: '0.75rem' }}>{t.time}</span>
                                                    </div>
                                                    <div style={{ color: '#aaa', fontSize: '0.85rem', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>{t.msg}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'Responders' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                        <h4 style={{ margin: 0, color: '#fff' }}>Assigned Responders</h4>
                                        <button onClick={() => setModal('assign')} style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #E91E63', color: '#E91E63', borderRadius: '8px', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">+ Add Responder</button>
                                    </div>
                                    {selectedIncident.assignedTo ? (
                                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid #2979FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>{selectedIncident.assignedTo.avatar}</div>
                                                <div>
                                                    <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.05rem', marginBottom: '2px' }}>{selectedIncident.assignedTo.name}</div>
                                                    <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>{selectedIncident.assignedTo.role}</div>
                                                    <div style={{ color: '#00E676', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}><span style={{ fontSize: '1rem' }}>●</span> {selectedIncident.assignedTo.state}</div>
                                                </div>
                                            </div>
                                            <button style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold' }} className="btn-hover">Message</button>
                                        </div>
                                    ) : (
                                        <div style={{ padding: '32px', textAlign: 'center', color: '#888', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.1)' }}>No responders assigned yet.</div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'Evidence' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ border: '2px dashed rgba(255,255,255,0.1)', padding: '50px', borderRadius: '12px', textAlign: 'center', color: '#888', cursor: 'pointer' }} className="btn-hover">
                                        <ImageIcon size={40} style={{ marginBottom: '16px', opacity: 0.5 }} />
                                        <div style={{ fontSize: '1rem' }}>Click or drag to upload photos/documents</div>
                                    </div>
                                </div>
                            )}
                            
                            {activeTab === 'Resolution' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '10px' }}>Resolution Type</label>
                                        <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '14px', borderRadius: '8px', outline: 'none', cursor: 'pointer', fontSize: '0.95rem' }}>
                                            <option>Resolved Internally</option>
                                            <option>Escalated to External</option>
                                            <option>False Alarm</option>
                                            <option>Referred to Admin</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '10px' }}>Resolution Notes</label>
                                        <textarea rows="5" placeholder="Detail how this was resolved..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '14px', color: '#fff', outline: 'none', resize: 'none', fontSize: '0.95rem' }}></textarea>
                                    </div>
                                    <button onClick={() => { showMsg('Incident closed successfully'); setSelectedIncident(null); }} style={{ width: '100%', padding: '16px', background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.5)', color: '#FF3D00', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.05rem', marginTop: '10px' }} className="btn-hover">Close Incident</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MODALS */}
            {modal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn 0.2s' }}>
                    <div style={{ width: '500px', background: '#111', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, color: '#fff' }}>
                                {modal === 'raise' ? 'Raise Incident' : modal === 'assign' ? 'Assign Responder' : modal === 'escalate' ? 'Escalate Incident' : 'Resolve Incident'}
                            </h3>
                            <button onClick={() => setModal(null)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><X size={20}/></button>
                        </div>
                        <div style={{ padding: '24px' }}>
                            {modal === 'raise' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <input type="text" placeholder="Incident Title/Description" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                            <option>Select Type...</option><option>Security</option><option>Medical</option>
                                        </select>
                                        <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                            <option>Select Zone...</option><option>North Gate</option><option>Level 1</option>
                                        </select>
                                    </div>
                                    <button onClick={() => { showMsg('Incident raised'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>Raise Incident</button>
                                </div>
                            )}
                            {modal === 'assign' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ color: '#888', fontSize: '0.85rem' }}>Select a responder to assign to {selectedIncident?.id}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto' }}>
                                        {['Vikram Singh (Security)', 'Priya S. (Medical)', 'Ramesh P. (Maintenance)'].map((s, i) => (
                                            <div key={i} onClick={() => { showMsg(`Assigned to ${s.split(' ')[0]}`); setModal(null); }} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', color: '#fff', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between' }} className="btn-hover">
                                                <span>{s}</span> <span style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: 'bold' }}>Available</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {modal === 'escalate' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ color: '#888', fontSize: '0.85rem' }}>Current Severity: <span style={{ color: SEV_COLORS[selectedIncident?.severity] }}>{selectedIncident?.severity}</span></div>
                                    <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '14px', borderRadius: '8px', outline: 'none' }}>
                                        <option>Escalate to Critical</option>
                                        <option>Notify Admin / Emergency Services</option>
                                    </select>
                                    <textarea rows="3" placeholder="Reason for escalation..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '14px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Incident escalated'); setModal(null); }} style={{ padding: '14px', background: '#FF3D00', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Confirm Escalation</button>
                                </div>
                            )}
                            {modal === 'resolve' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ color: '#888', fontSize: '0.85rem' }}>You are about to close {selectedIncident?.id}</div>
                                    <textarea rows="3" placeholder="Quick resolution note..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '14px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Incident resolved'); setModal(null); }} style={{ padding: '14px', background: '#00E676', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Close Incident</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: toast.type === 'error' ? '#FF3D00' : toast.type === 'info' ? '#2979FF' : '#00E676', color: '#fff', padding: '16px 24px', borderRadius: '12px', zIndex: 3000, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', animation: 'slideUp 0.3s ease-out' }}>
                    {toast.type === 'error' ? <X size={20} /> : <Check size={20} />}
                    {toast.msg}
                </div>
            )}

            <style>{`
                @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
                @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
                .btn-hover:hover { background: rgba(255,255,255,0.15) !important; border-color: rgba(255,255,255,0.3) !important; transform: translateY(-1px); }
                .staff-row:hover { background: rgba(255,255,255,0.03) !important; }
                .pipeline-stage:hover { background: rgba(255,255,255,0.1) !important; }
                .pipeline-stage:hover div:first-child { color: #fff !important; }
                .pulse-button { animation: pulse 2s infinite; }
                .donut-segment:hover { opacity: 0.8; stroke-width: 16; }
            `}</style>
        </div>
    );
}
