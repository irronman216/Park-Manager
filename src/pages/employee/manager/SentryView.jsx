import React, { useState, useEffect } from 'react';
import { 
    Activity, Users, Map as MapIcon, 
    Thermometer, AlertTriangle, Shield, 
    Clock, Search, Filter, Plus, Minus, 
    Maximize2, Navigation2, CheckCircle, 
    MessageSquare, Zap, Radio, UserPlus,
    ChevronRight, Info, AlertCircle, X,
    Car, Flame, Box, Trash2, ArrowRight
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const activeStaffCount = (roster) => roster?.filter(s => s.status !== 'Offline').length || 0;

const SentryView = () => {
    const { data: stats, actions } = useAdmin();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [layers, setLayers] = useState({ staff: true, incidents: true, thermal: false });
    const [zoom, setZoom] = useState(1);
    const [selectedZone, setSelectedZone] = useState(null);
    const [activeFilter, setActiveFilter] = useState('Show All');

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const zones = [
        { id: 'VIP', name: 'VIP Drop-off', icon: <Car size={18} />, status: 'Normal', staff: 4, temp: 31.5, pos: { x: 30, y: 30, w: 200, h: 120 } },
        { id: 'GA', name: 'Entry Gate A', icon: <Navigation2 size={18} />, status: 'Normal', staff: 2, temp: 29.8, pos: { x: 250, y: 30, w: 150, h: 90 } },
        { id: 'EV', name: 'EV Bay', icon: <Zap size={18} />, status: 'Normal', staff: 3, temp: 36.5, pos: { x: 420, y: 30, w: 150, h: 140 } },
        { id: 'PB', name: 'Parking B1', icon: <MapIcon size={18} />, status: 'Alert', staff: 6, temp: 34.2, pos: { x: 30, y: 190, w: 350, h: 180 } },
        { id: 'LL', name: 'Lift Lobby', icon: <Box size={18} />, status: 'Critical', staff: 2, temp: 32.1, pos: { x: 400, y: 210, w: 170, h: 160 } },
    ];

    const liveFeed = [
        { time: '18:14', zone: 'VIP Zone', type: 'INCIDENT', msg: 'Unauthorized access attempt', color: '#FF3D00' },
        { time: '18:12', zone: 'Gate A', type: 'CHECK-IN', msg: 'Vikram Singh reported in', color: '#00E676' },
        { time: '18:09', zone: 'EV Bay B3', type: 'ALERT', msg: 'Thermal exceeded 35°C', color: '#FFC107' },
        { time: '18:05', zone: 'Parking B1', type: 'MOVE', msg: 'Anita Roy reassigned', color: '#2979FF' },
        { time: '17:58', zone: 'Lift Lobby', type: 'BREAK', msg: 'Suresh Das on break', color: '#555' },
    ];

    const getStatusColor = (status) => {
        if (status === 'Critical') return '#FF3D00';
        if (status === 'Alert') return '#FFC107';
        return '#00E676';
    };

    const mapBtnStyle = {
        width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', 
        display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)',
        transition: 'all 0.2s'
    };

    const reassignInputStyle = {
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', 
        borderRadius: '10px', padding: '10px', color: '#fff', fontSize: '0.8rem', outline: 'none',
        width: '100%', marginTop: '6px'
    };

    return (
        <div style={{ 
            display: 'flex', flexDirection: 'column', height: 'calc(100vh - 80px)', 
            background: '#0a0a0a', color: '#fff', fontFamily: 'Inter, sans-serif',
            padding: '10px'
        }}>
            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '900', letterSpacing: '-0.8px', marginBottom: '4px' }}>Zone Map & Live Operations</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ color: '#444', fontSize: '0.9rem', fontWeight: '600' }}>{activeStaffCount(stats.shiftRoster)} Active staff on floor</span>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#222' }}></div>
                        <span style={{ color: '#444', fontSize: '0.9rem' }}>Last updated {currentTime.toLocaleTimeString()}</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    {['Staff', 'Incidents', 'Thermal'].map(layer => {
                        const isActive = layers[layer.toLowerCase()];
                        return (
                            <button 
                                key={layer}
                                onClick={() => setLayers(prev => ({ ...prev, [layer.toLowerCase()]: !prev[layer.toLowerCase()] }))}
                                style={{ 
                                    padding: '8px 16px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer',
                                    background: isActive ? '#E91E63' : 'rgba(255,255,255,0.02)',
                                    color: isActive ? '#fff' : '#333', 
                                    border: `1px solid ${isActive ? '#E91E63' : 'rgba(255,255,255,0.05)'}`, 
                                    transition: 'all 0.2s',
                                    display: 'flex', alignItems: 'center', gap: '6px'
                                }}
                            >
                                {layer === 'Staff' && <Users size={14} />}
                                {layer === 'Incidents' && <AlertTriangle size={14} />}
                                {layer === 'Thermal' && <Thermometer size={14} />}
                                {layer} Layer
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* MAIN 3-COLUMN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 280px', gap: '32px', flex: 1, overflow: 'hidden' }}>
                
                {/* LEFT: ZONE DIRECTORY */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto', paddingRight: '4px' }} className="custom-scroll">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <h2 style={{ fontSize: '0.7rem', fontWeight: '900', color: '#222', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Zone Directory</h2>
                        
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                            {['Show All', 'Understaffed', 'Incidents', 'On Break'].map(f => (
                                <button key={f} onClick={() => setActiveFilter(f)} style={{ 
                                    padding: '6px 14px', borderRadius: '30px', fontSize: '0.65rem', fontWeight: 'bold', border: 'none', cursor: 'pointer',
                                    background: activeFilter === f ? '#fff' : 'rgba(255,255,255,0.03)',
                                    color: activeFilter === f ? '#000' : '#444',
                                    transition: 'all 0.2s'
                                }}>{f}</button>
                            ))}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {zones.map(zone => {
                                const isCritical = zone.status === 'Critical';
                                return (
                                    <div 
                                        key={zone.id} 
                                        onClick={() => setSelectedZone(zone.id)}
                                        style={{ 
                                            padding: '14px', 
                                            background: isCritical ? 'rgba(255, 61, 0, 0.03)' : (selectedZone === zone.id ? 'rgba(233, 30, 99, 0.08)' : 'rgba(255,255,255,0.01)'), 
                                            borderRadius: '16px', 
                                            border: `1px solid ${isCritical ? '#FF3D00' : (selectedZone === zone.id ? '#E91E63' : 'rgba(255,255,255,0.03)')}`,
                                            cursor: 'pointer', transition: 'all 0.2s',
                                            position: 'relative'
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ color: getStatusColor(zone.status) }}>{zone.icon}</div>
                                                <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>{zone.name}</span>
                                            </div>
                                            <span style={{ fontSize: '0.6rem', color: getStatusColor(zone.status), fontWeight: '900' }}>●</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '0.75rem', color: '#444' }}>{zone.staff} Staff</span>
                                            <span style={{ fontSize: '0.75rem', color: isCritical ? '#FF3D00' : '#333', fontWeight: 'bold' }}>{zone.status}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div style={{ marginTop: 'auto', padding: '20px', background: 'rgba(255,255,255,0.01)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.03)' }}>
                        <h3 style={{ fontSize: '0.65rem', fontWeight: '900', color: '#222', marginBottom: '12px', textTransform: 'uppercase' }}>Shift Coverage</h3>
                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.03)', borderRadius: '3px', overflow: 'hidden', marginBottom: '10px' }}>
                            <div style={{ width: '60%', height: '100%', background: '#FFC107' }}></div>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: '#333' }}><span style={{ color: '#FFC107', fontWeight: 'bold' }}>3 / 5</span> Zones Active</p>
                    </div>
                </div>

                {/* CENTER: THE MAP */}
                <div style={{ background: '#050608', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.03)', position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)' }}>
                    {/* NAVY GRID TEXTURE */}
                    <div style={{ 
                        position: 'absolute', inset: 0, 
                        backgroundImage: 'radial-gradient(rgba(41, 121, 255, 0.03) 1px, transparent 1px)', 
                        backgroundSize: '40px 40px', pointerEvents: 'none' 
                    }}></div>

                    {/* SVG MAP */}
                    <div style={{ 
                        width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transform: `scale(${zoom})`, transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}>
                        <svg width="600" height="400" viewBox="0 0 600 400">
                            {/* Facility Outlines */}
                            <path d="M30 160 L570 160 M30 180 L570 180 M380 180 L380 380" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="60" strokeLinecap="round" />

                            {/* Zones */}
                            {zones.map(zone => (
                                <g key={zone.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedZone(zone.id)}>
                                    <rect 
                                        x={zone.pos.x} y={zone.pos.y} width={zone.pos.w} height={zone.pos.h} 
                                        fill={selectedZone === zone.id ? `${getStatusColor(zone.status)}10` : 'rgba(255,255,255,0.015)'}
                                        stroke={selectedZone === zone.id ? getStatusColor(zone.status) : 'rgba(255,255,255,0.05)'}
                                        strokeWidth={selectedZone === zone.id ? '2.5' : '1.5'}
                                        rx="16"
                                        style={{ transition: 'all 0.4s' }}
                                    />
                                    {zone.status === 'Critical' && (
                                        <rect 
                                            x={zone.pos.x} y={zone.pos.y} width={zone.pos.w} height={zone.pos.h} 
                                            fill="none" stroke="#FF3D00" strokeWidth="2" rx="16"
                                            className="pulse-rect"
                                        />
                                    )}
                                    <text x={zone.pos.x + 16} y={zone.pos.y + 28} fill="rgba(255,255,255,0.1)" fontSize="18" fontWeight="900" style={{ pointerEvents: 'none' }}>{zone.id}</text>
                                    
                                    {/* Thermal */}
                                    {layers.thermal && (
                                        <rect 
                                            x={zone.pos.x} y={zone.pos.y} width={zone.pos.w} height={zone.pos.h} 
                                            fill={`rgba(255, 61, 0, ${Math.max(0, (zone.temp - 30) / 20)})`}
                                            rx="16" style={{ pointerEvents: 'none' }}
                                        />
                                    )}

                                    {/* Staff Pins */}
                                    {layers.staff && Array.from({ length: zone.staff }).map((_, i) => (
                                        <circle 
                                            key={i}
                                            cx={zone.pos.x + 30 + (i * 24)} 
                                            cy={zone.pos.y + zone.pos.h - 30} 
                                            r="6" 
                                            fill="#fff" 
                                            stroke="#E91E63" 
                                            strokeWidth="2.5"
                                        />
                                    ))}
                                </g>
                            ))}

                            {/* Incident Severity Markers */}
                            {layers.incidents && zones.filter(z => z.status !== 'Normal').map(zone => {
                                const isCritical = zone.status === 'Critical';
                                const size = isCritical ? 28 : 20;
                                const color = isCritical ? '#FF3D00' : '#FFC107';
                                return (
                                    <g key={`inc-${zone.id}`} transform={`translate(${zone.pos.x + zone.pos.w - size - 15}, ${zone.pos.y + 15})`}>
                                        <path d={`M${size/2} 0 L0 ${size} h${size} z`} fill={color} />
                                        <text x={size/2} y={size-5} textAnchor="middle" fill="#000" fontSize="12" fontWeight="900">!</text>
                                    </g>
                                );
                            })}

                            {/* LEGEND */}
                            <g transform="translate(30, 375)">
                                <circle cx="10" cy="10" r="5" fill="#fff" stroke="#E91E63" strokeWidth="2.5" />
                                <text x="22" y="14" fill="#333" fontSize="10" fontWeight="900" letterSpacing="1px">STAFF</text>
                                <circle cx="85" cy="10" r="5" fill="#FF3D00" />
                                <text x="97" y="14" fill="#333" fontSize="10" fontWeight="900" letterSpacing="1px">CRITICAL</text>
                                <circle cx="170" cy="10" r="5" fill="#FFC107" />
                                <text x="182" y="14" fill="#333" fontSize="10" fontWeight="900" letterSpacing="1px">ALERT</text>
                            </g>
                        </svg>
                    </div>

                    {/* CONTROLS */}
                    <div style={{ position: 'absolute', bottom: '24px', right: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button onClick={() => setZoom(z => Math.min(2, z + 0.2))} style={mapBtnStyle}><Plus size={16} /></button>
                        <button onClick={() => setZoom(z => Math.max(0.5, z - 0.2))} style={mapBtnStyle}><Minus size={16} /></button>
                        <button onClick={() => { setZoom(1); setSelectedZone(null); }} style={mapBtnStyle}><Maximize2 size={16} /></button>
                    </div>
                </div>

                {/* RIGHT: LIVE ACTIVITY FEED */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', overflow: 'hidden' }}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h2 style={{ fontSize: '0.7rem', fontWeight: '900', color: '#222', textTransform: 'uppercase', letterSpacing: '2px' }}>Live Activity</h2>
                            <button style={{ background: 'none', border: 'none', color: '#444', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Trash2 size={12} /> Clear
                            </button>
                        </div>
                        
                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }} className="custom-scroll">
                            {liveFeed.map((event, idx) => (
                                <div key={idx} style={{ 
                                    display: 'flex', gap: '12px', padding: '12px 0', 
                                    borderBottom: '1px solid rgba(255,255,255,0.02)' 
                                }}>
                                    <div style={{ minWidth: '40px', fontSize: '0.6rem', color: '#333', fontWeight: 'bold', paddingTop: '2px' }}>{event.time}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '2px' }}>
                                            <span style={{ fontSize: '0.5rem', fontWeight: '900', color: event.color, background: `${event.color}08`, padding: '1px 6px', borderRadius: '4px' }}>{event.type}</span>
                                            <span style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold' }}>{event.zone}</span>
                                        </div>
                                        <p style={{ fontSize: '0.75rem', color: '#555', lineHeight: '1.4' }}>{event.msg}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ background: 'rgba(233, 30, 99, 0.02)', border: '1px solid rgba(233, 30, 99, 0.08)', borderRadius: '24px', padding: '20px' }}>
                        <h3 style={{ fontSize: '0.8rem', fontWeight: '900', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#E91E63', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            <UserPlus size={14} /> Quick Reassign
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div>
                                <label style={{ fontSize: '0.6rem', fontWeight: '900', color: '#333', textTransform: 'uppercase' }}>Staff Member</label>
                                <select style={reassignInputStyle}>
                                    <option>Search staff...</option>
                                    {stats.shiftRoster?.map(s => <option key={s.id}>{s.name} ({s.zone})</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.6rem', fontWeight: '900', color: '#333', textTransform: 'uppercase' }}>Target Zone</label>
                                <select style={reassignInputStyle}>
                                    <option>Select target...</option>
                                    {zones.map(z => <option key={z.id}>{z.name}</option>)}
                                </select>
                            </div>
                            <button style={{ 
                                width: '100%', padding: '10px', background: '#E91E63', color: '#fff', 
                                border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '0.8rem', 
                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                marginTop: '4px'
                            }}>
                                Reassign <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM BAR */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '32px', padding: '16px 0', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
                {zones.map(zone => (
                    <div key={zone.id} style={{ 
                        flex: 1, padding: '12px 16px', background: `${getStatusColor(zone.status)}05`, borderRadius: '12px', 
                        border: `1px solid ${getStatusColor(zone.status)}08`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: '900', color: getStatusColor(zone.status) }}>{zone.id}</span>
                            <span style={{ fontSize: '0.75rem', color: '#333', fontWeight: 'bold' }}>{zone.staff} STAFF</span>
                        </div>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: getStatusColor(zone.status) }}></div>
                    </div>
                ))}
            </div>

            <style>{`
                @keyframes pulse { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.5; } }
                .pulse-rect { animation: pulse 2s infinite ease-in-out; }
                .custom-scroll::-webkit-scrollbar { width: 3px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.03); border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default SentryView;
