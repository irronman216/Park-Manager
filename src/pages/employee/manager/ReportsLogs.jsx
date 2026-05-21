import React, { useState } from 'react';
import { 
    FileText, Download, Calendar, Filter, 
    Search, ChevronRight, ChevronDown, CheckCircle, AlertTriangle, AlertCircle, 
    History, BarChart3, Clock, Trash2, Edit3, User, Activity, MapPin, 
    ShieldAlert, BadgeInfo, Zap, Folder, Eye, Lock, RefreshCw, X, MoreHorizontal,
    Megaphone, Smartphone, Settings, Users, Server, FileCheck, FileWarning, ArrowUpRight, Plus, Mail
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- MOCK DATA ---
const stats = {
    generatedToday: 12,
    exportsThisWeek: 34,
    flaggedLogs: 5,
    criticalEvents: 3,
    lastReport: '10 mins ago'
};

const overviewReports = [
    { id: 'shift', name: 'Shift Summary', icon: <Clock size={20} color="#2979FF" />, desc: 'Daily shift performance snapshot', lastGen: '2h ago', status: 'ready' },
    { id: 'incident', name: 'Incident Report', icon: <AlertCircle size={20} color="#FF3D00" />, desc: 'All incidents raised + resolution status', lastGen: 'Yesterday', status: 'ready' },
    { id: 'staff', name: 'Staff Performance', icon: <User size={20} color="#00E676" />, desc: 'Attendance, tasks, ratings export', lastGen: 'No report yet', status: 'none' },
    { id: 'safety', name: 'Safety & Compliance', icon: <ShieldAlert size={20} color="#FF9100" />, desc: 'Inspection scores, violations, cert status', lastGen: '3 days ago', status: 'ready' },
    { id: 'inventory', name: 'Inventory Summary', icon: <Folder size={20} color="#E91E63" />, desc: 'Orders, deliveries, stock levels', lastGen: '1w ago', status: 'ready' },
    { id: 'broadcast', name: 'Broadcast Log', icon: <Megaphone size={20} color="#9C27B0" />, desc: 'All broadcasts sent + ack rates', lastGen: '5h ago', status: 'ready' }
];

const recentReportsData = [
    { id: 'RPT-0091', type: 'SHIFT', by: 'System', avatar: 'SYS', period: 'May 20, 2026', status: 'Ready', size: '2.4 MB' },
    { id: 'RPT-0090', type: 'INCIDENT', by: 'Priya M.', avatar: 'PM', period: 'Week 20', status: 'Generating', size: '--' },
    { id: 'RPT-0089', type: 'COMPLIANCE', by: 'System', avatar: 'SYS', period: 'April 2026', status: 'Failed', size: '--' },
    { id: 'RPT-0088', type: 'BROADCAST', by: 'Ramesh P.', avatar: 'RP', period: 'May 19, 2026', status: 'Ready', size: '1.1 MB' }
];

const incidentLogsData = [
    { id: 'INC-4042', type: 'SAFETY', zone: 'Level B2', severity: 'Critical', reportedBy: 'Sensor B2-A', source: 'SENSOR', responder: 'Rajesh K.', responderRole: 'Security', responseTime: '2m', targetTime: '5m', status: 'Resolved' },
    { id: 'INC-4043', type: 'MAINTENANCE', zone: 'North Gate', severity: 'High', reportedBy: 'Amit S.', source: 'STAFF', responder: 'Vikram M.', responderRole: 'Maintenance', responseTime: '12m', targetTime: '15m', status: 'Open' },
    { id: 'INC-4044', type: 'MEDICAL', zone: 'Food Court', severity: 'High', reportedBy: 'System AI', source: 'SYSTEM', responder: 'Priya M.', responderRole: 'Manager', responseTime: '8m', targetTime: '5m', status: 'Escalated' }
];

const staffLogsData = [
    { id: 1, staff: 'Amit Kumar', avatar: 'AK', role: 'Valet', event: 'CLOCK-IN', zone: 'Valet Desk', time: 'Today, 08:00', by: 'SYSTEM', note: '—', flagged: false },
    { id: 5, staff: 'Amit Kumar', avatar: 'AK', role: 'Valet', event: 'BREAK', zone: 'Valet Desk', time: 'Today, 12:00', by: 'SYSTEM', note: 'Break start', flagged: false },
    { id: 2, staff: 'Neha R.', avatar: 'NR', role: 'Security', event: 'FLAGGED', zone: 'Level 1', time: 'Today, 09:15', by: 'Priya M.', note: 'Absent from post for 20m', flagged: true },
    { id: 3, staff: 'Rajesh K.', avatar: 'RK', role: 'Security', event: 'OVERTIME', zone: 'Level B2', time: 'Yesterday, 18:00', by: 'SYSTEM', note: '+2 hours approved', flagged: false },
    { id: 4, staff: 'Vikram M.', avatar: 'VM', role: 'Maintenance', event: 'REASSIGNED', zone: 'North Gate', time: 'Yesterday, 14:30', by: 'Priya M.', note: 'Moved from South Gate', flagged: false }
];

const complianceLogsData = [
    { id: 'CLG-081', event: 'Fire Extinguisher Check', category: 'EQUIPMENT', zone: 'Level 1', by: 'Vikram M.', avatar: 'VM', outcome: 'Passed', time: 'Today, 10:00' },
    { id: 'CLG-082', event: 'Safety Walkthrough', category: 'INSPECTION', zone: 'Level B2', by: 'Priya M.', avatar: 'PM', outcome: 'Failed', time: 'Yesterday, 16:45' },
    { id: 'CLG-083', event: 'First Aid Restock', category: 'EQUIPMENT', zone: 'Food Court', by: 'Amit S.', avatar: 'AS', outcome: 'Pending', time: 'Yesterday, 14:00' },
    { id: 'CLG-084', event: 'Blocked Fire Exit', category: 'VIOLATION', zone: 'Level B3', by: 'SYSTEM', avatar: 'SYS', outcome: 'Flagged', time: 'May 18, 09:30' }
];

const systemLogsData = [
    { id: 1, time: '14:22:05', type: 'DATA', desc: 'Manager Priya M. generated report RPT-0090', actor: 'Priya M.', severity: 'Info', status: 'Success' },
    { id: 2, time: '14:15:12', type: 'ERROR', desc: 'API connection timeout to Payment Gateway', actor: 'SYSTEM', severity: 'Error', status: 'Failed' },
    { id: 6, time: '14:05:00', type: 'API', desc: 'Roboflow detection endpoint returned 429', actor: 'SYSTEM', severity: 'Warning', status: 'Failed' },
    { id: 3, time: '14:10:00', type: 'AUTH', desc: 'Failed login attempt from IP 192.168.1.45', actor: 'SYSTEM', severity: 'Warning', status: 'Failed' },
    { id: 4, time: '13:45:33', type: 'ALERT', desc: 'Thermal threshold exceeded in Server Room', actor: 'SYSTEM', severity: 'Warning', status: 'Success' },
    { id: 5, time: '13:00:00', type: 'BROADCAST', desc: 'Automated shift change reminder sent', actor: 'SYSTEM', severity: 'Info', status: 'Success' }
];

const scheduledReportsData = [
    { id: 1, name: 'Daily Shift Summary', schedule: 'Every day 20:00' },
    { id: 2, name: 'Weekly Staff Performance', schedule: 'Every Monday 08:00' },
    { id: 3, name: 'Monthly Compliance Report', schedule: '1st of month 09:00' }
];

const exportQueueData = [
    { id: 1, name: 'Incident_Export_Q2', type: 'CSV', progress: 100, status: 'Done' },
    { id: 2, name: 'Staff_Logs_May', type: 'PDF', progress: 45, status: 'Generating' }
];

const flaggedLogsData = [
    { id: 'CLG-084', type: 'VIOLATION', desc: 'Blocked Fire Exit reported by camera', by: 'System AI', time: 'May 18, 09:30' },
    { id: 'STF-102', type: 'STAFF', desc: 'Neha R. absent from post for 20m', by: 'Priya M.', time: 'Today, 09:15' }
];

const activityTimelineData = [
    { name: 'May 14', incidents: 4, compliance: 12, flags: 1, broadcasts: 5 },
    { name: 'May 15', incidents: 2, compliance: 8, flags: 0, broadcasts: 3 },
    { name: 'May 16', incidents: 6, compliance: 15, flags: 3, broadcasts: 8 },
    { name: 'May 17', incidents: 1, compliance: 10, flags: 0, broadcasts: 2 },
    { name: 'May 18', incidents: 5, compliance: 14, flags: 2, broadcasts: 6 },
    { name: 'May 19', incidents: 3, compliance: 9, flags: 1, broadcasts: 4 },
    { name: 'May 20', incidents: 2, compliance: 11, flags: 1, broadcasts: 5 }
];

// Helper components
const RingMetric = ({ value, max, label, color, ringColor }) => {
    const r = 24;
    const circ = 2 * Math.PI * r;
    const offset = circ - (value / max) * circ;
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: 60, height: 60, marginBottom: '8px' }}>
                <svg width="60" height="60">
                    <circle cx="30" cy="30" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                    <circle cx="30" cy="30" r={r} fill="none" stroke={ringColor} strokeWidth="6" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" transform="rotate(-90 30 30)" />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem', color }}>
                    {value}{max === 100 ? '%' : ''}
                </div>
            </div>
            <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
        </div>
    );
};

export default function ReportsLogs() {
    const [activeTab, setActiveTab] = useState('Overview');
    const [modal, setModal] = useState(null);
    const [toast, setToast] = useState(null);
    
    // System logs Live Mode
    const [liveMode, setLiveMode] = useState(false);
    
    // Filter & Search states
    const [incidentSearch, setIncidentSearch] = useState('');
    const [incidentFilter, setIncidentFilter] = useState('All');
    
    const [staffSearch, setStaffSearch] = useState('');
    const [staffFilter, setStaffFilter] = useState('All');
    const [staffRole, setStaffRole] = useState('All Roles');

    const [complianceSearch, setComplianceSearch] = useState('');
    const [complianceFilter, setComplianceFilter] = useState('All');
    const [complianceZone, setComplianceZone] = useState('All Zones');

    const [systemFilter, setSystemFilter] = useState('All');

    // Filter Logic
    const filteredIncidents = incidentLogsData.filter(row => {
        const matchesSearch = row.id.toLowerCase().includes(incidentSearch.toLowerCase()) || 
                              row.type.toLowerCase().includes(incidentSearch.toLowerCase()) || 
                              row.zone.toLowerCase().includes(incidentSearch.toLowerCase()) || 
                              row.reportedBy.toLowerCase().includes(incidentSearch.toLowerCase());
        const matchesFilter = incidentFilter === 'All' 
                              || row.severity === incidentFilter 
                              || row.status === incidentFilter;
        return matchesSearch && matchesFilter;
    });

    const filteredStaff = staffLogsData.filter(row => {
        const matchesSearch = row.staff.toLowerCase().includes(staffSearch.toLowerCase()) || 
                              row.role.toLowerCase().includes(staffSearch.toLowerCase()) || 
                              row.zone.toLowerCase().includes(staffSearch.toLowerCase());
        
        let matchesFilter = staffFilter === 'All';
        if (staffFilter === 'Clock-In/Out' && row.event.includes('CLOCK')) matchesFilter = true;
        if (staffFilter === 'Break' && row.event === 'BREAK') matchesFilter = true;
        if (staffFilter === 'Overtime' && row.event === 'OVERTIME') matchesFilter = true;
        if (staffFilter === 'Reassignment' && row.event === 'REASSIGNED') matchesFilter = true;
        if (staffFilter === 'Flagged' && row.flagged) matchesFilter = true;

        const matchesRole = staffRole === 'All Roles' || row.role === staffRole;

        return matchesSearch && matchesFilter && matchesRole;
    });

    const filteredCompliance = complianceLogsData.filter(row => {
        const matchesSearch = row.id.toLowerCase().includes(complianceSearch.toLowerCase()) || 
                              row.event.toLowerCase().includes(complianceSearch.toLowerCase()) || 
                              row.zone.toLowerCase().includes(complianceSearch.toLowerCase());
        
        let matchesFilter = complianceFilter === 'All';
        if (complianceFilter === 'Inspections' && row.category === 'INSPECTION') matchesFilter = true;
        if (complianceFilter === 'Violations' && row.category === 'VIOLATION') matchesFilter = true;
        if (complianceFilter === 'Certifications' && row.category === 'CERTIFICATION') matchesFilter = true;
        if (complianceFilter === 'Equipment Checks' && row.category === 'EQUIPMENT') matchesFilter = true;

        const matchesZone = complianceZone === 'All Zones' || row.zone === complianceZone;

        return matchesSearch && matchesFilter && matchesZone;
    });

    const filteredSystem = systemLogsData.filter(row => {
        let matchesFilter = systemFilter === 'All';
        if (systemFilter === 'Auth' && row.type === 'AUTH') matchesFilter = true;
        if (systemFilter === 'Data Changes' && row.type === 'DATA') matchesFilter = true;
        if (systemFilter === 'Errors' && row.type === 'ERROR') matchesFilter = true;
        if (systemFilter === 'API' && row.type === 'API') matchesFilter = true;
        if (systemFilter === 'Broadcasts' && row.type === 'BROADCAST') matchesFilter = true;
        if (systemFilter === 'Alerts' && row.type === 'ALERT') matchesFilter = true;

        return matchesFilter;
    });
    
    // UI state
    const [expandedRows, setExpandedRows] = useState([]);
    const [actionMenu, setActionMenu] = useState(null);

    const toggleRowExpand = (id) => {
        if (expandedRows.includes(id)) {
            setExpandedRows(expandedRows.filter(r => r !== id));
        } else {
            setExpandedRows([...expandedRows, id]);
        }
    };
    
    // Chart toggles
    const [showIncidents, setShowIncidents] = useState(true);
    const [showCompliance, setShowCompliance] = useState(true);
    const [showFlags, setShowFlags] = useState(true);
    const [showBroadcasts, setShowBroadcasts] = useState(true);
    const [chartRange, setChartRange] = useState('7 Days');

    const handleToggleChart = (layer, checked) => {
        if (!checked) {
            let activeCount = [showIncidents, showCompliance, showFlags, showBroadcasts].filter(Boolean).length;
            if (activeCount <= 1) {
                showMsg('At least one layer must be visible', 'error');
                return;
            }
        }
        if (layer === 'incidents') setShowIncidents(checked);
        if (layer === 'compliance') setShowCompliance(checked);
        if (layer === 'flags') setShowFlags(checked);
        if (layer === 'broadcasts') setShowBroadcasts(checked);
    };

    const showMsg = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '60px', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            
            {/* TOP STAT CHIPS */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' }} className="map-scrollbar">
                <div style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <BarChart3 size={18} color="#ccc" />
                    <span style={{ color: '#ccc', fontWeight: 'bold', fontSize: '0.9rem' }}>Reports Generated Today: {stats.generatedToday}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(41,121,255,0.1)', border: '1px solid rgba(41,121,255,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <Download size={18} color="#2979FF" />
                    <span style={{ color: '#2979FF', fontWeight: 'bold', fontSize: '0.9rem' }}>Exports This Week: {stats.exportsThisWeek}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,145,0,0.1)', border: '1px solid rgba(255,145,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <AlertTriangle size={18} color="#FF9100" />
                    <span style={{ color: '#FF9100', fontWeight: 'bold', fontSize: '0.9rem' }}>Flagged Logs: {stats.flaggedLogs}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <AlertCircle size={18} color="#FF3D00" className="pulse-button" />
                    <span style={{ color: '#FF3D00', fontWeight: 'bold', fontSize: '0.9rem' }}>Critical Events Logged: {stats.criticalEvents}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <Clock size={18} color="#888" />
                    <span style={{ color: '#888', fontWeight: 'bold', fontSize: '0.9rem' }}>Last Report: {stats.lastReport}</span>
                </div>
            </div>

            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0 }}>Reports & Logs</h1>
                    <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>ON DUTY: MANAGER</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => setModal('export_all')} style={{ padding: '10px 16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover">
                        <Download size={16}/> Export All
                    </button>
                    <button onClick={() => setModal('generate_report')} style={{ background: '#e91e8c', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 0 15px rgba(233, 30, 140, 0.4)' }} className="btn-hover pulse-button">
                        <Plus size={18} /> Generate Report
                    </button>
                </div>
            </div>

            {/* TABS */}
            <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}>
                {['Overview', 'Incident Reports', 'Staff Logs', 'Compliance Logs', 'System Logs'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '12px 0', background: 'transparent', border: 'none', borderBottom: activeTab === tab ? '2px solid #E91E63' : '2px solid transparent', color: activeTab === tab ? '#fff' : '#888', fontWeight: activeTab === tab ? 'bold' : 'normal', cursor: 'pointer', fontSize: '0.95rem', transition: 'all 0.2s' }}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* TAB 1: OVERVIEW */}
                    {activeTab === 'Overview' && (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                {overviewReports.map(rep => (
                                    <div key={rep.id} className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'all 0.2s' }}>
                                        <div>
                                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
                                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '10px' }}>{rep.icon}</div>
                                                <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#fff' }}>{rep.name}</h3>
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: '#ccc', marginBottom: '16px', lineHeight: '1.4' }}>{rep.desc}</div>
                                            <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '16px' }}>
                                                {rep.status === 'ready' ? `Last generated: ${rep.lastGen}` : 'No report yet'}
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button onClick={() => setModal('generate_report')} style={{ flex: 1, padding: '8px', background: 'transparent', border: '1px solid #e91e8c', color: '#e91e8c', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">Generate</button>
                                            {rep.status === 'ready' && (
                                                <button onClick={() => showMsg(`Downloading last ${rep.name}...`)} style={{ flex: 1, padding: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#888', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">Download Last</button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', marginTop: '8px' }}>
                                <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff' }}>Recent Reports</h3>
                                </div>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                        <thead>
                                            <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <th style={{ padding: '16px 20px' }}>Report ID</th>
                                                <th style={{ padding: '16px 20px' }}>Type</th>
                                                <th style={{ padding: '16px 20px' }}>Generated By</th>
                                                <th style={{ padding: '16px 20px' }}>Period</th>
                                                <th style={{ padding: '16px 20px' }}>Status</th>
                                                <th style={{ padding: '16px 20px' }}>Size</th>
                                                <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {recentReportsData.map(row => {
                                                const sColor = row.status === 'Ready' ? '#00E676' : (row.status === 'Failed' ? '#FF3D00' : '#00E5FF');
                                                const bgTint = row.status === 'Failed' ? 'rgba(255,61,0,0.03)' : 'transparent';
                                                return (
                                                    <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bgTint }}>
                                                        <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: 'bold', borderLeft: `3px solid ${sColor}`, animation: row.status === 'Generating' ? 'pulseBorder 1.5s infinite' : 'none' }}>{row.id}</td>
                                                        <td style={{ padding: '16px 20px' }}><span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>{row.type}</span></td>
                                                        <td style={{ padding: '16px 20px' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                <div style={{ minWidth: '24px', minHeight: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold' }}>{row.avatar}</div>
                                                                <span style={{ fontSize: '0.8rem' }}>{row.by}</span>
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#ccc' }}>{row.period}</td>
                                                        <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: sColor, fontWeight: 'bold' }}>{row.status}</td>
                                                        <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#888' }}>{row.size}</td>
                                                        <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                            {row.status === 'Ready' && (
                                                                <>
                                                                    <button onClick={() => setModal('view_report')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">View</button>
                                                                    <button onClick={() => showMsg('Downloading...')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">Download</button>
                                                                </>
                                                            )}
                                                            {row.status === 'Generating' && (
                                                                <button onClick={() => showMsg('Report generation cancelled', 'error')} style={{ padding: '6px 12px', background: 'transparent', border: 'none', color: '#FF3D00', cursor: 'pointer', fontSize: '0.85rem', marginRight: '8px', textDecoration: 'underline' }}>Cancel</button>
                                                            )}
                                                            {row.status === 'Failed' && (
                                                                <button onClick={() => showMsg('Retrying...')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,193,7,0.5)', color: '#FFC107', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">Retry</button>
                                                            )}
                                                            <button onClick={() => showMsg('Report deleted', 'error')} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><Trash2 size={16}/></button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )}

                    {/* TAB 2: INCIDENT REPORTS */}
                    {activeTab === 'Incident Reports' && (
                        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                            <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', flex: 1 }}>
                                    <div style={{ position: 'relative', width: '250px' }}>
                                        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                        <input type="text" value={incidentSearch} onChange={(e) => setIncidentSearch(e.target.value)} placeholder="Search incidents..." style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 12px 8px 36px', borderRadius: '8px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }} className="map-scrollbar">
                                        {['All', 'Critical', 'High', 'Medium', 'Low', 'Resolved', 'Open'].map(f => (
                                            <button key={f} onClick={() => setIncidentFilter(f)} style={{ padding: '6px 12px', borderRadius: '16px', border: f === incidentFilter ? '1px solid #e91e8c' : '1px solid rgba(255,255,255,0.1)', background: f === incidentFilter ? '#e91e8c' : 'transparent', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">{f}</button>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', cursor: 'pointer' }} className="btn-hover">
                                        <Calendar size={16} color="#888" />
                                        <span>May 14 – May 20</span>
                                        <ChevronDown size={14} color="#888" />
                                    </button>
                                </div>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>INC ID</th>
                                            <th style={{ padding: '16px 20px' }}>Type & Zone</th>
                                            <th style={{ padding: '16px 20px' }}>Reported By</th>
                                            <th style={{ padding: '16px 20px' }}>Responder</th>
                                            <th style={{ padding: '16px 20px' }}>Response Time</th>
                                            <th style={{ padding: '16px 20px' }}>Status</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredIncidents.length === 0 ? (
                                            <tr><td colSpan="7" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>No entries match your search criteria</td></tr>
                                        ) : filteredIncidents.map(row => {
                                            const statusColor = row.status === 'Resolved' ? '#00E676' : (row.status === 'Open' ? '#FFC107' : '#FF9100');
                                            const bgTint = row.status === 'Escalated' ? 'rgba(255,145,0,0.05)' : 'transparent';
                                            const timeGood = parseInt(row.responseTime) <= parseInt(row.targetTime);
                                            const expandRow = expandedRows.includes(row.id);
                                            return (
                                                <React.Fragment key={row.id}>
                                                <tr onClick={() => toggleRowExpand(row.id)} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bgTint, cursor: 'pointer' }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: 'bold', borderLeft: `3px solid ${statusColor}` }}>{row.id}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', width: 'fit-content' }}>{row.type}</span>
                                                            <span style={{ fontSize: '0.75rem', color: '#ccc' }}>{row.zone}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{row.reportedBy}</div>
                                                        <div style={{ fontSize: '0.65rem', color: '#888', marginTop: '2px' }}>{row.source}</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{row.responder}</div>
                                                        <div style={{ fontSize: '0.65rem', color: '#888', marginTop: '2px' }}>{row.responderRole}</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 'bold', color: timeGood ? '#00E676' : '#ef4444' }}>
                                                            {row.responseTime} <span style={{ fontSize: '0.65rem', color: '#888', fontWeight: 'normal' }}>(Target: {row.targetTime})</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <span style={{ color: statusColor, fontWeight: 'bold', fontSize: '0.8rem', animation: row.status === 'Escalated' ? 'pulseText 2s infinite' : 'none' }}>{row.status}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', position: 'relative' }} onClick={(e) => e.stopPropagation()}>
                                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                                                            <button onClick={() => setModal('view_report')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">View</button>
                                                            <button onClick={() => showMsg('Exporting Incident...')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">Export</button>
                                                            <button onClick={() => setActionMenu(actionMenu === row.id ? null : row.id)} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                        </div>
                                                        {actionMenu === row.id && (
                                                            <div style={{ position: 'absolute', right: '20px', top: '100%', background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '4px 0', zIndex: 10, width: '160px', textAlign: 'left', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                                                                <button onClick={() => { setActionMenu(null); setModal('view_report'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">View Full Report</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Exporting as PDF...'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Export as PDF</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Responder Reassigned'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Reassign Responder</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Incident Escalated'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#FF9100', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Escalate</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Incident Resolved'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#00E676', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Mark Resolved</button>
                                                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '4px 0' }}></div>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Entry Deleted', 'error'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#ef4444', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Delete Entry</button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                                {expandRow && (
                                                    <tr style={{ background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                        <td colSpan="7" style={{ padding: '24px', borderLeft: `3px solid ${statusColor}` }}>
                                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                                                <div>
                                                                    <h4 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '8px', margin: 0 }}>Incident Description</h4>
                                                                    <p style={{ color: '#ccc', fontSize: '0.85rem', lineHeight: '1.5', marginTop: '8px' }}>Initial report indicated an issue at {row.zone}. The responder {row.responder} arrived on scene and secured the perimeter. Investigation is ongoing regarding the root cause. All safety protocols were followed.</p>
                                                                </div>
                                                                <div>
                                                                    <h4 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '8px', margin: 0 }}>Event Timeline</h4>
                                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                                                                        <div style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', color: '#ccc' }}>
                                                                            <span style={{ color: '#888' }}>14:02</span>
                                                                            <span>Incident raised by {row.reportedBy}</span>
                                                                        </div>
                                                                        <div style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', color: '#ccc' }}>
                                                                            <span style={{ color: '#888' }}>14:03</span>
                                                                            <span>{row.responder} dispatched</span>
                                                                        </div>
                                                                        <div style={{ display: 'flex', gap: '8px', fontSize: '0.8rem', color: '#ccc' }}>
                                                                            <span style={{ color: '#888' }}>14:10</span>
                                                                            <span>On-scene assessment completed</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                                </React.Fragment>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: STAFF LOGS */}
                    {activeTab === 'Staff Logs' && (
                        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                            <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', flex: 1 }}>
                                    <div style={{ position: 'relative', width: '250px' }}>
                                        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                        <input type="text" value={staffSearch} onChange={(e) => setStaffSearch(e.target.value)} placeholder="Search staff name..." style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 12px 8px 36px', borderRadius: '8px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }} className="map-scrollbar">
                                        {['All', 'Clock-In/Out', 'Break', 'Overtime', 'Reassignment', 'Flagged'].map(f => (
                                            <button key={f} onClick={() => setStaffFilter(f)} style={{ padding: '6px 12px', borderRadius: '16px', border: f === staffFilter ? '1px solid #e91e8c' : '1px solid rgba(255,255,255,0.1)', background: f === staffFilter ? '#e91e8c' : 'transparent', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">{f}</button>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <select value={staffRole} onChange={(e) => setStaffRole(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', outline: 'none' }}>
                                        <option>All Roles</option><option>Security</option><option>Maintenance</option><option>Valet</option>
                                    </select>
                                    <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', cursor: 'pointer' }} className="btn-hover">
                                        <Calendar size={16} color="#888" />
                                        <span>May 14 – May 20</span>
                                        <ChevronDown size={14} color="#888" />
                                    </button>
                                </div>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>Staff</th>
                                            <th style={{ padding: '16px 20px' }}>Event Type</th>
                                            <th style={{ padding: '16px 20px' }}>Zone</th>
                                            <th style={{ padding: '16px 20px' }}>Timestamp</th>
                                            <th style={{ padding: '16px 20px' }}>Logged By</th>
                                            <th style={{ padding: '16px 20px' }}>Note</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'center' }}>Flag</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStaff.length === 0 ? (
                                            <tr><td colSpan="8" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>No entries match your search criteria</td></tr>
                                        ) : filteredStaff.map(row => {
                                            let bColor = '#888';
                                            let bgTint = 'transparent';
                                            if (row.event === 'FLAGGED') { bColor = '#ef4444'; bgTint = 'rgba(239,68,68,0.05)'; }
                                            if (row.event === 'OVERTIME') bColor = '#FF9100';
                                            if (row.event.includes('CLOCK') || row.event === 'BREAK') bColor = '#00E676';
                                            if (row.event === 'REASSIGNED') bColor = '#2979FF';
                                            
                                            return (
                                                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bgTint }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', borderLeft: `3px solid ${bColor}` }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            <div style={{ minWidth: '28px', minHeight: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>{row.avatar}</div>
                                                            <div>
                                                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: row.flagged ? '#ef4444' : '#fff' }}>{row.staff}</div>
                                                                <div style={{ fontSize: '0.7rem', color: '#888' }}>{row.role}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}><span style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', color: bColor, border: `1px solid ${bColor}44` }}>{row.event}</span></td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#ccc' }}>{row.zone}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#888' }}>{row.time}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', fontWeight: 'bold', color: row.by === 'SYSTEM' ? '#00E5FF' : '#fff' }}>{row.by}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', fontStyle: 'italic', color: '#888' }}>{row.by === 'SYSTEM' && row.note === '—' ? 'Auto-logged' : row.note}</td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'center' }}>
                                                        {row.flagged && <AlertTriangle size={16} color="#ef4444" />}
                                                    </td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', position: 'relative' }}>
                                                        <button onClick={() => setActionMenu(actionMenu === `staff-${row.id}` ? null : `staff-${row.id}`)} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                        {actionMenu === `staff-${row.id}` && (
                                                            <div style={{ position: 'absolute', right: '20px', top: '100%', background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '4px 0', zIndex: 10, width: '160px', textAlign: 'left', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Viewing Profile...'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">View Staff Profile</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Add Note clicked'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Add Note</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg(row.flagged ? 'Entry Unflagged' : 'Entry Flagged'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: row.flagged ? '#00E676' : '#FF9100', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">{row.flagged ? 'Unflag Entry' : 'Flag Entry'}</button>
                                                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '4px 0' }}></div>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Exporting Entry...'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Export This Entry</button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: COMPLIANCE LOGS */}
                    {activeTab === 'Compliance Logs' && (
                        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                            <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', flex: 1 }}>
                                    <div style={{ position: 'relative', width: '250px' }}>
                                        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                        <input type="text" value={complianceSearch} onChange={(e) => setComplianceSearch(e.target.value)} placeholder="Search compliance logs..." style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 12px 8px 36px', borderRadius: '8px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                                    </div>
                                    <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }} className="map-scrollbar">
                                        {['All', 'Inspections', 'Violations', 'Certifications', 'Equipment Checks'].map(f => (
                                            <button key={f} onClick={() => setComplianceFilter(f)} style={{ padding: '6px 12px', borderRadius: '16px', border: f === complianceFilter ? '1px solid #e91e8c' : '1px solid rgba(255,255,255,0.1)', background: f === complianceFilter ? '#e91e8c' : 'transparent', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">{f}</button>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <select value={complianceZone} onChange={(e) => setComplianceZone(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem', outline: 'none' }}>
                                        <option>All Zones</option><option>Level 1</option><option>Level B1</option><option>Level B2</option><option>Service Hub</option><option>North Gate</option>
                                    </select>
                                    <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', cursor: 'pointer' }} className="btn-hover">
                                        <Calendar size={16} color="#888" />
                                        <span>May 14 – May 20</span>
                                        <ChevronDown size={14} color="#888" />
                                    </button>
                                </div>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>Log ID</th>
                                            <th style={{ padding: '16px 20px' }}>Event</th>
                                            <th style={{ padding: '16px 20px' }}>Category</th>
                                            <th style={{ padding: '16px 20px' }}>Zone</th>
                                            <th style={{ padding: '16px 20px' }}>Logged By</th>
                                            <th style={{ padding: '16px 20px' }}>Outcome</th>
                                            <th style={{ padding: '16px 20px' }}>Timestamp</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredCompliance.length === 0 ? (
                                            <tr><td colSpan="8" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>No entries match your search criteria</td></tr>
                                        ) : filteredCompliance.map(row => {
                                            let oColor = '#888';
                                            let bgTint = 'transparent';
                                            if (row.outcome === 'Passed') oColor = '#00E676';
                                            if (row.outcome === 'Failed') { oColor = '#ef4444'; bgTint = 'rgba(239,68,68,0.05)'; }
                                            if (row.outcome === 'Flagged') { oColor = '#FF9100'; bgTint = 'rgba(255,145,0,0.05)'; }
                                            if (row.outcome === 'Pending') oColor = '#FFC107';
                                            
                                            return (
                                                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bgTint }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: 'bold', borderLeft: `3px solid ${oColor}` }}>{row.id}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.85rem', fontWeight: 'bold', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.event}>{row.event}</td>
                                                    <td style={{ padding: '16px 20px' }}><span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem' }}>{row.category}</span></td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#ccc', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.zone}>{row.zone}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <div style={{ minWidth: '24px', minHeight: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold' }}>{row.avatar}</div>
                                                            <span style={{ fontSize: '0.8rem' }}>{row.by}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: oColor, fontWeight: 'bold' }}>
                                                        <span style={{ animation: row.outcome === 'Flagged' ? 'pulseText 2s infinite' : 'none' }}>{row.outcome}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#888' }}>{row.time}</td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', position: 'relative' }}>
                                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                                                            <button onClick={() => setModal('view_report')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">View</button>
                                                            <button onClick={() => showMsg('Exporting Log...')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">Export</button>
                                                            <button onClick={() => setActionMenu(actionMenu === `comp-${row.id}` ? null : `comp-${row.id}`)} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                        </div>
                                                        {actionMenu === `comp-${row.id}` && (
                                                            <div style={{ position: 'absolute', right: '20px', top: '100%', background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '4px 0', zIndex: 10, width: '160px', textAlign: 'left', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                                                                <button onClick={() => { setActionMenu(null); setModal('view_report'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">View Full Log</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Exporting Entry...'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Export Entry</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Flagged for Review'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#FF9100', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Flag for Review</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Linking to Inspection...'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Link to Inspection</button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB 5: SYSTEM LOGS */}
                    {activeTab === 'System Logs' && (
                        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                            <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
                                    {['All', 'Auth', 'Data Changes', 'Errors', 'API', 'Broadcasts', 'Alerts'].map(f => (
                                        <button key={f} onClick={() => setSystemFilter(f)} style={{ padding: '6px 12px', borderRadius: '16px', border: f === systemFilter ? '1px solid #e91e8c' : '1px solid rgba(255,255,255,0.1)', background: f === systemFilter ? '#e91e8c' : 'transparent', color: '#fff', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">{f}</button>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        {liveMode && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E5FF', animation: 'pulse 1.5s infinite' }}></div>}
                                        <span style={{ fontSize: '0.8rem', color: liveMode ? '#fff' : '#888', fontWeight: liveMode ? 'bold' : 'normal', transition: 'color 0.2s' }}>Live</span>
                                    </div>
                                    <div onClick={() => setLiveMode(!liveMode)} style={{ width: '36px', height: '20px', borderRadius: '10px', background: liveMode ? '#00E5FF' : 'rgba(255,255,255,0.1)', position: 'relative', cursor: 'pointer', transition: 'background 0.2s' }}>
                                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: liveMode ? '18px' : '2px', transition: 'left 0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>Timestamp</th>
                                            <th style={{ padding: '16px 20px' }}>Event Type</th>
                                            <th style={{ padding: '16px 20px' }}>Description</th>
                                            <th style={{ padding: '16px 20px' }}>Actor</th>
                                            <th style={{ padding: '16px 20px' }}>Severity</th>
                                            <th style={{ padding: '16px 20px' }}>Status</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredSystem.length === 0 ? (
                                            <tr><td colSpan="7" style={{ padding: '32px', textAlign: 'center', color: '#888' }}>No entries match your search criteria</td></tr>
                                        ) : filteredSystem.map(row => {
                                            const sevColor = row.severity === 'Error' ? '#ef4444' : (row.severity === 'Warning' ? '#FF9100' : '#888');
                                            const statusColor = row.status === 'Success' ? '#00E676' : (row.status === 'Failed' ? '#ef4444' : '#FF9100');
                                            let bgTint = 'transparent';
                                            if (row.severity === 'Error') bgTint = 'rgba(239,68,68,0.05)';
                                            if (row.type === 'AUTH' && row.status === 'Failed') bgTint = 'rgba(255,145,0,0.05)';

                                            const renderFormattedDesc = (text) => {
                                                const parts = text.split(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}|RPT-\d{4}|INC-\d{4}|CLG-\d{4}|\b429\b)/);
                                                return parts.map((part, i) => {
                                                    if (part.match(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}|RPT-\d{4}|INC-\d{4}|CLG-\d{4}|\b429\b/)) {
                                                        return <span key={i} style={{ fontFamily: 'monospace', color: '#00E5FF' }}>{part}</span>;
                                                    }
                                                    return <span key={i}>{part}</span>;
                                                });
                                            };

                                            return (
                                                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: bgTint, animation: liveMode && row.id === 1 ? 'flashGreen 2s ease-out' : 'none' }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#ccc', fontSize: '0.8rem', borderLeft: `3px solid ${sevColor}` }}>{row.time}</td>
                                                    <td style={{ padding: '16px 20px' }}><span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>{row.type}</span></td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.85rem' }}>{renderFormattedDesc(row.desc)}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#888' }}>{row.actor}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: sevColor, fontWeight: 'bold' }}>{row.severity}</td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: statusColor }}>{row.status}</td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', position: 'relative' }}>
                                                        <button onClick={() => setActionMenu(actionMenu === `sys-${row.id}` ? null : `sys-${row.id}`)} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                        {actionMenu === `sys-${row.id}` && (
                                                            <div style={{ position: 'absolute', right: '20px', top: '100%', background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '4px 0', zIndex: 10, width: '160px', textAlign: 'left', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Log Entry Copied'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#fff', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Copy Log Entry</button>
                                                                <button onClick={() => { setActionMenu(null); showMsg('Added to Flagged Logs'); }} style={{ width: '100%', padding: '8px 16px', background: 'transparent', border: 'none', color: '#FF9100', textAlign: 'left', fontSize: '0.8rem', cursor: 'pointer' }} className="menu-item-hover">Flag for Review</button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Quick Generate */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', color: '#fff' }}>Quick Generate</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {['Shift Summary', 'Incident Log', 'Staff Export', 'Compliance', 'Inventory', 'Broadcasts'].map(r => (
                                <button key={r} onClick={() => showMsg(`Queued ${r} for generation`)} style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#ccc', fontSize: '0.8rem', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }} className="btn-hover">
                                    <FileText size={14}/> {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Scheduled Reports */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', color: '#fff' }}>Scheduled Reports</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                            {scheduledReportsData.map(sr => (
                                <div key={sr.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{sr.name}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#888' }}>
                                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676' }}></div>
                                            {sr.schedule}
                                        </div>
                                    </div>
                                    <button onClick={() => setModal('schedule_report')} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }}><MoreHorizontal size={16}/></button>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setModal('schedule_report')} style={{ width: '100%', padding: '10px', background: 'transparent', border: '1px dashed rgba(255,255,255,0.2)', color: '#ccc', borderRadius: '8px', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} className="btn-hover">
                            <Plus size={16}/> Add Schedule
                        </button>
                    </div>
                    <div style={{ height: '1px', background: '#1e1e1e', width: '100%' }}></div>

                    {/* Export Queue */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', color: '#fff' }}>Export Queue</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {exportQueueData.map(eq => (
                                <div key={eq.id} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px', color: '#ccc' }}>{eq.type}</span>
                                            <span style={{ fontSize: '0.85rem', color: '#fff' }}>{eq.name}</span>
                                        </div>
                                        {eq.status === 'Done' ? (
                                            <button onClick={() => showMsg('Downloading...')} style={{ background: 'transparent', border: 'none', color: '#2979FF', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}><Download size={14}/> Download</button>
                                        ) : (
                                            <span style={{ fontSize: '0.75rem', color: '#00E5FF' }}>Generating...</span>
                                        )}
                                    </div>
                                    {eq.status === 'Generating' && (
                                        <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                            <div style={{ width: `${eq.progress}%`, height: '100%', background: '#00E5FF', borderRadius: '2px', transition: 'width 0.5s' }}></div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ height: '1px', background: '#1e1e1e', width: '100%' }}></div>

                    {/* Log Summary Rings */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                            <RingMetric value={12} max={12} label="Incidents" color="#FF3D00" ringColor="#FF3D00" />
                            <RingMetric value={92} max={100} label="Compliance" color="#00E676" ringColor="#00E676" />
                            <RingMetric value={3} max={10} label="Staff Flags" color="#FF9100" ringColor="#FF9100" />
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div style={{ marginTop: '24px' }}>
                
                {/* Activity Timeline Chart */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px', marginBottom: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
                        <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#fff' }}>Activity Timeline</h3>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#ccc', cursor: 'pointer' }}>
                                    <input type="checkbox" checked={showIncidents} onChange={(e) => handleToggleChart('incidents', e.target.checked)} style={{ accentColor: '#ef4444' }}/> Incidents
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#ccc', cursor: 'pointer' }}>
                                    <input type="checkbox" checked={showCompliance} onChange={(e) => handleToggleChart('compliance', e.target.checked)} style={{ accentColor: '#3b82f6' }}/> Compliance
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#ccc', cursor: 'pointer' }}>
                                    <input type="checkbox" checked={showFlags} onChange={(e) => handleToggleChart('flags', e.target.checked)} style={{ accentColor: '#f59e0b' }}/> Flags
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#ccc', cursor: 'pointer' }}>
                                    <input type="checkbox" checked={showBroadcasts} onChange={(e) => handleToggleChart('broadcasts', e.target.checked)} style={{ accentColor: '#6b7280' }}/> Broadcasts
                                </label>
                            </div>
                            <select value={chartRange} onChange={(e) => setChartRange(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', outline: 'none' }}>
                                <option>7 Days</option><option>30 Days</option><option>90 Days</option>
                            </select>
                        </div>
                    </div>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer>
                            <AreaChart data={activityTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                                {showBroadcasts && <Area type="monotone" dataKey="broadcasts" stroke="#6b7280" fillOpacity={0.4} fill="#6b7280" />}
                                {showFlags && <Area type="monotone" dataKey="flags" stroke="#f59e0b" fillOpacity={0.6} fill="#f59e0b" />}
                                {showCompliance && <Area type="monotone" dataKey="compliance" stroke="#3b82f6" fillOpacity={0.6} fill="#3b82f6" />}
                                {showIncidents && <Area type="monotone" dataKey="incidents" stroke="#ef4444" fillOpacity={0.6} fill="#ef4444" strokeWidth={2} />}
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Flagged Logs Section */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ height: '1px', flex: 1, background: 'rgba(255,61,0,0.3)' }}></div>
                    <div style={{ fontSize: '0.85rem', color: '#FF3D00', fontWeight: 'bold', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle size={16} /> FLAGGED LOGS
                    </div>
                    <div style={{ height: '1px', flex: 1, background: 'rgba(255,61,0,0.3)' }}></div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {flaggedLogsData.map(flog => (
                        <div key={flog.id} style={{ background: 'rgba(255,61,0,0.05)', border: '1px solid rgba(255,61,0,0.2)', borderRadius: '12px', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div style={{ fontFamily: 'monospace', color: '#FF3D00', fontWeight: 'bold', fontSize: '0.9rem' }}>{flog.id}</div>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                        <span style={{ background: 'rgba(255,61,0,0.1)', color: '#FF3D00', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>{flog.type}</span>
                                        <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 'bold' }}>{flog.desc}</span>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>Flagged by {flog.by} · {flog.time}</div>
                                </div>
                            </div>
                            <button onClick={() => setModal('resolve_flag')} style={{ padding: '8px 16px', backgroundColor: 'transparent', border: '1px solid #FF9100', color: '#FF9100', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#FF9100'; e.target.style.color = '#000'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FF9100'; }}>Resolve Flag</button>
                        </div>
                    ))}
                    {flaggedLogsData.length === 0 && (
                        <div style={{ padding: '24px', textAlign: 'center', color: '#00E676', border: '1px dashed rgba(0,230,118,0.3)', borderRadius: '12px', fontSize: '0.9rem' }}>
                            ✅ No flagged logs — all clear
                        </div>
                    )}
                </div>
            </div>

            {/* MODALS */}
            {modal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
                    <div className="animate-scale-in map-scrollbar" style={{ width: '500px', background: '#111', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, color: '#fff' }}>
                                {modal === 'generate_report' ? 'Generate Custom Report' : 
                                 modal === 'schedule_report' ? 'Schedule Report' : 
                                 modal === 'export_all' ? 'Export All Logs' : 
                                 modal === 'resolve_flag' ? 'Resolve Flagged Log' :
                                 modal === 'view_report' ? 'Report Details' : 'Form'}
                            </h3>
                            <button onClick={() => setModal(null)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><X size={20}/></button>
                        </div>
                        
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            
                            {modal === 'generate_report' && (
                                <>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>Report Type</label>
                                        <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}>
                                            <option>Shift Summary</option><option>Incident Report</option><option>Staff Performance</option><option>Safety & Compliance</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>Date Range</label>
                                        <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}>
                                            <option>Today</option><option>This Week</option><option>This Month</option><option>Custom Range...</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>Include Sections</label>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.9rem' }}><input type="checkbox" defaultChecked /> Overview Metrics</label>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.9rem' }}><input type="checkbox" defaultChecked /> Individual Entries</label>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.9rem' }}><input type="checkbox" /> Manager Notes</label>
                                        </div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>Format</label>
                                            <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}>
                                                <option>PDF</option><option>CSV</option><option>Excel</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>Delivery</label>
                                            <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}>
                                                <option>Download Now</option><option>Email to Me</option><option>Schedule</option>
                                            </select>
                                        </div>
                                    </div>
                                    <button onClick={() => { showMsg('Report Generation Started'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>Generate Report</button>
                                </>
                            )}

                            {modal === 'resolve_flag' && (
                                <>
                                    <div style={{ background: 'rgba(255,61,0,0.05)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,61,0,0.2)' }}>
                                        <div style={{ color: '#FF3D00', fontFamily: 'monospace', fontWeight: 'bold', marginBottom: '4px' }}>CLG-084</div>
                                        <div style={{ color: '#fff', fontSize: '0.95rem' }}>Blocked Fire Exit reported by camera</div>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>Resolution Notes</label>
                                        <textarea rows="4" placeholder="Detail the action taken to resolve this flag..." style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                                        <button onClick={() => setModal(null)} style={{ flex: 1, padding: '14px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }} className="btn-hover">Dismiss</button>
                                        <button onClick={() => { showMsg('Flag Escalated', 'error'); setModal(null); }} style={{ flex: 1, padding: '14px', background: '#FF3D00', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Escalate</button>
                                        <button onClick={() => { showMsg('Flag Resolved Successfully'); setModal(null); }} style={{ flex: 1, padding: '14px', background: '#00E676', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Mark Resolved</button>
                                    </div>
                                </>
                            )}
                            
                            {modal === 'schedule_report' && (
                                <>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        <select style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}><option>Shift Summary</option><option>Compliance Report</option></select>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                            <select style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}><option>Daily</option><option>Weekly</option><option>Monthly</option></select>
                                            <input type="time" defaultValue="20:00" style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                                        </div>
                                        <input type="text" placeholder="Recipients (emails)" style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                                        <button onClick={() => { showMsg('Schedule Saved'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Save Schedule</button>
                                    </div>
                                </>
                            )}

                            {modal === 'export_all' && (
                                <>
                                    <div style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '8px' }}>Select log types to include in full export:</div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                                        {['Incidents', 'Staff Logs', 'Compliance Logs', 'System Audit Logs'].map(t => (
                                            <label key={t} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}><input type="checkbox" defaultChecked /> {t}</label>
                                        ))}
                                    </div>
                                    <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none', marginBottom: '16px' }}>
                                        <option>Last 30 Days</option><option>Last Quarter</option><option>All Time</option>
                                    </select>
                                    <button onClick={() => { showMsg('Exporting All Logs...'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><Download size={16}/> Start Export</button>
                                </>
                            )}
                            
                            {modal === 'view_report' && (
                                <>
                                    <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
                                        <span style={{ color: '#fff', fontWeight: 'bold', borderBottom: '2px solid #E91E63', paddingBottom: '12px', marginBottom: '-13px' }}>Summary</span>
                                        <span style={{ color: '#888', cursor: 'pointer' }}>Details</span>
                                        <span style={{ color: '#888', cursor: 'pointer' }}>Export</span>
                                    </div>
                                    <div style={{ marginTop: '12px' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '16px' }}>Shift Summary - May 20</div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px' }}>
                                                <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>Staff Active</div>
                                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>42 <span style={{ fontSize: '0.8rem', color: '#00E676' }}>100%</span></div>
                                            </div>
                                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px' }}>
                                                <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>Incidents</div>
                                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#FF3D00' }}>2 <span style={{ fontSize: '0.8rem', color: '#888' }}>Resolved</span></div>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setModal(null)} style={{ padding: '12px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '16px' }}>Close Viewer</button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: toast.type === 'error' ? '#FF3D00' : '#00E676', color: '#fff', padding: '16px 24px', borderRadius: '12px', zIndex: 3000, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', animation: 'fadeIn 0.3s' }}>
                    {toast.type === 'error' ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
                    {toast.msg}
                </div>
            )}

            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes pulseText { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
                @keyframes pulseBorder { 0% { border-color: #00E5FF; box-shadow: -2px 0 10px rgba(0,229,255,0.2); } 50% { border-color: transparent; box-shadow: none; } 100% { border-color: #00E5FF; box-shadow: -2px 0 10px rgba(0,229,255,0.2); } }
                .btn-hover:hover { background: rgba(255,255,255,0.15) !important; border-color: rgba(255,255,255,0.3) !important; transform: translateY(-1px); transition: all 0.2s; }
                .staff-row:hover { background: rgba(255,255,255,0.04) !important; transition: all 0.2s; }
                .pulse-button { animation: pulse 2s infinite; }
                @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.05); opacity: 0.8; } 100% { transform: scale(1); opacity: 1; } }
            `}</style>
        </div>
    );
}
