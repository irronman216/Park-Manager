import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../data/adminData';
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
    const [viewMode, setViewMode] = useState('grid'); // grid, dense, focus
    const [selectedCameraId, setSelectedCameraId] = useState(1);
    const [visionFilter, setVisionFilter] = useState('normal'); // normal, night, thermal
    const [isPlaying, setIsPlaying] = useState(true);
    const [playbackTime, setPlaybackTime] = useState(100);
    const [trackingLog, setTrackingLog] = useState([]);
    const [isJoyPulsing, setIsJoyPulsing] = useState(false);
    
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
        { id: 2, name: 'EXIT GATE B', type: 'Primary', quality: '4K', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 3, name: 'ONYX/VIP ZONE', type: 'Primary', quality: '4K', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 4, name: 'RAMP B2', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 5, name: 'LOBBY ALPHA', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 6, name: 'SERVICE HUB', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 7, name: 'EV CHARGING', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 8, name: 'CARGO ENTRY', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' },
        { id: 9, name: 'ZONE ALPHA', type: 'Secondary', quality: '1080p', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600' }
    ];

    const getFilterCSS = () => {
        switch (visionFilter) {
            case 'night': return 'grayscale(1) brightness(1.2) sepia(0.2) hue-rotate(100deg) contrast(1.1)';
            case 'thermal': return 'contrast(2) saturate(3) hue-rotate(180deg) invert(1) opacity(0.8)';
            default: return 'none';
        }
    };

    const handleAction = (action, camName) => {
        alert(`Security Action Triggered: ${action} on ${camName}`);
    };

    const handleTrackingClick = (camId) => {
        setSelectedCameraId(camId);
    };

    const getCameraDataForOverlay = (camId) => {
        return trackingLog.find(log => log.camId === camId);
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
                        {[
                            { id: 'grid', label: '3x3', icon: LayoutGrid },
                            { id: 'dense', label: '2x3', icon: LayoutGrid },
                            { id: 'focus', label: 'Focus', icon: Maximize2 }
                        ].map(mode => (
                            <button 
                                key={mode.id}
                                onClick={() => setViewMode(mode.id)} 
                                style={{ 
                                    padding: '8px 15px', border: 'none', 
                                    background: viewMode === mode.id ? '#2979FF' : 'transparent', 
                                    color: viewMode === mode.id ? '#fff' : '#444', 
                                    borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem',
                                    fontWeight: 'bold', transition: 'all 0.2s'
                                }}>
                                <mode.icon size={16} /> {mode.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Viewport */}
                <div style={{ 
                    flex: 1, 
                    display: 'grid', 
                    gridTemplateColumns: viewMode === 'grid' ? 'repeat(3, 1fr)' : viewMode === 'dense' ? 'repeat(3, 1fr)' : '2fr 1fr',
                    gridTemplateRows: viewMode === 'dense' ? 'repeat(2, 1fr)' : 'auto',
                    gap: '20px',
                    minHeight: '600px'
                }}>
                    {viewMode === 'focus' ? (
                        <>
                            <div style={{ 
                                gridColumn: '1', gridRow: '1 / span 3',
                                position: 'relative', background: '#000', borderRadius: '24px', overflow: 'hidden', 
                                border: `2px solid ${selectedCameraId === cameras.find(c => c.id === selectedCameraId)?.id ? '#2979FF' : 'rgba(255,255,255,0.05)'}`,
                                boxShadow: '0 0 30px rgba(41, 121, 255, 0.3)'
                            }}>
                                <CameraFeed cam={cameras.find(c => c.id === selectedCameraId) || cameras[0]} filter={getFilterCSS()} onAction={handleAction} isSelected={true} trackingData={getCameraDataForOverlay(selectedCameraId)} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', maxHeight: '600px' }}>
                                {cameras.filter(c => c.id !== selectedCameraId).slice(0, 4).map(cam => (
                                    <div key={cam.id} style={{ height: '140px', position: 'relative', background: '#000', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }} onClick={() => setSelectedCameraId(cam.id)}>
                                        <CameraFeed cam={cam} filter={getFilterCSS()} onAction={handleAction} compact={true} trackingData={getCameraDataForOverlay(cam.id)} />
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        cameras.slice(0, viewMode === 'dense' ? 6 : 9).map((cam) => (
                            <div key={cam.id} style={{ 
                                position: 'relative', 
                                background: '#000', 
                                borderRadius: '24px', 
                                overflow: 'hidden', 
                                border: `2px solid ${selectedCameraId === cam.id ? '#2979FF' : 'rgba(255,255,255,0.05)'}`,
                                boxShadow: selectedCameraId === cam.id ? '0 0 20px rgba(41, 121, 255, 0.2)' : 'none',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                cursor: 'pointer'
                            }}
                            onClick={() => setSelectedCameraId(cam.id)}
                            >
                                <CameraFeed cam={cam} filter={getFilterCSS()} onAction={handleAction} isSelected={selectedCameraId === cam.id} trackingData={getCameraDataForOverlay(cam.id)} />
                            </div>
                        ))
                    )}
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '0.75rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>PTZ Hardware Control</h3>
                        <span style={{ fontSize: '0.65rem', color: '#2979FF', fontWeight: 'bold' }}>CAM_{selectedCameraId.toString().padStart(2, '0')}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                        <div 
                            onMouseDown={() => setIsJoyPulsing(true)}
                            onMouseUp={() => setIsJoyPulsing(false)}
                            onMouseLeave={() => setIsJoyPulsing(false)}
                            style={{ 
                                width: '180px', height: '180px', borderRadius: '50%', 
                                background: 'radial-gradient(circle at center, rgba(41, 121, 255, 0.1), transparent)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                position: 'relative',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                                <div /> <button className="joy-btn"><ChevronUp size={20} /></button> <div />
                                <button className="joy-btn"><ChevronLeft size={20} /></button> 
                                <div className={isJoyPulsing ? 'joy-pulse' : ''} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#2979FF', boxShadow: '0 0 20px rgba(41, 121, 255, 0.4)', transition: 'transform 0.1s' }} />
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
                                    background: visionFilter === filter.id ? 'rgba(41, 121, 255, 0.1)' : 'transparent',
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
                            <div 
                                key={log.id} 
                                onClick={() => handleTrackingClick(log.camId)}
                                style={{ 
                                    display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', 
                                    background: selectedCameraId === log.camId ? 'rgba(41, 121, 255, 0.05)' : 'rgba(255,255,255,0.02)', 
                                    borderRadius: '12px', border: `1px solid ${selectedCameraId === log.camId ? 'rgba(41, 121, 255, 0.2)' : 'rgba(255,255,255,0.05)'}`,
                                    cursor: 'pointer', transition: 'all 0.2s'
                                }} className="animate-slide-in-right">
                                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: log.type === 'Human' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(41, 121, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {log.icon === 'car' ? <Car size={16} color="#2979FF" /> : log.icon === 'user' ? <User size={16} color="#00E676" /> : <Bike size={16} color="#FFC107" />}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem', color: selectedCameraId === log.camId ? '#2979FF' : '#fff' }}>{log.type} Tracking</span>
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
                @keyframes joy-pulse {
                    0% { transform: scale(1); box-shadow: 0 0 20px rgba(41, 121, 255, 0.4); }
                    50% { transform: scale(1.15); box-shadow: 0 0 40px rgba(41, 121, 255, 0.6); }
                    100% { transform: scale(1); box-shadow: 0 0 20px rgba(41, 121, 255, 0.4); }
                }
                .joy-pulse {
                    animation: joy-pulse 0.4s infinite;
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

// Internal Component for individual feeds
const CameraFeed = ({ cam, filter, onAction, isSelected, compact = false, trackingData }) => {
    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            {/* Video Content */}
            <div style={{ width: '100%', height: '100%', position: 'relative', filter }}>
                <img src={cam.src} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} />
                <div style={{ 
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%)',
                    backgroundSize: '100% 4px', pointerEvents: 'none'
                }} />

                {/* AI Overlays */}
                {trackingData && (
                    <div style={{ 
                        position: 'absolute', 
                        top: trackingData.type === 'Car' ? '15%' : '40%', 
                        left: trackingData.type === 'Car' ? '10%' : '50%', 
                        width: trackingData.type === 'Car' ? '220px' : '80px', 
                        height: trackingData.type === 'Car' ? '150px' : '150px',
                        border: `2px solid ${trackingData.type === 'Car' ? '#2979FF' : '#00E676'}`,
                        borderRadius: '4px',
                        boxShadow: `0 0 20px ${trackingData.type === 'Car' ? 'rgba(41, 121, 255, 0.4)' : 'rgba(0, 230, 118, 0.4)'}`
                    }}>
                        <div style={{ position: 'absolute', top: '-25px', left: 0, background: trackingData.type === 'Car' ? '#2979FF' : '#00E676', color: '#fff', fontSize: '0.6rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px', whiteSpace: 'nowrap' }}>
                            [ {trackingData.type.toUpperCase()} TRACKED ] {trackingData.ticketId ? `• ${trackingData.ticketId}` : ''}
                        </div>
                    </div>
                )}
            </div>

            {/* Camera ID Overlay */}
            <div style={{ position: 'absolute', top: compact ? '10px' : '20px', left: compact ? '10px' : '20px' }}>
                <div style={{ fontSize: compact ? '0.7rem' : '0.85rem', fontWeight: 'bold', letterSpacing: '1px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{cam.name}</div>
                <div style={{ fontSize: compact ? '0.55rem' : '0.65rem', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <span style={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00E676' }} /> REC
                    </span>
                    <ShieldCheck size={10} color="#2979FF" />
                    <span>{cam.quality}</span>
                </div>
            </div>

            {!compact && (
                <div style={{ 
                    position: 'absolute', bottom: '0', left: 0, right: 0,
                    padding: '15px 20px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={(e) => { e.stopPropagation(); onAction('SNAP', cam.name); }} className="joy-btn" style={{ color: '#888' }}><Camera size={16} /></button>
                        <button onClick={(e) => { e.stopPropagation(); onAction('AUDIO', cam.name); }} className="joy-btn" style={{ color: '#888' }}><Mic size={16} /></button>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); onAction('ALARM', cam.name); }} style={{ padding: '6px 12px', borderRadius: '6px', background: 'rgba(255,61,87,0.1)', border: '1px solid rgba(255,61,87,0.2)', color: '#FF3D57', fontSize: '0.65rem', fontWeight: 'bold', cursor: 'pointer' }}>
                        TRIGGER ALARM
                    </button>
                </div>
            )}
        </div>
    );
};

export default LiveCameraHub;
