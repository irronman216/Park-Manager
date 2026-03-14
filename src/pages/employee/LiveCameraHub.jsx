import React, { useState, useEffect, useRef } from 'react';
import { adminStore } from '../../data/adminData';
import { 
    Monitor, Shield, Search, Power, Zap, Camera, 
    Mic, AlertOctagon, Maximize2, Minimize2, 
    ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
    Moon, Sun, Thermometer, Play, Pause, FastForward,
    Clock, MoreVertical, LayoutGrid, X, User, Car, Bike,
    AlertTriangle, ShieldCheck, Activity
} from 'lucide-react';

const LiveCameraHub = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [viewMode, setViewMode] = useState('grid'); // grid, focus
    const [focusedCamera, setFocusedCamera] = useState(null);
    const [visionFilter, setVisionFilter] = useState('normal'); // normal, night, thermal
    const [isPlaying, setIsPlaying] = useState(true);
    const [playbackTime, setPlaybackTime] = useState(100);
    const [trackingLog, setTrackingLog] = useState([]);
    
    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (storeState.cameraDetections) {
            setTrackingLog(storeState.cameraDetections);
        }
    }, [storeState.cameraDetections]);

    // Mock Camera Feeds
    const cameras = [
        { id: 1, name: 'ENTRY GATE A', type: 'Primary', quality: '4K', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 2, name: 'EXIT GATE A', type: 'Primary', quality: '4K', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 3, name: 'ONYX/VIP ZONE', type: 'Primary', quality: '4K', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 4, name: 'RAMP B1-B2', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 5, name: 'ELEVATOR LOBBY 1', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 6, name: 'SERVICE HUB', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 7, name: 'EV CHARGING SECTOR', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 8, name: 'LOADING DOCK 4', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 9, name: 'PERIMETER FENCE C', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' }
    ];

    const getFilterCSS = () => {
        switch (viewMode === 'focus' ? visionFilter : 'normal') {
            case 'night': return 'grayscale(1) brightness(0.8) sepia(1) hue-rotate(50deg) contrast(1.2)';
            case 'thermal': return 'contrast(2) saturate(3) hue-rotate(180deg) invert(1) opacity(0.8)';
            default: return 'none';
        }
    };

    const handleAction = (action, camName) => {
        alert(`Security Action Triggered: ${action} on ${camName}`);
    };

    return (
        <div style={{ padding: '30px', color: '#fff', minHeight: '100vh', background: '#0a0a0a', display: 'flex', gap: '30px' }} className="animate-fade-in">
            {/* LEFT AREA: CAMERA GRID */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0, letterSpacing: '-1px' }}>Live Camera Hub</h1>
                            <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '4px 12px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676', border: '2px solid rgba(0,230,118,0.5)' }} className="animate-pulse" />
                                LIVE FEED SECURED
                            </div>
                        </div>
                        <p style={{ margin: '5px 0 0', color: '#444', fontSize: '0.85rem' }}>Sector B - Command & Control Center</p>
                    </div>
                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.02)', padding: '5px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <button onClick={() => setViewMode('grid')} style={{ padding: '8px 15px', border: 'none', background: viewMode === 'grid' ? '#2979FF' : 'transparent', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
                            <LayoutGrid size={16} /> Grid
                        </button>
                        <button onClick={() => setFocusedCamera(cameras[0]) || setViewMode('focus')} style={{ padding: '8px 15px', border: 'none', background: viewMode === 'focus' ? '#2979FF' : 'transparent', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
                            <Maximize2 size={16} /> Focus
                        </button>
                    </div>
                </div>

                {/* Main Viewport */}
                <div style={{ 
                    flex: 1, 
                    display: 'grid', 
                    gridTemplateColumns: viewMode === 'grid' ? 'repeat(3, 1fr)' : '1fr',
                    gap: '20px',
                    minHeight: '600px'
                }}>
                    {(viewMode === 'grid' ? cameras : [focusedCamera || cameras[0]]).map((cam) => (
                        <div key={cam.id} style={{ 
                            position: 'relative', 
                            background: '#000', 
                            borderRadius: '24px', 
                            overflow: 'hidden', 
                            border: '1px solid rgba(255,255,255,0.05)',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            cursor: viewMode === 'grid' ? 'pointer' : 'default'
                        }}
                        onClick={() => { if(viewMode === 'grid') { setFocusedCamera(cam); setViewMode('focus'); }}}
                        >
                            {/* Video Stream Simulation */}
                            <div style={{ 
                                width: '100%', 
                                height: '100%', 
                                position: 'relative',
                                filter: getFilterCSS()
                            }}>
                                <img src={cam.src} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} />
                                
                                {/* Scanline Effect */}
                                <div style={{ 
                                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                    background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))',
                                    backgroundSize: '100% 4px, 3px 100%',
                                    pointerEvents: 'none'
                                }} />

                                {/* AI Bounding Box Overlays (Mock) */}
                                {Math.random() > 0.3 && (
                                    <div style={{ 
                                        position: 'absolute', 
                                        top: '30%', left: '40%', width: '100px', height: '150px',
                                        border: '2px solid #00E676',
                                        borderRadius: '4px',
                                        boxShadow: '0 0 15px rgba(0, 230, 118, 0.5)'
                                    }}>
                                        <div style={{ position: 'absolute', top: '-25px', left: 0, background: '#00E676', color: '#000', fontSize: '0.6rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px' }}>
                                            [ 👤 HUMAN DETECTED ]
                                        </div>
                                    </div>
                                )}

                                {Math.random() > 0.5 && (
                                    <div style={{ 
                                        position: 'absolute', 
                                        top: '10%', left: '10%', width: '180px', height: '120px',
                                        border: '2px solid #2979FF',
                                        borderRadius: '4px',
                                        boxShadow: '0 0 15px rgba(41, 121, 255, 0.5)'
                                    }}>
                                        <div style={{ position: 'absolute', top: '-25px', left: 0, background: '#2979FF', color: '#fff', fontSize: '0.6rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px' }}>
                                            [ 🚗 TRACKING CAR ]
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Camera Info Overlay */}
                            <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{cam.name}</div>
                                <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ color: '#00E676' }}>● REC</span>
                                    <span>{cam.quality}</span>
                                    <span>CAM_{cam.id.toString().padStart(2, '0')}</span>
                                </div>
                            </div>

                            {/* Emergency Quick Actions (Footer) */}
                            <div style={{ 
                                position: 'absolute', bottom: '0', left: 0, right: 0,
                                padding: '15px 20px',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                borderTop: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button onClick={(e) => { e.stopPropagation(); handleAction('SNAPSHOT', cam.name); }} style={{ padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer' }} title="Snapshot">
                                        <Camera size={16} />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); handleAction('AUDIO', cam.name); }} style={{ padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer' }} title="Broadcast">
                                        <Mic size={16} />
                                    </button>
                                </div>
                                <button onClick={(e) => { e.stopPropagation(); handleAction('ALARM', cam.name); }} style={{ padding: '8px 15px', borderRadius: '8px', background: 'rgba(255, 61, 87, 0.2)', border: '1px solid rgba(255, 61, 87, 0.3)', color: '#FF3D57', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <AlertOctagon size={14} /> TRIGGER ALARM
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Playback Control Bar */}
                <div style={{ 
                    padding: '24px', 
                    background: 'rgba(10,10,10,0.8)', 
                    borderRadius: '24px', 
                    border: '1px solid rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(20px)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                        <button onClick={() => setIsPlaying(!isPlaying)} style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#2979FF', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                        </button>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.75rem', color: '#444' }}>
                                <span>LIVE NOW</span>
                                <span style={{ fontFamily: 'monospace', color: '#888' }}>REPLAY: 16:44:22</span>
                            </div>
                            <div style={{ position: 'relative', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                                <div style={{ position: 'absolute', top: 0, left: 0, width: `${playbackTime}%`, height: '100%', background: '#2979FF', borderRadius: '3px' }} />
                                {/* Event Markers */}
                                <div style={{ position: 'absolute', top: '-4px', left: '30%', width: '8px', height: '14px', background: '#FF3D57', borderRadius: '2px', cursor: 'help' }} title="Gate Blocked" />
                                <div style={{ position: 'absolute', top: '-4px', left: '65%', width: '8px', height: '14px', background: '#00E676', borderRadius: '2px', cursor: 'help' }} title="Scan Success" />
                                <div style={{ position: 'absolute', top: '-4px', left: '80%', width: '8px', height: '14px', background: '#FFC107', borderRadius: '2px', cursor: 'help' }} title="Manual Override" />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button style={{ padding: '10px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#888', cursor: 'pointer' }}>
                                <FastForward size={18} />
                            </button>
                            <button style={{ padding: '10px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#888', cursor: 'pointer' }}>
                                <Clock size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT AREA: ACTIVE TRACKING & SIDEBAR */}
            <div style={{ width: '380px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                
                {/* PTZ Joystick Control */}
                <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px' }}>
                    <h3 style={{ fontSize: '0.75rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px' }}>PTZ Hardware Control</h3>
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                        <div style={{ 
                            width: '180px', height: '180px', borderRadius: '50%', 
                            background: 'radial-gradient(circle at center, rgba(41, 121, 255, 0.1), transparent)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            position: 'relative',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                                <div /> <button className="joy-btn"><ChevronUp size={20} /></button> <div />
                                <button className="joy-btn"><ChevronLeft size={20} /></button> 
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#2979FF', boxShadow: '0 0 20px rgba(41, 121, 255, 0.4)' }} />
                                <button className="joy-btn"><ChevronRight size={20} /></button>
                                <div /> <button className="joy-btn"><ChevronDown size={20} /></button> <div />
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '20px' }}>
                        <button style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold' }}>AUTO SCAN</button>
                        <button style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold' }}>PRESET 01</button>
                    </div>
                </div>

                {/* Vision Filters */}
                <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px' }}>
                    <h3 style={{ fontSize: '0.75rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px' }}>Advanced Optics</h3>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {[
                            { id: 'normal', icon: Sun, label: 'Standard' },
                            { id: 'night', icon: Moon, label: 'Night' },
                            { id: 'thermal', icon: Thermometer, label: 'Thermal' }
                        ].map((filter) => (
                            <button 
                                key={filter.id}
                                onClick={() => setVisionFilter(filter.id)}
                                style={{ 
                                    flex: 1, padding: '15px 10px', borderRadius: '16px', 
                                    background: visionFilter === filter.id ? '#1A1A1A' : 'transparent',
                                    border: visionFilter === filter.id ? '1px solid #2979FF' : '1px solid rgba(255,255,255,0.05)',
                                    color: visionFilter === filter.id ? '#2979FF' : '#444',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <filter.icon size={20} />
                                <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>{filter.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Object Recognition Log */}
                <div className="glass-card" style={{ flex: 1, padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '0.75rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>Active Tracking</h3>
                        <Activity size={16} color="#00E676" />
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {trackingLog.map((log) => (
                            <div key={log.id} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }} className="animate-slide-in-right">
                                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: log.type === 'Human' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(41, 121, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {log.icon === 'car' ? <Car size={16} color="#2979FF" /> : log.icon === 'user' ? <User size={16} color="#00E676" /> : <Bike size={16} color="#FFC107" />}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{log.type} Tracking</span>
                                        <span style={{ fontSize: '0.65rem', color: '#444' }}>{log.timestamp}</span>
                                    </div>
                                    <div style={{ fontSize: '0.7rem', color: '#666' }}>{log.location}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .joy-btn {
                    background: transparent;
                    border: none;
                    color: #222;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                    padding: 0;
                }
                .joy-btn:hover {
                    color: #fff;
                    transform: scale(1.2);
                }
                .joy-btn:active {
                    color: #2979FF;
                }
                @keyframes slide-in-right {
                    from { transform: translateX(20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.3s ease-out forwards;
                }
            `}} />
        </div>
    );
};

export default LiveCameraHub;
