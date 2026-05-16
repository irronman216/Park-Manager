import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAdmin } from '../../../context/AdminContext';
import { 
    Users, AlertTriangle, Package, CheckCircle, XCircle, Clock, 
    TrendingUp, Briefcase, ShieldAlert, Wrench, Navigation, 
    Activity, Radio, Thermometer, Zap, Cpu, BarChart3, Eye, 
    LifeBuoy, Mic2, Star, Award, Map, History, Megaphone, 
    Target, Compass, Crosshair, Navigation2, Box, Maximize2, 
    Shield, ZapOff, Info, ChevronUp, MessageSquare, Clock4, 
    Coffee, UserCheck, UserMinus, UserPlus, CalendarClock,
    Plus, X, ChevronRight, AlertCircle
} from 'lucide-react';
import UnderConstruction from '../../../components/UnderConstruction';
import IncidentCommand from './IncidentCommand';
import InventoryOrders from './InventoryOrders';
import SafetyCompliance from './SafetyCompliance';
import SentryView from './SentryView';
import BroadcastCenter from './BroadcastCenter';
import ShiftRoster from './ShiftRoster';
import StaffPerformance from './StaffPerformance';
import ReportsLogs from './ReportsLogs';

const ManagerDashboard = () => {
    const { data: stats, actions } = useAdmin();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showAlert, setShowAlert] = useState(true);
    const location = useLocation();

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const isShiftActive = (shiftRange) => {
        if (!shiftRange) return false;
        const currentHour = currentTime.getHours();
        if (shiftRange.includes('08:00 - 20:00')) {
            return currentHour >= 8 && currentHour < 20;
        } else if (shiftRange.includes('20:00 - 08:00')) {
            return currentHour >= 20 || currentHour < 8;
        }
        return false;
    };

    const activeStaffCount = stats.shiftRoster?.filter(s => isShiftActive(s.shift)).length || 0;

    // Helper for circular gauges
    const CircularGauge = ({ val, label, color, size = 100 }) => {
        const radius = 35;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (val / 100) * circumference;
        
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div style={{ position: 'relative', width: size, height: size }}>
                    <svg width={size} height={size} viewBox="0 0 100 100">
                        {/* Background Circle */}
                        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        {/* Progress Circle */}
                        <circle 
                            cx="50" cy="50" r={radius} fill="none" stroke={color} strokeWidth="8" 
                            strokeDasharray={circumference} strokeDashoffset={offset} 
                            strokeLinecap="round" transform="rotate(-90 50 50)"
                            style={{ transition: 'stroke-dashoffset 0.5s ease', filter: `drop-shadow(0 0 5px ${color})` }}
                        />
                    </svg>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                        <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>{val}°</span>
                    </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold', textTransform: 'uppercase' }}>{label}</span>
            </div>
        );
    };

    // Sub-view renders
    const renderSentryView = () => <SentryView />;
    const renderIncidentCommand = () => <IncidentCommand />;
    const renderShiftRosterPage = () => <ShiftRoster />;
    const renderInventoryOrders = () => <InventoryOrders />;
    const renderSafetyCompliance = () => <SafetyCompliance />;
    const renderBroadcastCenter = () => <BroadcastCenter />;
    const renderStaffPerformance = () => <StaffPerformance />;
    const renderReportsLogs = () => <ReportsLogs />;

    if (location.pathname !== '/employee/manager') {
        return (
            <div style={{ color: '#fff', fontFamily: 'Inter, sans-serif' }}>
                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
                        {location.pathname === '/employee/manager/map' ? 'Zone Map / Live Map' : 
                         location.pathname === '/employee/manager/incidents' ? 'Incident Command Center' :
                         location.pathname === '/employee/manager/broadcast' ? 'Emergency Broadcast Center' :
                         location.pathname === '/employee/manager/shifts' ? 'Staff Roster & Deployment' :
                         location.pathname === '/employee/manager/performance' ? 'Staff Performance Tracking' :
                         location.pathname === '/employee/manager/reports' ? 'Operational Reports & Logs' :
                         location.pathname === '/employee/manager/inventory' ? 'Asset & Inventory Control' :
                         location.pathname === '/employee/manager/compliance' ? 'Safety & Compliance Oversight' : 'Operations Manager'}
                    </h1>
                </header>
                {location.pathname === '/employee/manager/map' ? renderSentryView() :
                 location.pathname === '/employee/manager/incidents' ? renderIncidentCommand() :
                 location.pathname === '/employee/manager/broadcast' ? renderBroadcastCenter() :
                 location.pathname === '/employee/manager/shifts' ? renderShiftRosterPage() :
                 location.pathname === '/employee/manager/performance' ? renderStaffPerformance() :
                 location.pathname === '/employee/manager/reports' ? renderReportsLogs() :
                 location.pathname === '/employee/manager/inventory' ? renderInventoryOrders() :
                 location.pathname === '/employee/manager/compliance' ? renderSafetyCompliance() : <UnderConstruction />}
            </div>
        );
    }

    return (
        <div style={{ 
            color: '#fff', 
            fontFamily: 'Inter, sans-serif',
            minHeight: '100vh',
            background: 'radial-gradient(circle at 50% 50%, rgba(20,20,20,1) 0%, rgba(10,10,10,1) 100%)',
            position: 'relative',
            paddingBottom: '4rem'
        }}>
            {/* GRID OVERLAY */}
            <div style={{ 
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', 
                backgroundSize: '30px 30px', pointerEvents: 'none', zIndex: 0 
            }}></div>

            {/* ALERT BANNER */}
            {showAlert && (
                <div style={{ 
                    position: 'relative', zIndex: 10,
                    background: 'rgba(41, 121, 255, 0.15)',
                    border: '1px solid rgba(41, 121, 255, 0.3)',
                    borderRadius: '12px',
                    padding: '12px 20px',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backdropFilter: 'blur(10px)',
                    animation: 'slideDown 0.4s ease-out'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ padding: '8px', background: 'rgba(41, 121, 255, 0.2)', borderRadius: '8px' }}>
                            <Megaphone size={18} color="#2979FF" />
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#fff', fontWeight: '500' }}>
                            <span style={{ color: '#2979FF', fontWeight: 'bold' }}>VIP ALERT:</span> {stats.announcements?.[0] || 'State dignitary arrival expected at 14:00 PM. Clear Ramp-B for escort.'}
                        </p>
                    </div>
                    <button onClick={() => setShowAlert(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '5px' }}>
                        <X size={18} />
                    </button>
                </div>
            )}

            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 5 }}>
                <div>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '0.4rem', letterSpacing: '-0.5px' }}>
                        Operations Dashboard
                    </h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#888', fontSize: '0.95rem' }}>
                        <CalendarClock size={16} />
                        <span>{currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#444' }}></div>
                        <span style={{ color: '#E91E63', fontWeight: 'bold' }}>SHIFT 02 · MORNING · 08:00–20:00</span>
                    </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '15px' }}>
                    <div style={{ 
                        padding: '8px 16px', 
                        background: 'rgba(0, 230, 118, 0.1)', 
                        border: '1px solid rgba(0, 230, 118, 0.2)', 
                        borderRadius: '30px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px' 
                    }}>
                        <div style={{ 
                            width: '8px', height: '8px', borderRadius: '50%', background: '#00E676', 
                            boxShadow: '0 0 10px #00E676',
                            animation: 'pulse 1.5s infinite' 
                        }}></div>
                        <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>ON DUTY: MANAGER</span>
                    </div>
                    <div style={{ fontSize: '1.4rem', fontWeight: 'bold', fontFamily: 'monospace', color: '#fff', letterSpacing: '2px' }}>
                        {currentTime.toLocaleTimeString('en-US', { hour12: false })}
                    </div>
                </div>
            </header>

            {/* QUICK ACTIONS ROW */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '2.5rem', position: 'relative', zIndex: 5 }}>
                <button 
                    onClick={() => actions.addAlert("New Incident reported by Manager", "high")}
                    style={{ 
                        padding: '12px 20px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.3)', 
                        borderRadius: '12px', color: '#FF3D00', fontWeight: 'bold', fontSize: '0.85rem', 
                        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                >
                    <Plus size={18} /> Raise Incident
                </button>
                <button 
                    onClick={() => window.alert("Opening Broadcast Center...")}
                    style={{ 
                        padding: '12px 20px', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.3)', 
                        borderRadius: '12px', color: '#2979FF', fontWeight: 'bold', fontSize: '0.85rem', 
                        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                >
                    <Radio size={18} /> Broadcast
                </button>
                <button 
                    onClick={() => window.alert("Staff Reassignment Tool Loading...")}
                    style={{ 
                        padding: '12px 20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', 
                        borderRadius: '12px', color: '#fff', fontWeight: 'bold', fontSize: '0.85rem', 
                        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                >
                    <UserPlus size={18} /> Reassign Staff
                </button>
            </div>

            {/* FULL WIDTH: FACILITY HEALTH & THERMAL */}
            <section className="glass-card" style={{ 
                padding: '24px', background: 'rgba(255,255,255,0.02)', 
                borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', 
                marginBottom: '2rem', position: 'relative', zIndex: 5,
                backdropFilter: 'blur(20px)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ padding: '8px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '10px' }}>
                            <Activity size={22} color="#00E676" />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Facility Vital Signs</h2>
                            <p style={{ fontSize: '0.8rem', color: '#666' }}>Thermal & Equipment Integrity Scan</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.7rem', color: '#888', marginBottom: '2px' }}>System Uptime</p>
                            <p style={{ fontSize: '1.1rem', fontWeight: '900', color: '#00E676' }}>99.98%</p>
                        </div>
                        <div style={{ width: '1px', height: '30px', background: 'rgba(255,255,255,0.1)' }}></div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.7rem', color: '#888', marginBottom: '2px' }}>Equipment Status</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1.1rem', fontWeight: '900', color: '#fff' }}>{stats.equipmentHealth?.sensors}%</span>
                                <span style={{ fontSize: '0.7rem', color: '#FF3D00', background: 'rgba(255, 61, 0, 0.1)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>1 ITEM ATTENTION</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px' }}>
                    {/* THERMAL GAUGES */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '16px' }}>
                        <CircularGauge val={stats.thermalData?.evZoneB1 || 24} label="Level B1 Zone" color="#00E676" />
                        <CircularGauge val={stats.thermalData?.evZoneB2 || 42} label="Level B2 Zone" color="#FFC107" />
                        <CircularGauge val={stats.thermalData?.evZoneB3 || 58} label="Level B3 Zone" color="#FF3D00" />
                    </div>

                    {/* EQUIPMENT BREAKDOWN */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {[
                            { label: 'Sensors (420/420)', val: 100, color: '#00E676' },
                            { label: 'ANPR Cameras (11/12)', val: 91, color: '#FFC107' },
                            { label: 'Barriers (4/4)', val: 100, color: '#2979FF' }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.75rem' }}>
                                    <span style={{ color: '#aaa' }}>{item.label}</span>
                                    <span style={{ fontWeight: 'bold' }}>{item.val}%</span>
                                </div>
                                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{ width: `${item.val}%`, height: '100%', background: item.color }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px', position: 'relative', zIndex: 5 }}>
                
                {/* 1. SHIFT MVPs & EFFICIENCY */}
                <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                        <Award size={20} color="#00E676" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Operational Efficiency</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '2rem' }}>
                        {[
                            { role: 'Valet', data: stats.efficiencyStats?.topValet, icon: <Zap size={14} color="#00E676" />, trend: 'up' },
                            { role: 'Security', data: stats.efficiencyStats?.topSecurity, icon: <ShieldAlert size={14} color="#2979FF" />, trend: 'up' },
                            { role: 'Service Hub', data: stats.efficiencyStats?.topService, icon: <Star size={14} color="#FFC107" />, trend: 'down' },
                            { role: 'Maintenance', data: { name: 'Rajeev K.', metric: stats.efficiencyStats?.topMaintenance?.metric }, icon: <Wrench size={14} color="#E91E63" />, trend: 'up' }
                        ].map((mvp, idx) => (
                            <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        {mvp.icon}
                                        <span style={{ fontSize: '0.6rem', color: '#888', fontWeight: '900', textTransform: 'uppercase' }}>{mvp.role} MVP</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end' }}>
                                        {[4, 7, 5, 9].map((h, i) => (
                                            <div key={i} style={{ width: '3px', height: `${h * 1.5}px`, background: mvp.trend === 'up' ? '#00E676' : '#FF3D00', borderRadius: '1px' }}></div>
                                        ))}
                                    </div>
                                </div>
                                <p style={{ fontSize: '0.95rem', fontWeight: 'bold', color: '#fff' }}>{mvp.data?.name || '---'}</p>
                                <p style={{ fontSize: '0.75rem', color: mvp.trend === 'up' ? '#00E676' : '#FF3D00' }}>{mvp.data?.metric}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ 
                        padding: '16px', background: 'rgba(255, 193, 7, 0.05)', 
                        border: '1px solid rgba(255, 193, 7, 0.2)', borderRadius: '12px', 
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center' 
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ padding: '8px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '8px' }}>
                                <AlertCircle size={18} color="#FFC107" />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.7rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Global Task Lead Time</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: '900', color: '#FFC107' }}>14m 30s</p>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.7rem', color: '#888' }}>TARGET</p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#888' }}>10m</p>
                            <span style={{ fontSize: '0.65rem', color: '#FF3D00', fontWeight: 'bold' }}>+4.5m OVER</span>
                        </div>
                    </div>
                </section>

                {/* 2. LIVE SHIFT ROSTER */}
                <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Users size={20} color="#2979FF" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Staff Deployment</h2>
                        </div>
                        <span style={{ background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', padding: '4px 10px', borderRadius: '30px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            {activeStaffCount} / {stats.shiftRoster?.length || 0} Online
                        </span>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
                        {[
                            { label: 'VIP Zone', count: 6, color: '#FFC107' },
                            { label: 'Gate A', count: 8, color: '#2979FF' },
                            { label: 'Parking B', count: 5, color: '#00E676' },
                            { label: 'Exits', count: 4, color: '#E91E63' }
                        ].map((zone, idx) => (
                            <div key={idx} style={{ 
                                padding: '6px 12px', background: 'rgba(255,255,255,0.03)', 
                                border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px',
                                display: 'flex', alignItems: 'center', gap: '8px'
                            }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: zone.color }}></div>
                                <span style={{ fontSize: '0.75rem', color: '#fff' }}>{zone.label}:</span>
                                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: zone.color }}>{zone.count}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '250px', marginBottom: '1.5rem', paddingRight: '5px' }}>
                        {stats.shiftRoster?.slice(0, 5)?.map(staff => (
                            <div key={staff.id} style={{ 
                                display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', 
                                background: 'rgba(255,255,255,0.02)', borderRadius: '10px',
                                border: '1px solid rgba(255,255,255,0.03)'
                            }}>
                                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>
                                    {staff.avatar}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{staff.name}</p>
                                    <p style={{ fontSize: '0.7rem', color: '#666' }}>{staff.role} • {staff.zone || 'Level B1'}</p>
                                </div>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: isShiftActive(staff.shift) ? '#00E676' : '#444' }}></div>
                            </div>
                        ))}
                    </div>

                    <Link to="/employee/manager/shifts" style={{ 
                        marginTop: 'auto', textAlign: 'center', padding: '12px', 
                        background: 'rgba(255,255,255,0.05)', borderRadius: '12px', 
                        color: '#2979FF', fontWeight: 'bold', fontSize: '0.85rem', 
                        textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' 
                    }}>
                        View Full Deployment Roster <ChevronRight size={16} />
                    </Link>
                </section>

                {/* 3. PRIORITY TASK ESCALATION */}
                <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                        <AlertTriangle size={20} color="#FF3D00" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Priority Escalations</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {stats.escalatedTasks?.slice(0, 3)?.map(task => {
                            const severityColor = task.priority === 'CRITICAL' ? '#FF3D00' : '#FFC107';
                            return (
                                <div key={task.id} style={{ 
                                    padding: '16px', background: 'rgba(0,0,0,0.2)', 
                                    borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)',
                                    position: 'relative', overflow: 'hidden'
                                }}>
                                    {/* SEVERITY STRIPE */}
                                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: severityColor }}></div>
                                    
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: severityColor, background: `${severityColor}22`, padding: '2px 6px', borderRadius: '4px' }}>
                                            {task.priority || 'WARNING'}
                                        </span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: severityColor }}>
                                            <Clock size={12} />
                                            <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>OPEN {task.duration || '12m'}</span>
                                        </div>
                                    </div>
                                    <h3 style={{ fontSize: '0.95rem', fontWeight: 'bold', marginBottom: '4px' }}>{task.title}</h3>
                                    <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '12px' }}>{task.desc}</p>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            onClick={() => actions.resolveEscalation(task.id)}
                                            style={{ flex: 1, padding: '8px', background: severityColor, border: 'none', borderRadius: '6px', color: '#000', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Intervene Now</button>
                                        <button style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '6px', color: '#888', cursor: 'pointer' }}>
                                            <Navigation size={16} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                        {(!stats.escalatedTasks || stats.escalatedTasks.length === 0) && (
                            <div style={{ textAlign: 'center', padding: '40px 0', opacity: 0.2 }}>
                                <CheckCircle size={48} style={{ marginBottom: '10px' }} />
                                <p>No Active Escalations</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* 4. LIVE INVENTORY REQS */}
                <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                        <Package size={20} color="#FFC107" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Inventory Pipeline</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {stats.inventoryRequests?.slice(0, 2)?.map(req => (
                            <div key={req.id} style={{ padding: '12px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.65rem', color: '#555', fontWeight: 'bold' }}>REQ #{req.id} • {req.requester}</span>
                                    <span style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 'bold' }}>{req.qty}x</span>
                                </div>
                                <h3 style={{ fontSize: '0.9rem', fontWeight: '600' }}>{req.item}</h3>
                                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                                    <button 
                                        onClick={() => actions.updateInventoryRequest(req.id, 'approved')}
                                        style={{ flex: 1, padding: '6px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.2)', borderRadius: '6px', color: '#00E676', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                    >Approve</button>
                                    <button 
                                        onClick={() => actions.updateInventoryRequest(req.id, 'rejected')}
                                        style={{ flex: 1, padding: '6px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.2)', borderRadius: '6px', color: '#FF3D00', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                    >Deny</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <style>{`
                @keyframes pulse {
                    0% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.2); }
                    100% { opacity: 0.5; transform: scale(1); }
                }
                @keyframes slideDown {
                    from { transform: translateY(-20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .glass-card {
                    transition: all 0.3s ease;
                }
                .glass-card:hover {
                    background: rgba(255,255,255,0.04) !important;
                    border-color: rgba(255,255,255,0.1) !important;
                    transform: translateY(-2px);
                }
            `}</style>
        </div>
    );
};

export default ManagerDashboard;
