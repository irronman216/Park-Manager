import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdmin } from '../../../context/AdminContext'; // Use context
import { 
    Users, 
    AlertTriangle, 
    Package, 
    CheckCircle, 
    XCircle, 
    Clock, 
    TrendingUp, 
    Briefcase,
    ShieldAlert,
    Wrench,
    Navigation,
    Activity,
    Radio,
    Thermometer,
    Zap,
    Cpu,
    BarChart3,
    Eye,
    LifeBuoy,
    Mic2,
    Star,
    Award,
    Map,
    History,
    Megaphone,
    Target,
    Compass,
    Crosshair,
    Navigation2,
    Box,
    Maximize2,
    Shield,
    ZapOff,
    Info,
    ChevronUp,
    MessageSquare,
    Clock4,
    Coffee,
    UserCheck,
    UserMinus,
    UserPlus,
    CalendarClock
} from 'lucide-react';
import UnderConstruction from '../../../components/UnderConstruction';
import IncidentCommand from './IncidentCommand';
import InventoryOrders from './InventoryOrders';
import SafetyCompliance from './SafetyCompliance';
import SentryView from './SentryView';
import BroadcastCenter from './BroadcastCenter';
import ShiftRoster from './ShiftRoster';

const ManagerDashboard = () => {
    const { data: stats, actions } = useAdmin();
    const [activeFloor, setActiveFloor] = useState('B1');
    const [mapZoom, setMapZoom] = useState(1);
    const [selectedEntity, setSelectedEntity] = useState(null);
    const [isScanning, setIsScanning] = useState(true);
    const [tacticalAlert, setTacticalAlert] = useState(null);
    const [searchTerm, setSearchTerm] = useState(''); // Keep for other views if needed, but roster has its own state now
    const [activeIncidents, setActiveIncidents] = useState([
        { id: 'INC-1', type: 'Security', floor: 'B1', x: 75, y: 45, label: 'Unauthorized Ramp Access', level: 'critical' },
        { id: 'INC-2', type: 'Maintenance', floor: 'B3', x: 25, y: 65, label: 'EV Charger Fault', level: 'high' }
    ]);

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const isShiftActive = (shiftRange) => {
        if (!shiftRange) return false;
        const currentHour = currentTime.getHours();
        
        // Simple logic for our two 12h shifts
        if (shiftRange.includes('08:00 - 20:00')) {
            return currentHour >= 8 && currentHour < 20;
        } else if (shiftRange.includes('20:00 - 08:00')) {
            return currentHour >= 20 || currentHour < 8;
        }
        return false;
    };

    const handleInventory = (id, status) => {
        actions.updateInventoryRequest(id, status);
    };

    const handleResolveEscalation = (id) => {
        actions.resolveEscalation(id);
    };

    const location = useLocation();

    const getRoleIcon = (role) => {
        switch(role) {
            case 'Valet': return <Activity size={16} color="#00E676" />;
            case 'Security': return <ShieldAlert size={16} color="#2979FF" />;
            case 'Maintenance': 
            case 'Cleaning':
            case 'Service Hub': return <Wrench size={16} color="#FFC107" />;
            default: return <Users size={16} />;
        }
    };

    const activeStaffCount = stats.shiftRoster?.filter(s => isShiftActive(s.shift)).length || 0;

    // Sub-view components or render functions
    const renderUnderConstruction = (title) => (
        <UnderConstruction title={title} />
    );

    const renderSentryView = () => <SentryView />;
    const renderIncidentCommand = () => <IncidentCommand />;
    const renderShiftRosterPage = () => <ShiftRoster />;
    const renderInventoryOrders = () => <InventoryOrders />;
    const renderSafetyCompliance = () => <SafetyCompliance />;
    const renderBroadcastCenter = () => <BroadcastCenter />;

    return (
        <div style={{ color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        {location.pathname === '/employee/manager/shifts' ? 'Shift Roster & Deployment' : 'Operations Manager Dashboard'}
                    </h1>
                    <p style={{ color: '#888' }}>
                        {location.pathname === '/employee/manager/shifts' 
                            ? 'Manage live staffing, breaks, and sector assignments.' 
                            : 'The "Boss on the Floor" — Real-time Staff & Asset Oversight'}
                    </p>
                </div>
                <div style={{ padding: '10px 20px', background: 'rgba(233, 30, 99, 0.1)', border: '1px solid rgba(233, 30, 99, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E91E63', boxShadow: '0 0 10px #E91E63' }}></div>
                    <span style={{ color: '#E91E63', fontWeight: 'bold', fontSize: '0.9rem' }}>ON DUTY: MANAGER</span>
                </div>
            </header>

            {/* MAIN DASHBOARD CONTENT (Conditional Rendering) */}
            {location.pathname === '/employee/manager/map' ? renderSentryView() :
             location.pathname === '/employee/manager/incidents' ? renderIncidentCommand() :
             location.pathname === '/employee/manager/broadcast' ? renderBroadcastCenter() :
             location.pathname === '/employee/manager/shifts' ? renderShiftRosterPage() :
             location.pathname === '/employee/manager/inventory' ? renderInventoryOrders() :
             location.pathname === '/employee/manager/compliance' ? renderSafetyCompliance() : (
                <>
                    {/* ANNOUNCEMENT MARQUEE */}
            <div style={{ 
                background: 'rgba(0,0,0,0.4)', 
                border: '1px solid rgba(255,255,255,0.05)', 
                borderRadius: '8px', 
                padding: '10px', 
                marginBottom: '2rem',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                position: 'relative'
            }}>
                <div style={{ 
                    display: 'inline-block', 
                    animation: 'marquee 30s linear infinite',
                    paddingLeft: '100%'
                }}>
                    {stats.announcements?.map((note, idx) => (
                        <span key={idx} style={{ marginRight: '50px', fontSize: '0.9rem', color: '#aaa', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2979FF' }}></div>
                            {note}
                        </span>
                    ))}
                </div>
                <style>{`
                    @keyframes marquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-100%); }
                    }
                `}</style>
            </div>

            {/* TOP ROW: FACILITY HEALTH & EFFICIENCY */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                {/* 4. FACILITY HEALTH */}
                <section className="glass-card" style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.2rem' }}>
                        <LifeBuoy size={20} color="#2979FF" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Facility Health & Thermal</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                            {[
                                { label: 'B1 Thermal', val: stats.thermalData?.evZoneB1, color: '#00E676' },
                                { label: 'B2 Thermal', val: stats.thermalData?.evZoneB2, color: '#2979FF' },
                                { label: 'B3 Thermal', val: stats.thermalData?.evZoneB3, color: '#FFC107' }
                            ].map((zone, idx) => (
                                <div key={idx} style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.65rem' }}>
                                        <span style={{ color: '#888' }}>{zone.label}</span>
                                        <span style={{ color: zone.color, fontWeight: 'bold' }}>{zone.val}°C</span>
                                    </div>
                                    <div style={{ height: '20px', display: 'flex', alignItems: 'flex-end', gap: '1.5px' }}>
                                        {[30, 45, 38, 52, 60, 48, 55].map((h, i) => (
                                            <div key={i} style={{ flex: 1, background: zone.color, opacity: 0.2 + (i * 0.1), height: `${h}%`, borderRadius: '1px' }}></div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <p style={{ fontSize: '0.65rem', color: '#888', marginBottom: '2px' }}>Equipment Health</p>
                                <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#00E676' }}>{stats.equipmentHealth?.sensors}% Functional</p>
                            </div>
                            <div style={{ width: '60%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ width: `${stats.equipmentHealth?.sensors}%`, height: '100%', background: '#00E676', boxShadow: '0 0 10px rgba(0,230,118,0.5)' }}></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. DEPARTMENTAL ANALYTICS */}
                <section className="glass-card" style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.2rem' }}>
                        <Award size={20} color="#00E676" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Shift MVPs & Efficiency</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '1.5rem' }}>
                        {[
                            { role: 'Valet', data: stats.efficiencyStats?.topValet, icon: <Zap size={14} color="#00E676" /> },
                            { role: 'Security', data: stats.efficiencyStats?.topSecurity, icon: <ShieldAlert size={14} color="#2979FF" /> },
                            { role: 'Service Hub', data: stats.efficiencyStats?.topService, icon: <Star size={14} color="#FFC107" /> },
                            { role: 'Equipment', data: { name: ' Rajeev K.', metric: stats.efficiencyStats?.topMaintenance?.metric }, icon: <Wrench size={14} color="#E91E63" /> }
                        ].map((mvp, idx) => (
                            <div key={idx} style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                    {mvp.icon}
                                    <span style={{ fontSize: '0.65rem', color: '#888', fontWeight: 'bold', textTransform: 'uppercase' }}>{mvp.role}</span>
                                </div>
                                <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>{mvp.data?.name}</p>
                                <p style={{ fontSize: '0.7rem', color: '#00E676' }}>{mvp.data?.metric}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ fontSize: '0.65rem', color: '#888' }}>Global Task Lead Time</p>
                            <p style={{ fontSize: '1rem', fontWeight: 'bold', color: '#FF3D00' }}>{stats.efficiencyStats?.avgTaskLeadTime}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.65rem', color: '#888' }}>Target</p>
                            <p style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#888' }}>10m</p>
                        </div>
                    </div>
                </section>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', alignItems: 'start' }}>
                {/* 1. SHIFT ROSTER */}
                <section style={{ 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid rgba(255,255,255,0.05)', 
                    borderRadius: '16px', 
                    padding: '20px',
                    height: '600px',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <Users size={20} color="#00E676" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Live Shift Roster</h2>
                        <span style={{ marginLeft: 'auto', background: 'rgba(0, 230, 118, 0.15)', color: '#00E676', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem' }}>
                            {activeStaffCount} / {stats.shiftRoster?.length || 0} Online
                        </span>
                    </div>

                    <div style={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '10px', 
                        overflowY: 'auto', 
                        paddingRight: '10px',
                        flex: 1,
                        scrollbarWidth: 'thin',
                        scrollbarColor: 'rgba(255,255,255,0.1) transparent'
                    }}>
                        {stats.shiftRoster?.map(staff => {
                            const isLive = isShiftActive(staff.shift);
                            return (
                                <div key={staff.id} style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: '12px', 
                                    padding: '12px', 
                                    background: isLive ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255,255,255,0.02)', 
                                    borderRadius: '12px', 
                                    border: isLive ? '1px solid rgba(0, 230, 118, 0.3)' : '1px solid rgba(255,255,255,0.03)',
                                    boxShadow: isLive ? '0 0 15px rgba(0, 230, 118, 0.1)' : 'none',
                                    transition: 'all 0.3s ease',
                                    opacity: isLive ? 1 : 0.6
                                }}>
                                    <div style={{ 
                                        width: '40px', height: '40px', borderRadius: '10px', 
                                        background: isLive ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255,255,255,0.05)', 
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                        fontWeight: 'bold', border: `1px solid ${isLive ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.05)'}`,
                                        color: isLive ? '#00E676' : '#fff'
                                    }}>
                                        {staff.avatar}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <h3 style={{ fontSize: '0.95rem', fontWeight: '600' }}>{staff.name}</h3>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                {getRoleIcon(staff.role)}
                                                <span style={{ fontSize: '0.7rem', color: '#888' }}>{staff.role}</span>
                                            </div>
                                        </div>
                                        <p style={{ fontSize: '0.75rem', color: isLive ? '#00E676' : '#666' }}>
                                            <Clock size={10} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                            {staff.shift} {isLive && '(Active)'}
                                        </p>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        {isLive && (
                                            <button style={{ 
                                                background: 'rgba(41, 121, 255, 0.1)', 
                                                border: '1px solid rgba(41, 121, 255, 0.2)', 
                                                borderRadius: '50%', 
                                                width: '32px', height: '32px', 
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                cursor: 'pointer', color: '#2979FF'
                                            }} title="Direct Radio Ping">
                                                <Mic2 size={14} />
                                            </button>
                                        )}
                                        <div style={{ textAlign: 'right' }}>
                                            <span style={{ 
                                                fontSize: '0.7rem', 
                                                padding: '4px 8px', 
                                                borderRadius: '6px',
                                                background: isLive ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255,255,255,0.05)',
                                                color: isLive ? '#00E676' : '#888',
                                                fontWeight: 'bold',
                                                border: `1px solid ${isLive ? 'rgba(0, 230, 118, 0.2)' : 'transparent'}`
                                            }}>
                                                {isLive ? 'LIVE' : 'OFF-SHIFT'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* 2. TASK ESCALATION */}
                <section style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <AlertTriangle size={20} color="#FF3D00" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Priority Task Escalation</h2>
                    </div>

                    {stats.escalatedTasks?.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px 0', color: '#444' }}>
                            <CheckCircle size={40} style={{ marginBottom: '10px', opacity: 0.2 }} />
                            <p>No pending escalations. All clear!</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {stats.escalatedTasks?.map(task => (
                                <div key={task.id} style={{ padding: '16px', background: 'rgba(255, 61, 0, 0.05)', borderLeft: '4px solid #FF3D00', borderRadius: '0 12px 12px 0' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {getRoleIcon(task.type === 'Security' ? 'Security' : 'Service Hub')}
                                            <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: task.type === 'Security' ? '#2979FF' : '#FFC107' }}>{task.type.toUpperCase()}</span>
                                        </div>
                                        <span style={{ fontSize: '0.7rem', color: '#FF3D00', fontWeight: 'bold' }}>{task.duration} OVERDUE</span>
                                    </div>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '4px' }}>{task.title}</h3>
                                    <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>{task.desc}</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '12px' }}>
                                        <TrendingUp size={12} color="#00E676" />
                                        <span style={{ fontSize: '0.7rem', color: '#00E676', fontWeight: '600' }}>
                                            Lead Time: {stats.efficiencyStats?.taskBreakdown?.find(b => task.title.includes(b.type))?.avg || '10m'}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            onClick={() => handleResolveEscalation(task.id)}
                                            style={{ flex: 1, padding: '8px', background: '#FF3D00', border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Intervene Now</button>
                                        <button style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '6px', color: '#888', cursor: 'pointer' }}>
                                            <Navigation size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* 3. INVENTORY ORDERS */}
                <section style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <Package size={20} color="#FFC107" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Inventory Requests</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {stats.inventoryRequests?.map(req => (
                            <div key={req.id} style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#888' }}>REQ #{req.id} • {req.requester}</span>
                                    <span style={{ fontSize: '0.7rem', color: req.priority === 'high' ? '#FF3D00' : '#888' }}>{req.time}</span>
                                </div>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '4px' }}>{req.item}</h3>
                                <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '12px' }}>Quantity: <span style={{ color: '#fff' }}>{req.qty}</span></p>
                                
                                {req.status === 'pending' ? (
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            onClick={() => handleInventory(req.id, 'approved')}
                                            style={{ flex: 1, padding: '8px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', borderRadius: '6px', color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Approve</button>
                                        <button 
                                            onClick={() => handleInventory(req.id, 'rejected')}
                                            style={{ flex: 1, padding: '8px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.3)', borderRadius: '6px', color: '#FF3D00', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Reject</button>
                                        <button 
                                            onClick={() => window.open(req.evidence, '_blank')}
                                            style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '6px', color: '#888', cursor: 'pointer' }}
                                            title="View Visual Evidence"
                                        >
                                            <Eye size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '8px', background: req.status === 'approved' ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255, 61, 0, 0.05)', borderRadius: '6px', border: `1px solid ${req.status === 'approved' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 61, 0, 0.2)'}` }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: req.status === 'approved' ? '#00E676' : '#FF3D00', textTransform: 'uppercase' }}>
                                            {req.status}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* 6. OCCUPANCY HEATMAP & VIP */}
                <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                            <BarChart3 size={20} color="#2979FF" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Level Congestion Heatmap</h2>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {Object.entries(stats.levelOccupancy || {}).map(([level, val]) => (
                                <div key={level}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8rem' }}>
                                        <span style={{ fontWeight: 'bold' }}>{level}</span>
                                        <span style={{ color: val > 80 ? '#FF3D00' : '#888' }}>{val}% Capacity</span>
                                    </div>
                                    <div style={{ height: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ 
                                            width: `${val}%`, height: '100%', 
                                            background: val > 80 ? 'linear-gradient(90deg, #FF3D00, #FFC107)' : 'linear-gradient(90deg, #2979FF, #00E676)',
                                            borderRadius: '4px'
                                        }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.1), transparent)', border: '1px solid rgba(255, 193, 7, 0.2)', borderRadius: '16px', padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                            <TrendingUp size={20} color="#FFC107" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Onyx / VIP Arrival Countdown</h2>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {stats.vipArrivals?.map(vip => (
                                <div key={vip.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px' }}>
                                    <div>
                                        <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#FFC107' }}>{vip.name}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#888' }}>{vip.vehicle}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontSize: '1rem', fontWeight: 'bold', color: vip.eta === '2m' ? '#FF3D00' : '#fff' }}>{vip.eta}</p>
                                        <p style={{ fontSize: '0.6rem', color: '#666' }}>EST. ARRIVAL</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.2rem' }}>
                            <Zap size={20} color="#E91E63" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Financial Override Pulse</h2>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                            <div>
                                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#E91E63' }}>{stats.financialPulse?.refundRequests}</p>
                                <p style={{ fontSize: '0.7rem', color: '#888' }}>REFUND REQS</p>
                            </div>
                            <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div>
                                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>₹{stats.financialPulse?.disputedAmount}</p>
                                <p style={{ fontSize: '0.7rem', color: '#888' }}>DISPUTED</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* QUICK ACTIONS BAR */}
            <div style={{ 
                marginTop: '2rem', padding: '1.5rem', 
                background: 'linear-gradient(90deg, rgba(233, 30, 99, 0.05), rgba(41, 121, 255, 0.05))', 
                border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', gap: '24px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>Total Assets</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>1,204</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>Active Staff</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>{activeStaffCount}</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>Daily Fines</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FF3D00' }}>₹4,230</p>
                    </div>
                </div>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ padding: '10px 20px', background: '#2979FF', border: 'none', borderRadius: '10px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ShieldAlert size={18} /> Emergency Broadcast
                    </button>
                    <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>
                        Generate Shift Report
                    </button>
                </div>
            </div>
                </>
             )}
        </div>
    );
};

export default ManagerDashboard;
