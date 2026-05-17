import React, { useState, useEffect } from 'react';
import { 
    Activity, Users, Map as MapIcon, 
    Thermometer, AlertTriangle, Shield, 
    Clock, Search, Filter, Plus, Minus, 
    Maximize2, Navigation2, CheckCircle, 
    MessageSquare, Zap, Radio, UserPlus,
    ChevronRight, Info, AlertCircle, X,
    Car, Flame, Box, Trash2, ArrowRight, Layers
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const FLOOR_DATA = {
    'F1': {
        name: 'Ground Floor',
        zones: [
            { id: 'VIP', name: 'VIP Drop-off', icon: <Car size={24} />, status: 'Normal', staff: 4, temp: 31.5, pos: { x: 50, y: 50, w: 350, h: 250 } },
            { id: 'GA', name: 'Entry Gate A', icon: <Navigation2 size={24} />, status: 'Normal', staff: 2, temp: 29.8, pos: { x: 450, y: 50, w: 300, h: 250 } },
            { id: 'EV', name: 'EV Bay', icon: <Zap size={24} />, status: 'Normal', staff: 3, temp: 36.5, pos: { x: 50, y: 350, w: 350, h: 200 } },
            { id: 'MAIN', name: 'Main Hub', icon: <Box size={24} />, status: 'Normal', staff: 5, temp: 28.5, pos: { x: 450, y: 350, w: 300, h: 200 } },
        ],
        walls: [
            { x: 20, y: 20, w: 760, h: 20 }, 
            { x: 20, y: 20, w: 20, h: 560 },
            { x: 760, y: 20, w: 20, h: 560 },
            { x: 20, y: 560, w: 760, h: 20 },
        ]
    },
    'B1': {
        name: 'Basement Parking',
        zones: [
            { id: 'PB', name: 'Parking B1', icon: <MapIcon size={24} />, status: 'Alert', staff: 6, temp: 34.2, pos: { x: 50, y: 50, w: 450, h: 250 } },
            { id: 'SEC', name: 'Security Post', icon: <Shield size={24} />, status: 'Normal', staff: 3, temp: 26.5, pos: { x: 50, y: 350, w: 450, h: 200 } },
            { id: 'LL', name: 'Lift Lobby', icon: <Box size={24} />, status: 'Critical', staff: 2, temp: 32.1, pos: { x: 550, y: 50, w: 200, h: 500 } },
        ],
        walls: [
            { x: 20, y: 20, w: 760, h: 20 }, 
            { x: 20, y: 20, w: 20, h: 560 },
            { x: 760, y: 20, w: 20, h: 560 },
            { x: 20, y: 560, w: 760, h: 20 },
        ]
    }
};

const activeStaffCount = (roster) => roster?.filter(s => s.status !== 'Offline').length || 0;

const SentryView = () => {
    const { data: stats, actions } = useAdmin();
    const [activeFloor, setActiveFloor] = useState('F1');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [layers, setLayers] = useState({ staff: true, incidents: true, thermal: false });
    const [zoom, setZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [selectedZone, setSelectedZone] = useState(null);
    const [activeFilter, setActiveFilter] = useState('Show All');
    const [reassignForm, setReassignForm] = useState({ staff: '', zone: '' });

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const currentFloor = FLOOR_DATA[activeFloor];

    const [feed, setFeed] = useState([
        { time: '18:14', floor: 'B1', zone: 'Lift Lobby', type: 'INCIDENT', msg: 'Unauthorized access attempt detected', color: '#FF3D00' },
        { time: '18:12', floor: 'F1', zone: 'Gate A', type: 'CHECK-IN', msg: 'Vikram Singh reported in at post', color: '#00E676' },
        { time: '18:09', floor: 'F1', zone: 'EV Bay', type: 'ALERT', msg: 'Thermal exceeded 35°C threshold', color: '#FFC107' },
        { time: '18:05', floor: 'B1', zone: 'Parking B1', type: 'MOVE', msg: 'Anita Roy reassigned to cover break', color: '#2979FF' },
        { time: '17:58', floor: 'F1', zone: 'VIP Drop-off', type: 'INFO', msg: 'VIP Convoy expected in 10 minutes', color: '#2979FF' },
        { time: '17:45', floor: 'F1', zone: 'Main Hub', type: 'ALERT', msg: 'High foot traffic detected', color: '#FFC107' },
    ]);

    const getFilteredZones = () => {
        return currentFloor.zones.filter(zone => {
            if (activeFilter === 'Show All') return true;
            if (activeFilter === 'Understaffed') return zone.status === 'Alert' || zone.staff < 3;
            if (activeFilter === 'Incidents') return zone.status === 'Critical' || zone.status === 'Alert';
            if (activeFilter === 'On Break') return false; 
            return true;
        });
    };
    const filteredZones = getFilteredZones();

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    };
    const handleMouseMove = (e) => {
        if (!isDragging) return;
        setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    };
    const handleMouseUp = () => setIsDragging(false);

    const handleResetView = () => {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setSelectedZone(null);
    };

    const handleReassign = () => {
        if (!reassignForm.staff || !reassignForm.zone) return;
        alert(`Successfully reassigned ${reassignForm.staff} to ${reassignForm.zone}.`);
        setReassignForm({ staff: '', zone: '' });
    };

    const getStatusColor = (status) => {
        if (status === 'Critical') return '#FF3D00';
        if (status === 'Alert') return '#FFC107';
        return '#00E676';
    };

    const getStatusFill = (status) => {
        if (status === 'Critical') return 'rgba(255, 61, 0, 0.2)';
        if (status === 'Alert') return 'rgba(255, 193, 7, 0.2)';
        return 'rgba(0, 230, 118, 0.05)';
    };

    return (
        <div style={{ 
            display: 'flex', flexDirection: 'column', height: '100%', 
            background: '#0a0a0a', color: '#fff', fontFamily: 'Inter, sans-serif',
            overflow: 'hidden'
        }}>
            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexShrink: 0 }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>Zone Map & Live Operations</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
                        <span style={{ color: '#888', fontSize: '0.85rem' }}>{activeStaffCount(stats.shiftRoster)} Active staff</span>
                        <div style={{ width: '1px', height: '12px', background: '#333' }}></div>
                        <span style={{ color: '#E91E63', fontWeight: 'bold', fontSize: '0.85rem' }}>Floor {activeFloor}</span>
                        <div style={{ width: '1px', height: '12px', background: '#333' }}></div>
                        <span style={{ color: '#888', fontSize: '0.85rem' }}>{currentTime.toLocaleTimeString()}</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    {['Staff', 'Incidents', 'Thermal'].map(layer => {
                        const isActive = layers[layer.toLowerCase()];
                        return (
                            <button 
                                key={layer}
                                onClick={() => setLayers(prev => ({ ...prev, [layer.toLowerCase()]: !prev[layer.toLowerCase()] }))}
                                style={{ 
                                    padding: '8px 16px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer',
                                    background: isActive ? '#E91E63' : 'rgba(255,255,255,0.02)',
                                    color: isActive ? '#fff' : '#666', 
                                    border: `1px solid ${isActive ? '#E91E63' : 'rgba(255,255,255,0.05)'}`, 
                                    transition: 'all 0.2s',
                                    display: 'flex', alignItems: 'center', gap: '8px'
                                }}
                            >
                                {layer === 'Staff' && <Users size={16} />}
                                {layer === 'Incidents' && <AlertTriangle size={16} />}
                                {layer === 'Thermal' && <Thermometer size={16} />}
                                {layer}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 280px', gap: '20px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT: ZONE DIRECTORY */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px', position: 'relative', minHeight: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                        <h2 style={{ fontSize: '0.75rem', fontWeight: '900', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' }}>Floor Directory</h2>
                        <span style={{ fontSize: '0.65rem', color: '#888' }}>{currentFloor.zones.length} Zones</span>
                    </div>
                    
                    {/* Filter Chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', flexShrink: 0 }}>
                        {['Show All', 'Understaffed', 'Incidents', 'On Break'].map(f => (
                            <button key={f} onClick={() => setActiveFilter(f)} style={{ 
                                padding: '6px 10px', borderRadius: '20px', fontSize: '0.6rem', fontWeight: 'bold', border: 'none', cursor: 'pointer',
                                background: activeFilter === f ? '#fff' : 'rgba(255,255,255,0.05)',
                                color: activeFilter === f ? '#000' : '#888',
                                transition: 'all 0.2s'
                            }}>{f}</button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, overflowY: 'auto', paddingBottom: '20px' }} className="custom-scroll">
                        {filteredZones.map(zone => {
                            const statusColor = getStatusColor(zone.status);
                            return (
                                <div 
                                    key={zone.id} 
                                    onClick={() => setSelectedZone(zone.id)}
                                    style={{ 
                                        padding: '16px', 
                                        background: selectedZone === zone.id ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.02)', 
                                        borderRadius: '16px', 
                                        border: `1px solid rgba(255,255,255,0.05)`,
                                        borderLeft: `4px solid ${statusColor}`,
                                        cursor: 'pointer', transition: 'all 0.2s',
                                        minHeight: '80px', flexShrink: 0
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ color: statusColor }}>{zone.icon}</div>
                                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{zone.name}</span>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.75rem', color: '#888' }}>{zone.staff} Staff</span>
                                        <span style={{ fontSize: '0.65rem', color: statusColor, fontWeight: '900', textTransform: 'uppercase' }}>{zone.status}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    {/* Scroll fade hint */}
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30px', background: 'linear-gradient(to top, #0a0a0a, transparent)', pointerEvents: 'none' }}></div>
                </div>

                {/* CENTER: THE MAP HERO */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, background: '#050608', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
                    
                    {/* Floor Switcher */}
                    <div style={{ 
                        position: 'absolute', left: '16px', top: '16px', 
                        display: 'flex', flexDirection: 'column', gap: '4px', 
                        padding: '6px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', 
                        borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', zIndex: 10 
                    }}>
                        {Object.keys(FLOOR_DATA).reverse().map(fId => (
                            <button 
                                key={fId} 
                                onClick={() => setActiveFloor(fId)}
                                style={{ 
                                    width: '44px', height: '44px', border: 'none', borderRadius: '8px',
                                    fontSize: '0.8rem', fontWeight: '900', cursor: 'pointer', transition: 'all 0.2s',
                                    background: activeFloor === fId ? '#E91E63' : 'transparent', 
                                    color: activeFloor === fId ? '#fff' : '#888',
                                }}
                            >
                                {fId}
                            </button>
                        ))}
                    </div>

                    {/* Navy Grid Texture */}
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(41, 121, 255, 0.04) 1px, transparent 1px)', backgroundSize: '30px 30px', pointerEvents: 'none' }}></div>
                    
                    {/* Map Canvas */}
                    <div 
                        style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: isDragging ? 'grabbing' : 'grab' }}
                        onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
                    >
                        <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" style={{ transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`, transition: isDragging ? 'none' : 'all 0.4s' }}>
                            {/* Walls */}
                            {currentFloor.walls.map((wall, i) => (
                                <rect key={i} x={wall.x} y={wall.y} width={wall.w} height={wall.h} fill="rgba(255,255,255,0.03)" rx="4" />
                            ))}

                            {/* Zones */}
                            {currentFloor.zones.map(zone => {
                                const statusColor = getStatusColor(zone.status);
                                const statusFill = getStatusFill(zone.status);
                                const isFilteredOut = activeFilter !== 'Show All' && !filteredZones.find(z => z.id === zone.id);
                                const opacity = isFilteredOut ? 0.15 : 1;
                                
                                return (
                                    <g key={zone.id} style={{ cursor: 'pointer', opacity, transition: 'all 0.3s' }} onClick={() => setSelectedZone(zone.id)}>
                                        <rect 
                                            x={zone.pos.x} y={zone.pos.y} width={zone.pos.w} height={zone.pos.h} 
                                            fill={statusFill}
                                            stroke={statusColor}
                                            strokeWidth={selectedZone === zone.id ? '4' : '1.5'}
                                            rx="12"
                                            style={{ transition: 'all 0.3s' }}
                                        />
                                        {zone.status === 'Critical' && (
                                            <rect 
                                                x={zone.pos.x} y={zone.pos.y} width={zone.pos.w} height={zone.pos.h} 
                                                fill="none" stroke="#FF3D00" strokeWidth="2" rx="12"
                                                className="pulse-rect"
                                            />
                                        )}
                                        
                                        {/* Large Labels Inside Zone */}
                                        <text x={zone.pos.x + 20} y={zone.pos.y + 40} fill="rgba(255,255,255,0.9)" fontSize="20" fontWeight="900" letterSpacing="1px" style={{ pointerEvents: 'none' }}>{zone.name}</text>
                                        <text x={zone.pos.x + 20} y={zone.pos.y + 60} fill="rgba(255,255,255,0.4)" fontSize="14" fontWeight="bold" style={{ pointerEvents: 'none' }}>{zone.id}</text>

                                        {/* Thermal */}
                                        {layers.thermal && (
                                            <rect 
                                                x={zone.pos.x} y={zone.pos.y} width={zone.pos.w} height={zone.pos.h} 
                                                fill={`rgba(255, 61, 0, ${Math.max(0, (zone.temp - 30) / 15)})`}
                                                rx="12" style={{ pointerEvents: 'none' }}
                                            />
                                        )}

                                        {/* Staff Pins with Role Colors */}
                                        {layers.staff && Array.from({ length: zone.staff }).map((_, i) => {
                                            const roleColor = i % 3 === 0 ? '#2979FF' : (i % 2 === 0 ? '#00E676' : '#E91E63'); 
                                            return (
                                                <circle 
                                                    key={i}
                                                    cx={zone.pos.x + 40 + (i * 30)} 
                                                    cy={zone.pos.y + zone.pos.h - 40} 
                                                    r="8" 
                                                    fill="#000" 
                                                    stroke={roleColor} 
                                                    strokeWidth="3"
                                                />
                                            );
                                        })}

                                        {/* Incidents */}
                                        {layers.incidents && zone.status !== 'Normal' && (
                                            <g transform={`translate(${zone.pos.x + zone.pos.w - 45}, ${zone.pos.y + 15})`}>
                                                <path d="M15 0 L0 25 h30 z" fill={statusColor} />
                                                <text x="15" y="20" textAnchor="middle" fill="#000" fontSize="14" fontWeight="bold">!</text>
                                            </g>
                                        )}
                                    </g>
                                );
                            })}

                            {/* LEGEND ON MAP */}
                            <g transform="translate(40, 560)">
                                <circle cx="10" cy="10" r="6" fill="#000" stroke="#E91E63" strokeWidth="2.5" />
                                <text x="25" y="14" fill="#888" fontSize="12" fontWeight="bold">VALET</text>
                                
                                <circle cx="90" cy="10" r="6" fill="#000" stroke="#2979FF" strokeWidth="2.5" />
                                <text x="105" y="14" fill="#888" fontSize="12" fontWeight="bold">SECURITY</text>
                                
                                <circle cx="180" cy="10" r="6" fill="#000" stroke="#00E676" strokeWidth="2.5" />
                                <text x="195" y="14" fill="#888" fontSize="12" fontWeight="bold">SERVICE</text>
                            </g>
                        </svg>
                    </div>

                    {/* Zoom Controls */}
                    <div style={{ position: 'absolute', bottom: '24px', right: '24px', display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 10 }}>
                        <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} style={mapBtnStyle}><Plus size={16} /></button>
                        <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} style={mapBtnStyle}><Minus size={16} /></button>
                        <button onClick={handleResetView} style={mapBtnStyle}><Maximize2 size={16} /></button>
                    </div>
                </div>

                {/* RIGHT: QUICK REASSIGN (Top) & GLOBAL ACTIVITY (Bottom) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', minHeight: 0 }}>
                    
                    {/* QUICK REASSIGN */}
                    <div style={{ flexShrink: 0, background: 'rgba(233, 30, 99, 0.03)', border: '1px solid rgba(233, 30, 99, 0.1)', borderRadius: '24px', padding: '24px' }}>
                        <h3 style={{ fontSize: '0.8rem', fontWeight: '900', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#E91E63', textTransform: 'uppercase' }}>
                            <UserPlus size={16} /> Quick Reassign
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div>
                                <label style={{ fontSize: '0.6rem', fontWeight: '900', color: '#888', textTransform: 'uppercase' }}>Staff Member</label>
                                <select style={reassignInputStyle} value={reassignForm.staff} onChange={e => setReassignForm(f => ({...f, staff: e.target.value}))}>
                                    <option value="">Select staff...</option>
                                    {stats.shiftRoster?.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.6rem', fontWeight: '900', color: '#888', textTransform: 'uppercase' }}>Target Zone</label>
                                <select style={reassignInputStyle} value={reassignForm.zone} onChange={e => setReassignForm(f => ({...f, zone: e.target.value}))}>
                                    <option value="">Select target...</option>
                                    {currentFloor.zones.map(z => <option key={z.id} value={z.name}>{z.name}</option>)}
                                </select>
                            </div>
                            <button 
                                onClick={handleReassign}
                                style={{ width: '100%', padding: '14px', background: '#E91E63', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer', marginTop: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                            >
                                Confirm Move <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>

                    {/* GLOBAL ACTIVITY (Horizontal Scroll in Vertical Container) */}
                    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexShrink: 0 }}>
                            <h2 style={{ fontSize: '0.75rem', fontWeight: '900', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Global Activity</h2>
                            <button onClick={() => setFeed([])} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
                                <Trash2 size={12} /> Clear
                            </button>
                        </div>
                        
                        {/* Horizontal scrolling container for feeds */}
                        <div style={{ display: 'flex', overflowX: 'auto', gap: '12px', paddingBottom: '12px', flex: 1, alignItems: 'flex-start' }} className="custom-scroll">
                            {feed.map((event, idx) => (
                                <div key={idx} style={{ 
                                    minWidth: '220px', maxWidth: '220px', display: 'flex', flexDirection: 'column', gap: '8px', 
                                    background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '16px', 
                                    border: '1px solid rgba(255,255,255,0.05)', flexShrink: 0
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                            <span style={{ fontSize: '0.55rem', fontWeight: '900', color: '#E91E63', background: 'rgba(233, 30, 99, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>{event.floor}</span>
                                            <span style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 'bold' }}>{event.zone}</span>
                                        </div>
                                    </div>
                                    <span style={{ fontSize: '0.65rem', color: '#666', fontWeight: 'bold' }}>{event.time}</span>
                                    <p style={{ fontSize: '0.8rem', color: '#aaa', lineHeight: '1.4', margin: 0 }}>{event.msg}</p>
                                </div>
                            ))}
                            {feed.length === 0 && (
                                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#666', fontSize: '0.8rem', fontStyle: 'italic', height: '100px' }}>
                                    No recent activities
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            {/* BOTTOM BAR: SCROLLABLE HEALTH STRIP */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', padding: '16px 0', borderTop: '1px solid rgba(255,255,255,0.05)', overflowX: 'auto', flexShrink: 0 }} className="custom-scroll">
                {[...FLOOR_DATA.F1.zones, ...FLOOR_DATA.B1.zones].map(zone => {
                    const statusColor = getStatusColor(zone.status);
                    return (
                        <div key={`bottom-${zone.id}`} style={{ 
                            minWidth: '160px', padding: '12px 16px', background: `${statusColor}08`, borderRadius: '14px', 
                            border: `1px solid ${statusColor}15`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ fontSize: '0.85rem', fontWeight: '900', color: statusColor }}>{zone.id}</span>
                                <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>{zone.staff} STAFF</span>
                            </div>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: statusColor, boxShadow: `0 0 10px ${statusColor}88` }}></div>
                        </div>
                    );
                })}
            </div>

            <style>{`
                @keyframes pulse { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.6; } }
                .pulse-rect { animation: pulse 2s infinite ease-in-out; }
                .custom-scroll::-webkit-scrollbar { height: 6px; width: 6px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 10px; }
            `}</style>
        </div>
    );
};

const mapBtnStyle = {
    width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(0,0,0,0.6)', 
    border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', 
    display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)'
};

const reassignInputStyle = {
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', 
    borderRadius: '10px', padding: '12px', color: '#fff', fontSize: '0.85rem', outline: 'none', width: '100%', marginTop: '6px'
};

export default SentryView;
