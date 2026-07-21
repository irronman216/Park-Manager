import React, { useState, useEffect, useRef } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { useNavigate } from 'react-router-dom';
import { 
    ShieldAlert, Lock, Unlock, AlertTriangle, 
    Zap, MonitorPlay, Users, Radio, Navigation,
    CheckCircle, X, Maximize, AlertOctagon, Activity,
    Camera, Car, UserCheck, Flag, Clock, Megaphone,
    ChevronRight, MapPin, Search
} from 'lucide-react';

const SecurityHome = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchGateLogs).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [SecurityHome]:", data);
            }
        });
    }, []);

    const navigate = useNavigate();
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: true }));
    const [lastForceOpen, setLastForceOpen] = useState({ gate: null, time: 0 });
    const tickerRef = useRef(null);

    // MOCK DATA STATES
    const [gates, setGates] = useState([
        { id: 'GT-01', name: 'North Main Entry', status: 'Online', barrier: 'Closed', voltage: '240.2V', throughput: '12/min' },
        { id: 'GT-02', name: 'South VIP Exit', status: 'Online', barrier: 'Closed', voltage: '238.5V', throughput: '4/min' }
    ]);

    const [anprLogs, setAnprLogs] = useState([
        { time: '02:02:11 PM', plate: 'MH-04-AB-1234', type: 'Valid Booking', status: 'OPENING GATE', color: '#00E676' },
        { time: '02:02:45 PM', plate: 'DL-8C-AA-5555', type: 'Walk-In Ticket', status: 'TICKET ISSUED', color: '#2979FF' },
        { time: '02:03:10 PM', plate: 'UNRECOGNIZED', type: 'Manual Check', status: 'ACCESS DENIED', color: '#ef4444', actionable: true },
        { time: '02:05:22 PM', plate: 'MH-12-XY-9000', type: 'VIP Member', status: 'PRIORITY OPEN', color: '#E91E63' },
        { time: '02:08:15 PM', plate: 'GJ-05-CD-7788', type: 'Flagged Vehicle', status: 'FLAGGED', color: '#FF9100' },
    ]);

    const [alerts, setAlerts] = useState([
        { id: 1, type: 'Watchlist Match', detail: 'PLATE: MH-01-BB-6666 detected at North Main Entry.', severity: 'critical', time: '2m ago' },
        { id: 2, type: 'Tailgating Detected', detail: 'Entry Event #822 @ Level B1 Ramp. 2 vehicles, 1 ticket.', severity: 'high', time: '5m ago' },
        { id: 3, type: 'Dispatch Request', detail: 'Valet Ramesh reports aggressive behavior at Level B2-C.', severity: 'medium', time: '12m ago' },
    ]);

    const [activeIncidents, setActiveIncidents] = useState([
        { id: 'INC-0042', type: 'Suspicious Vehicle Loitering', zone: 'Level B2 Ramp', severity: 'critical' },
        { id: 'INC-0043', type: 'Lost Property Report', zone: 'Lobby', severity: 'medium' },
        { id: 'INC-0044', type: 'Minor Fender Bender', zone: 'Level G Exit', severity: 'medium' },
    ]);

    const shiftInfo = { 
        name: 'K. Ramesh', id: 'SEC-402', shift: 'Morning', 
        start: '06:00 AM', end: '02:00 PM', 
        checkpoints: { completed: 7, total: 10 } 
    };

    const broadcasts = [
        { id: 1, title: 'VIP Arrival Expected at GT-02', time: '10 mins ago', priority: 'high' },
        { id: 2, title: 'Network Maintenance at 03:00 PM', time: '1 hr ago', priority: 'normal' },
    ];

    const statChips = [
        { icon: <ShieldAlert size={18} />, label: 'On Duty', value: 4, color: '#2979FF' },
        { icon: <AlertTriangle size={18} />, label: 'Active Incidents', value: activeIncidents.length, color: '#ef4444' },
        { icon: <Car size={18} />, label: 'Vehicles In', value: 143, color: '#00E676' },
        { icon: <Users size={18} />, label: 'Visitors Inside', value: 12, color: '#9C27B0' },
        { icon: <AlertOctagon size={18} />, label: 'Alerts', value: alerts.length, color: '#FF9100' },
        { icon: <Unlock size={18} />, label: 'Gates Open', value: gates.filter(g => g.barrier !== 'Closed' && g.barrier !== 'Locked').length, color: '#00E5FF' },
    ];

    // MODAL & UI STATES
    const [systemPulse, setSystemPulse] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };
    
    // ANPR Manual
    const [isManualModalOpen, setIsManualModalOpen] = useState(false);
    const [manualPlate, setManualPlate] = useState('');
    const [anprFilter, setAnprFilter] = useState('');

    // Log Incident
    const [isLogIncidentOpen, setIsLogIncidentOpen] = useState(false);
    const [newIncident, setNewIncident] = useState({ type: '', zone: '', severity: 'medium' });

    // Check In Visitor
    const [isCheckInOpen, setIsCheckInOpen] = useState(false);
    const [newVisitor, setNewVisitor] = useState({ name: '', plate: '', purpose: '' });

    // Flag Entry
    const [isFlagEntryOpen, setIsFlagEntryOpen] = useState(false);
    const [flagData, setFlagData] = useState({ gate: 'GT-01', reason: '' });

    // Respond Incident
    const [respondIncidentId, setRespondIncidentId] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: true }));
            setSystemPulse(p => !p);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (tickerRef.current) {
            tickerRef.current.scrollTop = tickerRef.current.scrollHeight;
        }
    }, [anprLogs]);

    // ACTIONS
    const handleForceOpen = (gateId) => {
        const now = Date.now();
        if (lastForceOpen.gate === gateId && now - lastForceOpen.time < 2000) {
            setGates(gates.map(g => g.id === gateId ? { ...g, barrier: 'Forced Open', status: 'Alert' } : g));
            setAnprLogs([...anprLogs, { time: new Date().toLocaleTimeString('en-US', { hour12: true }), plate: 'SYSTEM OVERRIDE', type: 'Emergency', status: 'GATE FORCED', color: '#ef4444' }]);
            setLastForceOpen({ gate: null, time: 0 });
        } else {
            setLastForceOpen({ gate: gateId, time: now });
        }
    };

    const handleLock = (gateId) => {
        setGates(gates.map(g => g.id === gateId ? { ...g, barrier: 'Locked', status: 'Offline' } : g));
        setAnprLogs([...anprLogs, { time: new Date().toLocaleTimeString('en-US', { hour12: true }), plate: 'SYSTEM ACTION', type: 'Security', status: 'GATE LOCKED', color: '#FF9100' }]);
    };

    const handleResolveAlert = (id) => {
        setAlerts(alerts.filter(a => a.id !== id));
    };

    // MODAL SUBMITS
    const submitManualPlate = () => {
        const plate = manualPlate ? manualPlate.toUpperCase() : 'UNKNOWN';
        setAnprLogs([...anprLogs, { 
            time: new Date().toLocaleTimeString('en-US', { hour12: true }), 
            plate: plate, type: 'Manual Override', status: 'GRANTED', color: '#00E676' 
        }]);
        setIsManualModalOpen(false);
        setManualPlate('');
        showToast(`Manual Plate Authorized: ${plate}`, 'success');
    };

    const submitLogIncident = () => {
        const type = newIncident.type || 'Unspecified Incident';
        const zone = newIncident.zone || 'Unknown Zone';
        setActiveIncidents([...activeIncidents, {
            id: `INC-${1000 + Math.floor(Math.random() * 9000)}`,
            type: type, zone: zone, severity: newIncident.severity || 'medium'
        }]);
        setIsLogIncidentOpen(false);
        setNewIncident({ type: '', zone: '', severity: 'medium' });
        showToast(`Incident Logged: ${type}`, 'success');
    };

    const submitCheckIn = () => {
        const name = newVisitor.name || 'Unknown Visitor';
        const plate = newVisitor.plate ? newVisitor.plate.toUpperCase() : 'NO VEHICLE';
        setAnprLogs([...anprLogs, { 
            time: new Date().toLocaleTimeString('en-US', { hour12: true }), 
            plate: plate, type: `Visitor: ${name}`, status: 'CHECKED IN', color: '#2979FF' 
        }]);
        setIsCheckInOpen(false);
        setNewVisitor({ name: '', plate: '', purpose: '' });
        showToast(`Visitor Registered: ${name}`, 'success');
    };

    const submitFlagEntry = () => {
        const reason = flagData.reason || 'Manual Flag Initiated';
        setAlerts([...alerts, {
            id: Date.now(), type: 'Gate Flagged', detail: `${flagData.gate}: ${reason}`, severity: 'high', time: 'Just now'
        }]);
        const gateId = flagData.gate;
        setIsFlagEntryOpen(false);
        setFlagData({ gate: 'GT-01', reason: '' });
        showToast(`Gate Flagged: ${gateId}`, 'warning');
    };

    const resolveIncident = () => {
        if (respondIncidentId) {
            setActiveIncidents(activeIncidents.filter(inc => inc.id !== respondIncidentId));
            setRespondIncidentId(null);
            showToast(`Incident Resolved Successfully`, 'success');
        }
    };

    const filteredAnprLogs = anprLogs.filter(log => 
        log.plate.toLowerCase().includes(anprFilter.toLowerCase()) || 
        log.status.toLowerCase().includes(anprFilter.toLowerCase()) ||
        log.type.toLowerCase().includes(anprFilter.toLowerCase())
    );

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

            {/* QUICK ACTIONS ROW */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', flexShrink: 0 }}>
                <button onClick={() => setIsLogIncidentOpen(true)} className="btn-cyber btn-danger" style={{ padding: '12px 16px', fontSize: '1rem', gap: '8px', borderRadius: '12px' }}>
                    <ShieldAlert size={20} /> LOG INCIDENT
                </button>
                <button onClick={() => setIsCheckInOpen(true)} className="btn-cyber btn-outline" style={{ padding: '12px 16px', fontSize: '1rem', gap: '8px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', borderColor: 'rgba(41, 121, 255, 0.4)', borderRadius: '12px' }}>
                    <UserCheck size={20} /> CHECK IN VISITOR
                </button>
                <button onClick={() => setIsFlagEntryOpen(true)} className="btn-cyber btn-outline" style={{ padding: '12px 16px', fontSize: '1rem', gap: '8px', background: 'rgba(255, 145, 0, 0.1)', color: '#FF9100', borderColor: 'rgba(255, 145, 0, 0.4)', borderRadius: '12px' }}>
                    <Flag size={20} /> FLAG ENTRY POINT
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT COLUMN: GATES & ANPR */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* GATE CONTROLS */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        {gates.map(gate => (
                            <div key={gate.id} className="glass-panel gate-card" style={{ 
                                padding: '24px', borderRadius: '20px', position: 'relative', overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column',
                                borderTop: `4px solid ${gate.barrier === 'Forced Open' ? '#ef4444' : gate.barrier === 'Locked' ? '#FF9100' : '#2979FF'}`
                            }}>
                                <div className="tech-grid-bg"></div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
                                    <div style={{ minWidth: 0, paddingRight: '10px' }}>
                                        <div style={{ color: '#2979FF', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '4px' }}>{gate.id}</div>
                                        <h2 style={{ fontSize: '1.15rem', fontWeight: '900', margin: 0, textTransform: 'uppercase', letterSpacing: '1px', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{gate.name}</h2>
                                    </div>
                                    <div style={{ 
                                        padding: '6px 12px', borderRadius: '8px', 
                                        background: gate.status === 'Online' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                                        color: gate.status === 'Online' ? '#00E676' : '#ef4444', 
                                        fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px',
                                        border: `1px solid ${gate.status === 'Online' ? 'rgba(0, 230, 118, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`, 
                                        display: 'flex', alignItems: 'center', gap: '8px'
                                    }}>
                                        <Activity size={14} className="pulse-icon" /> {gate.status.toUpperCase()}
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
                                    <div className="metric-box">
                                        <div className="metric-label">BARRIER</div>
                                        <div className="metric-value" style={{ color: gate.barrier === 'Closed' ? '#888' : gate.barrier === 'Locked' ? '#FF9100' : gate.barrier === 'Forced Open' ? '#ef4444' : '#00E676' }}>
                                            {gate.barrier === 'Closed' || gate.barrier === 'Locked' ? <Lock size={16} /> : <Unlock size={16} />} {gate.barrier.toUpperCase()}
                                        </div>
                                    </div>
                                    <div className="metric-box">
                                        <div className="metric-label">VOLTAGE</div>
                                        <div className="metric-value" style={{ color: '#00E5FF' }}><Zap size={16} /> {gate.voltage}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px', marginTop: 'auto', position: 'relative', zIndex: 2 }}>
                                    <button 
                                        onClick={() => handleForceOpen(gate.id)}
                                        className={`btn-cyber ${lastForceOpen.gate === gate.id ? 'btn-danger-active' : 'btn-danger'}`}
                                    >
                                        <AlertTriangle size={18} /> {lastForceOpen.gate === gate.id ? 'CONFIRM FORCE?' : 'FORCE OPEN'}
                                    </button>
                                    <button onClick={() => handleLock(gate.id)} className="btn-cyber btn-lockdown">
                                        <Lock size={16} /> LOCK
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ANPR LIVE TICKER */}
                    <div className="glass-panel" style={{ 
                        flex: 1, borderRadius: '20px', display: 'flex', flexDirection: 'column', 
                        border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', minHeight: '300px'
                    }}>
                        <div style={{ 
                            padding: '16px 24px', background: 'rgba(0,0,0,0.6)', borderBottom: '1px solid rgba(255,255,255,0.05)', 
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center' 
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <Camera size={20} color="#00E5FF" />
                                <span style={{ fontWeight: '900', letterSpacing: '2px', fontSize: '0.9rem', color: '#fff' }}>ANPR LIVE STREAM</span>
                                <div className="recording-dot"></div>
                            </div>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                {/* FILTER INPUT */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <Search size={14} color="#888" />
                                    <input 
                                        placeholder="Filter logs..." 
                                        style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.75rem', width: '120px', outline: 'none', fontFamily: '"Inter", sans-serif' }}
                                        value={anprFilter}
                                        onChange={e => setAnprFilter(e.target.value)}
                                    />
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.65rem', color: '#888', letterSpacing: '1px' }}>FEED_01_OPTICAL</div>
                            </div>
                        </div>
                        
                        <div ref={tickerRef} className="custom-scroll" style={{ 
                            flex: 1, overflowY: 'auto', padding: '16px', 
                            fontFamily: '"JetBrains Mono", monospace', background: 'rgba(5,5,5,0.8)' 
                        }}>
                            {filteredAnprLogs.map((log, idx) => (
                                <div 
                                    key={idx} 
                                    onClick={log.actionable ? () => setIsManualModalOpen(true) : undefined}
                                    className={`log-row ${log.actionable ? 'actionable' : ''}`}
                                    style={{ 
                                        display: 'grid', gridTemplateColumns: '100px 70px 160px 1fr auto', 
                                        padding: '14px 16px', borderRadius: '8px', marginBottom: '8px',
                                        alignItems: 'center', borderLeft: `3px solid ${log.color}`
                                    }}
                                >
                                    <span style={{ color: '#666', fontSize: '0.85rem' }}>{log.time}</span>
                                    <div className="plate-badge">
                                        {log.plate.substring(0, 2)}
                                    </div>
                                    <span style={{ fontWeight: 'bold', color: log.actionable ? log.color : '#fff', fontSize: '1rem', letterSpacing: '1px' }}>
                                        {log.plate}
                                    </span>
                                    <span style={{ color: '#888', fontSize: '0.85rem' }}>{log.type.toUpperCase()}</span>
                                    <div style={{ 
                                        color: log.color, fontWeight: '900', fontSize: '0.85rem', 
                                        background: `${log.color}1A`, padding: '6px 12px', borderRadius: '6px',
                                        letterSpacing: '1px'
                                    }}>
                                        {log.status}
                                    </div>
                                </div>
                            ))}
                            {filteredAnprLogs.length === 0 && (
                                <div style={{ color: '#666', textAlign: 'center', padding: '20px', fontFamily: '"Inter", sans-serif' }}>
                                    No logs match your filter.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {/* THREATS PANEL */}
                    <div className="glass-panel" style={{ 
                        borderRadius: '20px', display: 'flex', flexDirection: 'column', 
                        border: '1px solid rgba(239, 68, 68, 0.2)', overflow: 'hidden',
                        boxShadow: '0 0 30px rgba(239, 68, 68, 0.05)', flexShrink: 0,
                        maxHeight: '400px'
                    }}>
                        <div style={{ 
                            padding: '20px 24px', borderBottom: '1px solid rgba(239, 68, 68, 0.2)', 
                            background: 'linear-gradient(90deg, rgba(239,68,68,0.15) 0%, rgba(0,0,0,0) 100%)' 
                        }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: 0, fontWeight: '900', letterSpacing: '1px', fontSize: '1.1rem' }}>
                                <ShieldAlert size={20} color="#ef4444" className="pulse-icon" /> 
                                <span style={{ color: '#ef4444' }}>IMMEDIATE THREATS</span>
                            </h3>
                        </div>
                        
                        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                            {alerts.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {alerts.map(alert => (
                                        <div key={alert.id} className={`threat-card ${alert.severity}`}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                                                <span className={`threat-badge ${alert.severity}`}>
                                                    {alert.type.toUpperCase()}
                                                </span>
                                                <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>{alert.time}</span>
                                            </div>
                                            <p style={{ fontSize: '0.9rem', color: '#ddd', lineHeight: '1.4', margin: '0 0 16px 0' }}>{alert.detail}</p>
                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                <button className="btn-cyber btn-outline" onClick={() => handleResolveAlert(alert.id)}>
                                                    DISPATCH
                                                </button>
                                                <button className="btn-cyber btn-outline-danger" onClick={() => handleResolveAlert(alert.id)} style={{ padding: '0 16px' }}>
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', opacity: 0.6, padding: '40px 0' }}>
                                    <div className="secure-shield-wrapper">
                                        <CheckCircle size={48} color="#00E676" />
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontWeight: '900', color: '#00E676', letterSpacing: '2px', fontSize: '1rem', marginBottom: '8px' }}>SYSTEM SECURE</div>
                                        <div style={{ fontSize: '0.8rem', color: '#888' }}>No active escalations.</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* SHIFT INFO CARD */}
                    <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#2979FF22', color: '#2979FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.2rem' }}>
                                    {shiftInfo.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <div style={{ fontWeight: '900', fontSize: '1.1rem', letterSpacing: '1px' }}>{shiftInfo.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold' }}>{shiftInfo.id} · {shiftInfo.shift} Shift</div>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#ccc', marginBottom: '20px', background: 'rgba(0,0,0,0.4)', padding: '12px', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: '#2979FF' }}><Clock size={16}/> {shiftInfo.start} - {shiftInfo.end}</div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#888', marginBottom: '8px', fontWeight: '900', letterSpacing: '1px' }}>
                                <span>CHECKPOINT PROGRESS</span>
                                <span style={{ color: '#00E676' }}>{shiftInfo.checkpoints.completed}/{shiftInfo.checkpoints.total} ✅</span>
                            </div>
                            <div style={{ width: '100%', height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ width: `${(shiftInfo.checkpoints.completed / shiftInfo.checkpoints.total) * 100}%`, height: '100%', background: '#00E676', boxShadow: '0 0 10px #00E676' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* RECENT BROADCASTS */}
                    <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Megaphone size={18} color="#2979FF"/> RECENT BROADCASTS
                            </h3>
                            <button onClick={() => navigate('/employee/security/broadcasts')} style={{ background: 'none', border: 'none', color: '#2979FF', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                View All <ChevronRight size={14}/>
                            </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {broadcasts.map(b => (
                                <div key={b.id} style={{ padding: '16px', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', borderLeft: `4px solid ${b.priority === 'high' ? '#ef4444' : '#2979FF'}` }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '6px', color: '#fff' }}>{b.title}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>{b.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* BOTTOM SECTION: ACTIVE INCIDENTS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <AlertTriangle size={20} color="#FF9100" /> ACTIVE INCIDENTS
                </h3>
                <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '12px' }} className="custom-scroll">
                    {activeIncidents.length > 0 ? activeIncidents.map(inc => (
                        <div key={inc.id} className="glass-panel" style={{ 
                            minWidth: '320px', padding: '20px', borderRadius: '16px', flexShrink: 0,
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderTop: `4px solid ${inc.severity === 'critical' ? '#ef4444' : '#FF9100'}`,
                            background: `linear-gradient(135deg, ${inc.severity === 'critical' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(255, 145, 0, 0.08)'}, rgba(0,0,0,0.6))`
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <span style={{ fontWeight: '900', color: '#fff', fontSize: '0.95rem', letterSpacing: '1px' }}>{inc.id}</span>
                                <span style={{ 
                                    padding: '4px 10px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: '900', letterSpacing: '1px',
                                    background: inc.severity === 'critical' ? '#ef4444' : '#FF9100', color: '#fff'
                                }}>{inc.severity.toUpperCase()}</span>
                            </div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '8px', color: '#fff' }}>{inc.type}</div>
                            <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                                <MapPin size={16} color={inc.severity === 'critical' ? '#ef4444' : '#FF9100'} /> {inc.zone}
                            </div>
                            <button onClick={() => setRespondIncidentId(inc.id)} className="btn-cyber" style={{ 
                                width: '100%', padding: '12px', fontSize: '0.85rem', 
                                background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)',
                                transition: 'all 0.2s'
                            }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                                RESPOND NOW
                            </button>
                        </div>
                    )) : (
                        <div style={{ padding: '24px', color: '#00E676', fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <CheckCircle size={20} /> ALL INCIDENTS RESOLVED
                        </div>
                    )}
                </div>
            </div>

            {/* MODALS */}
            
            {/* MANUAL ENTRY MODAL */}
            {isManualModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#FFC107', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <AlertOctagon size={24} /> MANUAL ANPR INTERVENTION
                            </h3>
                            <button onClick={() => setIsManualModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <p style={{ color: '#aaa', fontSize: '0.95rem', marginBottom: '24px', lineHeight: '1.5' }}>
                            Optical recognition confidence below threshold. Review camera feed and enter plate manually to authorize access.
                        </p>
                        <input 
                            autoFocus
                            placeholder="ENTER LICENSE PLATE"
                            value={manualPlate}
                            onChange={(e) => setManualPlate(e.target.value)}
                            className="cyber-input"
                        />
                        <button onClick={submitManualPlate} className="btn-cyber btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}>
                            AUTHORIZE & OPEN GATE
                        </button>
                    </div>
                </div>
            )}

            {/* LOG INCIDENT MODAL */}
            {isLogIncidentOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <ShieldAlert size={24} /> LOG NEW INCIDENT
                            </h3>
                            <button onClick={() => setIsLogIncidentOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input placeholder="Incident Type (e.g. Theft, Suspicious Activity)" className="cyber-input-small" value={newIncident.type} onChange={e => setNewIncident({...newIncident, type: e.target.value})} />
                            <input placeholder="Zone / Location (e.g. Level B2 Ramp)" className="cyber-input-small" value={newIncident.zone} onChange={e => setNewIncident({...newIncident, zone: e.target.value})} />
                            <select className="cyber-select" value={newIncident.severity} onChange={e => setNewIncident({...newIncident, severity: e.target.value})}>
                                <option value="critical">CRITICAL</option>
                                <option value="high">HIGH</option>
                                <option value="medium">MEDIUM</option>
                            </select>
                        </div>
                        
                        <button onClick={submitLogIncident} className="btn-cyber btn-danger" style={{ width: '100%', marginTop: '24px', padding: '16px', fontSize: '1.1rem' }}>
                            SUBMIT INCIDENT REPORT
                        </button>
                    </div>
                </div>
            )}

            {/* CHECK IN VISITOR MODAL */}
            {isCheckInOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <UserCheck size={24} /> CHECK IN VISITOR
                            </h3>
                            <button onClick={() => setIsCheckInOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input placeholder="Visitor Name" className="cyber-input-small" value={newVisitor.name} onChange={e => setNewVisitor({...newVisitor, name: e.target.value})} />
                            <input placeholder="License Plate (Optional)" className="cyber-input-small" value={newVisitor.plate} onChange={e => setNewVisitor({...newVisitor, plate: e.target.value})} />
                            <input placeholder="Purpose of Visit / Host" className="cyber-input-small" value={newVisitor.purpose} onChange={e => setNewVisitor({...newVisitor, purpose: e.target.value})} />
                        </div>
                        
                        <button onClick={submitCheckIn} className="btn-cyber" style={{ width: '100%', marginTop: '24px', padding: '16px', fontSize: '1.1rem', background: '#2979FF', color: '#fff' }}>
                            REGISTER VISITOR
                        </button>
                    </div>
                </div>
            )}

            {/* FLAG ENTRY POINT MODAL */}
            {isFlagEntryOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#FF9100', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Flag size={24} /> FLAG ENTRY POINT
                            </h3>
                            <button onClick={() => setIsFlagEntryOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <select className="cyber-select" value={flagData.gate} onChange={e => setFlagData({...flagData, gate: e.target.value})}>
                                {gates.map(g => <option key={g.id} value={g.id}>{g.id} - {g.name}</option>)}
                            </select>
                            <input placeholder="Reason for flagging..." className="cyber-input-small" value={flagData.reason} onChange={e => setFlagData({...flagData, reason: e.target.value})} />
                        </div>
                        
                        <button onClick={submitFlagEntry} className="btn-cyber" style={{ width: '100%', marginTop: '24px', padding: '16px', fontSize: '1.1rem', background: '#FF9100', color: '#000' }}>
                            BROADCAST FLAG
                        </button>
                    </div>
                </div>
            )}

            {/* RESPOND TO INCIDENT MODAL */}
            {respondIncidentId && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ border: '1px solid rgba(0, 230, 118, 0.4)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#00E676', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <CheckCircle size={24} /> RESPOND TO INCIDENT
                            </h3>
                            <button onClick={() => setRespondIncidentId(null)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <p style={{ color: '#aaa', fontSize: '1rem', marginBottom: '24px', lineHeight: '1.5' }}>
                            You are marking incident <strong style={{color:'#fff'}}>{respondIncidentId}</strong> as resolved. This will clear it from the active dashboard and notify dispatch.
                        </p>
                        
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <button onClick={() => setRespondIncidentId(null)} className="btn-cyber btn-outline" style={{ flex: 1, padding: '16px' }}>
                                CANCEL
                            </button>
                            <button onClick={resolveIncident} className="btn-cyber" style={{ flex: 1, padding: '16px', background: '#00E676', color: '#000' }}>
                                RESOLVE NOW
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
                    background: toast.type === 'success' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 145, 0, 0.2)',
                    border: `1px solid ${toast.type === 'success' ? '#00E676' : '#FF9100'}`,
                    backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px',
                    color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', animation: 'slideInRight 0.3s ease-out'
                }}>
                    <CheckCircle size={20} color={toast.type === 'success' ? '#00E676' : '#FF9100'} />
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

                /* Animations */
                .fade-in { animation: fadeIn 0.4s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                
                @keyframes slideInRight { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }
                
                .pulse-icon { animation: pulseOpacity 2s infinite alternate; }
                @keyframes pulseOpacity { from { opacity: 0.4; } to { opacity: 1; } }

                .recording-dot {
                    width: 8px; height: 8px; background: #ef4444; border-radius: 50%;
                    box-shadow: 0 0 10px #ef4444; animation: blink 1s infinite;
                }
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

                /* Cyber Buttons */
                .btn-cyber {
                    display: flex; alignItems: center; justifyContent: center; gap: 8px;
                    padding: 14px; border-radius: 12px; font-weight: 900; letter-spacing: 1px;
                    font-size: 0.85rem; cursor: pointer; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    text-transform: uppercase; outline: none; border: none;
                }
                
                .btn-danger {
                    background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.4); color: #ef4444;
                }
                .btn-danger:hover { background: rgba(239, 68, 68, 0.2); box-shadow: 0 0 20px rgba(239, 68, 68, 0.2); transform: translateY(-2px); }
                
                .btn-danger-active {
                    background: #ef4444; color: #fff; box-shadow: 0 0 20px #ef4444; animation: shake 0.5s infinite;
                }
                @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-2px); } 75% { transform: translateX(2px); } }

                .btn-lockdown { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #888; }
                .btn-lockdown:hover { background: rgba(255,255,255,0.1); color: #fff; }

                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1) !important; border-color: rgba(255,255,255,0.4) !important; }
                
                .btn-outline-danger { background: transparent; border: 1px solid rgba(239, 68, 68, 0.3); color: #ef4444; }
                .btn-outline-danger:hover { background: rgba(239, 68, 68, 0.15); border-color: #ef4444; }

                .btn-primary { background: #FFC107; color: #000; box-shadow: 0 4px 20px rgba(255, 193, 7, 0.3); }
                .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 25px rgba(255, 193, 7, 0.5); }

                /* Metric Boxes */
                .metric-box {
                    background: rgba(0,0,0,0.4); padding: 16px; border-radius: 12px;
                    border: 1px solid rgba(255,255,255,0.03);
                }
                .metric-label { font-size: 0.65rem; color: #666; font-weight: 900; letter-spacing: 2px; margin-bottom: 8px; }
                .metric-value { font-size: 1.1rem; font-weight: 900; display: flex; alignItems: center; gap: 8px; font-family: "JetBrains Mono", monospace; }

                /* Ticker Rows */
                .log-row { background: rgba(255,255,255,0.02); transition: all 0.2s; border: 1px solid transparent; }
                .log-row:hover { background: rgba(255,255,255,0.05); }
                .log-row.actionable { 
                    background: rgba(239,68,68,0.05); cursor: pointer; 
                    border: 1px dashed rgba(239,68,68,0.3); border-left: 3px solid #ef4444 !important;
                }
                .log-row.actionable:hover { background: rgba(239,68,68,0.1); transform: translateX(4px); border-color: rgba(239,68,68,0.6); box-shadow: 0 4px 15px rgba(239,68,68,0.1); }
                
                .plate-badge {
                    background: #111; border: 1px solid #333; border-radius: 4px; padding: 4px;
                    font-size: 0.65rem; color: #888; text-align: center; font-weight: bold; width: 40px;
                }

                /* Threat Cards */
                .threat-card {
                    padding: 16px; border-radius: 12px; position: relative; overflow: hidden;
                    background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);
                }
                .threat-card.critical {
                    background: rgba(239, 68, 68, 0.05); border: 1px solid rgba(239, 68, 68, 0.3);
                    box-shadow: inset 0 0 20px rgba(239, 68, 68, 0.05);
                }
                
                .threat-badge {
                    font-size: 0.65rem; font-weight: 900; padding: 4px 8px; border-radius: 4px; letter-spacing: 1px;
                }
                .threat-badge.critical { background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }
                .threat-badge.high { background: rgba(255, 145, 0, 0.15); color: #FF9100; border: 1px solid rgba(255, 145, 0, 0.3); }
                .threat-badge.medium { background: rgba(255, 193, 7, 0.15); color: #FFC107; border: 1px solid rgba(255, 193, 7, 0.3); }

                /* Secure Shield Glow */
                .secure-shield-wrapper {
                    position: relative; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center;
                    border-radius: 50%; background: rgba(0, 230, 118, 0.05); border: 1px solid rgba(0, 230, 118, 0.2);
                    box-shadow: 0 0 40px rgba(0, 230, 118, 0.1);
                }

                /* Modals & Inputs */
                .modal-backdrop {
                    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
                    display: flex; align-items: center; justify-content: center; z-index: 1000;
                    animation: fadeIn 0.2s ease-out;
                }
                .modal-content {
                    width: 500px; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                }
                
                .cyber-input {
                    width: 100%; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
                    padding: 20px; border-radius: 12px; color: #fff; font-size: 1.5rem;
                    text-align: center; font-family: "JetBrains Mono", monospace; font-weight: 900;
                    letter-spacing: 4px; margin-bottom: 24px; text-transform: uppercase;
                    transition: all 0.3s;
                }
                .cyber-input:focus {
                    outline: none; border-color: #FFC107; box-shadow: 0 0 15px rgba(255, 193, 7, 0.2);
                }

                .cyber-input-small {
                    width: 100%; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
                    padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem;
                    font-family: "JetBrains Mono", monospace; transition: all 0.3s;
                }
                .cyber-input-small:focus { outline: none; border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }
                
                .cyber-select {
                    width: 100%; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
                    padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem;
                    font-family: "JetBrains Mono", monospace;
                }
                .cyber-select option { background: #111; }

                /* Tech Grid Background */
                .tech-grid-bg {
                    position: absolute; inset: 0; opacity: 0.1; z-index: 1; pointer-events: none;
                    background-image: 
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
                    background-size: 20px 20px;
                }
            `}</style>
        </div>
    );
};

export default SecurityHome;
