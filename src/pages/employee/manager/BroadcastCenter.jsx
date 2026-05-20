import React, { useState } from 'react';
import { 
    Megaphone, CheckCircle, AlertTriangle, AlertCircle, Calendar, 
    Plus, Download, Search, Eye, RefreshCw, MoreHorizontal, X, 
    Clock, Trash2, Edit3, Send, Users, MapPin, 
    Smartphone, Volume2, Mail, Info, FileText, Lock, ChevronDown, Activity, User, Bell
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';

// --- MOCK DATA ---
const stats = {
    broadcastsToday: 7,
    ack: 142,
    total: 180,
    unack: 38,
    activeAlerts: 2,
    scheduled: 3
};

const historyData = [
    { id: 'BRD-0031', title: 'Unauthorized Vehicle Level B3', type: 'EMERGENCY', sentBy: { name: 'Manager On-Duty', avatar: 'MO' }, audience: { roles: ['Security'], zones: ['Level B3'] }, reach: 12, ack: 12, total: 12, sent: '10 min ago', severity: 'Critical' },
    { id: 'BRD-0030', title: 'Shift Change Protocol Update', type: 'SHIFT CHANGE', sentBy: { name: 'Priya M.', avatar: 'PM' }, audience: { roles: ['All Staff'], zones: ['All Zones'] }, reach: 180, ack: 118, total: 180, sent: '2 hours ago', severity: 'Info' },
    { id: 'BRD-0029', title: 'Spill on Ramp C', type: 'SAFETY ALERT', sentBy: { name: 'Ramesh P.', avatar: 'RP' }, audience: { roles: ['Maintenance', 'Service Hub'], zones: ['Level 1'] }, reach: 18, ack: 12, total: 18, sent: '4 hours ago', severity: 'Urgent' },
    { id: 'BRD-0028', title: 'System Maintenance Window', type: 'MAINTENANCE NOTICE', sentBy: { name: 'System Admin', avatar: 'SA' }, audience: { roles: ['Managers'], zones: ['All Zones'] }, reach: 8, ack: 8, total: 8, sent: 'Yesterday, 14:00', severity: 'Info' }
];

const scheduledData = [
    { id: 'SCH-01', title: 'Fire Drill Reminder', type: 'SAFETY ALERT', audience: { roles: ['All Staff'], zones: ['All Zones'] }, sendsIn: '2h 15m', sentBy: 'Priya M.', scheduledTime: 'Today, 14:00', severity: 'Urgent', status: 'Scheduled' },
    { id: 'SCH-02', title: 'Weekly Briefing Link', type: 'GENERAL', audience: { roles: ['Managers'], zones: ['All Zones'] }, sendsIn: '18h 00m', sentBy: 'System', scheduledTime: 'Tomorrow, 09:00', severity: 'Info', status: 'Scheduled' },
    { id: 'SCH-03', title: 'PPE Audit Tomorrow', type: 'ZONE UPDATE', audience: { roles: ['Maintenance', 'Security'], zones: ['Level B1'] }, sendsIn: 'Cancelled', sentBy: 'Ramesh P.', scheduledTime: 'Tomorrow, 10:00', severity: 'Info', status: 'Cancelled' }
];

const templatesData = [
    { id: 1, name: 'Shift Change Reminder', type: 'SHIFT CHANGE', preview: 'Please ensure all handovers are logged in the portal before leaving your post...', isSystem: true, icon: '🔄' },
    { id: 2, name: 'Break Rotation', type: 'GENERAL', preview: 'Break rotation schedule B is now in effect for the next 2 hours.', isSystem: true, icon: '☕' },
    { id: 3, name: 'Emergency Evacuation', type: 'EMERGENCY', preview: 'IMMEDIATE EVACUATION REQUIRED. Please guide all guests to the nearest exit...', isSystem: true, icon: '🚨' },
    { id: 4, name: 'Equipment Down', type: 'MAINTENANCE NOTICE', preview: 'Equipment is currently offline for maintenance. Do not attempt to use...', isSystem: false, icon: '🔧' },
    { id: 5, name: 'VIP Arrival', type: 'ZONE UPDATE', preview: 'VIP convoy arriving in 15 minutes. Ensure all primary routes are clear.', isSystem: false, icon: '👑' },
    { id: 6, name: 'Zone Cleared', type: 'ZONE UPDATE', preview: 'The zone has been cleared and is now safe to enter.', isSystem: true, icon: '✅' }
];

const recentActivity = [
    { id: 1, type: 'SENT', text: 'Shift Change Protocol Update', by: 'Priya M.', time: '2h ago' },
    { id: 2, type: 'ACKNOWLEDGED', text: '118 staff acknowledged BRD-0030', by: 'System', time: '2h 5m ago' },
    { id: 3, type: 'SCHEDULED', text: 'Fire Drill Reminder', by: 'Priya M.', time: '3h ago' },
    { id: 4, type: 'ESCALATED', text: 'Spill on Ramp C unacknowledged', by: 'System', time: '4h 15m ago' },
    { id: 5, type: 'CANCELLED', text: 'PPE Audit Tomorrow', by: 'Ramesh P.', time: '5h ago' }
];

const reachChartData = [
    { name: 'Mon', Info: 120, Urgent: 45, Critical: 0 },
    { name: 'Tue', Info: 150, Urgent: 30, Critical: 12 },
    { name: 'Wed', Info: 180, Urgent: 50, Critical: 0 },
    { name: 'Thu', Info: 130, Urgent: 40, Critical: 0 },
    { name: 'Fri', Info: 160, Urgent: 25, Critical: 18 },
    { name: 'Sat', Info: 110, Urgent: 20, Critical: 0 },
    { name: 'Sun', Info: 90, Urgent: 15, Critical: 0 }
];

const pendingStaff = [
    { name: 'Amit Kumar', role: 'Valet', avatar: 'AK' },
    { name: 'Sneha Patel', role: 'Security', avatar: 'SP' },
    { name: 'Rahul Dev', role: 'Maintenance', avatar: 'RD' },
    { name: 'Pooja Singh', role: 'Service Hub', avatar: 'PS' }
];

const ackStaff = [
    { name: 'Karan V.', time: '10 mins ago', avatar: 'KV' },
    { name: 'Neha R.', time: '15 mins ago', avatar: 'NR' },
    { name: 'Vikram S.', time: '20 mins ago', avatar: 'VS' }
];

const AckRing = ({ percentage, size = 120 }) => {
    const r = (size - 16) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (percentage / 100) * circ;
    let color = '#00E676';
    if (percentage < 50) color = '#FF3D00';
    else if (percentage <= 80) color = '#FF9100';

    return (
        <div style={{ position: 'relative', width: size, height: size }}>
            <svg width={size} height={size}>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                <circle 
                    cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="12" 
                    strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" 
                    transform={`rotate(-90 ${size/2} ${size/2})`}
                    style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
                />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff' }}>{percentage}%</span>
            </div>
        </div>
    );
};

const getRoleColor = (role) => {
    switch(role) {
        case 'All Staff': return '#ec4899'; // pink
        case 'Valets': return '#ec4899'; // pink
        case 'Security': return '#2979FF'; // blue
        case 'Service Hub': return '#00E676'; // green
        case 'Maintenance': return '#FF9100'; // amber
        case 'Managers': return '#9C27B0'; // purple
        default: return '#E91E63';
    }
}

const getZoneColor = () => {
    return '#ec4899'; // pink
}

const ToggleSwitch = ({ checked, onChange, disabled }) => (
    <div onClick={() => !disabled && onChange(!checked)} style={{ width: '36px', height: '20px', borderRadius: '10px', background: checked ? '#E91E63' : 'rgba(255,255,255,0.1)', position: 'relative', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.3 : 1, transition: 'background 0.2s' }}>
        <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: checked ? '18px' : '2px', transition: 'left 0.2s' }}></div>
    </div>
);

export default function BroadcastCenter() {
    const [activeTab, setActiveTab] = useState('Compose & Send');
    const [modal, setModal] = useState(null);
    const [toast, setToast] = useState(null);
    const [selectedRoles, setSelectedRoles] = useState([]);
    const [selectedZones, setSelectedZones] = useState([]);
    const [priority, setPriority] = useState('Info');
    const [msgType, setMsgType] = useState('');
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [pushNotif, setPushNotif] = useState(true);
    const [inAppMsg, setInAppMsg] = useState(true);
    const [audioAlert, setAudioAlert] = useState(false);
    const [emailAlert, setEmailAlert] = useState(false);
    const [scheduleMode, setScheduleMode] = useState('Now');
    const [scheduleTime, setScheduleTime] = useState('');
    const [ackTab, setAckTab] = useState('Acknowledged');
    
    const [historySearch, setHistorySearch] = useState('');
    const [historyFilter, setHistoryFilter] = useState('All');
    const [chartFilter, setChartFilter] = useState('7 Days');
    
    const [scheduledList, setScheduledList] = useState(scheduledData);
    const [templates, setTemplates] = useState(templatesData);
    const [selectedHistory, setSelectedHistory] = useState(null);

    const showMsg = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const toggleArray = (arr, setArr, item) => {
        if (item === 'All Staff' || item === 'All Zones') {
            if (arr.includes(item)) setArr([]);
            else setArr([item]);
            return;
        }
        let newArr = [...arr];
        if (newArr.includes('All Staff') || newArr.includes('All Zones')) newArr = [];
        if (newArr.includes(item)) newArr = newArr.filter(i => i !== item);
        else newArr.push(item);
        setArr(newArr);
    };

    const estimatedReach = (selectedRoles.includes('All Staff') || selectedZones.includes('All Zones')) ? 180 : (selectedRoles.length * 15 + selectedZones.length * 10) || 0;

    const handleSend = () => {
        if (priority === 'Critical') {
            setModal('confirm_send');
        } else {
            showMsg(scheduleMode === 'Now' ? 'Broadcast sent successfully' : 'Broadcast scheduled');
            resetComposer();
        }
    };

    const confirmSendCritical = () => {
        setModal(null);
        showMsg('Critical Broadcast Sent!', 'error');
        resetComposer();
    };

    const resetComposer = () => {
        setSelectedRoles([]); setSelectedZones([]); setPriority('Info'); setMsgType(''); setTitle(''); setMessage('');
        setScheduleMode('Now'); setScheduleTime('');
    };

    const handleNewBroadcast = () => {
        resetComposer();
        setActiveTab('Compose & Send');
        setTimeout(() => {
            document.getElementById('send-broadcast-btn')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    };

    const handleEditScheduled = (row) => {
        setActiveTab('Compose & Send');
        setTitle(row.title);
        setMsgType(row.type);
        setPriority(row.severity);
        setSelectedRoles(row.audience.roles);
        setSelectedZones(row.audience.zones);
        setScheduleMode('Later');
        setScheduleTime('');
        setTimeout(() => {
            document.getElementById('send-broadcast-btn')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    };

    const handleCancelScheduled = (id) => {
        setScheduledList(prev => prev.map(s => s.id === id ? { ...s, status: 'Cancelled' } : s));
        showMsg('Broadcast Cancelled', 'error');
    };

    const handleSendNowScheduled = (id) => {
        setScheduledList(prev => prev.filter(s => s.id !== id));
        showMsg('Broadcast Sent!');
    };

    const handleDeleteTemplate = (id) => {
        setTemplates(prev => prev.filter(t => t.id !== id));
        showMsg('Template deleted', 'error');
    };

    const applyTemplate = (t) => {
        setMsgType(t.type);
        setTitle(t.name);
        setMessage(t.preview);
        if (t.type === 'EMERGENCY') setPriority('Critical');
        else if (t.type === 'SAFETY ALERT') setPriority('Urgent');
        else setPriority('Info');
    };

    const getPriorityStyles = (p) => {
        if (p === 'Critical') return { color: '#FF3D00', border: '#FF3D00', bg: 'rgba(255,61,0,0.1)' };
        if (p === 'Urgent') return { color: '#FF9100', border: '#FF9100', bg: 'rgba(255,145,0,0.1)' };
        return { color: '#2979FF', border: '#2979FF', bg: 'rgba(41,121,255,0.1)' }; // Info
    };

    const filteredHistory = historyData.filter(h => {
        const matchSearch = h.title.toLowerCase().includes(historySearch.toLowerCase()) || h.id.toLowerCase().includes(historySearch.toLowerCase());
        const matchFilter = historyFilter === 'All' || h.severity === historyFilter;
        return matchSearch && matchFilter;
    });

    const getFilteredChartData = () => {
        if (chartFilter === '7 Days') return reachChartData.slice(-7);
        if (chartFilter === '30 Days') return reachChartData;
        return reachChartData.slice(-14); // This Month mock
    };

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '60px', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            
            {/* TOP STAT CHIPS */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' }} className="map-scrollbar">
                <div style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <Megaphone size={18} color="#ccc" />
                    <span style={{ color: '#ccc', fontWeight: 'bold', fontSize: '0.9rem' }}>Broadcasts Today: {stats.broadcastsToday}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <CheckCircle size={18} color="#00E676" />
                    <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.9rem' }}>Acknowledged: {stats.ack}/{stats.total}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,145,0,0.1)', border: '1px solid rgba(255,145,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <AlertTriangle size={18} color="#FF9100" />
                    <span style={{ color: '#FF9100', fontWeight: 'bold', fontSize: '0.9rem' }}>Unacknowledged: {stats.unack}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <AlertCircle size={18} color="#FF3D00" className="pulse-button" />
                    <span style={{ color: '#FF3D00', fontWeight: 'bold', fontSize: '0.9rem' }}>Active Alerts: {stats.activeAlerts}</span>
                </div>
                <div style={{ padding: '12px 20px', background: 'rgba(41,121,255,0.1)', border: '1px solid rgba(41,121,255,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    <Calendar size={18} color="#2979FF" />
                    <span style={{ color: '#2979FF', fontWeight: 'bold', fontSize: '0.9rem' }}>Scheduled: {stats.scheduled}</span>
                </div>
            </div>

            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0 }}>Broadcast Center</h1>
                    <span style={{ background: 'rgba(233, 30, 99, 0.1)', color: '#E91E63', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(233, 30, 99, 0.2)' }}>ON DUTY: MANAGER</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => setModal('export_log')} style={{ padding: '10px 16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }} className="btn-hover">
                        <Download size={16}/> Export Log
                    </button>
                    <button onClick={handleNewBroadcast} style={{ background: '#E91E63', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 0 15px rgba(233, 30, 99, 0.4)' }} className="btn-hover pulse-button">
                        <Plus size={18} /> New Broadcast
                    </button>
                </div>
            </div>

            {/* TABS */}
            <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}>
                {['Compose & Send', 'Broadcast History', 'Scheduled', 'Templates'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '12px 0', background: 'transparent', border: 'none', borderBottom: activeTab === tab ? '2px solid #E91E63' : '2px solid transparent', color: activeTab === tab ? '#fff' : '#888', fontWeight: activeTab === tab ? 'bold' : 'normal', cursor: 'pointer', fontSize: '0.95rem', transition: 'all 0.2s' }}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px' }}>
                
                {/* LEFT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* TAB 1: COMPOSE & SEND */}
                    {activeTab === 'Compose & Send' && (
                        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: `2px solid ${priority === 'Critical' ? '#FF3D00' : 'rgba(255,255,255,0.05)'}`, padding: '24px', transition: 'all 0.3s', animation: priority === 'Critical' ? 'glowRed 2s infinite' : 'none' }}>
                            
                            {/* Audience */}
                            <div style={{ marginBottom: '24px' }}>
                                <div style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>Who receives this?</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                                    {['All Staff', 'Valets', 'Security', 'Service Hub', 'Maintenance', 'Managers'].map(role => {
                                        const rColor = getRoleColor(role);
                                        const isSelected = selectedRoles.includes(role);
                                        return (
                                            <button key={role} onClick={() => toggleArray(selectedRoles, setSelectedRoles, role)} style={{ padding: '6px 14px', borderRadius: '20px', border: isSelected ? `1px solid ${rColor}` : '1px solid rgba(255,255,255,0.1)', background: isSelected ? rColor : 'rgba(255,255,255,0.02)', color: isSelected ? '#fff' : '#888', fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s', boxShadow: isSelected ? `0 0 10px ${rColor}88` : 'none' }}>{role}</button>
                                        );
                                    })}
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {['All Zones', 'Level 1', 'Level B1', 'Level B2', 'North Gate'].map(zone => {
                                        const zColor = getZoneColor(zone);
                                        const isSelected = selectedZones.includes(zone);
                                        return (
                                            <button key={zone} onClick={() => toggleArray(selectedZones, setSelectedZones, zone)} style={{ padding: '6px 14px', borderRadius: '20px', border: isSelected ? `1px solid ${zColor}` : '1px solid rgba(255,255,255,0.1)', background: isSelected ? zColor : 'rgba(255,255,255,0.02)', color: isSelected ? '#fff' : '#888', fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s', boxShadow: isSelected ? `0 0 10px ${zColor}88` : 'none' }}>{zone}</button>
                                        );
                                    })}
                                </div>
                                <div style={{ marginTop: '12px', fontSize: '0.8rem', color: estimatedReach > 0 ? '#00E676' : '#888', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Users size={14} /> ↳ {estimatedReach > 0 ? (selectedRoles.includes('All Staff') && selectedZones.includes('All Zones') ? `Reaching total headcount (${estimatedReach} staff)` : `Reaching ${estimatedReach} staff members`) : 'Reaching 0 staff members (select audience)'}
                                </div>
                            </div>

                            {/* Priority & Type */}
                            <div style={{ marginBottom: '24px' }}>
                                <div style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>Broadcast Type & Priority</div>
                                <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                                    {['Info', 'Urgent', 'Critical'].map(p => {
                                        const s = getPriorityStyles(p);
                                        const active = priority === p;
                                        return (
                                            <button key={p} onClick={() => setPriority(p)} style={{ flex: 1, padding: '10px', borderRadius: '12px', border: active ? `2px solid ${s.border}` : '2px solid rgba(255,255,255,0.05)', background: active ? (p === 'Info' ? '#2979FF' : (p === 'Urgent' ? '#FF9100' : '#FF3D00')) : 'rgba(255,255,255,0.02)', color: active ? (p === 'Urgent' ? '#000' : '#fff') : '#888', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                {p === 'Info' && <Info size={16}/>} {p === 'Urgent' && <AlertTriangle size={16}/>} {p === 'Critical' && <AlertCircle size={16}/>} {p}
                                            </button>
                                        );
                                    })}
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {['General', 'Safety Alert', 'Zone Update', 'Shift Change', 'Emergency', 'Maintenance Notice'].map(t => (
                                        <button key={t} onClick={() => setMsgType(t)} style={{ padding: '6px 14px', borderRadius: '8px', border: msgType === t ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: msgType === t ? '#fff' : 'transparent', color: msgType === t ? '#000' : '#888', fontWeight: msgType === t ? 'bold' : 'normal', fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s' }}>{t}</button>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Templates */}
                            <div style={{ marginBottom: '24px' }}>
                                <div style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>Quick Templates</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {templates.slice(0, 6).map(t => (
                                        <button key={t.id} onClick={() => applyTemplate(t)} style={{ padding: '6px 12px', borderRadius: '20px', border: '1px dashed rgba(255,255,255,0.2)', background: 'transparent', color: '#ccc', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} className="btn-hover"><span style={{ fontSize: '0.9rem' }}>{t.icon}</span> {t.name}</button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <input type="text" placeholder="Broadcast Title" value={title} onChange={(e) => setTitle(e.target.value)} className="composer-input" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px 12px 0 0', fontSize: '1rem', fontWeight: 'bold', outline: 'none' }} />
                                <div style={{ position: 'relative' }}>
                                    <textarea rows="5" placeholder="Write your message..." value={message} onChange={(e) => setMessage(e.target.value)} className="composer-input" style={{ width: '100%', padding: '16px', borderTop: 'none', borderRadius: '0 0 12px 12px', fontSize: '0.95rem', outline: 'none', resize: 'none' }}></textarea>
                                    <div style={{ position: 'absolute', bottom: '12px', right: '16px', fontSize: '0.75rem', color: message.length > 400 ? '#FF3D00' : '#888' }}>{message.length} / 500</div>
                                </div>
                            </div>

                            {/* Delivery Options */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>Delivery Methods</div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ToggleSwitch checked={pushNotif} onChange={setPushNotif} disabled={false} /> <Smartphone size={14} color="#888"/><span style={{ fontSize:'0.8rem', color: '#ccc' }}>Push</span></div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ToggleSwitch checked={inAppMsg} onChange={setInAppMsg} disabled={false} /> <Megaphone size={14} color="#888"/><span style={{ fontSize:'0.8rem', color: '#ccc' }}>In-App</span></div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} title={priority === 'Info' ? "Available for Urgent/Critical" : ""}><ToggleSwitch checked={audioAlert} onChange={setAudioAlert} disabled={priority === 'Info'} /> <Volume2 size={14} color={priority === 'Info' ? '#555' : '#888'}/><span style={{ fontSize:'0.8rem', color: priority === 'Info' ? '#555' : '#ccc' }}>Audio</span></div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} title={priority === 'Info' ? "Available for Urgent/Critical" : ""}><ToggleSwitch checked={emailAlert} onChange={setEmailAlert} disabled={priority === 'Info'} /> <Mail size={14} color={priority === 'Info' ? '#555' : '#888'}/><span style={{ fontSize:'0.8rem', color: priority === 'Info' ? '#555' : '#ccc' }}>Email</span></div>
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold', marginBottom: '12px' }}>Schedule</div>
                                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px', marginBottom: '10px' }}>
                                        <button onClick={() => setScheduleMode('Now')} style={{ flex: 1, padding: '8px', background: scheduleMode === 'Now' ? '#222' : 'transparent', color: scheduleMode === 'Now' ? '#fff' : '#888', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}>Send Now</button>
                                        <button onClick={() => setScheduleMode('Later')} style={{ flex: 1, padding: '8px', background: scheduleMode === 'Later' ? '#222' : 'transparent', color: scheduleMode === 'Later' ? '#fff' : '#888', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}>Schedule Later</button>
                                    </div>
                                    {scheduleMode === 'Later' && (
                                        <input type="datetime-local" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '6px', outline: 'none', fontSize: '0.8rem' }} />
                                    )}
                                </div>
                            </div>

                            <button id="send-broadcast-btn" onClick={handleSend} disabled={!title || !message || estimatedReach === 0} title={(!title || !message || estimatedReach === 0) ? "Select an audience and write a message to send" : ""} style={{ width: '100%', padding: '16px', background: priority === 'Critical' ? '#FF3D00' : '#E91E63', color: (!title || !message || estimatedReach === 0) ? 'rgba(255,255,255,0.5)' : '#fff', border: 'none', borderRadius: '12px', fontSize: '1.05rem', fontWeight: 'bold', cursor: (!title || !message || estimatedReach === 0) ? 'not-allowed' : 'pointer', opacity: (!title || !message || estimatedReach === 0) ? 0.5 : 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', transition: 'all 0.2s' }}>
                                <Megaphone size={20} /> {scheduleMode === 'Later' ? 'Schedule Broadcast' : 'Send Broadcast'}
                            </button>
                        </div>
                    )}

                    {/* TAB 2: BROADCAST HISTORY */}
                    {activeTab === 'Broadcast History' && (
                        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                            <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                                <div style={{ position: 'relative', width: '300px' }}>
                                    <Search size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} />
                                    <input type="text" placeholder="Search broadcasts..." value={historySearch} onChange={(e) => setHistorySearch(e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 16px 10px 42px', borderRadius: '12px', color: '#fff', outline: 'none', fontSize: '0.85rem' }} />
                                </div>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
                                    {['All', 'Info', 'Urgent', 'Critical'].map(f => (
                                        <button key={f} onClick={() => setHistoryFilter(f)} style={{ padding: '6px 14px', borderRadius: '20px', border: historyFilter === f ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)', background: historyFilter === f ? 'rgba(255,255,255,0.1)' : 'transparent', color: historyFilter === f ? '#fff' : '#888', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}>{f}</button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '16px 20px' }}>ID</th>
                                            <th style={{ padding: '16px 20px' }}>Title & Type</th>
                                            <th style={{ padding: '16px 20px' }}>Sent By</th>
                                            <th style={{ padding: '16px 20px' }}>Audience</th>
                                            <th style={{ padding: '16px 20px' }}>Ack Rate</th>
                                            <th style={{ padding: '16px 20px' }}>Sent</th>
                                            <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredHistory.map(row => {
                                            const s = getPriorityStyles(row.severity);
                                            const ackPct = Math.round((row.ack / row.total) * 100);
                                            const ackColor = ackPct >= 80 ? '#00E676' : (ackPct >= 50 ? '#FF9100' : '#FF3D00');
                                            return (
                                                <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: ackPct < 50 ? 'rgba(255,145,0,0.03)' : 'transparent' }} className="staff-row">
                                                    <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#00B0FF', fontWeight: '900', borderLeft: `4px solid ${s.border}` }}>{row.id}</td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{row.title}</div>
                                                        <span style={{ display: 'inline-block', marginTop: '6px', background: s.bg, color: s.color, padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold', border: `1px solid ${s.color}44` }}>{row.type}</span>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <div style={{ minWidth: '24px', minHeight: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold' }}>{row.sentBy.avatar}</div>
                                                            <span style={{ fontSize: '0.8rem' }}>{row.sentBy.name}</span>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                                            {row.audience.roles.concat(row.audience.zones).slice(0, 2).map((a, i) => <span key={i} style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', color: '#ccc' }}>{a}</span>)}
                                                            {row.audience.roles.length + row.audience.zones.length > 2 && <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', color: '#888' }}>+{row.audience.roles.length + row.audience.zones.length - 2} more</span>}
                                                        </div>
                                                        <div style={{ fontSize: '0.7rem', color: '#888', marginTop: '4px' }}>{row.reach} staff</div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: ackColor }}>{row.ack}/{row.total}</div>
                                                            <div style={{ width: '50px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: `${ackPct}%`, height: '100%', background: ackColor, borderRadius: '2px' }}></div></div>
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '16px 20px', fontSize: '0.8rem', color: '#ccc' }}>{row.sent}</td>
                                                    <td style={{ padding: '16px 20px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                                        <button onClick={() => setModal('view_broadcast')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">View</button>
                                                        <button onClick={() => setModal('resend')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '8px' }} className="btn-hover">Resend</button>
                                                        <button onClick={() => { setSelectedHistory(row); setModal('more_options'); }} style={{ padding: '6px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><MoreHorizontal size={16}/></button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: SCHEDULED */}
                    {activeTab === 'Scheduled' && (
                        <div style={{ display: 'grid', gap: '16px' }}>
                            {scheduledList.map(row => {
                                const s = getPriorityStyles(row.severity);
                                const isCancelled = row.status === 'Cancelled';
                                return (
                                    <div key={row.id} className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', borderLeft: `4px solid ${isCancelled ? '#555' : s.border}`, padding: '20px', opacity: isCancelled ? 0.6 : 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                                    <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff', textDecoration: isCancelled ? 'line-through' : 'none' }}>{row.title}</h3>
                                                    <span style={{ background: s.bg, color: s.color, padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold', border: `1px solid ${s.color}44` }}>{row.type}</span>
                                                </div>
                                                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                                                    {row.audience.roles.concat(row.audience.zones).map((a, i) => <span key={i} style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', color: '#ccc' }}>{a}</span>)}
                                                </div>
                                                <div style={{ fontSize: '0.8rem', color: '#888', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                    <span><User size={12} style={{ display: 'inline', marginRight: '4px' }}/> By {row.sentBy}</span>
                                                    <span><Clock size={12} style={{ display: 'inline', marginRight: '4px' }}/> {row.scheduledTime}</span>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                                                <span style={{ background: isCancelled ? 'rgba(255,255,255,0.05)' : (row.sendsIn.includes('min') ? 'rgba(255,61,0,0.1)' : 'rgba(41,121,255,0.1)'), color: isCancelled ? '#888' : (row.sendsIn.includes('min') ? '#FF3D00' : '#2979FF'), padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                                    {isCancelled ? 'Cancelled' : `Sends in ${row.sendsIn}`}
                                                </span>
                                                {!isCancelled && (
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <button onClick={() => handleEditScheduled(row)} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">Edit</button>
                                                        <button onClick={() => handleCancelScheduled(row.id)} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#FF3D00', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">Cancel</button>
                                                        <button onClick={() => handleSendNowScheduled(row.id)} style={{ padding: '6px 12px', background: '#E91E63', border: 'none', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">Send Now</button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* TAB 4: TEMPLATES */}
                    {activeTab === 'Templates' && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            {templates.map(t => (
                                <div key={t.id} className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#fff' }}>{t.name}</h3>
                                            <span style={{ background: 'rgba(255,255,255,0.1)', color: '#ccc', padding: '2px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{t.type}</span>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: '#888', lineHeight: '1.5', marginBottom: '20px' }}>"{t.preview}"</div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button onClick={() => { applyTemplate(t); setActiveTab('Compose & Send'); setTimeout(() => document.getElementById('send-broadcast-btn')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100); }} style={{ padding: '6px 12px', background: '#E91E63', border: 'none', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">Use Template</button>
                                            {!t.isSystem && (
                                                <button onClick={() => setModal('edit_template')} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }} className="btn-hover">Edit</button>
                                            )}
                                        </div>
                                        {t.isSystem ? (
                                            <Lock size={14} color="#555" title="System Template" />
                                        ) : (
                                            <button onClick={() => handleDeleteTemplate(t.id)} style={{ background: 'transparent', border: 'none', color: '#FF3D00', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                                        )}
                                    </div>
                                </div>
                            ))}
                            <div onClick={() => setModal('edit_template')} className="btn-hover" style={{ border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', minHeight: '180px' }}>
                                <Plus size={32} color="#888" style={{ marginBottom: '12px' }} />
                                <div style={{ color: '#888', fontWeight: 'bold' }}>Create New Template</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Active Alerts Banner */}
                    {stats.activeAlerts > 0 && (
                        <div style={{ background: 'rgba(255,61,0,0.1)', border: '1px solid #FF3D00', borderRadius: '16px', padding: '16px', animation: 'glowRed 2s infinite' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <AlertTriangle size={24} color="#FF3D00" />
                                    <div>
                                        <div style={{ fontSize: '0.9rem', color: '#FF3D00', fontWeight: 'bold', marginBottom: '4px' }}>{stats.activeAlerts} ACTIVE CRITICAL ALERTS</div>
                                        <div style={{ fontSize: '0.8rem', color: '#fff' }}>Unauthorized Vehicle Level B3 (10m ago)</div>
                                    </div>
                                </div>
                                <button onClick={() => { setActiveTab('Broadcast History'); setHistoryFilter('Critical'); }} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid rgba(255,61,0,0.5)', color: '#FF3D00', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">View All</button>
                            </div>
                        </div>
                    )}

                    {/* Acknowledgement Tracker */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff' }}>Live Acknowledgements</h3>
                            <select style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', outline: 'none' }}>
                                <option>BRD-0030: Shift Change...</option>
                                <option>BRD-0029: Spill on Ramp C</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
                            <AckRing percentage={Math.round((stats.ack/stats.total)*100)} />
                            <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '12px' }}><strong style={{ color: '#fff' }}>{stats.ack}</strong> of {stats.total} staff acknowledged</div>
                        </div>
                        <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '16px' }}>
                            <button onClick={() => setAckTab('Acknowledged')} style={{ paddingBottom: '8px', background: 'transparent', border: 'none', borderBottom: ackTab === 'Acknowledged' ? '2px solid #00E676' : '2px solid transparent', color: ackTab === 'Acknowledged' ? '#00E676' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>✅ Acknowledged ({stats.ack})</button>
                            <button onClick={() => setAckTab('Pending')} style={{ paddingBottom: '8px', background: 'transparent', border: 'none', borderBottom: ackTab === 'Pending' ? '2px solid #FF9100' : '2px solid transparent', color: ackTab === 'Pending' ? '#FF9100' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>⏳ Pending ({stats.unack})</button>
                        </div>
                        <div>
                            {ackTab === 'Acknowledged' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '180px', overflowY: 'auto', paddingRight: '4px' }} className="map-scrollbar">
                                    {ackStaff.map((s, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ minWidth: '28px', minHeight: '28px', borderRadius: '50%', background: 'rgba(0,230,118,0.1)', color: '#00E676', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>{s.avatar}</div>
                                            <div>
                                                <div style={{ fontSize: '0.85rem', color: '#ccc', fontWeight: 'bold' }}>{s.name}</div>
                                                <div style={{ fontSize: '0.7rem', color: '#666' }}>{s.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {ackTab === 'Pending' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '180px', overflowY: 'auto', paddingRight: '4px' }} className="map-scrollbar">
                                    {pendingStaff.map((s, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ minWidth: '28px', minHeight: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#fff' }}>{s.avatar}</div>
                                                <div>
                                                    <div style={{ fontSize: '0.85rem', color: '#ccc', fontWeight: 'bold' }}>{s.name}</div>
                                                    <div style={{ fontSize: '0.7rem', color: '#888' }}>{s.role}</div>
                                                </div>
                                            </div>
                                            <button onClick={() => showMsg(`Nudge sent to ${s.name}`)} style={{ padding: '6px 12px', background: 'transparent', border: '1px solid #FF9100', color: '#FF9100', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer', fontWeight: 'bold' }} className="btn-hover">Nudge</button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button onClick={() => showMsg('Reminder push sent to all pending staff')} style={{ width: '100%', marginTop: '16px', padding: '10px', background: 'rgba(255,145,0,0.1)', color: '#FF9100', border: '1px solid rgba(255,145,0,0.3)', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} className="btn-hover">
                            <Bell size={14}/> Nudge All Pending
                        </button>
                    </div>

                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '16px' }}>Audience Breakdown</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                                { role: 'Valets', count: 15, max: 20, color: '#ec4899' },
                                { role: 'Security', count: 8, max: 20, color: '#2979FF' },
                                { role: 'Service Hub', count: 7, max: 20, color: '#00E676' },
                                { role: 'Maintenance', count: 4, max: 20, color: '#FF9100' }
                            ].map((item, i) => (
                                <div key={i}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#ccc', marginBottom: '4px' }}>
                                        <span>{item.role}</span><span>{item.count} reached</span>
                                    </div>
                                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                                        <div style={{ width: `${(item.count/item.max)*100}%`, height: '100%', background: item.color, borderRadius: '3px' }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity Feed */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '16px' }}>Recent Activity</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '250px', overflowY: 'auto' }} className="map-scrollbar">
                            {recentActivity.map(act => {
                                let badgeColor = '#888';
                                if (act.type === 'SENT') badgeColor = '#00E676';
                                if (act.type === 'SCHEDULED') badgeColor = '#2979FF';
                                if (act.type === 'ESCALATED') badgeColor = '#FF3D00';
                                
                                return (
                                    <div key={act.id} style={{ display: 'flex', gap: '12px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: badgeColor, marginTop: '6px' }}></div>
                                            <div style={{ width: '1px', flex: 1, background: 'rgba(255,255,255,0.1)', marginTop: '4px' }}></div>
                                        </div>
                                        <div style={{ flex: 1, paddingBottom: '16px' }}>
                                            <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: badgeColor, padding: '2px 6px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginRight: '8px' }}>{act.type}</span>
                                            <span style={{ fontSize: '0.65rem', color: '#666' }}>{act.time}</span>
                                            <div style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '4px', fontWeight: 'bold' }}>{act.text}</div>
                                            <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '2px' }}>by {act.by}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div style={{ marginTop: '24px' }}>
                {/* Chart */}
                <div className="glass-card" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#fff' }}>Broadcast Reach Over Time</h3>
                        <select value={chartFilter} onChange={(e) => setChartFilter(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}>
                            <option>7 Days</option><option>30 Days</option><option>This Month</option>
                        </select>
                    </div>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer>
                            <BarChart data={getFilteredChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="Info" stackId="a" fill="#2979FF" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="Urgent" stackId="a" fill="#FF9100" />
                                <Bar dataKey="Critical" stackId="a" fill="#FF3D00" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Collapsed Log */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '32px 0', cursor: 'pointer' }} onClick={() => showMsg('Full log view expanded (simulated)')}>
                    <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.1)' }}></div>
                    <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        ─── BROADCAST LOG ─── <ChevronDown size={14} />
                    </div>
                    <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.1)' }}></div>
                </div>
            </div>

            {/* MODALS */}
            {modal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
                    <div className="animate-scale-in" style={{ width: '500px', background: '#111', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, color: '#fff' }}>
                                {modal === 'confirm_send' ? 'Confirm Critical Broadcast' : 
                                 modal === 'view_broadcast' ? 'Broadcast Details' : 
                                 modal === 'resend' ? 'Resend Broadcast' : 
                                 modal === 'edit_template' ? 'Template Editor' : 
                                 modal === 'export_log' ? 'Export Broadcast Log' :
                                 modal === 'more_options' ? 'More Options' : 'Form'}
                            </h3>
                            <button onClick={() => setModal(null)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }} className="btn-hover"><X size={20}/></button>
                        </div>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {modal === 'export_log' && (
                                <>
                                    <div style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '16px' }}>Select the date range for the broadcast log export.</div>
                                    <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}>
                                        <option>Last 7 Days</option><option>Last 30 Days</option><option>All Time</option>
                                    </select>
                                    <button onClick={() => { showMsg('Log Exported Successfully!'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><Download size={16}/> Download PDF</button>
                                </>
                            )}
                            {modal === 'more_options' && selectedHistory && (
                                <>
                                    <div style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '16px' }}>Options for <strong>{selectedHistory.id}</strong></div>
                                    <button onClick={() => { showMsg('Generating Report...'); setModal(null); }} style={{ padding: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }} className="btn-hover">
                                        <FileText size={18} color="#2979FF" /> <div style={{ textAlign: 'left' }}><div style={{ fontWeight: 'bold' }}>Detailed Delivery Report</div><div style={{ fontSize: '0.75rem', color: '#888' }}>Download a detailed PDF report of this broadcast.</div></div>
                                    </button>
                                    <button onClick={() => { showMsg('Broadcast Archived', 'error'); setModal(null); }} style={{ padding: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }} className="btn-hover">
                                        <Activity size={18} color="#FF9100" /> <div style={{ textAlign: 'left' }}><div style={{ fontWeight: 'bold' }}>Archive Broadcast</div><div style={{ fontSize: '0.75rem', color: '#888' }}>Move to archive (removes from active analytics).</div></div>
                                    </button>
                                </>
                            )}
                            {modal === 'confirm_send' && (
                                <>
                                    <div style={{ background: 'rgba(255,61,0,0.1)', padding: '16px', borderRadius: '12px', border: '1px solid #FF3D00', display: 'flex', gap: '12px' }}>
                                        <AlertTriangle size={24} color="#FF3D00" flexShrink={0} />
                                        <div>
                                            <div style={{ fontSize: '0.9rem', color: '#FF3D00', fontWeight: 'bold', marginBottom: '8px' }}>You are sending a CRITICAL broadcast to {estimatedReach} staff members</div>
                                            <div style={{ fontSize: '0.85rem', color: '#ccc', fontStyle: 'italic' }}>"{title || 'Untitled Message'}"</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                                        <button onClick={() => setModal(null)} style={{ flex: 1, padding: '14px', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }} className="btn-hover">Cancel</button>
                                        <button onClick={confirmSendCritical} style={{ flex: 1, padding: '14px', background: '#FF3D00', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Confirm & Send</button>
                                    </div>
                                </>
                            )}
                            {modal === 'view_broadcast' && (
                                <>
                                    <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
                                        <span style={{ color: '#fff', fontWeight: 'bold', borderBottom: '2px solid #E91E63', paddingBottom: '12px', marginBottom: '-13px' }}>Details</span>
                                        <span style={{ color: '#888', cursor: 'pointer' }}>Acknowledgements</span>
                                        <span style={{ color: '#888', cursor: 'pointer' }}>Delivery Log</span>
                                    </div>
                                    <div style={{ marginTop: '12px' }}>
                                        <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>BRD-0030</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '12px' }}>Shift Change Protocol Update</div>
                                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px', fontSize: '0.9rem', color: '#ccc', lineHeight: '1.5', marginBottom: '16px' }}>
                                            Please ensure all handovers are logged in the portal before leaving your post. The new policy requires counter-signatures.
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.85rem' }}>
                                            <div><span style={{ color: '#888' }}>Sent By:</span> Priya M.</div>
                                            <div><span style={{ color: '#888' }}>Sent:</span> 2 hours ago</div>
                                            <div><span style={{ color: '#888' }}>Audience:</span> All Staff</div>
                                            <div><span style={{ color: '#888' }}>Delivery:</span> Push, In-App</div>
                                        </div>
                                    </div>
                                    <button onClick={() => setModal(null)} style={{ padding: '12px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>Close</button>
                                </>
                            )}
                            {modal === 'resend' && (
                                <>
                                    <div style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '16px' }}>Resending <strong>BRD-0030</strong> (Shift Change Protocol Update)</div>
                                    <button onClick={() => { showMsg('Resent to original audience'); setModal(null); }} style={{ padding: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }} className="btn-hover">
                                        <RefreshCw size={18} color="#2979FF" /> <div style={{ textAlign: 'left' }}><div style={{ fontWeight: 'bold' }}>Resend to Original Audience</div><div style={{ fontSize: '0.75rem', color: '#888' }}>Re-sends exactly as originally configured.</div></div>
                                    </button>
                                    <button onClick={() => { showMsg('Loaded into Composer'); setActiveTab('Compose & Send'); setModal(null); }} style={{ padding: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }} className="btn-hover">
                                        <Edit3 size={18} color="#00E676" /> <div style={{ textAlign: 'left' }}><div style={{ fontWeight: 'bold' }}>Modify & Resend</div><div style={{ fontSize: '0.75rem', color: '#888' }}>Load into composer to change audience or message.</div></div>
                                    </button>
                                </>
                            )}
                            {modal === 'edit_template' && (
                                <>
                                    <input type="text" placeholder="Template Name" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                                    <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }}>
                                        <option>Type: General</option><option>Type: Safety Alert</option><option>Type: Emergency</option>
                                    </select>
                                    <input type="text" placeholder="Default Title (Optional)" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                                    <textarea rows="4" placeholder="Template Message..." style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                                    <button onClick={() => { showMsg('Template saved'); setModal(null); }} style={{ padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>Save Template</button>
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
                @keyframes glowRed { 0% { box-shadow: 0 0 10px rgba(255,61,0,0.2); border-color: rgba(255,61,0,0.4); } 50% { box-shadow: 0 0 30px rgba(255,61,0,0.6); border-color: #FF3D00; } 100% { box-shadow: 0 0 10px rgba(255,61,0,0.2); border-color: rgba(255,61,0,0.4); } }
                @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
                .btn-hover:hover { background: rgba(255,255,255,0.15) !important; border-color: rgba(255,255,255,0.3) !important; transform: translateY(-1px); transition: all 0.2s; }
                .staff-row:hover { background: rgba(255,255,255,0.04) !important; transition: all 0.2s; }
                .pulse-button { animation: pulse 2s infinite; }
                .composer-input { background: #1a1a1a !important; border: 1px solid #2a2a2a !important; color: #fff !important; transition: all 0.2s; }
                .composer-input:focus { border: 1px solid #E91E63 !important; box-shadow: 0 0 8px rgba(233, 30, 99, 0.4); }
                .composer-input::placeholder { color: #555; }
            `}</style>
        </div>
    );
}
