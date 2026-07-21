import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAdmin } from '../../../context/ADMIN/AdminContext';
import { 
    Users, AlertTriangle, Package, CheckCircle, XCircle, Clock, 
    TrendingUp, Briefcase, ShieldAlert, Wrench, Navigation, 
    Activity, Radio, Thermometer, Zap, Cpu, BarChart3, Eye, 
    LifeBuoy, Mic2, Star, Award, Map, History, Megaphone, 
    Target, Compass, Crosshair, Navigation2, Box, Maximize2, 
    Shield, ZapOff, Info, ChevronUp, MessageSquare, Clock4, 
    Coffee, UserCheck, UserMinus, UserPlus, CalendarClock,
    Plus, X, ChevronRight, AlertCircle, ArrowRight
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
import { ReportsLogsProvider } from '../../../context/ADMIN/ReportsLogsContext';
import { BroadcastProvider } from '../../../context/ADMIN/BroadcastContext';
import { IncidentProvider } from '../../../context/EMPLOYEE/SECURITY/IncidentContext';
import { InventoryProvider } from '../../../context/ADMIN/InventoryContext';
import { SafetyProvider } from '../../../context/EMPLOYEE/SECURITY/SafetyContext';
import { SentryProvider } from '../../../context/EMPLOYEE/SECURITY/SentryContext';
import { StaffProvider } from '../../../context/ADMIN/StaffContext';
import { RaiseIncidentModal, ReassignStaffModal, BroadcastModal } from './ManagerModals';

const ManagerDashboard = () => {
    const { data: stats, actions } = useAdmin();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showAlert, setShowAlert] = useState(true);
    const [activeModal, setActiveModal] = useState(null); // 'incident', 'reassign', 'broadcast'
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
    const renderSentryView = () => (
        <SentryProvider>
            <SentryView />
        </SentryProvider>
    );
    const renderIncidentCommand = () => (
        <IncidentProvider>
            <IncidentCommand />
        </IncidentProvider>
    );
    const renderShiftRosterPage = () => (
        <StaffProvider>
            <ShiftRoster />
        </StaffProvider>
    );
    const renderInventoryOrders = () => (
        <InventoryProvider>
            <InventoryOrders />
        </InventoryProvider>
    );
    const renderSafetyCompliance = () => (
        <SafetyProvider>
            <SafetyCompliance />
        </SafetyProvider>
    );
    const renderBroadcastCenter = () => (
        <BroadcastProvider>
            <BroadcastCenter />
        </BroadcastProvider>
    );
    const renderStaffPerformance = () => (
        <StaffProvider>
            <StaffPerformance />
        </StaffProvider>
    );
    const renderReportsLogs = () => (
        <ReportsLogsProvider>
            <ReportsLogs />
        </ReportsLogsProvider>
    );

    if (location.pathname !== '/employee/manager') {
        return (
            <div style={{ color: '#fff', fontFamily: 'Inter, sans-serif', height: '100%' }}>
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

            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ 
                        padding: '10px 16px', 
                        background: 'rgba(0, 230, 118, 0.08)', 
                        border: '1px solid rgba(0, 230, 118, 0.2)', 
                        borderRadius: '30px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px' 
                    }}>
                        <div style={{ 
                            width: '10px', height: '10px', borderRadius: '50%', background: '#00E676', 
                            boxShadow: '0 0 10px #00E676',
                            animation: 'pulse 1.5s infinite' 
                        }}></div>
                        <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>ON DUTY: MANAGER</span>
                    </div>
                    <div style={{ width: '1px', height: '30px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
                            Operations Hub
                        </h1>
                    </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'monospace', color: '#fff', letterSpacing: '1px' }}>
                            {currentTime.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.8rem', justifyContent: 'flex-end' }}>
                            <span style={{ color: '#E91E63', fontWeight: 'bold' }}>SHIFT 02 · MORNING</span>
                        </div>
                    </div>
                    <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div style={{ color: '#888', fontSize: '0.9rem', fontWeight: '500' }}>
                        {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </div>
                </div>
            </header>

            {/* QUICK ACTIONS ROW */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '2.5rem', position: 'relative', zIndex: 5 }}>
                <button 
                    onClick={() => setActiveModal('incident')}
                    style={{ 
                        flex: 1, padding: '14px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.3)', 
                        borderRadius: '16px', color: '#FF3D00', fontWeight: 'bold', fontSize: '0.9rem', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                >
                    <Plus size={20} /> Raise Incident
                </button>
                <button 
                    onClick={() => setActiveModal('broadcast')}
                    style={{ 
                        flex: 1, padding: '14px', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.3)', 
                        borderRadius: '16px', color: '#2979FF', fontWeight: 'bold', fontSize: '0.9rem', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                >
                    <Radio size={20} /> Broadcast
                </button>
                <button 
                    onClick={() => setActiveModal('reassign')}
                    style={{ 
                        flex: 1, padding: '14px', background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.3)', 
                        borderRadius: '16px', color: '#FFC107', fontWeight: 'bold', fontSize: '0.9rem', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                >
                    <UserPlus size={20} /> Reassign Staff
                </button>
            </div>

            {/* FULL WIDTH: FACILITY HEALTH & THERMAL */}
            <section className="glass-card" style={{ 
                padding: '24px', background: 'rgba(255,255,255,0.02)', 
                borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', 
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
                            <p style={{ fontSize: '0.8rem', color: '#666' }}>Real-time Thermal & Equipment Integrity</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '0.7rem', color: '#888', marginBottom: '2px' }}>System Uptime</p>
                            <p style={{ fontSize: '1.2rem', fontWeight: '900', color: '#00E676' }}>99.98%</p>
                        </div>
                        <div style={{ width: '1px', height: '30px', background: 'rgba(255,255,255,0.1)' }}></div>
                        <button 
                            onClick={() => window.alert("Viewing Hardware Alerts...")}
                            style={{ 
                                background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.2)', 
                                padding: '6px 14px', borderRadius: '30px', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: '8px'
                            }}
                        >
                            <span style={{ fontSize: '0.75rem', color: '#FF3D00', fontWeight: '900', letterSpacing: '0.5px' }}>1 ITEM ATTENTION</span>
                            <ArrowRight size={14} color="#FF3D00" />
                        </button>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 350px', gap: '40px', alignItems: 'center' }}>
                    {/* THERMAL GAUGES */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                        <CircularGauge val={stats.thermalData?.evZoneB1 || 24} label="Level B1 Zone" color="#00E676" />
                        <CircularGauge val={stats.thermalData?.evZoneB2 || 42} label="Level B2 Zone" color="#FFC107" />
                        <CircularGauge val={stats.thermalData?.evZoneB3 || 58} label="Level B3 Zone" color="#FF3D00" />
                    </div>

                    {/* DIVIDER */}
                    <div style={{ width: '1px', height: '120px', background: 'rgba(255,255,255,0.05)' }}></div>

                    {/* EQUIPMENT BREAKDOWN */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[
                            { label: 'System Sensors', count: '420/420', val: 100, color: '#00E676' },
                            { label: 'ANPR Cameras', count: '11/12', val: 91, color: '#FFC107' },
                            { label: 'Boom Barriers', count: '4/4', val: 100, color: '#2979FF' }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold' }}>{item.label}</span>
                                    <span style={{ color: '#888', fontSize: '0.75rem' }}>{item.count}</span>
                                </div>
                                <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${item.val}%`, height: '100%', background: item.color, boxShadow: `0 0 10px ${item.color}44` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', position: 'relative', zIndex: 5 }}>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* 1. PRIORITY TASK ESCALATION (FULL WIDTH IN LEFT COL) */}
                    <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <AlertTriangle size={20} color="#FF3D00" />
                                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Priority Task Escalations</h2>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: '#666', fontWeight: 'bold' }}>Active: {stats.escalatedTasks?.length || 0}</span>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                            {(stats.escalatedTasks || []).slice(0, 2)?.map((task, idx) => {
                                const isCritical = task.priority === 'CRITICAL' || idx === 0; // Mock critical for first one
                                const severityColor = isCritical ? '#FF3D00' : '#FFC107';
                                
                                return (
                                    <div key={task.id} style={{ 
                                        padding: '20px', background: 'rgba(0,0,0,0.3)', 
                                        borderRadius: '20px', border: `1px solid ${severityColor}22`,
                                        position: 'relative', overflow: 'hidden',
                                        display: 'flex', flexDirection: 'column'
                                    }}>
                                        {/* SEVERITY STRIPE */}
                                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: severityColor }}></div>
                                        
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                            <span style={{ 
                                                fontSize: '0.7rem', fontWeight: '900', color: severityColor, 
                                                background: `${severityColor}15`, padding: '4px 10px', borderRadius: '30px',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {isCritical ? 'CRITICAL SEVERITY' : 'OPERATIONAL WARNING'}
                                            </span>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: severityColor }}>
                                                <Clock size={14} />
                                                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{task.duration || '12m'}</span>
                                            </div>
                                        </div>
                                        
                                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '8px', color: '#fff' }}>{task.title}</h3>
                                        <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>{task.desc}</p>
                                        
                                        <button 
                                            onClick={() => {
                                                actions.resolveEscalation(task.id);
                                                window.alert(`✅ Escalation Resolved: ${task.title}. Resolution log updated.`);
                                            }}
                                            style={{ 
                                                marginTop: 'auto', padding: '12px', background: severityColor, border: 'none', 
                                                borderRadius: '12px', color: '#000', fontSize: '0.85rem', fontWeight: '900', 
                                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                                boxShadow: `0 4px 15px ${severityColor}44`
                                            }}
                                        >
                                            <Zap size={16} /> Intervene Now
                                        </button>
                                    </div>
                                );
                            })}
                            {(!stats.escalatedTasks || stats.escalatedTasks.length === 0) && (
                                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px 0', opacity: 0.2 }}>
                                    <CheckCircle size={48} style={{ marginBottom: '10px' }} />
                                    <p>All system escalations resolved</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* 2. OPERATIONAL EFFICIENCY */}
                    <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
                            <TrendingUp size={20} color="#00E676" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Fleet & Staff Efficiency</h2>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '2rem' }}>
                            {[
                                { role: 'Valet', data: stats.efficiencyStats?.topValet, icon: <Zap size={14} color="#00E676" />, trend: [3, 8, 5, 9, 6] },
                                { role: 'Security', data: stats.efficiencyStats?.topSecurity, icon: <ShieldAlert size={14} color="#2979FF" />, trend: [7, 5, 9, 8, 10] },
                                { role: 'Service', data: stats.efficiencyStats?.topService, icon: <Star size={14} color="#FFC107" />, trend: [4, 6, 3, 5, 4] },
                                { role: 'Ops', data: { name: 'Rajeev K.', metric: stats.efficiencyStats?.topMaintenance?.metric }, icon: <Wrench size={14} color="#E91E63" />, trend: [8, 9, 7, 10, 9] }
                            ].map((mvp, idx) => (
                                <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            {mvp.icon}
                                            <span style={{ fontSize: '0.6rem', color: '#888', fontWeight: '900', textTransform: 'uppercase' }}>{mvp.role}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end' }}>
                                            {mvp.trend.map((h, i) => (
                                                <div key={i} style={{ width: '3px', height: `${h * 1.5}px`, background: idx === 2 ? '#FF3D00' : '#00E676', borderRadius: '1px' }}></div>
                                            ))}
                                        </div>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{mvp.data?.name || '---'}</p>
                                    <p style={{ fontSize: '0.75rem', color: idx === 2 ? '#FF3D00' : '#00E676', fontWeight: 'bold' }}>{mvp.data?.metric}</p>
                                </div>
                            ))}
                        </div>

                        <div style={{ 
                            padding: '20px', background: 'rgba(255, 193, 7, 0.05)', 
                            border: '1px solid rgba(255, 193, 7, 0.2)', borderRadius: '16px', 
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center' 
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ padding: '10px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '12px' }}>
                                    <AlertCircle size={22} color="#FFC107" />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 'bold' }}>Global Task Lead Time</p>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                                        <p style={{ fontSize: '1.4rem', fontWeight: '900', color: '#FFC107' }}>14m 30s</p>
                                        <span style={{ fontSize: '0.8rem', color: '#FF3D00', fontWeight: 'bold' }}>+4.5m OVER TARGET</span>
                                    </div>
                                </div>
                            </div>
                            <Link to="/employee/manager/incidents" style={{ 
                                padding: '10px 16px', background: 'rgba(255, 193, 7, 0.15)', borderRadius: '10px',
                                color: '#FFC107', fontWeight: 'bold', fontSize: '0.85rem', textDecoration: 'none',
                                display: 'flex', alignItems: 'center', gap: '8px'
                            }}>
                                Review Tasks <ArrowRight size={16} />
                            </Link>
                        </div>
                    </section>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* 3. LIVE SHIFT ROSTER */}
                    <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', height: 'fit-content' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Users size={20} color="#2979FF" />
                                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Live Deployment</h2>
                            </div>
                            <span style={{ background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', padding: '4px 10px', borderRadius: '30px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                {activeStaffCount} / {stats.shiftRoster?.length || 0}
                            </span>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', marginBottom: '1.5rem', paddingRight: '5px' }}>
                            {stats.shiftRoster?.slice(0, 6)?.map(staff => {
                                const isActive = isShiftActive(staff.shift) && staff.status !== 'Offline';
                                return (
                                    <div key={staff.id} style={{ 
                                        display: 'flex', alignItems: 'center', gap: '14px', padding: '12px', 
                                        background: 'rgba(255,255,255,0.02)', borderRadius: '16px',
                                        border: '1px solid rgba(255,255,255,0.03)'
                                    }}>
                                        <div style={{ position: 'relative' }}>
                                            <div style={{ 
                                                width: '36px', height: '36px', borderRadius: '12px', 
                                                background: 'rgba(255,255,255,0.05)', display: 'flex', 
                                                alignItems: 'center', justifyContent: 'center', 
                                                fontWeight: 'bold', fontSize: '0.9rem',
                                                border: `2px solid ${isActive ? '#00E676' : '#444'}`,
                                                boxShadow: isActive ? '0 0 10px rgba(0,230,118,0.2)' : 'none'
                                            }}>
                                                {staff.avatar}
                                            </div>
                                            <div style={{ 
                                                position: 'absolute', bottom: '-2px', right: '-2px', 
                                                width: '10px', height: '10px', borderRadius: '50%', 
                                                background: isActive ? '#00E676' : '#444',
                                                border: '2px solid #0a0a0a'
                                            }}></div>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>{staff.name}</p>
                                            <p style={{ fontSize: '0.75rem', color: '#666' }}>{staff.role} • {staff.zone || 'Level B1'}</p>
                                        </div>
                                        {!isActive && (
                                            <span style={{ fontSize: '0.65rem', color: '#555', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Away</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <Link to="/employee/manager/shifts" style={{ 
                            textAlign: 'center', padding: '14px', 
                            background: 'rgba(41, 121, 255, 0.1)', borderRadius: '12px', 
                            color: '#2979FF', fontWeight: 'bold', fontSize: '0.85rem', 
                            textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            transition: 'all 0.2s'
                        }}>
                            View Deployment Roster <ChevronRight size={16} />
                        </Link>
                    </section>

                    {/* 4. INVENTORY PIPELINE (SUMMARY ONLY) */}
                    <section className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '8px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '8px' }}>
                                <Package size={20} color="#FFC107" />
                            </div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Inventory Pipeline</h2>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '16px', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ fontSize: '0.85rem', color: '#888' }}>Pending Approvals</span>
                                <span style={{ fontSize: '1.2rem', fontWeight: '900', color: '#FFC107' }}>{stats.inventoryRequests?.length || 0}</span>
                            </div>
                            <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                                <div style={{ width: '65%', height: '100%', background: '#FFC107' }}></div>
                            </div>
                        </div>

                        <Link to="/employee/manager/inventory" style={{ 
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '12px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px',
                            color: '#fff', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 'bold'
                        }}>
                            <span>Review Pipeline</span>
                            <ArrowRight size={16} color="#FFC107" />
                        </Link>
                    </section>
                </div>
            </div>

            {/* MODALS */}
            {activeModal === 'incident' && <RaiseIncidentModal onClose={() => setActiveModal(null)} stats={stats} actions={actions} />}
            {activeModal === 'reassign' && <ReassignStaffModal onClose={() => setActiveModal(null)} stats={stats} actions={actions} />}
            {activeModal === 'broadcast' && <BroadcastModal onClose={() => setActiveModal(null)} stats={stats} actions={actions} />}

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
