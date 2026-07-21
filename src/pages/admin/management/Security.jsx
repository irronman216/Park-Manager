import React, { useState, useEffect } from 'react';
import {
    Shield, AlertTriangle, Eye, Video, UserX, AlertOctagon,
    FileWarning, Lock, Unlock, Siren, Flame, Zap,
    ClipboardCheck, Database, History, Search, Camera,
    TrendingUp, Activity, CheckCircle, XCircle, MoreHorizontal,
    Clock
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Security = () => {
    const [activeTab, setActiveTab] = useState('surveillance');
    const [lockdownMode, setLockdownMode] = useState(false);
    const [pulseStatus, setPulseStatus] = useState('Secure');
    const [auditSearch, setAuditSearch] = useState('');

    // --- MOCK DATA ---

    // 1. AI Surveillance
    const [threats, setThreats] = useState([
        { id: 1, type: 'Tailgating', location: 'Gate B2-Exit', time: '10:45 AM', severity: 'High', status: 'Active' },
        { id: 2, type: 'Loitering', location: 'Zone C (Pillars)', time: '10:48 AM', severity: 'Medium', status: 'Active' },
    ]);
    const [alprLog, setAlprLog] = useState([
        { id: 101, plate: 'MH-01-AB-1234', status: 'Clean', check: 'National DB', time: '10:55:12' },
        { id: 102, plate: 'KA-05-XX-9999', status: 'Flagged', check: 'Stolen DB', time: '10:52:30' },
        { id: 103, plate: 'DL-02-YY-7777', status: 'Clean', check: 'National DB', time: '10:50:11' }
    ]);

    // 2. Enforcement
    const [violations, setViolations] = useState([
        { id: 1, plate: 'MH-12-QQ-1111', owner: 'Rahul K.', type: 'Overstay (>4hrs)', zone: 'B1-A12', detected: '10:30 AM', duration: '2h 15m', severity: 'Medium' },
        { id: 2, plate: 'WB-01-ZZ-2222', owner: 'Ananya S.', type: 'Unauthorized EV Spot', zone: 'B2-E04', detected: '11:15 AM', duration: '1h 30m', severity: 'High' },
    ]);

    const [recentFines, setRecentFines] = useState([
        { id: 501, plate: 'DL-3C-RR-4444', type: 'Wrong Parking', amount: '₹500', time: '09:45 AM', status: 'Unpaid' },
        { id: 502, plate: 'KA-01-EE-9999', type: 'Overstay', amount: '₹1200', time: '08:20 AM', status: 'Paid' },
        { id: 503, plate: 'TN-02-MM-1111', type: 'Speeding', amount: '₹2000', time: '07:15 AM', status: 'Paid' },
    ]);

    const [enforcementStats, setEnforcementStats] = useState({
        totalToday: 28,
        collected: '₹14,500',
        pending: '₹8,200'
    });

    // 3. Physical Safety
    const [sosAlerts, setSosAlerts] = useState([]); // Empty = system quiet
    const [safetySensors, setSafetySensors] = useState([
        { id: 1, name: 'Smoke Detectors', value: 'Normal', status: 'Healthy', location: 'All Floors', type: 'smoke' },
        { id: 2, name: 'CO (Carbon Monoxide)', value: 'Normal', status: 'Healthy', location: 'Lower Levels', type: 'co' },
        { id: 3, name: 'Water Leak Sensors', value: 'None', status: 'Healthy', location: 'Basement Levels', type: 'leaks' },
    ]);
    const [lightingHealth, setLightingHealth] = useState('98% Optimal');

    // 4. Compliance & Audit
    const [adminLogs, setAdminLogs] = useState([
        { id: 1, user: 'Krish (Admin)', action: 'Override Gate B1', time: 'Apr 29, 2026 · 10:30 AM', reason: 'Sensor Fail' },
        { id: 2, user: 'Ramesh (Guard)', action: 'View Evidence #402', time: 'Apr 29, 2026 · 09:15 AM', reason: 'Dispute' },
        { id: 3, user: 'System (Auto)', action: 'Data Purge', time: 'Apr 28, 2026 · 02:00 AM', reason: 'Retention Policy' },
        { id: 4, user: 'Krish (Admin)', action: 'Access Financials', time: 'Apr 28, 2026 · 04:45 PM', reason: 'Weekly Review' },
        { id: 5, user: 'Priya (Manager)', action: 'Blacklist MH-01', time: 'Apr 27, 2026 · 11:20 AM', reason: 'Security Threat' },
        { id: 6, user: 'Ramesh (Guard)', action: 'Override Barrier B3', time: 'Apr 27, 2026 · 08:05 AM', reason: 'Manual Exit' },
    ]);

    const [complianceTasks, setComplianceTasks] = useState([
        { id: 1, task: 'Daily CCTV health check', status: 'Completed', time: '08:00 AM' },
        { id: 2, task: 'Biometric sensor calibration', status: 'Pending', time: 'Next: 1 hr' },
        { id: 3, task: 'Fire extinguisher audit', status: 'Completed', time: 'Yesterday' },
        { id: 4, task: 'Staff security clearance review', status: 'In Progress', time: 'Ends: 5 PM' },
    ]);

    const [autoDeleteActive, setAutoDeleteActive] = useState(true);

    // 5. Fraud Prevention
    const [fraudStats, setFraudStats] = useState({
        gateCount: 450,
        paymentCount: 448,
        matchRate: '99.6%',
        lastUpdate: '11:02 AM'
    });

    const [suspiciousActivity, setSuspiciousActivity] = useState([
        { id: 1, type: 'Potential Ticket Swap', plate: 'KA-01-MJ-2233', confidence: 'High', time: '10:45 AM' },
        { id: 2, type: 'Fast Exit (Under 2m)', plate: 'MH-04-QQ-1122', confidence: 'Medium', time: '09:20 AM' },
    ]);

    const [manualOverrides, setManualOverrides] = useState([
        { id: 1, admin: 'Krish (Admin)', location: 'Gate B1', reason: 'Sensor Malfunction', time: '11:00 AM' },
        { id: 2, admin: 'Ramesh (Guard)', location: 'Gate B3', reason: 'VIP Entry (Unregistered)', time: '10:15 AM' },
    ]);

    // --- HANDLERS: COMPLIANCE ---
    const toggleComplianceTask = (id) => {
        setComplianceTasks(prev => prev.map(t => 
            t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t
        ));
    };

    const refreshComplianceTasks = () => {
        // Mock refresh logic
        setComplianceTasks(prev => prev.map(t => ({
            ...t,
            time: t.status === 'Completed' ? 'Verified Just Now' : t.time
        })));
        alert("Compliance Registry Re-synchronized with Core Security Node.");
    };

    const filteredLogs = adminLogs.filter(log => 
        log.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
        log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
        log.reason.toLowerCase().includes(auditSearch.toLowerCase())
    );

    // Mock Chart Data
    const violationData = [
        { name: 'Overstay', count: 12, color: '#FFC107' }, // Amber
        { name: 'Wrong Park', count: 8, color: '#FF9800' }, // Orange
        { name: 'Tailgate', count: 3, color: '#FF5252' }, // Red
        { name: 'Speeding', count: 5, color: '#2979FF' }, // Blue
    ];

    // --- LOGIC ---
    useEffect(() => {
        // Pulse Effect for Header
        const interval = setInterval(() => {
            setPulseStatus(prev => prev === 'Secure' ? 'Secure' : 'Secure');
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const triggerLockdown = () => {
        if (window.confirm("CRITICAL: ACTIVATE LOCKDOWN? This will CLOSE ALL GATES and alert police.")) {
            setLockdownMode(true);
            setPulseStatus('LOCKDOWN');
        }
    };

    const clearLockdown = () => {
        if (window.confirm("Deactivate Lockdown mode?")) {
            setLockdownMode(false);
            setPulseStatus('Secure');
        }
    };

    // --- NEW INTERACTIVE LOGIC ---
    const handleIssueFine = (violation) => {
        if (window.confirm(`ISSUE FINE: Are you sure you want to issue a fine to ${violation.plate} for ${violation.type}?`)) {
            const newFine = {
                id: Date.now(),
                plate: violation.plate,
                type: violation.type.split(' (')[0], // Clean up type
                amount: violation.severity === 'High' ? '₹2000' : '₹500',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: 'Unpaid'
            };
            
            setRecentFines([newFine, ...recentFines]);
            setViolations(violations.filter(v => v.id !== violation.id));
            setEnforcementStats(prev => ({
                ...prev,
                pending: `₹${parseInt(prev.pending.replace('₹', '').replace(',', '')) + parseInt(newFine.amount.replace('₹', ''))}`
            }));
            alert(`Fine issued successfully to ${violation.owner}. Notification sent.`);
        }
    };

    const handleDispatchGuard = (location, type) => {
        alert(`DISPATCHING UNIT: Security unit assigned to ${location} for ${type}. ETA: 2 mins.`);
    };

    const handleGenerateReport = () => {
        alert("Preparing encrypted Security Audit Report (PDF)... Your download will begin shortly.");
    };

    const handleExportCSV = (table) => {
        alert(`Exporting ${table} registry as CSV... Preparing download.`);
    };

    const handleViewEvidence = (plate) => {
        alert(`Opening encrypted evidence vault for ${plate}... [IMAGE_01.JPG, VIDEO_FEED_B1.MP4]`);
    };

    const handleSecurityAction = (action, plate) => {
        alert(`${action.toUpperCase()} initiated for ${plate}. Local enforcement notified.`);
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', minHeight: '100%' }}>
            <style>
                {`
                    @keyframes pulse {
                        0% { opacity: 1; transform: scaleX(1); }
                        50% { opacity: 0.7; transform: scaleX(1.01); filter: brightness(1.2); }
                        100% { opacity: 1; transform: scaleX(1); }
                    }
                `}
            </style>

            {/* 1. SECURITY PULSE HEADER */}
            <div className="glass-card" style={{
                padding: '15px 25px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: lockdownMode ? 'rgba(255, 82, 82, 0.2)' : 'rgba(0, 230, 118, 0.05)',
                border: lockdownMode ? '1px solid #FF5252' : '1px solid rgba(0, 230, 118, 0.2)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className="animate-pulse" style={{
                            width: '12px', height: '12px', borderRadius: '50%',
                            background: lockdownMode ? '#FF5252' : (threats.length > 0 ? '#FFC107' : '#00E676'),
                            boxShadow: lockdownMode ? '0 0 10px #FF5252' : (threats.length > 0 ? '0 0 10px #FFC107' : '0 0 10px #00E676')
                        }}></div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: lockdownMode ? '#FF5252' : (threats.length > 0 ? '#FFC107' : '#00E676') }}>
                            STATUS: {lockdownMode ? 'LOCKDOWN' : (threats.length > 0 ? 'ALERT' : 'SECURE')}
                        </h2>
                    </div>
                    <div style={{ width: '1px', height: '20px', background: '#444' }}></div>
                    <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: '#ccc' }}>
                        <span>Active Threats: <b style={{ color: threats.length > 0 ? '#FFC107' : '#fff' }}>{threats.length}</b></span>
                        <span>Compliance: <b style={{ color: '#00E676' }}>100%</b></span>
                        <span>Last Audit: <b>2 hours ago</b></span>
                    </div>
                </div>

                {/* Emergency Controls */}
                <div style={{ display: 'flex', gap: '10px' }}>
                    {lockdownMode ? (
                        <button onClick={clearLockdown} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: '#fff', color: '#FF5252', fontWeight: 'bold', cursor: 'pointer' }}>
                            DEACTIVATE LOCKDOWN
                        </button>
                    ) : (
                        <>
                            <button style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #FFC107', background: 'rgba(255,193,7,0.1)', color: '#FFC107', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Siren size={16} /> EVACUATE
                            </button>
                            <button onClick={triggerLockdown} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: '#FF5252', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Lock size={16} /> LOCKDOWN
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* 2. NAVIGATION TABS */}
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }}>
                {[
                    { id: 'surveillance', label: 'AI Surveillance', icon: <Eye size={18} /> },
                    { id: 'enforcement', label: 'Enforcement', icon: <FileWarning size={18} /> },
                    { id: 'safety', label: 'Physical Safety', icon: <Shield size={18} /> },
                    { id: 'compliance', label: 'Compliance & Audit', icon: <ClipboardCheck size={18} /> },
                    { id: 'fraud', label: 'Fraud Prevention', icon: <UserX size={18} /> },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '8px',
                            background: activeTab === tab.id ? '#00E676' : 'rgba(255,255,255,0.05)',
                            color: activeTab === tab.id ? '#000' : '#888', border: 'none', cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                    >
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* 3. CONTENT AREA */}
            <div style={{ flex: 1 }}>

                {/* --- TAB: AI SURVEILLANCE --- */}
                {activeTab === 'surveillance' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {/* Threat Feed */}
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                    <h3 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <AlertOctagon size={20} color="#FF5252" className="animate-pulse" /> Real-Time Threat Detection
                                    </h3>
                                    <span style={{ fontSize: '0.75rem', color: '#666', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <div style={{ width: '6px', height: '6px', background: '#00E676', borderRadius: '50%' }}></div> Live • Updated just now
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {threats.map(t => (
                                        <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px', background: 'rgba(255, 82, 82, 0.1)', border: '1px solid rgba(255, 82, 82, 0.2)', borderRadius: '8px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                <div style={{ padding: '10px', background: '#FF5252', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 10px rgba(255, 82, 82, 0.3)' }}>
                                                    <Video size={20} />
                                                </div>
                                                <div>
                                                    <h4 style={{ fontWeight: 'bold', color: '#fff' }}>{t.type} Detected</h4>
                                                    <p style={{ fontSize: '0.85rem', color: '#ffbaba' }}>Location: {t.location} • Time: {t.time}</p>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <button 
                                                    onClick={() => handleViewEvidence(t.id)}
                                                    style={{ padding: '8px 16px', background: '#1a1a1a', color: '#fff', border: '1px solid #333', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
                                                >
                                                    <Activity size={14} /> View Clip
                                                </button>
                                                <button 
                                                    onClick={() => handleDispatchGuard(t.location, t.type)}
                                                    style={{ padding: '8px 16px', background: '#FF5252', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.85rem', boxShadow: '0 4px 10px rgba(255, 82, 82, 0.3)' }}
                                                >
                                                    Dispatch Guard
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {threats.length === 0 && <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>No active threats detected.</p>}
                                </div>
                            </div>

                            {/* ALPR Live Feed */}
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Camera size={20} /> ALPR Watchlist Monitor
                                </h3>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                        <thead>
                                            <tr style={{ color: '#888', textAlign: 'left', borderBottom: '1px solid #333' }}>
                                                <th style={{ padding: '12px' }}>Plate Number</th>
                                                <th style={{ padding: '12px' }}>Database Check</th>
                                                <th style={{ padding: '12px' }}>Timestamp</th>
                                                <th style={{ padding: '12px' }}>Status</th>
                                                <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {alprLog.map(log => (
                                                <tr key={log.id} style={{ 
                                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                                    background: log.status === 'Flagged' ? 'rgba(255, 82, 82, 0.08)' : 'transparent',
                                                    transition: 'all 0.2s'
                                                }}>
                                                    <td style={{ padding: '12px', fontFamily: 'monospace', fontSize: '1rem', fontWeight: log.status === 'Flagged' ? 'bold' : 'normal', color: log.status === 'Flagged' ? '#FF5252' : '#fff' }}>{log.plate}</td>
                                                    <td style={{ padding: '12px' }}>{log.check}</td>
                                                    <td style={{ padding: '12px', color: '#888' }}>{log.time} <span style={{ opacity: 0.5, fontSize: '0.75rem' }}>· Today</span></td>
                                                    <td style={{ padding: '12px' }}>
                                                        <span style={{
                                                            padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold',
                                                            background: log.status === 'Flagged' ? 'rgba(255,82,82,0.2)' : 'rgba(0,230,118,0.2)',
                                                            color: log.status === 'Flagged' ? '#FF5252' : '#00E676',
                                                            border: `1px solid ${log.status === 'Flagged' ? 'rgba(255,82,82,0.3)' : 'rgba(0,230,118,0.3)'}`
                                                        }}>
                                                            {log.status.toUpperCase()}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '12px', textAlign: 'right' }}>
                                                        {log.status === 'Flagged' ? (
                                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                                <button 
                                                                    onClick={() => handleSecurityAction('Alert Security', log.plate)}
                                                                    style={{ padding: '6px 10px', background: '#FF5252', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                                >
                                                                    ALERT SECURITY
                                                                </button>
                                                                <button 
                                                                    onClick={() => handleSecurityAction('Block Entry', log.plate)}
                                                                    style={{ padding: '6px 10px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                                >
                                                                    BLOCK ENTRY
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <button 
                                                                onClick={() => handleViewEvidence(log.plate)}
                                                                style={{ padding: '6px 10px', background: 'transparent', border: '1px solid #333', color: '#888', borderRadius: '4px', fontSize: '0.7rem', cursor: 'pointer' }}
                                                            >
                                                                View Details
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Right Panel: Analytics */}
                        <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ marginBottom: '25px', fontWeight: 'bold' }}>Violation Trends</h3>
                            <div style={{ height: '250px', position: 'relative' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={violationData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={65}
                                            outerRadius={85}
                                            paddingAngle={5}
                                            dataKey="count"
                                            stroke="none"
                                        >
                                            {violationData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ background: '#222', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.8rem' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{violationData.reduce((a, b) => a + b.count, 0)}</div>
                                    <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Today</div>
                                </div>
                            </div>
                            <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {violationData.map((entry, index) => {
                                    const total = violationData.reduce((a, b) => a + b.count, 0);
                                    const percent = Math.round((entry.count / total) * 100);
                                    return (
                                        <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: entry.color }}></div>
                                                <span style={{ color: '#ccc' }}>{entry.name}</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ fontWeight: 'bold' }}>{entry.count}</span>
                                                <span style={{ fontSize: '0.75rem', color: '#555' }}>({percent}%)</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: ENFORCEMENT --- */}
                {activeTab === 'enforcement' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {/* 1. Active Violations Section */}
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <h3 style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Active Violations ({violations.length})</h3>
                                    <span style={{ padding: '4px 10px', background: 'rgba(255, 82, 82, 0.1)', color: '#FF5252', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold' }}>ATTENTION REQUIRED</span>
                                </div>
                                <button 
                                    onClick={handleGenerateReport}
                                    style={{ padding: '10px 20px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold', transition: 'all 0.3s' }}
                                >
                                    <FileWarning size={18} /> Generate Fine Report
                                </button>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                                {violations.map(v => (
                                    <div key={v.id} style={{ 
                                        padding: '20px', 
                                        background: 'rgba(255,255,255,0.02)', 
                                        borderRadius: '12px', 
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        borderLeft: `5px solid ${v.severity === 'High' ? '#FF5252' : '#FFC107'}`,
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                            <div>
                                                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: '1px', color: '#fff' }}>{v.plate}</h2>
                                                <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '2px' }}>Registered to: <b style={{ color: '#ccc' }}>{v.owner}</b></p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <span style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' }}>Zone / Slot</span>
                                                <p style={{ color: '#2979FF', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}>{v.zone}</p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', marginBottom: '20px' }}>
                                            <div style={{ color: v.severity === 'High' ? '#FF5252' : '#FFC107' }}>
                                                {v.type.includes('EV') ? <Zap size={18} /> : <Clock size={18} />}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <p style={{ color: v.severity === 'High' ? '#FF5252' : '#FFC107', fontWeight: 'bold', fontSize: '0.9rem' }}>{v.type}</p>
                                                <p style={{ color: '#666', fontSize: '0.75rem', marginTop: '2px' }}>Detected: {v.detected} · <b>{v.duration} ago</b></p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            <button 
                                                onClick={() => handleViewEvidence(v.plate)}
                                                style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                                            >
                                                <Eye size={16} /> View Evidence
                                            </button>
                                            <button 
                                                onClick={() => handleIssueFine(v)}
                                                style={{ flex: 1, padding: '12px', background: v.severity === 'High' ? '#FF5252' : '#FFC107', border: 'none', borderRadius: '6px', color: v.severity === 'High' ? '#fff' : '#000', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem', boxShadow: `0 4px 15px ${v.severity === 'High' ? 'rgba(255, 82, 82, 0.3)' : 'rgba(255, 193, 7, 0.3)'}` }}
                                            >
                                                Issue Fine
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 2. STATS & REGISTRY SECTION */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '25px' }}>
                            {/* Recent Fines Registry */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <h3 style={{ fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <ClipboardCheck size={20} /> Recent Fines Issued
                                </h3>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left', color: '#555', borderBottom: '1px solid #333', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px' }}>
                                            <th style={{ padding: '12px' }}>Plate</th>
                                            <th style={{ padding: '12px' }}>Reason</th>
                                            <th style={{ padding: '12px' }}>Amount</th>
                                            <th style={{ padding: '12px' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentFines.map(fine => (
                                            <tr key={fine.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                                <td style={{ padding: '12px', fontFamily: 'monospace', fontWeight: 'bold' }}>{fine.plate}</td>
                                                <td style={{ padding: '12px', color: '#888' }}>{fine.type}</td>
                                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{fine.amount}</td>
                                                <td style={{ padding: '12px' }}>
                                                    <span style={{ 
                                                        padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold',
                                                        background: fine.status === 'Paid' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)',
                                                        color: fine.status === 'Paid' ? '#00E676' : '#FF5252'
                                                    }}>
                                                        {fine.status.toUpperCase()}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Violation Statistics */}
                            <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <h3 style={{ fontWeight: 'bold', marginBottom: '5px' }}>Enforcement Metrics</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
                                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <p style={{ color: '#888', fontSize: '0.8rem' }}>Total Violations (24h)</p>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginTop: '5px' }}>{enforcementStats.totalToday}</h2>
                                        <div style={{ marginTop: '8px', width: '100%', height: '4px', background: '#333', borderRadius: '2px' }}>
                                            <div style={{ width: '75%', height: '100%', background: '#2979FF', borderRadius: '2px' }}></div>
                                        </div>
                                    </div>
                                    <div style={{ padding: '15px', background: 'rgba(0, 230, 118, 0.05)', borderRadius: '10px', border: '1px solid rgba(0, 230, 118, 0.1)' }}>
                                        <p style={{ color: 'rgba(0, 230, 118, 0.6)', fontSize: '0.8rem' }}>Revenue Recovered</p>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginTop: '5px', color: '#00E676' }}>{enforcementStats.collected}</h2>
                                        <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '5px' }}>from 18 resolved cases</p>
                                    </div>
                                    <div style={{ padding: '15px', background: 'rgba(255, 82, 82, 0.05)', borderRadius: '10px', border: '1px solid rgba(255, 82, 82, 0.1)' }}>
                                        <p style={{ color: 'rgba(255, 82, 82, 0.6)', fontSize: '0.8rem' }}>Pending Collections</p>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginTop: '5px', color: '#FF5252' }}>{enforcementStats.pending}</h2>
                                        <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '5px' }}>across 10 open violations</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: PHYSICAL SAFETY --- */}
                {activeTab === 'safety' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '25px', alignItems: 'stretch' }}>
                        {/* Left Column: Hazard Monitoring */}
                        <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Flame size={20} color="#FF9800" strokeWidth={2} /> Hazard Monitoring
                                </h3>
                                <span style={{ fontSize: '0.65rem', color: '#00E676', background: 'rgba(0, 230, 118, 0.1)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold', letterSpacing: '0.5px' }}>ALL ONLINE</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', flex: 1 }}>
                                {safetySensors.map((sensor) => (
                                    <div key={sensor.id} style={{ 
                                        padding: '12px 15px', 
                                        background: 'rgba(255,255,255,0.02)', 
                                        borderRadius: '10px', 
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        borderLeft: '4px solid #00E676',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'flex-start'
                                    }}>
                                        <span style={{ fontSize: '0.6rem', color: '#555', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>{sensor.location}</span>
                                        <p style={{ color: '#aaa', fontSize: '0.75rem', fontWeight: '500' }}>{sensor.name}</p>
                                        <h4 style={{ fontSize: '1.1rem', margin: '2px 0', color: '#fff', fontWeight: 'bold' }}>{sensor.value}</h4>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '8px' }}>
                                            <p style={{ fontSize: '0.6rem', color: '#00E676', fontWeight: '600' }}>System {sensor.status}</p>
                                            <p style={{ fontSize: '0.6rem', color: '#FFC107', fontWeight: '600' }}>Test Overdue</p>
                                        </div>
                                    </div>
                                ))}
                                {/* Lighting Health Card */}
                                <div style={{ 
                                    padding: '12px 15px', 
                                    background: 'rgba(255,255,255,0.02)', 
                                    borderRadius: '10px', 
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    borderLeft: '4px solid #00E676',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-start'
                                }}>
                                    <span style={{ fontSize: '0.6rem', color: '#555', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>Global Coverage</span>
                                    <p style={{ color: '#aaa', fontSize: '0.75rem', fontWeight: '500' }}>Global Lighting Health</p>
                                    <h4 style={{ fontSize: '1.1rem', margin: '2px 0', color: '#fff', fontWeight: 'bold' }}>{lightingHealth}</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '8px' }}>
                                        <p style={{ fontSize: '0.6rem', color: '#00E676', fontWeight: '600' }}>Efficiency Optimal</p>
                                        <span style={{ fontSize: '0.55rem', color: '#00E676', background: 'rgba(0, 230, 118, 0.1)', padding: '1px 6px', borderRadius: '4px', fontWeight: 'bold' }}>AUDIT ACTIVE</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: SOS & Lighting Audit */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                            {/* SOS Stations */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <h3 style={{ fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Zap size={20} color="#2979FF" strokeWidth={2} /> SOS Network
                                </h3>
                                {sosAlerts.length === 0 ? (
                                    <div style={{ 
                                        padding: '20px', 
                                        background: 'rgba(41, 121, 255, 0.03)', 
                                        border: '1px solid rgba(41, 121, 255, 0.15)', 
                                        borderRadius: '12px' 
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                                            <div style={{ padding: '10px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '10px' }}>
                                                <Shield size={24} color="#00E676" />
                                            </div>
                                            <div>
                                                <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>System Secure</p>
                                                <p style={{ color: '#666', fontSize: '0.75rem' }}>4 active units · No issues</p>
                                            </div>
                                        </div>
                                        
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                            {[
                                                { loc: 'B1-N', detail: 'Elevator 2' },
                                                { loc: 'B1-S', detail: 'Zone A Exit' },
                                                { loc: 'B2-E', detail: 'Pillar 44-B' },
                                                { loc: 'B2-W', detail: 'Emergency Ramp' }
                                            ].map((st, i) => (
                                                <div key={i} style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <div>
                                                        <p style={{ fontSize: '0.7rem', color: '#fff', fontWeight: 'bold' }}>{st.loc}</p>
                                                        <p style={{ fontSize: '0.6rem', color: '#555' }}>{st.detail}</p>
                                                    </div>
                                                    <div style={{ width: '6px', height: '6px', background: '#00E676', borderRadius: '50%' }}></div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{ padding: '20px', background: 'rgba(255, 82, 82, 0.1)', borderRadius: '12px', border: '1px solid #FF5252' }}>
                                        <h4 style={{ color: '#FF5252', fontWeight: 'bold' }}>SOS CALL ACTIVE - ZONE B2</h4>
                                        <button style={{ marginTop: '10px', padding: '8px 16px', background: '#FF5252', border: 'none', borderRadius: '6px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Respond Now</button>
                                    </div>
                                )}
                                 {/* Lighting Audit Section */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h4 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Eye size={20} color="#FFC107" strokeWidth={2} /> Lighting & visibility audit
                                    </h4>
                                    <span style={{ fontSize: '0.7rem', color: '#555' }}>Last scan: 5m ago</span>
                                </div>
                                
                                <div style={{ padding: '20px', background: 'rgba(255, 193, 7, 0.03)', borderRadius: '12px', border: '1px solid rgba(255, 193, 7, 0.1)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                        <div style={{ flex: 1 }}>
                                            <h5 style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>B2 · Zone C</h5>
                                            <p style={{ color: '#FFC107', fontSize: '0.75rem', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '500' }}>
                                                <AlertTriangle size={14} /> Low visibility detected
                                            </p>
                                        </div>
                                        <button 
                                            onClick={() => alert("Maintenance work order #LT-902 created for B2 · Zone C. Team notified.")}
                                            style={{ padding: '8px 16px', background: '#FFC107', color: '#111', border: 'none', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)' }}
                                        >
                                            Raise Work Order
                                        </button>
                                    </div>
                                    
                                    <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', overflow: 'hidden', position: 'relative' }}>
                                        <div style={{ 
                                            width: '62%', 
                                            height: '100%', 
                                            background: 'linear-gradient(90deg, #FF9800, #FFC107)', 
                                            borderRadius: '6px',
                                            animation: 'pulse 2s infinite ease-in-out'
                                        }}></div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                                        <span style={{ fontSize: '0.7rem', color: '#444' }}>0% Efficiency</span>
                                        <span style={{ fontSize: '0.75rem', color: '#FFC107', fontWeight: 'bold' }}>62% · Critical threshold</span>
                                        <span style={{ fontSize: '0.7rem', color: '#444' }}>100%</span>
                                    </div>
                                </div>

                                <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <p style={{ fontSize: '0.65rem', color: '#555', textTransform: 'uppercase', marginBottom: '6px' }}>Basement L1</p>
                                        <div style={{ height: '4px', width: '100%', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '2px', marginBottom: '8px' }}>
                                            <div style={{ height: '100%', width: '94%', background: '#00E676', borderRadius: '2px' }}></div>
                                        </div>
                                        <p style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.85rem' }}>94% Normal</p>
                                    </div>
                                    <div style={{ padding: '12px', background: 'rgba(255, 193, 7, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 193, 7, 0.1)' }}>
                                        <p style={{ fontSize: '0.65rem', color: '#555', textTransform: 'uppercase', marginBottom: '6px' }}>Basement L2</p>
                                        <div style={{ height: '4px', width: '100%', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '2px', marginBottom: '8px' }}>
                                            <div style={{ height: '100%', width: '62%', background: '#FFC107', borderRadius: '2px' }}></div>
                                        </div>
                                        <p style={{ color: '#FFC107', fontWeight: 'bold', fontSize: '0.85rem' }}>62% Critical</p>
                                    </div>
                                    <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <p style={{ fontSize: '0.65rem', color: '#555', textTransform: 'uppercase', marginBottom: '6px' }}>Basement L3</p>
                                        <div style={{ height: '4px', width: '100%', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '2px', marginBottom: '8px' }}>
                                            <div style={{ height: '100%', width: '89%', background: '#00E676', borderRadius: '2px' }}></div>
                                        </div>
                                        <p style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.85rem' }}>89% Normal</p>
                                    </div>
                                </div>
                            </div>                           </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: COMPLIANCE --- */}
                {activeTab === 'compliance' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                        {/* 1. Privacy & Retention Header */}
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                        <h3 style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Privacy & Data Retention</h3>
                                        <span style={{ padding: '4px 10px', background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1px' }}>GDPR/DPDP COMPLIANT</span>
                                    </div>
                                    <p style={{ color: '#888', fontSize: '0.9rem' }}>Personal vehicle and visitor data is automatically purged after the retention period.</p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(255,255,255,0.03)', padding: '10px 15px', borderRadius: '10px' }}>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
                                            <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold' }}>Auto-Delete Data (48hrs)</span>
                                            <button 
                                                onClick={() => alert("DATA POLICY: All personal telemetry, face snapshots, and plate logs are purged 48 hours after vehicle exit to comply with data privacy laws.")}
                                                style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', padding: '0' }}
                                            >
                                                <Activity size={14} />
                                            </button>
                                        </div>
                                    </div>
                                    <div 
                                        onClick={() => setAutoDeleteActive(!autoDeleteActive)}
                                        style={{ width: '44px', height: '22px', background: autoDeleteActive ? '#00E676' : '#333', borderRadius: '11px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s' }}
                                    >
                                        <div style={{ width: '18px', height: '18px', background: '#fff', borderRadius: '50%', position: 'absolute', left: autoDeleteActive ? '24px' : '2px', top: '2px', transition: 'all 0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}></div>
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
                                <div>
                                    <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Last Data Purge</p>
                                    <p style={{ color: '#ccc', fontWeight: 'bold', marginTop: '4px' }}>Apr 28, 2026 · 1,240 records</p>
                                </div>
                                <div>
                                    <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Retention Period</p>
                                    <p style={{ color: '#ccc', fontWeight: 'bold', marginTop: '4px' }}>48 hours post-exit</p>
                                </div>
                                <div>
                                    <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Next Purge</p>
                                    <p style={{ color: '#00E676', fontWeight: 'bold', marginTop: '4px' }}>Tonight 2:00 AM</p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Admin Access Logs */}
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <History size={20} color="#2979FF" /> Admin Access Logs
                                </h3>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <div style={{ position: 'relative' }}>
                                        <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                                        <input 
                                            type="text" 
                                            placeholder="Search logs..." 
                                            value={auditSearch}
                                            onChange={(e) => setAuditSearch(e.target.value)}
                                            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid #333', borderRadius: '4px', padding: '6px 10px 6px 30px', fontSize: '0.8rem', color: '#fff', width: '200px' }}
                                        />
                                    </div>
                                    <button 
                                        onClick={() => handleExportCSV('Audit Logs')}
                                        style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #333', color: '#aaa', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                                    >
                                        <Database size={14} /> Export CSV
                                    </button>
                                </div>
                            </div>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', color: '#555', borderBottom: '1px solid #333', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px' }}>
                                        <th style={{ padding: '12px' }}>User Account</th>
                                        <th style={{ padding: '12px' }}>Operational Action</th>
                                        <th style={{ padding: '12px' }}>Timestamp</th>
                                        <th style={{ padding: '12px' }}>Reason / Remarks</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredLogs.map(log => (
                                        <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'all 0.2s' }}>
                                            <td style={{ padding: '12px', fontWeight: 'bold', color: '#fff' }}>{log.user}</td>
                                            <td style={{ padding: '12px', color: '#ccc' }}>{log.action}</td>
                                            <td style={{ padding: '12px', color: '#888' }}>{log.time}</td>
                                            <td style={{ padding: '12px', color: '#666' }}>{log.reason}</td>
                                        </tr>
                                    ))}
                                    {filteredLogs.length === 0 && (
                                        <tr>
                                            <td colSpan={4} style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                                                No audit records found matching "{auditSearch}"
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                                <button 
                                    onClick={() => alert("Loading full audit repository... Historical data available for last 90 days.")}
                                    style={{ background: 'none', border: 'none', color: '#2979FF', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
                                >
                                    View Full Audit Trail
                                </button>
                            </div>
                        </div>

                        {/* 3. Bottom Grid: Checklist & Schedule */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '25px' }}>
                            {/* Compliance Checklist */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <ClipboardCheck size={20} color="#00E676" /> Compliance Checklist
                                    </h3>
                                    <button 
                                        onClick={refreshComplianceTasks}
                                        style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}
                                    >
                                        <TrendingUp size={14} /> Refresh
                                    </button>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {complianceTasks.map(task => (
                                        <div key={task.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <button 
                                                    onClick={() => toggleComplianceTask(task.id)}
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0', display: 'flex', alignItems: 'center' }}
                                                >
                                                    <div style={{ width: '18px', height: '18px', border: task.status === 'Completed' ? '2px solid #00E676' : '2px solid #555', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                        {task.status === 'Completed' && <CheckCircle size={14} color="#00E676" />}
                                                    </div>
                                                </button>
                                                <span style={{ fontSize: '0.9rem', color: task.status === 'Completed' ? '#666' : '#fff', textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>{task.task}</span>
                                            </div>
                                            <span style={{ fontSize: '0.75rem', color: task.status === 'Completed' ? '#00E676' : '#444', fontWeight: 'bold' }}>{task.status === 'Completed' ? 'DONE' : task.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Audit Schedule */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <h3 style={{ fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <History size={20} color="#2979FF" /> Upcoming Audits
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    <div style={{ padding: '15px', background: 'rgba(41, 121, 255, 0.05)', border: '1px solid rgba(41, 121, 255, 0.2)', borderRadius: '10px' }}>
                                        <p style={{ color: '#2979FF', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>External Audit</p>
                                        <h4 style={{ fontWeight: 'bold', color: '#fff', marginTop: '4px' }}>ISO 27001 Review</h4>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                                            <span style={{ fontSize: '0.8rem', color: '#888' }}>Scheduled: May 15, 2026</span>
                                            <span style={{ padding: '2px 8px', background: '#2979FF', color: '#fff', borderRadius: '4px', fontSize: '0.7rem' }}>16d Left</span>
                                        </div>
                                    </div>
                                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', border: '1px solid #333', borderRadius: '10px' }}>
                                        <p style={{ color: '#888', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Internal Review</p>
                                        <h4 style={{ fontWeight: 'bold', color: '#fff', marginTop: '4px' }}>Quarterly Data Policy Audit</h4>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                                            <span style={{ fontSize: '0.8rem', color: '#666' }}>Scheduled: June 01, 2026</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- TAB: FRAUD PREVENTION --- */}
                {activeTab === 'fraud' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '25px', alignItems: 'stretch' }}>
                            {/* Card 1: Ticket Swap Detection */}
                            <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', minHeight: '320px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        Ticket Swap Detection
                                        <button 
                                            onClick={() => alert("TICKET SWAP: A fraud method where two drivers swap tickets to pay the lower duration fee. AI compares entry/exit vehicle images.")}
                                            style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                        >
                                            <Activity size={14} />
                                        </button>
                                    </h3>
                                    <span style={{ fontSize: '0.7rem', color: '#888' }}>Live Analysis</span>
                                </div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '25px', background: 'rgba(0, 230, 118, 0.03)', border: '1px solid rgba(0, 230, 118, 0.1)', borderRadius: '12px' }}>
                                        <CheckCircle size={40} color="#00E676" style={{ filter: 'drop-shadow(0 0 10px rgba(0, 230, 118, 0.3))' }} />
                                        <div>
                                            <h4 style={{ fontWeight: 'bold', color: '#fff', fontSize: '1.1rem' }}>Operational Status: SECURE</h4>
                                            <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '4px' }}>Last checked: Just now · 450 total verified today</p>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                        <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                            <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase' }}>Match Rate</p>
                                            <p style={{ color: '#00E676', fontWeight: 'bold', fontSize: '1.2rem' }}>100%</p>
                                        </div>
                                        <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                            <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase' }}>Flags (24h)</p>
                                            <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.2rem' }}>0</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Revenue Reconciliation */}
                            <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', minHeight: '320px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <h3 style={{ fontWeight: 'bold' }}>Revenue Reconciliation</h3>
                                        <span style={{ padding: '4px 10px', background: 'rgba(255, 193, 7, 0.1)', color: '#FFC107', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>MATCH RATE: {fraudStats.matchRate}</span>
                                    </div>
                                    <span style={{ fontSize: '0.7rem', color: '#888' }}>Updated: {fraudStats.lastUpdate}</span>
                                </div>
                                
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>
                                        <div>
                                            <p style={{ color: '#888', fontSize: '0.85rem' }}>Gate Openings</p>
                                            <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#fff' }}>{fraudStats.gateCount}</h2>
                                        </div>
                                        <div>
                                            <p style={{ color: '#888', fontSize: '0.85rem' }}>Payments Processed</p>
                                            <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#fff' }}>{fraudStats.paymentCount}</h2>
                                        </div>
                                    </div>

                                    <div style={{ padding: '15px', background: 'rgba(255, 193, 7, 0.03)', borderLeft: '4px solid #FFC107', borderRadius: '0 8px 8px 0', border: '1px solid rgba(255, 193, 7, 0.1)', borderLeftWidth: '4px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <h4 style={{ color: '#FFC107', fontWeight: 'bold', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <AlertTriangle size={16} /> Discrepancy detected: 2 vehicles
                                                </h4>
                                                <button 
                                                    onClick={() => alert("Opening detailed telemetry for reconciliation discrepancies...")}
                                                    style={{ background: 'none', border: 'none', color: '#2979FF', padding: '0', fontSize: '0.75rem', marginTop: '4px', cursor: 'pointer', textDecoration: 'underline' }}
                                                >
                                                    View 2 flagged entries
                                                </button>
                                            </div>
                                            <button 
                                                onClick={() => alert("Initiating deep-scan revenue audit for discrepancy ID #RECON-221...")}
                                                style={{ padding: '8px 14px', background: '#FFC107', color: '#000', border: 'none', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                            >
                                                Investigate →
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3: New Feature - Pass Abuse Monitor */}
                            <div className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', minHeight: '320px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        Credential Abuse Monitor
                                    </h3>
                                    <span style={{ fontSize: '0.7rem', color: '#00E676', fontWeight: 'bold' }}>SYSTEM ACTIVE</span>
                                </div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <p style={{ color: '#888', fontSize: '0.9rem' }}>Monitoring for credential sharing, multi-entry abuse, and duplicate ParkPass usage patterns.</p>
                                    
                                    <div style={{ marginTop: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Pass Sharing Risk</span>
                                            <span style={{ fontSize: '0.8rem', color: '#00E676' }}>Very Low</span>
                                        </div>
                                        <div style={{ width: '100%', height: '6px', background: '#222', borderRadius: '3px' }}>
                                            <div style={{ width: '12%', height: '100%', background: '#00E676', borderRadius: '3px' }}></div>
                                        </div>
                                    </div>

                                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginTop: '20px' }}>
                                        <p style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase' }}>Recent Verification</p>
                                        <p style={{ color: '#fff', fontSize: '0.85rem', marginTop: '5px' }}>Duplicate Entry Attempt: <b>NONE</b></p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Sections: Activity Logs */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '25px' }}>
                            {/* Suspicious Activity Log */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <h3 style={{ fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <History size={20} color="#FF5252" /> Suspicious Activity Log
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {suspiciousActivity.map(item => (
                                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'rgba(255, 82, 82, 0.02)', border: '1px solid rgba(255, 82, 82, 0.05)', borderRadius: '8px' }}>
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{item.plate}</span>
                                                    <span style={{ fontSize: '0.65rem', padding: '2px 8px', background: item.confidence === 'High' ? '#FF5252' : '#FFC107', color: item.confidence === 'High' ? '#fff' : '#000', borderRadius: '4px', fontWeight: 'bold' }}>{item.confidence} CONFIDENCE</span>
                                                </div>
                                                <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '4px' }}>{item.type}</p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <p style={{ color: '#444', fontSize: '0.75rem' }}>{item.time}</p>
                                                <button 
                                                    onClick={() => alert(`Opening deep forensics for ${item.plate}...`)}
                                                    style={{ marginTop: '5px', background: 'none', border: 'none', color: '#2979FF', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 'bold' }}
                                                >
                                                    Audit Entry
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Manual Override History */}
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <h3 style={{ fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <Database size={20} color="#2979FF" /> Manual Override History
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {manualOverrides.map(ov => (
                                        <div key={ov.id} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.85rem' }}>{ov.admin}</span>
                                                <span style={{ color: '#555', fontSize: '0.7rem' }}>{ov.time}</span>
                                            </div>
                                            <p style={{ color: '#aaa', fontSize: '0.8rem', marginTop: '4px' }}>{ov.location} · {ov.reason}</p>
                                        </div>
                                    ))}
                                    <button 
                                        onClick={() => alert("Loading full override archives for Audit Period Q2-2026...")}
                                        style={{ marginTop: '10px', background: 'none', border: 'none', color: '#666', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
                                    >
                                        View Full History
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Security;
