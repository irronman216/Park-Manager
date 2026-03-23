import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { adminStore } from '../../../data/adminData';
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

const ManagerDashboard = () => {
    const [stats, setStats] = useState(adminStore.state);
    const [activeFloor, setActiveFloor] = useState('B1');
    const [mapZoom, setMapZoom] = useState(1);
    const [selectedEntity, setSelectedEntity] = useState(null);
    const [isScanning, setIsScanning] = useState(true);
    const [tacticalAlert, setTacticalAlert] = useState(null);
    const [shiftView, setShiftView] = useState('live'); // 'live' | 'next'
    const [reassignModal, setReassignModal] = useState(null);
    const [activeIncidents, setActiveIncidents] = useState([
        { id: 'INC-1', type: 'Security', floor: 'B1', x: 75, y: 45, label: 'Unauthorized Ramp Access', level: 'critical' },
        { id: 'INC-2', type: 'Maintenance', floor: 'B3', x: 25, y: 65, label: 'EV Charger Fault', level: 'high' }
    ]);
    const [searchTerm, setSearchTerm] = useState('');

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(newStats => {
            setStats({ ...newStats });
        });
        return unsubscribe;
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
        adminStore.updateInventoryRequest(id, status);
    };

    const handleResolveEscalation = (id) => {
        adminStore.resolveEscalation(id);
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
    const renderUnderConstruction = (title, icon, color) => (
        <div className="glass-card" style={{ 
            padding: '60px 40px', 
            textAlign: 'center', 
            background: 'rgba(255,255,255,0.02)', 
            borderRadius: '24px',
            border: '1px dashed rgba(255,255,255,0.1)',
            minHeight: '400px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <div style={{ 
                position: 'absolute', top: '20px', right: '20px', 
                background: '#FFC107', color: '#000', 
                padding: '4px 12px', borderRadius: '20px', 
                fontSize: '0.7rem', fontWeight: 'bold',
                boxShadow: '0 0 15px rgba(255, 193, 7, 0.3)'
            }}>
                🚧 UNDER CONSTRUCTION
            </div>
            {React.cloneElement(icon, { size: 64, style: { marginBottom: '24px', opacity: 0.3, color } })}
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '10px' }}>{title}</h2>
            <p style={{ color: '#888', maxWidth: '400px', margin: '0 auto', lineHeight: '1.6' }}>
                We're currently building the high-fidelity {title.toLowerCase()} interface. 
                Full telemetry and interactive controls will be available in the next release.
            </p>
            <div style={{ marginTop: '30px', padding: '10px 20px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', fontSize: '0.8rem', color: '#666' }}>
                Estimated Completion: Q2 2026
            </div>
        </div>
    );

    const renderSentryView = () => {
        const floorData = stats.slots?.filter(s => {
            const floorIdx = activeFloor === 'B1' ? 0 : activeFloor === 'B2' ? 1 : 2;
            return s.floorId === floorIdx;
        }) || [];

        // Simulated staff positions for tactical view
        const staffOnFloor = stats.shiftRoster?.filter(s => isShiftActive(s.shift)).map((s, i) => ({
            ...s,
            // Fixed positions for B1 simulation
            x: i === 0 ? 25 : i === 1 ? 65 : i === 2 ? 35 : 85, 
            y: i === 0 ? 35 : i === 1 ? 25 : i === 2 ? 75 : 85
        })).slice(0, 4) || [];

        const currentFloorIncidents = activeIncidents.filter(inc => inc.floor === activeFloor);

        // Security Pathing Logic
        const securityGuard = staffOnFloor.find(s => s.role === 'Security');
        const activeIncident = currentFloorIncidents[0];

        return (
            <div style={{ 
                height: 'calc(100vh - 180px)', 
                position: 'relative', 
                background: '#050505', 
                borderRadius: '24px', 
                border: '1px solid rgba(255,255,255,0.05)',
                overflow: 'hidden',
                boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
            }}>
                {/* 1. MAP CANVAS (WITH UNIFIED ZOOM) */}
                <div style={{ 
                    position: 'absolute', inset: 0, 
                    transform: `scale(${mapZoom})`,
                    transformOrigin: 'center center',
                    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}>
                    {/* BACKGROUND GRID */}
                    <div style={{ 
                        position: 'absolute', inset: 0, 
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}></div>

                    {/* 2. SCHEMATIC FLOOR LAYOUT */}
                    <div style={{ 
                        position: 'absolute', inset: '60px', 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(12, 1fr)', 
                        gridTemplateRows: 'repeat(8, 1fr)', 
                        gap: '8px',
                        opacity: 0.8
                    }}>
                        {floorData.slice(0, 96).map((slot, i) => {
                            const isOffline = stats.equipmentHealth?.sensors < 95 && i % 25 === 0;
                            const isHot = activeFloor === 'B3' && i > 50 && i < 65;
                            
                            return (
                                <div 
                                    key={slot.id} 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedEntity({ type: 'slot', ...slot });
                                    }}
                                    style={{ 
                                        background: slot.status === 'occupied' ? 'rgba(255,255,255,0.02)' : 'rgba(0, 230, 118, 0.05)',
                                        border: `1px solid ${slot.status === 'occupied' ? 'rgba(255,255,255,0.1)' : 'rgba(0, 230, 118, 0.2)'}`,
                                        borderRadius: '3px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        transition: 'all 0.2s ease',
                                        boxShadow: isHot ? 'inset 0 0 10px rgba(255, 193, 7, 0.3)' : 'none'
                                    }}
                                >
                                    <span style={{ fontSize: '0.45rem', color: '#333', position: 'absolute', top: '2px', left: '3px' }}>{slot.id}</span>
                                    {slot.status === 'occupied' ? (
                                        <Box size={10} color="#555" />
                                    ) : (
                                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 5px #00E676' }}></div>
                                    )}

                                    {/* Thermal Heatglow */}
                                    {isHot && (
                                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(255, 193, 7, 0.15)', animation: 'pulse 2s infinite' }}></div>
                                    )}

                                    {/* Sensor Alert */}
                                    {isOffline && (
                                        <div style={{ position: 'absolute', top: '-5px', right: '-5px', color: '#FF3D00', animation: 'bounce 1s infinite', zIndex: 10 }}>
                                            <Shield size={10} />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* 3. TACTICAL DISPATCH PATHING */}
                    {securityGuard && activeIncident && (
                        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 8 }}>
                            <line 
                                x1={`${securityGuard.x}%`} y1={`${securityGuard.y}%`} 
                                x2={`${activeIncident.x}%`} y2={`${activeIncident.y}%`} 
                                stroke="#FF3D00" strokeWidth="2" strokeDasharray="5,5"
                            >
                                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
                            </line>
                        </svg>
                    )}

                    {/* 4. LIVE INCIDENT MARKERS */}
                    {currentFloorIncidents.map(inc => (
                        <div 
                            key={inc.id}
                            style={{ 
                                position: 'absolute', 
                                left: `${inc.x}%`, 
                                top: `${inc.y}%`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                zIndex: 12
                            }}
                        >
                            <div style={{ 
                                padding: '6px 12px', background: inc.level === 'critical' ? 'rgba(255, 61, 0, 0.9)' : 'rgba(255, 193, 7, 0.9)', 
                                borderRadius: '8px', border: '1px solid #fff', color: '#fff',
                                fontSize: '0.75rem', fontWeight: 'bold', animation: 'pulse-red 1s infinite',
                                display: 'flex', alignItems: 'center', gap: '8px'
                            }}>
                                <ShieldAlert size={14} />
                                {inc.label}
                            </div>
                            <div style={{ width: '2px', height: '20px', background: '#fff' }}></div>
                        </div>
                    ))}

                    {/* 6. LIVE STAFF PINGS */}
                    {staffOnFloor.map(staff => (
                        <div 
                            key={staff.id}
                            style={{ 
                                position: 'absolute', 
                                left: `${staff.x}%`, 
                                top: `${staff.y}%`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                zIndex: 10,
                                cursor: 'pointer'
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedEntity({ type: 'staff', ...staff });
                            }}
                        >
                            <div style={{ 
                                width: '32px', height: '32px', borderRadius: '50%', 
                                background: '#0a0a0a', border: '2px solid #00E676', 
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 0 15px rgba(0, 230, 118, 0.4)',
                                fontSize: '0.8rem'
                            }}>
                                {staff.avatar}
                            </div>
                        </div>
                    ))}
                </div>

                {/* 7. RADAR SCAN ANIMATION */}
                {isScanning && (
                    <div style={{ 
                        position: 'absolute', top: 0, left: 0, right: 0, height: '4px', 
                        background: 'linear-gradient(rgba(0, 230, 118, 0.2), transparent)',
                        borderTop: '1px solid #00E676',
                        animation: 'scanVertical 6s linear infinite',
                        zIndex: 5,
                        opacity: 0.15
                    }}></div>
                )}

                {/* 8. FLOATING HUD (Categorized Controls) */}
                <div style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', flexDirection: 'column', gap: '12px', zIndex: 20 }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {['B1', 'B2', 'B3'].map(floor => (
                            <button 
                                key={floor}
                                onClick={() => setActiveFloor(floor)}
                                style={{ 
                                    padding: '10px 18px', 
                                    background: activeFloor === floor ? '#2979FF' : 'rgba(0,0,0,0.6)', 
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                {floor}
                            </button>
                        ))}
                    </div>
                    
                    <div style={{ background: 'rgba(0,0,0,0.7)', padding: '15px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(5px)' }}>
                        <p style={{ fontSize: '0.65rem', color: '#555', marginBottom: '10px', fontWeight: 'bold' }}>TACTICAL OVERLAYS</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <button onClick={() => setIsScanning(!isScanning)} style={{ background: isScanning ? 'rgba(0,230,118,0.1)' : 'transparent', border: '1px solid rgba(255,255,255,0.05)', padding: '8px', borderRadius: '8px', color: isScanning ? '#00E676' : '#555', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Navigation2 size={12} /> SCAN PULSE
                            </button>
                            <button style={{ background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,255,255,0.05)', padding: '8px', borderRadius: '8px', color: '#FFC107', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Thermometer size={12} /> HEATMAP
                            </button>
                        </div>
                    </div>
                </div>

                {/* 9. FLOATING HUD: TELEMETRY SIDEBAR */}
                <div style={{ 
                    position: 'absolute', left: '24px', top: '24px', bottom: '24px', 
                    width: '300px', background: 'rgba(0,0,0,0.75)', 
                    backdropFilter: 'blur(15px)', border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '20px', padding: '24px', zIndex: 20,
                    display: 'flex', flexDirection: 'column', gap: '20px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Crosshair size={22} color="#2979FF" />
                        <div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 'bold' }}>Sentry Intel</h3>
                            <p style={{ fontSize: '0.65rem', color: '#555' }}>Active Floor: {activeFloor}</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                            <p style={{ fontSize: '0.6rem', color: '#888' }}>Health</p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#00E676' }}>98.2%</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                            <p style={{ fontSize: '0.6rem', color: '#888' }}>Heat</p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: activeFloor === 'B3' ? '#FFC107' : '#00E676' }}>{activeFloor === 'B3' ? 'CRITICAL' : 'NOMINAL'}</p>
                        </div>
                    </div>

                    <div style={{ marginTop: '10px' }}>
                        <h4 style={{ fontSize: '0.75rem', color: '#2979FF', marginBottom: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <AlertTriangle size={14} /> ACTIVE INCIDENTS ({currentFloorIncidents.length})
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {currentFloorIncidents.map(inc => (
                                <div key={inc.id} onClick={() => setSelectedEntity({ type: 'incident', ...inc })} style={{ padding: '12px', background: 'rgba(255,61,0,0.05)', border: '1px solid rgba(255,61,0,0.1)', borderRadius: '10px', cursor: 'pointer' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#FF3D00' }}>{inc.label}</p>
                                        <ChevronUp size={14} color="#FF3D00" />
                                    </div>
                                    <p style={{ fontSize: '0.6rem', color: '#666' }}>ID: {inc.id} • Tactical Path Active</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {selectedEntity && (
                        <div style={{ 
                            marginTop: 'auto', padding: '18px', background: 'rgba(41, 121, 255, 0.1)', 
                            border: '1px solid rgba(41, 121, 255, 0.2)', borderRadius: '16px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Info size={14} color="#2979FF" />
                                    <span style={{ fontSize: '0.7rem', color: '#2979FF', fontWeight: 'bold', textTransform: 'uppercase' }}>Context Intel</span>
                                </div>
                                <XCircle size={16} style={{ cursor: 'pointer', opacity: 0.5 }} onClick={() => setSelectedEntity(null)} />
                            </div>
                            <p style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '4px' }}>{selectedEntity.type === 'slot' ? `Slot ${selectedEntity.id}` : selectedEntity.name || selectedEntity.label}</p>
                            <p style={{ fontSize: '0.75rem', color: '#888' }}>{selectedEntity.type === 'slot' ? `Occupancy: ${selectedEntity.status === 'occupied' ? 'S-Class' : 'VACANT'}` : `Vector Status: ACTIVE`}</p>
                            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                                <button 
                                    onClick={() => {
                                        setTacticalAlert(`${selectedEntity.type === 'slot' ? 'SLOT LOCKED' : 'DISPATCH COMMAND SENT'}`);
                                        setTimeout(() => setTacticalAlert(null), 3000);
                                    }}
                                    style={{ flex: 1, padding: '10px', background: '#2979FF', border: 'none', borderRadius: '8px', fontSize: '0.75rem', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    {selectedEntity.type === 'slot' ? 'LOCK SLOT' : 'DISPATCH'}
                                </button>
                                <button 
                                    onClick={() => {
                                        setTacticalAlert("RADIO SIGNAL BROADCASTING...");
                                        setTimeout(() => setTacticalAlert(null), 3000);
                                    }}
                                    style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                                >
                                    <Radio size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* 10. HUD: SYSTEM COMPASS & COORDINATES */}
                <div style={{ position: 'absolute', bottom: '32px', right: '32px', display: 'flex', alignItems: 'center', gap: '20px', zIndex: 20 }}>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.65rem', color: '#555', fontWeight: 'bold' }}>SYSTEM COORDS</p>
                        <p style={{ fontSize: '0.9rem', color: '#00E676', fontFamily: 'monospace' }}>Z:{mapZoom.toFixed(1)} / AX:9.42°</p>
                    </div>
                    <div 
                        onClick={() => {
                            setMapZoom(1);
                            setTacticalAlert("ZOOM SCALE RESET TO 1.0x");
                            setTimeout(() => setTacticalAlert(null), 2000);
                        }}
                        style={{ 
                            width: '60px', height: '60px', borderRadius: '50%', 
                            border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.8)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transform: `rotate(${currentTime.getSeconds() * 6}deg)`,
                            transition: 'transform 1s linear',
                            boxShadow: '0 0 20px rgba(0,230,118,0.2)',
                            cursor: 'pointer'
                        }}
                        title="Reset Zoom"
                    >
                        <Compass size={28} color="#00E676" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <button onClick={() => setMapZoom(Math.min(2, mapZoom + 0.1))} style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '10px', cursor: 'pointer' }}>+</button>
                        <button onClick={() => setMapZoom(Math.max(0.5, mapZoom - 0.1))} style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '10px', cursor: 'pointer' }}>-</button>
                    </div>
                </div>

                {/* 11. MINI-MAP HUD & LEGEND (Bottom Center) */}
                <div style={{ 
                    position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
                    background: 'rgba(0,0,0,0.9)', padding: '12px 24px', borderRadius: '40px',
                    border: '1px solid rgba(255,255,255,0.1)', zIndex: 20,
                    display: 'flex', alignItems: 'center', gap: '24px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.8)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#00E676' }}></div>
                        <span style={{ fontSize: '0.7rem', color: '#AAA', fontWeight: 'bold' }}>NOMINAL</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#FFC107' }}></div>
                        <span style={{ fontSize: '0.7rem', color: '#AAA', fontWeight: 'bold' }}>HEAT ALERT</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#FF3D00' }}></div>
                        <span style={{ fontSize: '0.7rem', color: '#AAA', fontWeight: 'bold' }}>CRITICAL</span>
                    </div>
                    <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.2)' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Activity size={16} color="#2979FF" />
                        <p style={{ fontSize: '0.75rem', color: '#2979FF', fontWeight: 'black', letterSpacing: '1px' }}>TACTICAL LINK: STABLE</p>
                    </div>
                </div>
                
                {/* 12. TACTICAL FEEDBACK BANNER */}
                {tacticalAlert && (
                    <div style={{ 
                        position: 'absolute', top: '24px', left: '50%', transform: 'translateX(-50%)',
                        background: '#FF3D00', color: '#fff', padding: '10px 30px', 
                        borderRadius: '10px', fontSize: '0.8rem', fontWeight: 'bold',
                        zIndex: 100, boxShadow: '0 0 30px rgba(255, 61, 0, 0.5)',
                        display: 'flex', alignItems: 'center', gap: '10px',
                        animation: 'slide-down 0.3s ease-out'
                    }}>
                        <ShieldAlert size={18} />
                        {tacticalAlert}
                    </div>
                )}
                
                {/* CSS ANIMATIONS FOR SENTRY VIEW */}
                <style>{`
                    @keyframes slide-down {
                        from { transform: translate(-50%, -100%); opacity: 0; }
                        to { transform: translate(-50%, 0); opacity: 1; }
                    }
                    @keyframes scanVertical {
                        0% { top: 0; }
                        50% { top: 100%; }
                        100% { top: 0; }
                    }
                    @keyframes pulse {
                        0% { opacity: 0.1; }
                        50% { opacity: 0.4; }
                        100% { opacity: 0.1; }
                    }
                    @keyframes pulse-red {
                        0% { box-shadow: 0 0 0px #FF3D00; }
                        50% { box-shadow: 0 0 20px #FF3D00; }
                        100% { box-shadow: 0 0 0px #FF3D00; }
                    }
                    @keyframes bounce {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-5px); }
                    }
                    @keyframes fade-in-out {
                        0%, 100% { opacity: 0.3; }
                        50% { opacity: 1; }
                    }
                    .cctv-node:hover {
                        transform: scale(1.2);
                        background: #2979FF !important;
                    }
                    .cctv-node:hover svg {
                        color: #fff !important;
                    }
                `}</style>
            </div>
        );
    };
    const renderIncidentCommand = () => renderUnderConstruction("Incident Command", <History />, "#FF3D00");
    const renderShiftRosterPage = () => {
        // 1. Top Metrics Bar calculations
        const activeStaff = stats.shiftRoster?.filter(s => s.status === 'Clocked In' && isShiftActive(s.shift)) || [];
        const valetsActive = activeStaff.filter(s => s.role === 'Valet').length;
        const securityActive = activeStaff.filter(s => s.role === 'Security').length;
        const serviceActive = activeStaff.filter(s => s.role === 'Service Hub' || s.role === 'Maintenance' || s.role === 'Cleaning').length;
    
        const valetsTotal = 15;
        const securityTotal = 4;
        const serviceTotal = 5;
    
        const onBreak = stats.shiftRoster?.filter(s => s.status === 'On Break' && isShiftActive(s.shift)).length || 0;
    
        const baseStaffList = shiftView === 'live' 
            ? stats.shiftRoster?.filter(s => isShiftActive(s.shift))
            : stats.shiftRoster?.filter(s => !isShiftActive(s.shift));

        const displayStaff = baseStaffList?.filter(s => 
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (400 + s.id).toString().includes(searchTerm)
        );
    
        return (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px', alignItems: 'start' }}>
                {/* LEFT COLUMN: ROSTER */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* 1. THE DEPLOYMENT OVERVIEW BAR */}
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                            <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold' }}>STAFFING HEALTH</div>
                            <div style={{ display: 'flex', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Activity size={16} color={valetsActive >= 12 ? "#00E676" : "#FFC107"} />
                                    <span style={{ color: '#fff' }}>Valets: {valetsActive}/{valetsTotal} <span style={{ color: valetsActive >= 12 ? '#00E676' : '#FFC107', fontSize: '0.8rem' }}>({valetsActive >= 12 ? 'Optimal' : '⚠️ Low'})</span></span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <ShieldAlert size={16} color={securityActive >= securityTotal ? "#2979FF" : "#FF3D00"} />
                                    <span style={{ color: '#fff' }}>Security: {securityActive}/{securityTotal} <span style={{ color: securityActive >= securityTotal ? '#2979FF' : '#FF3D00', fontSize: '0.8rem' }}>({securityActive >= securityTotal ? 'Max' : '⚠️ Understaffed'})</span></span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Wrench size={16} color={serviceActive >= 3 ? "#FFC107" : "#FF3D00"} />
                                    <span style={{ color: '#fff' }}>Service: {serviceActive}/{serviceTotal} <span style={{ color: serviceActive >= 3 ? '#FFC107' : '#FF3D00', fontSize: '0.8rem' }}>({serviceActive >= 3 ? 'Ok' : '⚠️ Critical'})</span></span>
                                </div>
                            </div>
                        </div>
    
                        <div className="glass-card" style={{ padding: '20px', minWidth: '220px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                            <div style={{ color: '#888', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>SHIFT COUNTDOWN</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                <Clock4 size={20} color="#E91E63" /> 01h 45m
                            </div>
                        </div>
    
                        <div className="glass-card" style={{ padding: '20px', minWidth: '180px', background: 'rgba(255,193,7,0.05)', border: '1px solid rgba(255,193,7,0.2)', borderRadius: '16px' }}>
                            <div style={{ color: '#FFC107', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>ON BREAK</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                <Coffee size={20} color="#FFC107" /> {onBreak} Staff
                            </div>
                        </div>
                    </div>
    
                    {/* 2. LIVE ROSTER TABLE */}
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflow: 'hidden' }}>
                        
                        {/* TABLE HEADER & TOGGLE */}
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                                <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Users size={20} color="#2979FF" /> Master Deployment Roster
                                </h2>
                                
                                {/* NEW SEARCH BAR */}
                                <div style={{ position: 'relative' }}>
                                    <Users size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                                    <input 
                                        type="text" 
                                        placeholder="Search Employee ID, Name, or Role..." 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        style={{ 
                                            background: 'rgba(255,255,255,0.03)', 
                                            border: '1px solid rgba(255,255,255,0.1)', 
                                            borderRadius: '10px', 
                                            padding: '8px 12px 8px 36px', 
                                            color: '#fff', 
                                            fontSize: '0.85rem', 
                                            width: '320px',
                                            outline: 'none',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onFocus={(e) => e.target.style.border = '1px solid rgba(41, 121, 255, 0.5)'}
                                        onBlur={(e) => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
                                    />
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                                <button 
                                    onClick={() => setShiftView('live')}
                                    style={{ padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', color: shiftView === 'live' ? '#fff' : '#888', background: shiftView === 'live' ? '#2979FF' : 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
                                    className="tab-btn"
                                >Live Shift</button>
                                <button 
                                    onClick={() => setShiftView('next')}
                                    style={{ padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', color: shiftView === 'next' ? '#fff' : '#888', background: shiftView === 'next' ? 'rgba(255,255,255,0.2)' : 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
                                    className="tab-btn"
                                >Upcoming Handover</button>
                            </div>
                        </div>
    
                        {/* TABLE UI */}
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#888', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                                        <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>ID & Identity</th>
                                        <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Role & Zone</th>
                                        <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Clock-in & Fatigue</th>
                                        <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Status</th>
                                        <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayStaff?.slice(0, 15).map(staff => {
                                        const isFatigued = staff.fatigueLevel >= 8 && staff.status === 'Clocked In';
                                        const roleColor = staff.role === 'Valet' ? '#00E676' : staff.role === 'Security' ? '#2979FF' : '#FFC107';
    
                                        return (
                                            <tr key={staff.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s', ':hover': { background: 'rgba(255,255,255,0.02)' } }}>
                                                <td style={{ padding: '16px 24px' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `rgba(${roleColor === '#00E676'?'0,230,118':roleColor==='#2979FF'?'41,121,255':'255,193,7'}, 0.1)`, color: roleColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem', border: `1px solid rgba(${roleColor === '#00E676'?'0,230,118':roleColor==='#2979FF'?'41,121,255':'255,193,7'}, 0.2)` }}>
                                                            {staff.avatar}
                                                        </div>
                                                        <div>
                                                            <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>{staff.name}</div>
                                                            <div style={{ color: '#888', fontSize: '0.8rem' }}>EMP-{400 + staff.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style={{ padding: '16px 24px' }}>
                                                    <div style={{ color: roleColor, fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '4px' }}>{staff.role}</div>
                                                    <div style={{ color: '#aaa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <Map size={14} /> {staff.zone || 'Unassigned'}
                                                    </div>
                                                </td>
                                                <td style={{ padding: '16px 24px' }}>
                                                    {staff.status === 'Offline' ? (
                                                        <div style={{ color: '#555', fontStyle: 'italic', fontSize: '0.9rem' }}>Not clocked in</div>
                                                    ) : (
                                                        <div>
                                                            <div style={{ color: '#ddd', fontSize: '0.9rem', marginBottom: '4px' }}>{staff.clockInTime}</div>
                                                            <div style={{ 
                                                                color: isFatigued ? '#FF9100' : '#888', 
                                                                fontSize: '0.8rem',
                                                                display: 'flex', alignItems: 'center', gap: '6px',
                                                                animation: isFatigued ? 'pulse-fatigue 2s infinite' : 'none',
                                                                fontWeight: isFatigued ? 'bold' : 'normal'
                                                            }}>
                                                                <Clock size={12} /> (Running: {staff.fatigueLevel}h) 
                                                                {isFatigued && <span style={{ color: '#FF3D00' }}>⚠️</span>}
                                                            </div>
                                                        </div>
                                                    )}
                                                </td>
                                                <td style={{ padding: '16px 24px' }}>
                                                    {staff.status === 'Clocked In' && <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(0,230,118,0.1)', color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676' }}></div> Active</span>}
                                                    {staff.status === 'On Break' && <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(255,193,7,0.1)', color: '#FFC107', fontSize: '0.8rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FFC107' }}></div> On Break</span>}
                                                    {staff.status === 'Offline' && <span style={{ padding: '4px 10px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', color: '#888', fontSize: '0.8rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', border: '1px solid #888' }}></div> Off-Duty</span>}
                                                </td>
                                                <td style={{ padding: '16px 24px', position: 'relative' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                        <button 
                                                            onClick={() => setReassignModal(reassignModal === staff.id ? null : staff.id)}
                                                            className="reassign-btn"
                                                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '6px' }}
                                                        >
                                                            <Navigation size={14} /> Reassign <ChevronUp size={10} style={{ transform: 'rotate(180deg)' }} />
                                                        </button>
                                                        <button style={{ background: 'transparent', border: 'none', color: '#2979FF', cursor: 'pointer', padding: '6px', borderRadius: '50%', transition: 'background 0.2s ease' }} title="Direct Ping">
                                                            <MessageSquare size={18} />
                                                        </button>
                                                    </div>
    
                                                    {/* Reassign Modal */}
                                                    {reassignModal === staff.id && (
                                                        <div style={{ position: 'absolute', top: '100%', right: '24px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '12px', zIndex: 50, width: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.8)' }}>
                                                            <div style={{ color: '#888', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '10px' }}>NEW ASSIGNMENT</div>
                                                            {['Level B1', 'Level B2', 'Level B3', 'VIP Drop-off'].map(zone => (
                                                                <button 
                                                                    key={zone}
                                                                    onClick={() => {
                                                                        setReassignModal(null);
                                                                    }}
                                                                    style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left', padding: '8px 12px', color: '#ccc', borderRadius: '6px', cursor: 'pointer', transition: 'background 0.2s', fontSize: '0.85rem' }}
                                                                    onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                                                    onMouseOut={(e) => e.target.style.background = 'transparent'}
                                                                >
                                                                    Move to {zone}
                                                                </button>
                                                            ))}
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
                </div>
    
                {/* RIGHT COLUMN: EXCEPTIONS & APPROVALS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="glass-card" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflow: 'hidden' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <AlertTriangle size={18} color="#FF9100" /> Exceptions & Approvals
                            </h3>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', padding: '10px' }}>
                            {stats.shiftExceptions?.map(exc => (
                                <div key={exc.id} style={{ padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                {exc.type === 'call-out' && <span style={{ background: 'rgba(255,61,0,0.1)', color: '#FF3D00', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Call-out</span>}
                                                {exc.type === 'break' && <span style={{ background: 'rgba(255,193,7,0.1)', color: '#FFC107', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Break</span>}
                                                {exc.type === 'overtime' && <span style={{ background: 'rgba(41,121,255,0.1)', color: '#2979FF', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Overtime</span>}
                                                <span style={{ color: '#888', fontSize: '0.75rem' }}>{exc.time}</span>
                                            </div>
                                            <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>{exc.staff}</div>
                                            <div style={{ color: '#aaa', fontSize: '0.8rem' }}>{exc.role} • {exc.reason}</div>
                                        </div>
                                    </div>
                                    
                                    <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                                        {exc.type === 'call-out' && (
                                            <button style={{ flex: 1, background: '#FF3D00', border: 'none', color: '#fff', padding: '8px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                <UserPlus size={14} /> Request Cover
                                            </button>
                                        )}
                                        {exc.type === 'break' && (
                                            <>
                                                <button style={{ flex: 1, background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', color: '#00E676', padding: '8px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                    <CheckCircle size={14} /> Approve
                                                </button>
                                                <button style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#ccc', padding: '8px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                    <Clock4 size={14} /> Delay 10m
                                                </button>
                                            </>
                                        )}
                                        {exc.type === 'overtime' && (
                                            <>
                                                <button style={{ flex: 1, background: 'rgba(41,121,255,0.1)', border: '1px solid rgba(41,121,255,0.2)', color: '#2979FF', padding: '8px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                    <CheckCircle size={14} /> Approve +{exc.requestedHrs}h
                                                </button>
                                                <button style={{ background: 'transparent', border: 'none', color: '#ff3d00', cursor: 'pointer', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <XCircle size={18} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
    
                <style>{`
                    @keyframes pulse-fatigue {
                        0% { opacity: 1; }
                        50% { opacity: 0.4; }
                        100% { opacity: 1; }
                    }
                    .reassign-btn:hover {
                        background: rgba(255,255,255,0.1) !important;
                        border-color: rgba(255,255,255,0.2) !important;
                    }
                    .tab-btn:hover:not([style*="background: rgb(41, 121, 255)"]):not([style*="background: rgba(255, 255, 255, 0.2)"]) {
                        background: rgba(255,255,255,0.1) !important;
                    }
                `}</style>
            </div>
        );
    };
    const renderInventoryOrders = () => renderUnderConstruction("Inventory & Supply Chain", <Briefcase />, "#FFC107");
    const renderSafetyCompliance = () => renderUnderConstruction("Safety & Compliance", <ShieldAlert />, "#E91E63");
    const renderBroadcastCenter = () => renderUnderConstruction("Broadcast Center", <Megaphone />, "#E91E63");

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
