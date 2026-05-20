import React, { useState } from 'react';
import { 
    CheckCircle, AlertTriangle, AlertCircle, FileText, Wrench, 
    Search, Download, Plus, MapPin, 
    MoreHorizontal, Zap, Flame, Camera, 
    Activity, ShieldCheck, X, ChevronDown
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Circular gauge SVG
const ComplianceRing = ({ val, size = 160 }) => {
    const r = (size - 20) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (val / 100) * circ;
    return (
        <div style={{ position: 'relative', width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                <circle 
                    cx={size/2} cy={size/2} r={r} fill="none" stroke="#E91E63" strokeWidth="12" 
                    strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" 
                    transform={`rotate(-90 ${size/2} ${size/2})`}
                    style={{ filter: 'drop-shadow(0 0 8px rgba(233,30,99,0.5))' }}
                />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff' }}>{val}%</span>
                <span style={{ fontSize: '0.8rem', color: '#00E676', fontWeight: 'bold' }}>↑ 2% from last week</span>
            </div>
        </div>
    );
};

export default function SafetyCompliance() {
    const [activeTab, setActiveTab] = useState('Inspections');
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [showAuditLog, setShowAuditLog] = useState(false);
    const [chartRange, setChartRange] = useState('30 Days');
    const [modal, setModal] = useState(null);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [toast, setToast] = useState(null);

    const showMsg = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    // --- MOCK DATA ---
    const topStats = { compliantZones: 6, totalZones: 8, openViolations: 3, overdueInspections: 2, expiringCerts: 4, equipmentDue: 5 };

    const inspectionsData = [
        { id: 'INS-0041', zone: 'North Gate', type: 'ELECTRICAL', typeIcon: <Zap size={14}/>, inspector: { name: 'Vikram S.', role: 'Security', avatar: 'VS' }, scheduled: 'Today, 14:00 (2h ago)', status: 'Completed', score: 94 },
        { id: 'INS-0042', zone: 'Level B2', type: 'FIRE', typeIcon: <Flame size={14}/>, inspector: { name: 'Priya M.', role: 'Safety', avatar: 'PM' }, scheduled: 'Today, 16:30 (In 30m)', status: 'In Progress', score: null },
        { id: 'INS-0043', zone: 'Service Hub', type: 'HYGIENE', typeIcon: <Activity size={14}/>, inspector: { name: 'Ramesh P.', role: 'Maint', avatar: 'RP' }, scheduled: 'Yesterday, 09:00', status: 'Overdue', score: null },
        { id: 'INS-0044', zone: 'Level 1', type: 'STRUCTURAL', typeIcon: <Wrench size={14}/>, inspector: { name: 'Anita D.', role: 'Engineer', avatar: 'AD' }, scheduled: 'Tomorrow, 10:00', status: 'Scheduled', score: null },
        { id: 'INS-0045', zone: 'Level B1', type: 'GENERAL', typeIcon: <ShieldCheck size={14}/>, inspector: { name: 'Vikram S.', role: 'Security', avatar: 'VS' }, scheduled: '2 Days Ago', status: 'Completed', score: 78 }
    ];

    const violationsData = [
        { id: 'VIO-0017', desc: 'Blocked Fire Exit', zone: 'Level B1', severity: 'Critical', raisedBy: { name: 'System', avatar: 'SYS', isSystem: true }, status: 'Open', deadline: 'Today, 18:00' },
        { id: 'VIO-0018', desc: 'Spill near Elevator C', zone: 'Level 2', severity: 'High', raisedBy: { name: 'Ramesh P.', avatar: 'RP', isSystem: false }, status: 'Under Review', deadline: 'Tomorrow, 12:00' },
        { id: 'VIO-0019', desc: 'Flickering Lights Bay 4', zone: 'Level B2', severity: 'Medium', raisedBy: { name: 'Priya M.', avatar: 'PM', isSystem: false }, status: 'Resolved', deadline: '2 Days Ago' },
        { id: 'VIO-0020', desc: 'Minor Water Leak', zone: 'Service Hub', severity: 'Low', raisedBy: { name: 'System', avatar: 'SYS', isSystem: true }, status: 'Escalated', deadline: 'Yesterday, 10:00' }
    ];

    const certsData = [
        { staff: { name: 'Vikram S.', role: 'Security Lead', avatar: 'VS' }, cert: 'Fire Safety L2', issuer: 'NFPA', issued: '12 Jan 2025', expires: '12 Jan 2027', status: 'Valid' },
        { staff: { name: 'Priya M.', role: 'Medical Ops', avatar: 'PM' }, cert: 'Advanced First Aid', issuer: 'Red Cross', issued: '05 Mar 2024', expires: '05 Mar 2026', status: 'Valid' },
        { staff: { name: 'Ramesh P.', role: 'Maintenance', avatar: 'RP' }, cert: 'Hazmat Handling', issuer: 'OSHA', issued: '20 May 2023', expires: '20 May 2026', status: 'Expiring Soon' }, // In 2 months but pretend <30d for UI
        { staff: { name: 'Anita D.', role: 'Engineer', avatar: 'AD' }, cert: 'Electrical Safety', issuer: 'INTERNAL', issued: '10 Feb 2023', expires: '10 Feb 2025', status: 'Expired' }
    ];

    const equipmentData = [
        { equip: 'Fire Extinguisher', icon: '🧯', location: 'Level B1 • Near Exit A', lastChecked: '12 May by VS', nextDue: 'Today', condition: 'Good' },
        { equip: 'AED Defibrillator', icon: '⚡', location: 'Level 1 • Lobby', lastChecked: '10 May by PM', nextDue: '10 Jun 2026', condition: 'Needs Attention' },
        { equip: 'CCTV Node 4', icon: '📷', location: 'North Gate', lastChecked: '01 May by AD', nextDue: 'Yesterday', condition: 'Fair' },
        { equip: 'Boom Barrier', icon: '🚧', location: 'South Exit', lastChecked: '15 May by RP', nextDue: '15 Jun 2026', condition: 'Good' }
    ];

    const zoneCompliance = [
        { name: 'Level 1', score: 98, status: 'green' },
        { name: 'Level B1', score: 85, status: 'amber' },
        { name: 'Level B2', score: 92, status: 'green' },
        { name: 'Service Hub', score: 68, status: 'red' },
        { name: 'North Gate', score: 95, status: 'green' }
    ];

    const upcomingDeadlines = [
        { type: 'INSPECTION DUE', desc: 'Hygiene Audit - Service Hub', due: 'In 2 hrs', status: 'red' },
        { type: 'VIOLATION DEADLINE', desc: 'VIO-0017 Resolution', due: 'In 4 hrs', status: 'red' },
        { type: 'EQUIPMENT CHECK', desc: 'Fire Extinguishers L2', due: 'Tomorrow', status: 'amber' },
        { type: 'CERT EXPIRY', desc: 'Ramesh P. - Hazmat', due: 'In 12 days', status: 'amber' },
        { type: 'INSPECTION DUE', desc: 'Structural - Roof', due: 'Next Week', status: 'grey' },
        { type: 'EQUIPMENT CHECK', desc: 'CCTV Node 4 Maintenance', due: 'In 14 days', status: 'grey' }
    ];

    const chartData = [
        { name: 'May 1', violations: 4, resolved: 3 },
        { name: 'May 5', violations: 6, resolved: 5 },
        { name: 'May 10', violations: 2, resolved: 4 },
        { name: 'May 15', violations: 8, resolved: 7 },
        { name: 'May 20', violations: 3, resolved: 5 }
    ];

    const auditLogData = [
        { time: 'Today, 14:15', actor: 'Vikram S.', action: 'Completed Inspection INS-0041', type: 'INSPECTION' },
        { time: 'Today, 11:30', actor: 'SYSTEM', action: 'Auto-flagged VIO-0017 (Blocked Exit)', type: 'VIOLATION' },
        { time: 'Yesterday, 16:45', actor: 'Manager On-Duty', action: 'Escalated VIO-0020 to Maintenance', type: 'SYSTEM' }
    ];

    // --- FILTER LOGIC ---
    const filteredInspections = inspectionsData.filter(row => {
        const matchSearch = row.id.toLowerCase().includes(search.toLowerCase()) || row.zone.toLowerCase().includes(search.toLowerCase()) || row.type.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'All' || row.status === filter;
        return matchSearch && matchFilter;
    });

    const filteredViolations = violationsData.filter(row => {
        const matchSearch = row.id.toLowerCase().includes(search.toLowerCase()) || row.desc.toLowerCase().includes(search.toLowerCase()) || row.zone.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'All' || row.status === filter;
        return matchSearch && matchFilter;
    });

    const filteredCerts = certsData.filter(row => {
        const matchSearch = row.staff.name.toLowerCase().includes(search.toLowerCase()) || row.cert.toLowerCase().includes(search.toLowerCase());
        let matchFilter = filter === 'All';
        if (filter === 'Valid') matchFilter = row.status === 'Valid';
        if (filter === 'Expiring Soon') matchFilter = row.status === 'Expiring Soon';
        if (filter === 'Expired') matchFilter = row.status === 'Expired';
        if (filter === 'Pending Renewal') matchFilter = row.status === 'Pending Renewal';
        return matchSearch && matchFilter;
    });

    const filteredEquipment = equipmentData.filter(row => {
        const matchSearch = row.equip.toLowerCase().includes(search.toLowerCase()) || row.location.toLowerCase().includes(search.toLowerCase());
        let matchFilter = filter === 'All';
        if (filter === 'Due Today') matchFilter = row.nextDue === 'Today';
        if (filter === 'Checked') matchFilter = row.condition === 'Good' && row.nextDue !== 'Today' && row.nextDue !== 'Yesterday';
        if (filter === 'Overdue') matchFilter = row.nextDue === 'Yesterday';
        if (filter === 'Flagged') matchFilter = row.condition === 'Needs Attention' || row.condition === 'Fair';
        return matchSearch && matchFilter;
    });

    // --- RENDER HELPERS ---
    const getSeverityColor = (sev) => {
        if (sev === 'Critical') return '#FF3D00';
        if (sev === 'High') return '#FF9100';
        if (sev === 'Medium') return '#FFC107';
        return '#888';
    };

    const getStatusStyles = (status) => {
        if (['Completed', 'Resolved', 'Valid', 'Good'].includes(status)) return { color: '#00E676', dot: '#00E676' };
        if (['Scheduled', 'Under Review', 'Pending Renewal'].includes(status)) return { color: '#2979FF', dot: '#2979FF' };
        if (['In Progress'].includes(status)) return { color: '#00E5FF', dot: '#00E5FF', pulse: true };
        if (['Open', 'Expiring Soon', 'Fair'].includes(status)) return { color: '#FF9100', dot: '#FF9100', pulse: true };
        if (['Overdue', 'Escalated', 'Expired', 'Needs Attention'].includes(status)) return { color: '#FF3D00', dot: '#FF3D00', pulse: true };
        return { color: '#888', dot: '#888' };
    };

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '60px', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            
            {/* TOP STAT CHIPS */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' }} className="map-scrollbar">
                <div style={{ padding: '12px 20px', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <CheckCircle size={18} color="#00E676" />
                    <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.9rem' }}>Compliant Zones: {topStats.compliantZones}/{topStats.totalZones}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <AlertTriangle size={18} color="#FFC107" />
                    <span style={{ color: '#FFC107', fontWeight: 'bold', fontSize: '0.9rem' }}>Open Violations: {topStats.openViolations}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <AlertCircle size={18} color="#FF3D00" />
                    <span style={{ color: '#FF3D00', fontWeight: 'bold', fontSize: '0.9rem' }}>Overdue Inspections: {topStats.overdueInspections}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <FileText size={18} color="#FFC107" />
                    <span style={{ color: '#FFC107', fontWeight: 'bold', fontSize: '0.9rem' }}>Certifications Expiring Soon: {topStats.expiringCerts}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <span style={{ fontSize: '1.1rem' }}>🧯</span>
                    <span style={{ color: '#ccc', fontWeight: 'bold', fontSize: '0.9rem' }}>Equipment Checks Due Today: {topStats.equipmentDue}</span>
                </div>
            </div>

            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0 }}>Safety & Compliance</h1>
                    <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>ON DUTY: MANAGER</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => showMsg('Exporting Compliance Report...')} style={{ padding: '10px 16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover">
                        <Download size={16}/> Export Report
                    </button>
                    <button onClick={() => setModal('log_inspection')} style={{ background: '#E91E63', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 0 15px rgba(233, 30, 99, 0.4)' }} className="btn-hover pulse-button">
                        <Plus size={18} /> Log Inspection
                    </button>
                </div>
            </div>

            {/* TABS */}
            <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}>
                {['Inspections', 'Violations', 'Certifications', 'Equipment Checks'].map(tab => (
                    <button key={tab} onClick={() => { setActiveTab(tab); setFilter('All'); }} style={{ padding: '12px 0', background: 'transparent', border: 'none', borderBottom: activeTab === tab ? '2px solid #E91E63' : '2px solid transparent', color: activeTab === tab ? '#fff' : '#888', fontWeight: activeTab === tab ? 'bold' : 'normal', cursor: 'pointer', fontSize: '0.95rem', transition: 'all 0.2s' }}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT: MAIN TABLE */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    
                    {/* Filters Row */}
                    <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                        <div style={{ position: 'relative', width: '320px' }}>
                            <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                            <input type="text" placeholder={`Search ${activeTab.toLowerCase()}...`} value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 16px 10px 42px', borderRadius: '12px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginLeft: '12px' }}>
                            {activeTab === 'Inspections' && ['All', 'Scheduled', 'In Progress', 'Completed', 'Overdue'].map(f => (
                                <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 14px', borderRadius: '20px', border: filter === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent', color: filter === f ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{f}</button>
                            ))}
                            {activeTab === 'Violations' && ['All', 'Open', 'Under Review', 'Resolved', 'Escalated'].map(f => (
                                <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 14px', borderRadius: '20px', border: filter === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent', color: filter === f ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{f}</button>
                            ))}
                            {activeTab === 'Certifications' && ['All', 'Valid', 'Expiring Soon', 'Expired', 'Pending Renewal'].map(f => (
                                <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 14px', borderRadius: '20px', border: filter === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent', color: filter === f ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{f}</button>
                            ))}
                            {activeTab === 'Equipment Checks' && ['All', 'Due Today', 'Checked', 'Overdue', 'Flagged'].map(f => (
                                <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 14px', borderRadius: '20px', border: filter === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent', color: filter === f ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{f}</button>
                            ))}
                        </div>
                    </div>

                    {/* Table */}
                    <div style={{ overflowX: 'auto', flex: 1 }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            
                            {/* TAB 1: INSPECTIONS */}
                            {activeTab === 'Inspections' && (
                                <>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>INSP ID</th>
                                            <th style={{ padding: '16px 20px' }}>Zone & Type</th>
                                            <th style={{ padding: '16px 20px' }}>Inspector</th>
                                            <th style={{ padding: '16px 20px' }}>Scheduled</th>
                                            <th style={{ padding: '16px 20px' }}>Status</th>
                                            <th style={{ padding: '16px 20px' }}>Score</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredInspections.map(row => {
                                            const s = getStatusStyles(row.status);
                                            let border = 'transparent';
                                            let bg = 'transparent';
                                            if (row.status === 'Overdue') { border = '#FF3D00'; bg = 'rgba(255,61,0,0.05)'; }
                                            else if (row.status === 'In Progress') { border = '#00E5FF'; }
                                            else if (row.status === 'Completed') { border = (row.score && row.score >= 85) ? '#00E676' : '#FF9100'; }
                                            else if (row.status === 'Scheduled') { border = '#555'; }

                                            return (
                                                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bg }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: '900', borderLeft: `4px solid ${border}` }}>{row.id}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 'bold' }}>{row.typeIcon} {row.type}</span>
                                                        </div>
                                                        <div style={{ color: '#888', fontSize: '0.8rem', marginTop: '6px' }}>{row.zone}</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            <div style={{ minWidth: '32px', minHeight: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>{row.inspector.avatar}</div>
                                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{row.inspector.name}</span>
                                                                <span style={{ fontSize: '0.75rem', color: '#888' }}>{row.inspector.role}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', color: '#ccc', fontSize: '0.85rem' }}>{row.scheduled}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <span style={{ color: s.color, fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: s.dot, animation: s.pulse ? 'pulse 1.5s infinite' : 'none' }}></span> {row.status}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        {row.score ? (
                                                            <span style={{ color: row.score >= 85 ? '#00E676' : '#FF9100', fontWeight: '900', fontSize: '1rem' }}>{row.score}/100</span>
                                                        ) : <span style={{ color: '#666', fontWeight: 'bold' }}>—</span>}
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('view_details'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">View</button>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('edit_record'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">Edit</button>
                                                        <button onClick={() => showMsg('More options...')} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </>
                            )}

                            {/* TAB 2: VIOLATIONS */}
                            {activeTab === 'Violations' && (
                                <>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>VIO ID</th>
                                            <th style={{ padding: '16px 20px' }}>Description & Zone</th>
                                            <th style={{ padding: '16px 20px' }}>Severity</th>
                                            <th style={{ padding: '16px 20px' }}>Raised By</th>
                                            <th style={{ padding: '16px 20px' }}>Status</th>
                                            <th style={{ padding: '16px 20px' }}>Deadline</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredViolations.map(row => {
                                            const s = getStatusStyles(row.status);
                                            return (
                                                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: '900', borderLeft: `4px solid ${getSeverityColor(row.severity)}` }}>{row.id}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{row.desc}</div>
                                                        <div style={{ color: '#888', fontSize: '0.75rem', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> {row.zone}</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <span style={{ color: row.severity === 'Medium' ? '#000' : (row.severity === 'Low' ? '#ddd' : '#fff'), background: row.severity === 'Low' ? '#333' : getSeverityColor(row.severity), padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>{row.severity}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        {row.raisedBy.isSystem ? (
                                                            <span style={{ background: 'rgba(41, 121, 255, 0.2)', color: '#2979FF', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>SYSTEM</span>
                                                        ) : (
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                <div style={{ minWidth: '28px', minHeight: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 'bold' }}>{row.raisedBy.avatar}</div>
                                                                <span style={{ fontSize: '0.85rem' }}>{row.raisedBy.name}</span>
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <span style={{ color: s.color, fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: s.dot, animation: s.pulse ? 'pulse 1.5s infinite' : 'none' }}></span> {row.status}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', color: row.status === 'Resolved' ? '#666' : (row.deadline.includes('Ago') || row.deadline.includes('Today') ? '#FF3D00' : '#ccc'), fontSize: '0.85rem', fontWeight: 'bold' }}>
                                                        {row.deadline}
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('resolve_violation'); }} style={{ padding: '6px 12px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0,230,118,0.3)', color: '#00E676', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px', fontWeight: 'bold' }} className="btn-hover">Resolve</button>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('view_details'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">View</button>
                                                        <button onClick={() => showMsg('More options...')} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </>
                            )}

                            {/* TAB 3: CERTIFICATIONS */}
                            {activeTab === 'Certifications' && (
                                <>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>Staff Member</th>
                                            <th style={{ padding: '16px 20px' }}>Certification</th>
                                            <th style={{ padding: '16px 20px' }}>Issued</th>
                                            <th style={{ padding: '16px 20px' }}>Expires</th>
                                            <th style={{ padding: '16px 20px' }}>Status</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredCerts.map((row, i) => {
                                            const s = getStatusStyles(row.status);
                                            let border = 'transparent';
                                            let bg = 'transparent';
                                            if (row.status === 'Expired') { border = '#FF3D00'; bg = 'rgba(255,61,0,0.05)'; }
                                            else if (row.status === 'Expiring Soon') { border = '#FFC107'; }
                                            else if (row.status === 'Valid') { border = '#00E676'; }
                                            return (
                                                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bg, borderLeft: `3px solid ${border}`, opacity: row.status === 'Expired' ? 0.8 : 1 }} className="staff-row">
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            <div style={{ minWidth: '32px', minHeight: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>{row.staff.avatar}</div>
                                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{row.staff.name}</span>
                                                                <span style={{ fontSize: '0.75rem', color: '#888' }}>{row.staff.role}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{row.cert}</div>
                                                        <span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', color: '#ccc', marginTop: '4px', display: 'inline-block' }}>{row.issuer}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', color: '#888', fontSize: '0.85rem' }}>{row.issued}</td>
                                                    <td style={{ padding: '16px 20px', color: row.status === 'Expired' ? '#FF3D00' : (row.status === 'Expiring Soon' ? '#FFC107' : '#ccc'), fontSize: '0.85rem', fontWeight: 'bold' }}>{row.expires}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <span style={{ color: s.color, fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: s.dot, animation: s.pulse ? 'pulse 1.5s infinite' : 'none' }}></span> {row.status}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('renew_cert'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">Renew</button>
                                                        <button onClick={() => showMsg('More options...')} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </>
                            )}

                            {/* TAB 4: EQUIPMENT CHECKS */}
                            {activeTab === 'Equipment Checks' && (
                                <>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>Equipment</th>
                                            <th style={{ padding: '16px 20px' }}>Location</th>
                                            <th style={{ padding: '16px 20px' }}>Last Checked</th>
                                            <th style={{ padding: '16px 20px' }}>Next Due</th>
                                            <th style={{ padding: '16px 20px' }}>Condition</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredEquipment.map((row, i) => {
                                            const s = getStatusStyles(row.condition);
                                            let border = 'transparent';
                                            let bg = 'transparent';
                                            if (row.nextDue === 'Yesterday' || row.condition === 'Needs Attention') { border = '#FF3D00'; if (row.nextDue === 'Yesterday') bg = 'rgba(255,61,0,0.03)'; }
                                            else if (row.nextDue === 'Today') { border = '#FFC107'; }
                                            return (
                                                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bg }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', borderLeft: `4px solid ${border}` }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            <span style={{ fontSize: '1.2rem' }}>{row.icon}</span>
                                                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{row.equip}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', color: '#ccc', fontSize: '0.85rem' }}><MapPin size={12} color="#888" style={{ marginRight: '4px' }}/>{row.location}</td>
                                                    <td style={{ padding: '16px 20px', color: '#888', fontSize: '0.85rem' }}>{row.lastChecked}</td>
                                                    <td style={{ padding: '16px 20px', color: (row.nextDue === 'Yesterday' || row.nextDue === 'Today') ? '#FF3D00' : '#ccc', fontSize: '0.85rem', fontWeight: 'bold' }}>{row.nextDue}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <span style={{ background: `${s.color}22`, color: s.color, padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', border: `1px solid ${s.color}44` }}>{row.condition}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('log_equip_check'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">Log Check</button>
                                                        <button onClick={() => { setSelectedRecord(row); setModal('view_details'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">View</button>
                                                        <button onClick={() => showMsg('More options...')} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </>
                            )}
                        </table>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Compliance Score */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <h3 style={{ margin: '0 0 24px 0', fontSize: '1.1rem', color: '#fff', width: '100%', textAlign: 'left' }}>Overall Compliance</h3>
                        <ComplianceRing val={87} />
                        <div style={{ width: '100%', marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '6px', color: '#888', fontWeight: 'bold' }}>
                                    <span>Inspections Compliance</span><span>92%</span>
                                </div>
                                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: '92%', height: '100%', background: '#00E676', borderRadius: '2px' }}></div></div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '6px', color: '#888', fontWeight: 'bold' }}>
                                    <span>Violation Resolution</span><span>75%</span>
                                </div>
                                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: '75%', height: '100%', background: '#FF9100', borderRadius: '2px' }}></div></div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '6px', color: '#888', fontWeight: 'bold' }}>
                                    <span>Certifications Valid</span><span>98%</span>
                                </div>
                                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: '98%', height: '100%', background: '#00E676', borderRadius: '2px' }}></div></div>
                            </div>
                        </div>
                    </div>

                    {/* Zone Status */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', color: '#fff' }}>Zone Compliance Status</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {zoneCompliance.map((z, i) => {
                                const color = z.status === 'green' ? '#00E676' : (z.status === 'amber' ? '#FFC107' : '#FF3D00');
                                return (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', padding: '6px', borderRadius: '8px', transition: 'background 0.2s' }} className="btn-hover">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}88` }}></span>
                                            <span style={{ color: '#ccc', fontSize: '0.9rem' }}>{z.name}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '40%' }}>
                                            <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                                <div style={{ width: `${z.score}%`, height: '100%', background: color, borderRadius: '2px' }}></div>
                                            </div>
                                            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', width: '30px', textAlign: 'right' }}>{z.score}%</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Upcoming Deadlines */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', color: '#fff' }}>Upcoming Deadlines</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '320px', overflowY: 'auto', paddingRight: '4px' }}>
                            {upcomingDeadlines.map((item, i) => {
                                const color = item.status === 'red' ? '#FF3D00' : (item.status === 'amber' ? '#FF9100' : '#888');
                                return (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '12px', borderLeft: `3px solid ${color}` }}>
                                        <div>
                                            <div style={{ fontSize: '0.65rem', fontWeight: 'bold', color: color, marginBottom: '4px' }}>{item.type}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#ccc', fontWeight: 'bold' }}>{item.desc}</div>
                                        </div>
                                        <span style={{ background: `${color}22`, color: color, padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{item.due}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button onClick={() => setModal('log_inspection')} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.95rem' }} className="btn-hover">+ Log Inspection</button>
                        <button onClick={() => showMsg('Report generated')} style={{ padding: '14px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.95rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} className="btn-hover"><FileText size={16}/> View Full Compliance Report</button>
                        <button onClick={() => showMsg('Alert broadcast sent to staff')} style={{ padding: '14px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.95rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} className="btn-hover"><AlertCircle size={16}/> Send Compliance Alert</button>
                    </div>
                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div style={{ marginTop: '32px' }}>
                {/* Trend Chart */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <div>
                            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', color: '#fff' }}>Safety Incident Trends</h3>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>Violations Raised vs Resolved</div>
                        </div>
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                            {['30 Days', '90 Days', 'This Year'].map(r => (
                                <button key={r} onClick={() => setChartRange(r)} style={{ padding: '6px 12px', background: chartRange === r ? 'rgba(255,255,255,0.1)' : 'transparent', border: 'none', borderRadius: '4px', color: chartRange === r ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', fontWeight: chartRange === r ? 'bold' : 'normal' }}>{r}</button>
                            ))}
                        </div>
                    </div>
                    <div style={{ height: '250px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                <Tooltip contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                                <Line type="monotone" dataKey="violations" stroke="#FF3D00" strokeWidth={3} dot={{ r: 4, fill: '#FF3D00', strokeWidth: 0 }} activeDot={{ r: 6 }} name="Violations Raised" />
                                <Line type="monotone" dataKey="resolved" stroke="#00E676" strokeWidth={3} dot={{ r: 4, fill: '#00E676', strokeWidth: 0 }} activeDot={{ r: 6 }} name="Resolved" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Audit Log */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                    <div onClick={() => setShowAuditLog(!showAuditLog)} style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }} className="btn-hover">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ color: '#888', letterSpacing: '2px' }}>───</span>
                            <span style={{ color: '#fff', fontWeight: 'bold', letterSpacing: '1px', fontSize: '0.9rem' }}>AUDIT LOG</span>
                            <span style={{ color: '#888', letterSpacing: '2px' }}>───</span>
                        </div>
                        <ChevronDown size={20} color="#888" style={{ transform: showAuditLog ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
                    </div>
                    {showAuditLog && (
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                                <button onClick={() => showMsg('Exporting Audit Log')} style={{ padding: '6px 14px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} className="btn-hover"><Download size={14}/> Export</button>
                            </div>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', opacity: 0.8 }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                        <th style={{ padding: '12px 16px' }}>Timestamp</th>
                                        <th style={{ padding: '12px 16px' }}>Actor</th>
                                        <th style={{ padding: '12px 16px' }}>Type</th>
                                        <th style={{ padding: '12px 16px' }}>Action Taken</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {auditLogData.map((log, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '16px', color: '#ccc', fontSize: '0.85rem' }}>{log.time}</td>
                                            <td style={{ padding: '16px', fontWeight: 'bold', fontSize: '0.85rem', color: log.actor === 'SYSTEM' ? '#2979FF' : '#fff' }}>{log.actor}</td>
                                            <td style={{ padding: '16px' }}>
                                                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', color: '#ccc' }}>{log.type}</span>
                                            </td>
                                            <td style={{ padding: '16px', color: '#fff', fontSize: '0.85rem' }}>{log.action}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* MODALS */}
            {modal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', animation: 'fadeIn 0.2s' }}>
                    <div style={{ width: '500px', background: '#111', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, color: '#fff' }}>
                                {modal === 'log_inspection' ? 'Log Inspection' : 
                                 modal === 'resolve_violation' ? 'Resolve Violation' : 
                                 modal === 'renew_cert' ? 'Renew Certification' : 
                                 modal === 'log_equip_check' ? 'Log Equipment Check' : 
                                 modal === 'view_details' ? 'Record Details' : 
                                 modal === 'edit_record' ? 'Edit Record' : 'Form'}
                            </h3>
                            <button onClick={() => { setModal(null); setSelectedRecord(null); }} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><X size={20}/></button>
                        </div>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {modal === 'view_details' && selectedRecord && (
                                <>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '8px', fontWeight: 'bold' }}>Record ID</div>
                                        <div style={{ fontSize: '1.1rem', color: '#00B0FF', fontWeight: 'bold', fontFamily: 'monospace' }}>{selectedRecord.id || selectedRecord.cert || selectedRecord.equip}</div>
                                    </div>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '8px', fontWeight: 'bold' }}>Status</div>
                                        <div style={{ fontSize: '1rem', color: '#fff', fontWeight: 'bold' }}>{selectedRecord.status || selectedRecord.condition || 'Active'}</div>
                                    </div>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '8px', fontWeight: 'bold' }}>Additional Details</div>
                                        <div style={{ fontSize: '0.9rem', color: '#ccc' }}>
                                            {selectedRecord.desc || selectedRecord.zone || selectedRecord.location || selectedRecord.issuer || 'No additional details available.'}
                                        </div>
                                    </div>
                                    <button onClick={() => { setModal(null); setSelectedRecord(null); }} style={{ padding: '14px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Close</button>
                                </>
                            )}
                            {modal === 'edit_record' && selectedRecord && (
                                <>
                                    <div style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold' }}>Editing Record: {selectedRecord.id || selectedRecord.cert || selectedRecord.equip}</div>
                                    <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                        <option>Update Status...</option><option>In Progress</option><option>Completed</option><option>Cancelled</option>
                                    </select>
                                    <textarea rows="4" placeholder="Update notes..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Record updated successfully'); setModal(null); setSelectedRecord(null); }} style={{ padding: '14px', background: '#2979FF', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Save Changes</button>
                                </>
                            )}
                            {modal === 'log_inspection' && (
                                <>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                            <option>Select Zone...</option><option>Level 1</option><option>Level B1</option>
                                        </select>
                                        <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                            <option>Type: Fire</option><option>Type: Electrical</option><option>Type: General</option>
                                        </select>
                                    </div>
                                    <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                        <option>Inspector: Self (Manager)</option><option>Vikram S.</option>
                                    </select>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '12px', fontWeight: 'bold' }}>Checklist</div>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', cursor: 'pointer' }}>
                                            <input type="checkbox" style={{ accentColor: '#E91E63', width: '16px', height: '16px' }} /> <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Extinguishers pressurized</span>
                                        </label>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', cursor: 'pointer' }}>
                                            <input type="checkbox" style={{ accentColor: '#E91E63', width: '16px', height: '16px' }} /> <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Exits clear of obstruction</span>
                                        </label>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                        <span style={{ color: '#888', fontSize: '0.9rem' }}>Calculated Score</span>
                                        <input type="number" defaultValue="100" style={{ width: '60px', background: 'transparent', border: 'none', color: '#00E676', fontSize: '1.2rem', fontWeight: 'bold', textAlign: 'right', outline: 'none' }} />
                                    </div>
                                    <textarea rows="2" placeholder="Notes..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Inspection logged'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Submit Inspection</button>
                                </>
                            )}
                            {modal === 'resolve_violation' && (
                                <>
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                                        {['Fixed On Site', 'Referred to Admin', 'Scheduled for Repair', 'Closed - No Action'].map(chip => (
                                            <button key={chip} style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#ccc', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer' }} className="btn-hover">{chip}</button>
                                        ))}
                                    </div>
                                    <textarea rows="3" placeholder="Resolution Notes..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Violation Resolved'); setModal(null); }} style={{ padding: '14px', background: '#00E676', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Confirm Resolution</button>
                                </>
                            )}
                            {modal === 'renew_cert' && (
                                <>
                                    <input type="text" defaultValue={selectedRecord ? `${selectedRecord.staff.name} - ${selectedRecord.cert}` : "Ramesh P. - Hazmat Handling"} readOnly style={{ width: '100%', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', color: '#888', outline: 'none' }} />
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <div><label style={{ fontSize:'0.75rem', color:'#888' }}>New Issue Date</label><input type="date" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none', marginTop:'4px' }} /></div>
                                        <div><label style={{ fontSize:'0.75rem', color:'#888' }}>New Expiry Date</label><input type="date" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none', marginTop:'4px' }} /></div>
                                    </div>
                                    <div style={{ border: '2px dashed rgba(255,255,255,0.1)', padding: '24px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer' }} className="btn-hover">
                                        <Camera size={24} color="#888" style={{ marginBottom: '8px' }} />
                                        <div style={{ color: '#888', fontSize: '0.85rem' }}>Upload New Certificate</div>
                                    </div>
                                    <button onClick={() => { showMsg('Certification Renewed'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Save Renewal</button>
                                </>
                            )}
                            {modal === 'log_equip_check' && (
                                <>
                                    <input type="text" defaultValue={selectedRecord ? `${selectedRecord.equip} (${selectedRecord.location})` : "AED Defibrillator (Level 1)"} readOnly style={{ width: '100%', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', color: '#888', outline: 'none' }} />
                                    <select style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '12px', borderRadius: '8px', outline: 'none' }}>
                                        <option>Condition: Good</option><option>Condition: Fair</option><option>Condition: Needs Attention</option>
                                    </select>
                                    <textarea rows="2" placeholder="Notes..." style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Equipment checked'); setModal(null); }} style={{ padding: '14px', background: '#00E676', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Submit Check</button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: toast.type === 'error' ? '#FF3D00' : '#00E676', color: '#fff', padding: '16px 24px', borderRadius: '12px', zIndex: 3000, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', animation: 'fadeIn 0.3s' }}>
                    <CheckCircle size={20} />
                    {toast.msg}
                </div>
            )}

            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
                .btn-hover:hover { background: rgba(255,255,255,0.15) !important; border-color: rgba(255,255,255,0.3) !important; transform: translateY(-1px); transition: all 0.2s; }
                .staff-row:hover { background: rgba(255,255,255,0.04) !important; transition: all 0.2s; }
                .pulse-button { animation: pulse 2s infinite; }
            `}</style>
        </div>
    );
}
