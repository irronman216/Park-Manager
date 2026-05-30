import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    Radio, AlertTriangle, Info, ShieldAlert, CheckCircle, Clock, X, Eye, RotateCcw,
    Users, MapPin, Send, MessageSquare, Plus, Check, ChevronDown, Activity, 
    Bell, User
} from 'lucide-react';

const Broadcasts = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchBroadcasts).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [Broadcasts]:", data);
            }
        });
    }, []);

    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // ────────────────────────────────────────────────────────────────────────
    // MOCK DATA
    // ────────────────────────────────────────────────────────────────────────
    const initialLive = [
        {
            id: 'BRD-9912',
            type: 'Emergency',
            message: 'Medical incident at Main Entrance. First aid required immediately.',
            sentBy: 'C. Jensen',
            sentTo: 'All Guards',
            time: Date.now() - 10 * 60000,
            ackCompleted: 8,
            ackTotal: 12,
            status: 'Active',
            priority: 'Urgent',
            requireAck: true
        }
    ];

    const initialHistory = [
        {
            id: 'BRD-9911',
            type: 'Warning',
            message: 'Suspicious vehicle reported in Parking L2. Silver sedan, partial plate XYZ.',
            sentBy: 'C. Jensen',
            sentTo: 'Zone B',
            time: Date.now() - 3 * 3600000,
            ackCompleted: 4,
            ackTotal: 4,
            status: 'Expired',
            priority: 'Normal',
            requireAck: true
        },
        {
            id: 'BRD-9910',
            type: 'Info',
            message: 'Shift handover meeting moved to Room 2B at 02:00 PM.',
            sentBy: 'System',
            sentTo: 'All Guards',
            time: Date.now() - 5 * 3600000,
            ackCompleted: 10,
            ackTotal: 12,
            status: 'Expired',
            priority: 'Normal',
            requireAck: false
        },
        {
            id: 'BRD-9909',
            type: 'Drill',
            message: 'COMMENCING FIRE DRILL in Zone A. Follow standard evacuation protocols.',
            sentBy: 'C. Jensen',
            sentTo: 'Zone A',
            time: Date.now() - 24 * 3600000,
            ackCompleted: 5,
            ackTotal: 5,
            status: 'Expired',
            priority: 'Urgent',
            requireAck: true
        },
        {
            id: 'BRD-9908',
            type: 'Lockdown',
            message: 'TEST - LOCKDOWN INITIATED. Do not action. TEST.',
            sentBy: 'Admin',
            sentTo: 'All Guards',
            time: Date.now() - 48 * 3600000,
            ackCompleted: 12,
            ackTotal: 12,
            status: 'Revoked',
            priority: 'Urgent',
            requireAck: true
        }
    ];

    const guards = [
        { id: 'G1', name: 'M. Thompson', zone: 'Zone A', status: 'Ack', time: '2m ago' },
        { id: 'G2', name: 'S. Carter', zone: 'Main Gate', status: 'Ack', time: '3m ago' },
        { id: 'G3', name: 'J. Rivera', zone: 'Zone B', status: 'Ack', time: '5m ago' },
        { id: 'G4', name: 'L. Chang', zone: 'Parking L1', status: 'Unresponsive', time: null },
        { id: 'G5', name: 'R. Davis', zone: 'Zone A', status: 'Waiting', time: null },
    ];

    const templates = [
        { type: 'Emergency', title: 'Medical Emergency', message: 'Medical emergency in [Location]. All available guards respond immediately.' },
        { type: 'Warning', title: 'Suspicious Activity', message: 'Suspicious activity reported near [Location]. Guards on alert.' },
        { type: 'Info', title: 'Shift Handover', message: 'Shift handover in 15 minutes. Please proceed to Security Desk.' },
        { type: 'Lockdown', title: 'Lockdown Initiated', message: 'LOCKDOWN INITIATED. Secure all entry points. Do not allow entry or exit.' },
        { type: 'Drill', title: 'Scheduled Drill', message: 'This is a scheduled security drill. Please follow drill procedures.' }
    ];

    const [liveBroadcasts, setLiveBroadcasts] = useState(initialLive);
    const [history, setHistory] = useState(initialHistory);

    // Filter States
    const [filterType, setFilterType] = useState('All');
    const [filterTime, setFilterTime] = useState('This Shift');

    // Compose State
    const initialCompose = { type: 'Info', sendTo: 'All Guards', message: '', priority: 'Normal', schedule: 'Now', requireAck: true, zone: 'Zone A', specificGuards: [] };
    const [composeForm, setComposeForm] = useState(initialCompose);

    // Modals
    const [isNewModal, setIsNewModal] = useState(false);
    const [isViewDrawer, setIsViewDrawer] = useState(false);
    const [isRevokeModal, setIsRevokeModal] = useState(false);
    const [isResendModal, setIsResendModal] = useState(false);
    const [selectedBroadcast, setSelectedBroadcast] = useState(null);
    const [revokeReason, setRevokeReason] = useState('Threat Resolved');
    const [notifyRevoke, setNotifyRevoke] = useState(true);
    const [resendNote, setResendNote] = useState('');

    // Colors
    const getTypeColor = (type) => {
        switch(type) {
            case 'Emergency': return '#ef4444'; // red
            case 'Warning': return '#F59E0B'; // amber
            case 'Info': return '#2979FF'; // blue
            case 'Lockdown': return '#ef4444'; // red
            case 'Drill': return '#00E676'; // green
            default: return '#888';
        }
    };

    const getTypeIcon = (type, size=16) => {
        switch(type) {
            case 'Emergency': return <AlertTriangle size={size} color="#ef4444"/>;
            case 'Warning': return <AlertTriangle size={size} color="#F59E0B"/>;
            case 'Info': return <Info size={size} color="#2979FF"/>;
            case 'Lockdown': return <ShieldAlert size={size} color="#ef4444"/>;
            case 'Drill': return <Activity size={size} color="#00E676"/>;
            default: return <MessageSquare size={size} color="#888"/>;
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'Active': return '#00E676';
            case 'Expired': return '#888';
            case 'Revoked': return '#ef4444';
            case 'Scheduled': return '#F59E0B';
            default: return '#888';
        }
    };

    const getAckColor = (completed, total) => {
        if (completed / total < 0.5) return '#ef4444'; // red if critical
        return '#00E676'; // green otherwise
    };

    // Derived Data
    const filteredHistory = history.filter(b => {
        if (filterType !== 'All' && b.type !== filterType) return false;
        // Mock time filtering
        if (filterTime === 'Today' && (Date.now() - b.time) > 86400000) return false;
        if (filterTime === 'This Shift' && (Date.now() - b.time) > 28800000) return false;
        return true;
    });

    const formatElapsed = (timestamp) => {
        const mins = Math.floor((Date.now() - timestamp) / 60000);
        if (mins < 60) return `${mins}m ago`;
        const hrs = Math.floor(mins / 60);
        return `${hrs}h ${mins % 60}m ago`;
    };

    // Actions
    const handleSend = (form) => {
        if (!form.message.trim()) return showToast('Message cannot be empty', 'error');
        const newBrd = {
            id: `BRD-${Math.floor(Math.random() * 1000) + 9000}`,
            type: form.type,
            message: form.message,
            sentBy: 'You (Guard)',
            sentTo: form.sendTo === 'By Zone' ? form.zone : form.sendTo,
            time: Date.now(),
            ackCompleted: 0,
            ackTotal: form.sendTo === 'All Guards' ? 12 : 4,
            status: 'Active',
            priority: form.priority,
            requireAck: form.requireAck
        };
        setLiveBroadcasts([newBrd, ...liveBroadcasts]);
        setComposeForm(initialCompose);
        setIsNewModal(false);
        showToast('Broadcast sent successfully', 'success');
    };

    const handleRevoke = () => {
        if (!selectedBroadcast) return;
        setLiveBroadcasts(liveBroadcasts.filter(b => b.id !== selectedBroadcast.id));
        setHistory([{ ...selectedBroadcast, status: 'Revoked', ackCompleted: selectedBroadcast.ackCompleted }, ...history]);
        setIsRevokeModal(false);
        setIsViewDrawer(false);
        showToast('Broadcast revoked', 'success');
    };

    const handleResend = () => {
        if (!selectedBroadcast) return;
        const msg = resendNote ? `${selectedBroadcast.message} [UPDATE: ${resendNote}]` : selectedBroadcast.message;
        handleSend({ ...composeForm, type: selectedBroadcast.type, message: msg, sendTo: selectedBroadcast.sendTo, requireAck: selectedBroadcast.requireAck });
        setIsResendModal(false);
        setResendNote('');
    };

    const handleTemplate = (tmpl) => {
        setComposeForm({ ...composeForm, type: tmpl.type, message: tmpl.message });
        showToast('Template applied', 'success');
    };

    return (
        <div className="security-dashboard fade-in" style={{ padding: '24px', color: '#fff', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', background: toast.type === 'error' ? '#ef4444' : '#00E676', color: '#000', padding: '12px 24px', borderRadius: '30px', fontWeight: 'bold', zIndex: 9999, boxShadow: '0 10px 20px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeIn 0.2s ease-out' }}>
                    {toast.type === 'error' ? <AlertTriangle size={16} /> : <CheckCircle size={16} />} {toast.message}
                </div>
            )}

            {/* TOP BAR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
                    <Radio size={28} color="#2979FF" /> BROADCASTS
                </h1>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Sent Today</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2979FF' }}>8</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px', borderBottom: '2px solid #00E676', animation: 'pulseGreenBorder 2s infinite' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Active</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676', textShadow: '0 0 10px rgba(0,230,118,0.5)' }}>{liveBroadcasts.length}</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Emergency</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ef4444' }}>1</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Guards Reached</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00BFA5' }}><span style={{ fontSize: '0.8rem', color: '#aaa', fontWeight: 'normal' }}>12/12</span> 100%</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px', borderBottom: '2px solid #F59E0B', animation: 'pulseAmberBorder 2s infinite' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Unacknowledged</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#F59E0B', textShadow: '0 0 10px rgba(245,158,11,0.5)' }}>4</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Scheduled</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#888' }}>0</div>
                    </div>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT COLUMN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* LIVE BROADCASTS */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                            <div className="pulse-dot" style={{ background: '#00E676', width: '8px', height: '8px', borderRadius: '50%' }}></div>
                            <h2 style={{ margin: 0, fontSize: '1.1rem', letterSpacing: '1px' }}>LIVE BROADCASTS</h2>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {liveBroadcasts.length === 0 ? (
                                <div style={{ padding: '24px', background: 'rgba(0,230,118,0.05)', border: '1px dashed rgba(0,230,118,0.2)', borderRadius: '12px', color: '#00E676', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <CheckCircle size={20} /> No active broadcasts. System clear.
                                </div>
                            ) : (
                                liveBroadcasts.map(b => (
                                    <div key={b.id} className="glass-panel live-broadcast-card" style={{ display: 'flex', border: `1px solid ${getTypeColor(b.type)}44`, borderRadius: '12px', overflow: 'hidden', animation: (b.type === 'Emergency' || b.type === 'Lockdown') ? 'pulseRedBorder 2s infinite' : 'none', background: `${getTypeColor(b.type)}0a` }}>
                                        <div style={{ width: '5px', background: getTypeColor(b.type), flexShrink: 0 }}></div>
                                        <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                                    <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#fff', background: getTypeColor(b.type), padding: '4px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '6px', animation: b.type === 'Lockdown' ? 'pulseRedBg 1.5s infinite' : 'none' }}>
                                                        {getTypeIcon(b.type, 12)} {b.type}
                                                    </span>
                                                    <span style={{ fontSize: '0.75rem', color: '#00E676', display: 'flex', alignItems: 'center', gap: '6px' }}><div className="pulse-dot" style={{ background: '#00E676', width: '6px', height: '6px', borderRadius: '50%' }}></div> Active for {formatElapsed(b.time).replace(' ago', '')}</span>
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: '#666', fontFamily: '"JetBrains Mono", monospace' }}>{b.id}</div>
                                            </div>
                                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', lineHeight: '1.4' }}>{b.message}</div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '4px' }}>
                                                <div style={{ display: 'flex', gap: '20px', color: '#888', fontSize: '0.8rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14}/> Sent by: <span style={{ color: '#ccc' }}>{b.sentBy}</span></div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Users size={14}/> To: <span style={{ color: '#ccc' }}>{b.sentTo}</span></div>
                                                    {b.requireAck && (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <CheckCircle size={14} color={getAckColor(b.ackCompleted, b.ackTotal)}/> 
                                                            <span style={{ fontSize: '0.9rem' }}><span style={{ color: getAckColor(b.ackCompleted, b.ackTotal), fontWeight: 'bold' }}>{b.ackCompleted}</span> / {b.ackTotal}</span>
                                                            <div style={{ width: '60px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                                                <div style={{ height: '100%', background: getAckColor(b.ackCompleted, b.ackTotal), width: `${(b.ackCompleted/b.ackTotal)*100}%` }}></div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                                <div style={{ display: 'flex', gap: '12px' }}>
                                                    <button className="btn-cyber btn-outline" style={{ padding: '8px 16px', fontSize: '0.75rem', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }} onClick={() => { setSelectedBroadcast(b); setIsRevokeModal(true); }}><X size={14} style={{marginRight: '6px'}}/> Revoke</button>
                                                    <button className="btn-cyber btn-outline" style={{ padding: '8px 16px', fontSize: '0.75rem', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)' }} onClick={() => { setSelectedBroadcast(b); setIsResendModal(true); }}><RotateCcw size={14} style={{marginRight: '6px'}}/> Resend</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* HISTORY TABLE */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden', flex: 1 }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ background: '#F59E0B', width: '8px', height: '8px', borderRadius: '50%' }}></div>
                                    <h2 style={{ margin: 0, fontSize: '1.1rem', letterSpacing: '1px' }}>BROADCAST HISTORY</h2>
                                </div>
                                <button className="btn-cyber" style={{ background: 'rgba(41,121,255,0.1)', color: '#2979FF', border: '1px solid rgba(41,121,255,0.3)', padding: '8px 16px', fontSize: '0.8rem' }} onClick={() => setIsNewModal(true)}><Plus size={16} /> New Broadcast</button>
                            </div>

                            {/* Filters */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                                    {['All', 'Emergency', 'Warning', 'Info', 'Lockdown', 'Drill'].map(f => (
                                        <button key={f} onClick={() => setFilterType(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', background: filterType === f ? '#2979FF' : 'transparent', border: `1px solid ${filterType === f ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, color: filterType === f ? '#fff' : '#888', cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: filterType === f ? 'bold' : 'normal' }}>{f}</button>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                                    {['Today', 'This Shift', 'Last 24h', 'This Week', 'Custom Range'].map(f => (
                                        <button key={f} onClick={() => setFilterTime(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', background: filterTime === f ? 'rgba(255,255,255,0.1)' : 'transparent', border: `1px solid ${filterTime === f ? '#fff' : 'rgba(255,255,255,0.1)'}`, color: filterTime === f ? '#fff' : '#888', cursor: 'pointer' }}>{f}</button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div style={{ width: '100%', overflowX: 'auto' }}>
                            {filteredHistory.length === 0 ? (
                                <div style={{ padding: '60px 40px', textAlign: 'center', color: '#888' }}>
                                    <Radio size={48} color="#444" style={{ marginBottom: '16px' }} />
                                    <div style={{ fontSize: '1.1rem', marginBottom: '8px' }}>No broadcasts sent yet this shift.</div>
                                </div>
                            ) : (
                                <>
                                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, minWidth: '900px' }}>
                                        <thead>
                                            <tr style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <th style={{ padding: '10px 16px', width: '100px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>ID</th>
                                                <th style={{ padding: '10px', width: '100px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>TYPE</th>
                                                <th style={{ padding: '10px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>MESSAGE</th>
                                                <th style={{ padding: '10px', width: '100px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>SENT BY</th>
                                                <th style={{ padding: '10px', width: '100px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>SENT TO</th>
                                                <th style={{ padding: '10px', width: '110px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>TIME</th>
                                                <th style={{ padding: '10px', width: '100px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>ACK</th>
                                                <th style={{ padding: '10px', width: '90px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>STATUS</th>
                                                <th style={{ padding: '10px 16px', textAlign: 'right', width: '110px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>ACTIONS</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredHistory.map(item => (
                                                <tr key={item.id} className="table-row-hover" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', borderLeft: `3px solid ${getTypeColor(item.type)}`, opacity: item.status !== 'Active' ? 0.6 : 1, animation: (item.type === 'Emergency' || item.type === 'Lockdown') && item.status === 'Active' ? 'pulseRedBorder 2s infinite' : 'none' }}>
                                                    <td style={{ padding: '12px 16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00BFA5' }}>{item.id}</td>
                                                    <td style={{ padding: '12px' }}>
                                                        <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: getTypeColor(item.type), background: `${getTypeColor(item.type)}22`, padding: '4px 8px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                            {item.type}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '12px', fontSize: '0.85rem', color: '#ccc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '280px' }}>{item.message}</td>
                                                    <td style={{ padding: '12px', fontSize: '0.75rem', color: '#aaa', whiteSpace: 'nowrap' }}>{item.sentBy}</td>
                                                    <td style={{ padding: '12px', fontSize: '0.75rem', color: '#aaa', whiteSpace: 'nowrap' }}>{item.sentTo}</td>
                                                    <td style={{ padding: '12px', color: '#aaa', fontSize: '0.75rem' }}>
                                                        <div style={{ color: '#ccc' }}>{new Date(item.time).toLocaleDateString()}</div>
                                                        <div style={{ fontSize: '0.65rem', color: '#666' }}>{new Date(item.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</div>
                                                    </td>
                                                    <td style={{ padding: '12px' }}>
                                                        {item.requireAck ? (
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <span style={{ fontSize: '0.75rem', color: getAckColor(item.ackCompleted, item.ackTotal) }}>{item.ackCompleted}/{item.ackTotal}</span>
                                                                <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                                                    <div style={{ height: '100%', background: getAckColor(item.ackCompleted, item.ackTotal), width: `${(item.ackCompleted/item.ackTotal)*100}%` }}></div>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'bold' }}>-</span>
                                                        )}
                                                    </td>
                                                    <td style={{ padding: '12px' }}>
                                                        <span style={{ fontSize: '0.7rem', color: getStatusColor(item.status) }}>{item.status}</span>
                                                    </td>
                                                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                                                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                            <button className="icon-btn" title="View Details" style={{ background: 'rgba(255,255,255,0.05)', color: '#2979FF', padding: '6px', borderRadius: '6px' }} onClick={() => { setSelectedBroadcast(item); setIsViewDrawer(true); }}><Eye size={14}/></button>
                                                            <button className="icon-btn" title="Resend" style={{ background: 'rgba(255,255,255,0.05)', color: '#aaa', padding: '6px', borderRadius: '6px' }} onClick={() => { setSelectedBroadcast(item); setIsResendModal(true); }}><RotateCcw size={14}/></button>
                                                            {item.status === 'Active' && <button className="icon-btn" title="Revoke" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '6px', borderRadius: '6px' }} onClick={() => { setSelectedBroadcast(item); setIsRevokeModal(true); }}><X size={14}/></button>}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {filteredHistory.length > 0 && (
                                        <div style={{ textAlign: 'center', padding: '30px', color: '#666', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                            No more broadcasts this shift
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* COMPOSE CARD */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(41,121,255,0.05)' }}>
                            <Send size={18} color="#2979FF" />
                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#fff' }}>NEW BROADCAST</h3>
                        </div>
                        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '8px' }}>Type</label>
                                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                    {['Emergency', 'Warning', 'Info', 'Lockdown', 'Drill'].map(t => (
                                        <button key={t} onClick={() => setComposeForm({...composeForm, type: t})} style={{ flex: 1, padding: '6px 8px', borderRadius: '6px', fontSize: '0.65rem', background: composeForm.type === t ? getTypeColor(t) : 'rgba(255,255,255,0.05)', color: composeForm.type === t ? '#fff' : '#aaa', border: `1px solid ${composeForm.type === t ? getTypeColor(t) : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', fontWeight: composeForm.type === t ? 'bold' : 'normal' }}>{t}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '8px' }}>Send To</label>
                                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                    {['All Guards', 'On Duty Only', 'By Zone', 'Specific'].map(t => (
                                        <button key={t} onClick={() => setComposeForm({...composeForm, sendTo: t})} style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '0.65rem', background: composeForm.sendTo === t ? 'rgba(41,121,255,0.2)' : 'rgba(255,255,255,0.05)', color: composeForm.sendTo === t ? '#2979FF' : '#aaa', border: `1px solid ${composeForm.sendTo === t ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer' }}>{t}</button>
                                    ))}
                                </div>
                                {composeForm.sendTo === 'By Zone' && (
                                    <div style={{ position: 'relative' }}>
                                        <select className="cyber-input-small custom-select" style={{ width: '100%', boxSizing: 'border-box', marginTop: '8px', appearance: 'none' }} value={composeForm.zone} onChange={e => setComposeForm({...composeForm, zone: e.target.value})}>
                                            <option>Zone A</option><option>Zone B</option><option>Main Gate</option>
                                        </select>
                                        <ChevronDown size={14} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', marginTop: '4px' }} />
                                    </div>
                                )}
                                {composeForm.sendTo === 'Specific' && (
                                    <input type="text" className="cyber-input-small" placeholder="Select guards..." style={{ width: '100%', boxSizing: 'border-box', marginTop: '8px' }} />
                                )}
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <label style={{ fontSize: '0.7rem', color: '#888' }}>Message</label>
                                    <span style={{ fontSize: '0.65rem', color: composeForm.message.length > 400 ? '#ef4444' : '#666' }}>{composeForm.message.length} / 500</span>
                                </div>
                                <textarea className="cyber-input" placeholder="Type broadcast message..." value={composeForm.message} onChange={e => setComposeForm({...composeForm, message: e.target.value.substring(0,500)})} style={{ width: '100%', boxSizing: 'border-box', height: '80px', resize: 'none', background: 'rgba(0,0,0,0.5)', borderColor: (composeForm.type === 'Emergency' || composeForm.type === 'Lockdown') ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.2)' }}></textarea>
                            </div>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#ccc' }}>Priority</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ fontSize: '0.65rem', color: composeForm.priority === 'Normal' ? '#888' : '#555' }}>Normal</span>
                                        <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', width: '32px', height: '18px', borderRadius: '9px', background: composeForm.priority === 'Urgent' ? '#ef4444' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative' }}>
                                            <input type="checkbox" hidden checked={composeForm.priority === 'Urgent'} onChange={e => setComposeForm({...composeForm, priority: e.target.checked ? 'Urgent' : 'Normal'})} />
                                            <div style={{ width: '14px', height: '14px', background: '#fff', borderRadius: '50%', position: 'absolute', left: composeForm.priority === 'Urgent' ? '16px' : '2px', transition: '0.2s' }}></div>
                                        </label>
                                        <span style={{ fontSize: '0.65rem', color: composeForm.priority === 'Urgent' ? '#ef4444' : '#555', fontWeight: 'bold' }}>Urgent</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#ccc' }}>Require Ack.</span>
                                    <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', width: '32px', height: '18px', borderRadius: '9px', background: composeForm.requireAck ? '#00E676' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative' }}>
                                        <input type="checkbox" hidden checked={composeForm.requireAck} onChange={e => setComposeForm({...composeForm, requireAck: e.target.checked})} />
                                        <div style={{ width: '14px', height: '14px', background: '#fff', borderRadius: '50%', position: 'absolute', left: composeForm.requireAck ? '16px' : '2px', transition: '0.2s' }}></div>
                                    </label>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#ccc' }}>Schedule</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ fontSize: '0.65rem', color: composeForm.schedule === 'Now' ? '#888' : '#555' }}>Now</span>
                                        <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', width: '32px', height: '18px', borderRadius: '9px', background: composeForm.schedule === 'Later' ? '#2979FF' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative' }}>
                                            <input type="checkbox" hidden checked={composeForm.schedule === 'Later'} onChange={e => setComposeForm({...composeForm, schedule: e.target.checked ? 'Later' : 'Now'})} />
                                            <div style={{ width: '14px', height: '14px', background: '#fff', borderRadius: '50%', position: 'absolute', left: composeForm.schedule === 'Later' ? '16px' : '2px', transition: '0.2s' }}></div>
                                        </label>
                                        <span style={{ fontSize: '0.65rem', color: composeForm.schedule === 'Later' ? '#2979FF' : '#555' }}>Later</span>
                                    </div>
                                </div>
                                {composeForm.schedule === 'Later' && (
                                    <input type="datetime-local" className="cyber-input-small" style={{ width: '100%', boxSizing: 'border-box' }} />
                                )}
                            </div>

                            <div style={{ marginTop: '8px' }}>
                                <button className="btn-cyber" style={{ width: '100%', padding: '12px', background: getTypeColor(composeForm.type), color: (composeForm.type === 'Warning' || composeForm.type === 'Drill') ? '#000' : '#fff', fontWeight: 'bold' }} onClick={() => handleSend(composeForm)}>BROADCAST</button>
                                {(composeForm.type === 'Emergency' || composeForm.type === 'Lockdown') && (
                                    <div style={{ fontSize: '0.65rem', color: '#ef4444', textAlign: 'center', marginTop: '8px', fontStyle: 'italic' }}>* Emergency and Lockdown broadcasts alert all on-duty personnel immediately</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* ACK TRACKER */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>ACKNOWLEDGEMENTS <span style={{ background: liveBroadcasts[0] ? getTypeColor(liveBroadcasts[0].type) : '#2979FF', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem' }}>{liveBroadcasts[0] ? `${liveBroadcasts[0].ackCompleted}/${liveBroadcasts[0].ackTotal}` : '0'}</span></h3>
                        </div>
                        <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
                            {liveBroadcasts.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '20px', color: '#888', fontSize: '0.8rem' }}>Send a broadcast to begin tracking acknowledgements.</div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '8px', fontSize: '0.75rem', color: '#ccc', borderLeft: `2px solid ${getTypeColor(liveBroadcasts[0].type)}`, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ color: getTypeColor(liveBroadcasts[0].type), fontWeight: 'bold' }}>{liveBroadcasts[0].type}</span>
                                        <span style={{ lineHeight: '1.4' }}>{liveBroadcasts[0].message.length > 80 ? liveBroadcasts[0].message.substring(0, 80) + '...' : liveBroadcasts[0].message}</span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                                        {guards.sort((a,b) => a.status === 'Unresponsive' ? -1 : 1).map(g => (
                                            <div key={g.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: '#aaa' }}>{g.name.charAt(0)}</div>
                                                    <div>
                                                        <div style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 'bold' }}>{g.name}</div>
                                                        <div style={{ fontSize: '0.6rem', color: '#888' }}>{g.zone}</div>
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    {g.status === 'Ack' && <><CheckCircle size={12} color="#00E676" /><span style={{ fontSize: '0.65rem', color: '#00E676' }}>Ack {g.time}</span></>}
                                                    {g.status === 'Waiting' && <><Clock size={12} color="#F59E0B" /><span style={{ fontSize: '0.65rem', color: '#F59E0B' }}>Pending</span></>}
                                                    {g.status === 'Unresponsive' && <><AlertTriangle size={12} color="#ef4444" /><span style={{ fontSize: '0.65rem', color: '#ef4444', fontWeight: 'bold' }}>Unresponsive</span></>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="btn-cyber btn-outline" style={{ marginTop: '12px', padding: '10px', color: '#F59E0B', borderColor: 'rgba(245,158,11,0.3)', width: '100%', fontSize: '0.75rem' }} onClick={() => showToast('Pinged unresponsive guards', 'success')}><Bell size={14} style={{marginRight: '6px'}}/> Ping Unresponsive</button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* TEMPLATES */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                        <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', color: '#888' }}>TEMPLATES</h3>
                        </div>
                        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {templates.map((t, idx) => (
                                <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', borderLeft: `2px solid ${getTypeColor(t.type)}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: getTypeColor(t.type) }}></span> {t.title}
                                        </div>
                                        <button style={{ background: 'transparent', border: `1px solid ${getTypeColor(t.type)}44`, color: getTypeColor(t.type), padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', cursor: 'pointer' }} onClick={() => handleTemplate(t)}>Use</button>
                                    </div>
                                    <div style={{ fontSize: '0.7rem', color: '#888', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.message}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* MODALS */}

            {/* View Drawer */}
            <div className={`drawer-overlay ${isViewDrawer ? 'open' : ''}`} onClick={() => setIsViewDrawer(false)}>
                <div className={`drawer-content glass-panel ${isViewDrawer ? 'open' : ''}`} onClick={e => e.stopPropagation()} style={{ width: '450px', background: '#0a0a0a', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                    {selectedBroadcast && (
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div>
                                    <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#00BFA5', fontFamily: '"JetBrains Mono", monospace' }}>{selectedBroadcast.id}</h2>
                                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                                        <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#fff', background: getTypeColor(selectedBroadcast.type), padding: '4px 8px', borderRadius: '4px' }}>{selectedBroadcast.type}</span>
                                        <span style={{ fontSize: '0.7rem', color: getStatusColor(selectedBroadcast.status), border: `1px solid ${getStatusColor(selectedBroadcast.status)}`, padding: '4px 8px', borderRadius: '4px' }}>{selectedBroadcast.status}</span>
                                    </div>
                                </div>
                                <button onClick={() => setIsViewDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                            </div>

                            <div style={{ flex: 1, overflowY: 'auto' }} className="custom-scroll">
                                <div style={{ fontSize: '1.1rem', color: '#fff', lineHeight: '1.5', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', borderLeft: `3px solid ${getTypeColor(selectedBroadcast.type)}`, marginBottom: '24px' }}>
                                    {selectedBroadcast.message}
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                                    <div>
                                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Sent By</div>
                                        <div style={{ fontSize: '0.85rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14}/> {selectedBroadcast.sentBy}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Sent To</div>
                                        <div style={{ fontSize: '0.85rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '6px' }}><Users size={14}/> {selectedBroadcast.sentTo}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Time</div>
                                        <div style={{ fontSize: '0.85rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14}/> {new Date(selectedBroadcast.time).toLocaleString()}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Priority</div>
                                        <div style={{ fontSize: '0.85rem', color: selectedBroadcast.priority === 'Urgent' ? '#ef4444' : '#ccc' }}>{selectedBroadcast.priority}</div>
                                    </div>
                                </div>

                                {selectedBroadcast.requireAck && (
                                    <div>
                                        <h3 style={{ fontSize: '0.9rem', color: '#888', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px', marginBottom: '16px' }}>Acknowledgement Status ({selectedBroadcast.ackCompleted}/{selectedBroadcast.ackTotal})</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            {guards.map(g => (
                                                <div key={g.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                                                    <span style={{ fontSize: '0.8rem', color: '#ccc' }}>{g.name}</span>
                                                    {g.status === 'Ack' && <span style={{ fontSize: '0.7rem', color: '#00E676', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={12}/> {g.time}</span>}
                                                    {g.status === 'Waiting' && <span style={{ fontSize: '0.7rem', color: '#F59E0B' }}>Waiting</span>}
                                                    {g.status === 'Unresponsive' && <span style={{ fontSize: '0.7rem', color: '#ef4444' }}>Unresponsive</span>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div style={{ marginTop: 'auto', display: 'flex', gap: '12px', paddingTop: '20px' }}>
                                {selectedBroadcast.status === 'Active' ? (
                                    <>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }} onClick={() => setIsRevokeModal(true)}>Revoke</button>
                                        <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)' }} onClick={() => setIsResendModal(true)}>Resend</button>
                                    </>
                                ) : (
                                    <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)' }} onClick={() => setIsResendModal(true)}>Resend as New</button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Revoke Modal */}
            {isRevokeModal && selectedBroadcast && (
                <div className="modal-backdrop" onClick={() => setIsRevokeModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '400px', background: '#111', border: '1px solid rgba(239,68,68,0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={20}/> REVOKE BROADCAST</h2>
                            <button onClick={() => setIsRevokeModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ background: 'rgba(239,68,68,0.05)', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.8rem', color: '#ccc', borderLeft: '2px solid #ef4444' }}>
                            <span style={{ color: '#ef4444', fontWeight: 'bold', marginRight: '6px' }}>{selectedBroadcast.id}</span>
                            {selectedBroadcast.message.substring(0, 60)}...
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Reason for Revocation</label>
                                <div style={{ position: 'relative' }}>
                                    <select className="cyber-input custom-select" value={revokeReason} onChange={e => setRevokeReason(e.target.value)} style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                        <option>Threat Resolved</option>
                                        <option>Sent in Error</option>
                                        <option>Duplicate</option>
                                        <option>Testing</option>
                                    </select>
                                    <ChevronDown size={14} color="#888" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                </div>
                            </div>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                                <input type="checkbox" checked={notifyRevoke} onChange={e => setNotifyRevoke(e.target.checked)} style={{ accentColor: '#ef4444' }} />
                                <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Notify Guards of Revocation</span>
                            </label>
                            <div style={{ fontSize: '0.7rem', color: '#ef4444', fontStyle: 'italic', textAlign: 'center' }}>
                                Warning: Guards who have not yet seen this broadcast will no longer receive it.
                            </div>
                        </div>
                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsRevokeModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: '#ef4444', color: '#fff', fontWeight: 'bold' }} onClick={handleRevoke}>REVOKE BROADCAST</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Resend Modal */}
            {isResendModal && selectedBroadcast && (
                <div className="modal-backdrop" onClick={() => setIsResendModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '400px', background: '#111', border: '1px solid rgba(41,121,255,0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}><RotateCcw size={20}/> RESEND BROADCAST</h2>
                            <button onClick={() => setIsResendModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.8rem', color: '#ccc', borderLeft: `2px solid ${getTypeColor(selectedBroadcast.type)}` }}>
                            {selectedBroadcast.message}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Add Note (Appended to message)</label>
                                <textarea className="cyber-input" placeholder="e.g. Please respond ASAP..." value={resendNote} onChange={e => setResendNote(e.target.value)} style={{ width: '100%', boxSizing: 'border-box', height: '60px', resize: 'none' }}></textarea>
                            </div>
                        </div>
                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsResendModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: '#2979FF', color: '#fff', fontWeight: 'bold' }} onClick={handleResend}>RESEND</button>
                        </div>
                    </div>
                </div>
            )}

            {/* New Broadcast Modal (Full Version) */}
            {isNewModal && (
                <div className="modal-backdrop" onClick={() => setIsNewModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '800px', background: '#111' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}><Send size={20}/> COMPOSE BROADCAST</h2>
                            <button onClick={() => setIsNewModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '8px' }}>Type</label>
                                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                        {['Emergency', 'Warning', 'Info', 'Lockdown', 'Drill'].map(t => (
                                            <button key={t} onClick={() => setComposeForm({...composeForm, type: t})} style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', fontSize: '0.75rem', background: composeForm.type === t ? getTypeColor(t) : 'rgba(255,255,255,0.05)', color: composeForm.type === t ? '#fff' : '#aaa', border: `1px solid ${composeForm.type === t ? getTypeColor(t) : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', fontWeight: composeForm.type === t ? 'bold' : 'normal', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                {composeForm.type === t && getTypeIcon(t, 14)} {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '8px' }}>Send To</label>
                                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                        {['All Guards', 'On Duty Only', 'By Zone', 'Specific Guards'].map(t => (
                                            <button key={t} onClick={() => setComposeForm({...composeForm, sendTo: t})} style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.75rem', background: composeForm.sendTo === t ? 'rgba(41,121,255,0.2)' : 'rgba(255,255,255,0.05)', color: composeForm.sendTo === t ? '#2979FF' : '#aaa', border: `1px solid ${composeForm.sendTo === t ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer' }}>{t}</button>
                                        ))}
                                    </div>
                                    {composeForm.sendTo === 'By Zone' && (
                                        <select className="cyber-input custom-select" style={{ width: '100%', boxSizing: 'border-box', marginTop: '12px', appearance: 'none' }} value={composeForm.zone} onChange={e => setComposeForm({...composeForm, zone: e.target.value})}>
                                            <option>Zone A</option><option>Zone B</option><option>Main Gate</option>
                                        </select>
                                    )}
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <label style={{ fontSize: '0.75rem', color: '#888' }}>Message</label>
                                        <span style={{ fontSize: '0.75rem', color: composeForm.message.length > 400 ? '#ef4444' : '#666' }}>{composeForm.message.length} / 500</span>
                                    </div>
                                    <textarea className="cyber-input" placeholder="Type broadcast message..." value={composeForm.message} onChange={e => setComposeForm({...composeForm, message: e.target.value.substring(0,500)})} style={{ width: '100%', boxSizing: 'border-box', height: '120px', resize: 'none', borderColor: (composeForm.type === 'Emergency' || composeForm.type === 'Lockdown') ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)' }}></textarea>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                        <span style={{ fontSize: '0.8rem', color: '#aaa' }}>Priority Urgent</span>
                                        <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', width: '36px', height: '20px', borderRadius: '10px', background: composeForm.priority === 'Urgent' ? '#ef4444' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative' }}>
                                            <input type="checkbox" hidden checked={composeForm.priority === 'Urgent'} onChange={e => setComposeForm({...composeForm, priority: e.target.checked ? 'Urgent' : 'Normal'})} />
                                            <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%', position: 'absolute', left: composeForm.priority === 'Urgent' ? '18px' : '2px', transition: '0.2s' }}></div>
                                        </label>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                        <span style={{ fontSize: '0.8rem', color: '#aaa' }}>Require Ack</span>
                                        <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', width: '36px', height: '20px', borderRadius: '10px', background: composeForm.requireAck ? '#00E676' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative' }}>
                                            <input type="checkbox" hidden checked={composeForm.requireAck} onChange={e => setComposeForm({...composeForm, requireAck: e.target.checked})} />
                                            <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%', position: 'absolute', left: composeForm.requireAck ? '18px' : '2px', transition: '0.2s' }}></div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Device Preview Panel */}
                            <div style={{ borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: '24px', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '1px' }}>Device Preview</div>
                                <div style={{ flex: 1, border: '8px solid #222', borderRadius: '24px', background: '#000', padding: '16px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80px', height: '16px', background: '#222', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}></div>
                                    
                                    <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        {/* Mock Guard App Header */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                                            <div style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 'bold' }}>Park Manager</div>
                                            <div style={{ fontSize: '0.7rem', color: '#888' }}>02:02 PM</div>
                                        </div>
                                        
                                        {/* Notification Card */}
                                        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', borderLeft: `3px solid ${getTypeColor(composeForm.type)}`, padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', animation: 'scaleUp 0.3s ease-out' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 'bold', color: getTypeColor(composeForm.type), textTransform: 'uppercase' }}>
                                                {getTypeIcon(composeForm.type, 12)} {composeForm.type}
                                            </div>
                                            <div style={{ fontSize: '0.85rem', color: '#fff', lineHeight: '1.4' }}>
                                                {composeForm.message || <span style={{ color: '#555', fontStyle: 'italic' }}>Message preview will appear here...</span>}
                                            </div>
                                            {composeForm.requireAck && (
                                                <button style={{ marginTop: '8px', width: '100%', padding: '8px', background: '#00E676', color: '#000', border: 'none', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>ACKNOWLEDGE</button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsNewModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: getTypeColor(composeForm.type), color: (composeForm.type === 'Warning' || composeForm.type === 'Drill') ? '#000' : '#fff', fontWeight: 'bold' }} onClick={() => handleSend(composeForm)}>SEND BROADCAST</button>
                        </div>
                    </div>
                </div>
            )}

            {/* STYLES */}
            <style dangerouslySetInnerHTML={{__html: `
                .btn-cyber { padding: 10px 20px; border-radius: 8px; border: none; font-family: 'Inter', sans-serif; cursor: pointer; transition: all 0.2s; display: flex; alignItems: center; justifyContent: center; gap: 8px; }
                .btn-cyber:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.2); }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.1); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.05); }
                .glass-panel { background: rgba(20,20,20,0.8); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.05); }
                .cyber-input { background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); padding: 12px 16px; border-radius: 8px; color: #fff; font-family: 'Inter', sans-serif; outline: none; transition: border-color 0.2s; }
                .cyber-input:focus { border-color: #2979FF; }
                .cyber-input-small { background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); padding: 8px 12px; border-radius: 6px; color: #fff; font-family: 'Inter', sans-serif; outline: none; font-size: 0.8rem; }
                .cyber-input-small:focus { border-color: #2979FF; }
                .icon-btn { background: none; border: none; color: #888; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; }
                .icon-btn:hover { color: #fff; transform: scale(1.1); }
                .table-row-hover:hover { background: rgba(255,255,255,0.02); }
                .custom-scroll::-webkit-scrollbar { height: 6px; width: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); z-index: 1000; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
                .drawer-overlay.open { opacity: 1; pointer-events: auto; }
                .drawer-content { position: fixed; top: 0; right: 0; bottom: 0; transform: translateX(100%); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 1001; }
                .drawer-content.open { transform: translateX(0); }
                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { box-sizing: border-box; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); animation: scaleUp 0.3s ease-out; }
                @keyframes pulseRedBorder { 0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.4); border-color: rgba(239,68,68,0.8); } 70% { box-shadow: 0 0 0 10px rgba(239,68,68,0); border-color: rgba(239,68,68,0.2); } 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); border-color: rgba(239,68,68,0.8); } }
                @keyframes pulseRedBg { 0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.6); } 70% { box-shadow: 0 0 0 8px rgba(239,68,68,0); } 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); } }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
            `}} />
        </div>
    );
};

export default Broadcasts;
