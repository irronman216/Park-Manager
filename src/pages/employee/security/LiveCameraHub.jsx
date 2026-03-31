import React, { useState, useEffect, useRef } from 'react';
import { 
    LayoutGrid, Maximize, Grid3X3, Video, Eye, Shield, 
    Zap, Camera, Mic, Volume2, AlertCircle, Thermometer,
    Moon, Layers, ChevronLeft, ChevronRight, Play, Pause,
    MousePointer2, Target, History, Settings, ExternalLink,
    Search, MapPin, BadgeAlert, Radio, Activity
} from 'lucide-react';

const LiveCameraHub = () => {
    const [layout, setLayout] = useState('2x2'); // '1x1', '2x2', '3x3'
    const [selectedCamera, setSelectedCamera] = useState(1);
    const [visionLayer, setVisionLayer] = useState(true);
    const [filter, setFilter] = useState('standard'); // 'standard', 'night', 'thermal'
    const [isHeatmap, setIsHeatmap] = useState(false);
    const [isSmartFeed, setIsSmartFeed] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [scrubTime, setScrubTime] = useState(100); // 0-100 for timeline
    const [isLive, setIsLive] = useState(true);

    const zones = [
        { name: 'Gate Operations', cams: [1, 2] },
        { name: 'Ramps & Access', cams: [3, 4, 5] },
        { name: 'EV Charging Hub', cams: [6, 7] },
        { name: 'Premium Valet Zone', cams: [8, 9] }
    ];

    const getGridCols = () => {
        if (layout === '1x1') return '1fr';
        if (layout === '2x2') return '1fr 1fr';
        return '1fr 1fr 1fr';
    };

    const getFilterCSS = () => {
        if (filter === 'night') return 'sepia(100%) hue-rotate(90deg) brightness(1.2) contrast(1.1)';
        if (filter === 'thermal') return 'invert(100%) hue-rotate(180deg) blur(1px) contrast(1.5)';
        return 'none';
    };

    return (
        <div style={{ display: 'flex', height: 'calc(100vh - 80px)', background: '#000', color: '#fff', margin: '-2rem', overflow: 'hidden' }}>
            
            {/* LEFT SIDEBAR: CAMERA TREE */}
            <div style={{ 
                width: sidebarOpen ? '260px' : '0', background: '#050505', 
                borderRight: '1px solid #111', transition: 'width 0.3s', 
                overflow: 'hidden', display: 'flex', flexDirection: 'column'
            }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #111' }}>
                    <h3 style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#666', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Layers size={14} /> FACILITY ZONES
                    </h3>
                </div>
                <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                    {zones.map((zone, idx) => (
                        <div key={idx} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px' }}>{zone.name.toUpperCase()}</div>
                            {zone.cams.map(cam => (
                                <div 
                                    key={cam}
                                    onClick={() => setSelectedCamera(cam)}
                                    style={{ 
                                        padding: '10px 12px', borderRadius: '8px', cursor: 'pointer',
                                        background: selectedCamera === cam ? 'rgba(41, 121, 255, 0.1)' : 'transparent',
                                        color: selectedCamera === cam ? '#2979FF' : '#888',
                                        fontSize: '0.85rem', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px'
                                    }}
                                >
                                    <Video size={14} /> CAM-{cam.toString().padStart(2, '0')}
                                    {cam === 3 && <div style={{ width: '6px', height: '6px', background: '#ff4d4d', borderRadius: '50%' }}></div>}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* MAIN CONTENT Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                
                {/* TOOLBAR */}
                <div style={{ 
                    height: '60px', background: '#080808', borderBottom: '1px solid #111', 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem' 
                }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><LayoutGrid size={20} /></button>
                        <div style={{ width: '1px', height: '24px', background: '#222' }}></div>
                        <div style={{ display: 'flex', background: '#111', borderRadius: '8px', padding: '4px' }}>
                            <button onClick={() => setLayout('1x1')} style={{ padding: '6px 12px', background: layout === '1x1' ? '#222' : 'none', border: 'none', color: layout === '1x1' ? '#fff' : '#666', borderRadius: '6px', cursor: 'pointer' }}><Maximize size={16} /></button>
                            <button onClick={() => setLayout('2x2')} style={{ padding: '6px 12px', background: layout === '2x2' ? '#222' : 'none', border: 'none', color: layout === '2x2' ? '#fff' : '#666', borderRadius: '6px', cursor: 'pointer' }}><LayoutGrid size={16} /></button>
                            <button onClick={() => setLayout('3x3')} style={{ padding: '6px 12px', background: layout === '3x3' ? '#222' : 'none', border: 'none', color: layout === '3x3' ? '#fff' : '#666', borderRadius: '6px', cursor: 'pointer' }}><Grid3X3 size={16} /></button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <button 
                            onClick={() => setIsSmartFeed(!isSmartFeed)}
                            style={{ 
                                padding: '8px 16px', borderRadius: '8px', border: '1px solid #2979FF',
                                background: isSmartFeed ? '#2979FF' : 'transparent', color: isSmartFeed ? '#fff' : '#2979FF',
                                fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                            }}
                        >
                            <Zap size={14} /> SMART FEED AI
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00E676', fontSize: '0.7rem', fontWeight: 'bold' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 10px #00E676' }}></div>
                            ALL SYSTEMS GO
                        </div>
                    </div>
                </div>

                {/* VIDEO GRID */}
                <div style={{ 
                    flex: 1, padding: '1rem', display: 'grid', 
                    gridTemplateColumns: getGridCols(), gridTemplateRows: getGridCols(),
                    gap: '0.5rem', background: '#000', minHeight: 0
                }}>
                    {Array.from({ length: layout === '1x1' ? 1 : layout === '2x2' ? 4 : 9 }).map((_, i) => (
                        <div key={i} style={{ 
                            position: 'relative', overflow: 'hidden', background: '#0a0a0a', 
                            border: (i + 1) === 3 ? '2px solid #ff4d4d' : (selectedCamera === (i + 1) ? '2px solid #2979FF' : '1px solid #111'),
                            borderRadius: '4px',
                            animation: (i + 1) === 3 ? 'flashRed 1.5s infinite alternate' : 'none'
                        }}>
                            {/* CAMERA CONTENT SIMULATION */}
                            <div style={{ width: '100%', height: '100%', position: 'relative', background: '#050505' }}>
                                {[1, 2, 4, 5, 6, 7, 8, 9].includes(i + 1) ? (
                                    <img 
                                        src={`https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=1200&q=80`} 
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4, filter: selectedCamera === (i+1) ? getFilterCSS() : 'none' }}
                                    />
                                ) : (
                                    <div className="no-signal-placeholder" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ fontSize: '10px', color: '#333', letterSpacing: '2px', fontWeight: 'bold' }}>[ NO SIGNAL ]</div>
                                        <div style={{ fontSize: '8px', color: '#222' }}>STANDBY_MODE_R03</div>
                                    </div>
                                )}
                                
                                {/* AI OVERLAYS */}
                                {visionLayer && selectedCamera === (i+1) && [1, 2, 4, 5, 6, 7, 8, 9].includes(i + 1) && (
                                    <div style={{ position: 'absolute', inset: 0 }}>
                                        {/* Bounding Box Simulation */}
                                        <div style={{ 
                                            position: 'absolute', top: '30%', left: '40%', width: '120px', height: '80px', 
                                            border: '2px solid #2979FF', boxShadow: '0 0 15px rgba(41, 121, 255, 0.5)',
                                            borderRadius: '4px' 
                                        }}>
                                            <div style={{ 
                                                background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: '#fff', 
                                                fontSize: '8px', padding: '2px 8px', position: 'absolute', top: '-22px', 
                                                left: '-2px', border: '1px solid #2979FF', borderRadius: '2px',
                                                whiteSpace: 'nowrap'
                                            }}>
                                                VEHICLE_AUTO_REG [MH-01]
                                            </div>
                                            <div style={{ position: 'absolute', top: '50%', right: '-40px', width: '40px', height: '1px', background: '#2979FF', opacity: 0.5 }}></div>
                                        </div>
                                        <div style={{ 
                                            position: 'absolute', top: '60%', left: '15%', width: '40px', height: '60px', 
                                            border: '2px solid #00E676', boxShadow: '0 0 10px rgba(0, 230, 118, 0.4)',
                                            borderRadius: '4px' 
                                        }}>
                                            <div style={{ 
                                                background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: '#00E676', 
                                                fontSize: '8px', padding: '2px 8px', position: 'absolute', top: '-22px', 
                                                left: '-2px', border: '1px solid #00E676', borderRadius: '2px',
                                                fontWeight: 'bold'
                                            }}>
                                                STAFF_VERIFIED
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {isHeatmap && selectedCamera === (i+1) && (
                                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 40% 50%, rgba(255,0,0,0.3) 0%, rgba(255,255,0,0.2) 30%, transparent 70%)' }}></div>
                                )}

                                {/* TOP HUD */}
                                <div style={{ position: 'absolute', top: '10px', left: '10px', right: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', fontSize: '10px', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)' }}>
                                        CAM-{(i+1).toString().padStart(2, '0')} // {zones[Math.floor(i/3) % zones.length].name}
                                    </div>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        {(i+1) === 3 ? (
                                            <div style={{ background: '#ef4444', padding: '2px 6px', borderRadius: '2px', fontSize: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }} className="flash-ui">
                                                <AlertCircle size={8} /> ⚠️ FLT
                                            </div>
                                        ) : (
                                            <div style={{ background: isLive ? 'rgba(239, 68, 68, 0.8)' : 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: '2px', fontSize: '8px', fontWeight: 'bold' }}>
                                                {isLive ? 'REC' : 'DEBUG'}
                                            </div>
                                        )}
                                        <div style={{ background: (i+1) === 3 ? '#ff4d4d' : '#00E676', width: '4px', height: '12px', borderRadius: '1px' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* BOTTOM BAR: ACTION DOCK & TIMELINE */}
                <div style={{ background: '#050505', borderTop: '1px solid #111', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button style={{ padding: '8px', background: '#111', border: '1px solid #222', borderRadius: '8px', color: '#fff', cursor: 'pointer' }}><Play size={16} /></button>
                            <button style={{ padding: '8px', background: '#111', border: '1px solid #222', borderRadius: '8px', color: '#fff', cursor: 'pointer' }}><Pause size={16} /></button>
                        </div>
                        
                        <div style={{ flex: 1, position: 'relative', height: '30px', display: 'flex', alignItems: 'center' }}>
                            <div style={{ position: 'absolute', width: '100%', height: '4px', background: '#111', borderRadius: '2px' }}></div>
                            <div style={{ position: 'absolute', width: `${scrubTime}%`, height: '4px', background: isLive ? '#2979FF' : '#ff9800', borderRadius: '2px' }}></div>
                            
                            {/* Playhead */}
                            <div style={{ position: 'absolute', left: `${scrubTime}%`, width: '12px', height: '12px', background: '#fff', borderRadius: '50%', boxShadow: '0 0 10px rgba(255,255,255,0.8)', border: '2px solid #2979FF', zIndex: 5, transform: 'translateX(-50%)' }}></div>
                            
                            <input 
                                type="range" 
                                min="0" max="100" 
                                value={scrubTime} 
                                onChange={(e) => {
                                    setScrubTime(e.target.value);
                                    setIsLive(e.target.value == 100);
                                }}
                                style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', zIndex: 10 }} 
                            />
                            {/* Event Markers */}
                            <div style={{ position: 'absolute', left: '30%', width: '4px', height: '4px', background: '#ffc107', borderRadius: '50%' }}></div>
                            <div style={{ position: 'absolute', left: '65%', width: '4px', height: '4px', background: '#ff4d4d', borderRadius: '50%' }}></div>
                            
                            <div style={{ position: 'absolute', left: `${scrubTime}%`, top: '-15px', transform: 'translateX(-50%)', background: '#222', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>
                                {isLive ? 'LIVE' : `-05:22`}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="action-btn"><Camera size={14} /> CAPTURE</button>
                            <button className="action-btn"><Mic size={14} /> BROADCAST</button>
                            <button className="action-btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}><AlertCircle size={14} /> ALARM</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL: PTZ & OPTICS */}
            <div style={{ width: '300px', background: '#050505', borderLeft: '1px solid #111', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #111' }}>
                    <h3 style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#666', letterSpacing: '2px' }}>PTZ CONTROLS</h3>
                </div>
                
                <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* JOYSTICK Simulation */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ 
                            width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(41, 121, 255, 0.05)', 
                            border: '1px solid #111', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <div className="ptz-arrow" style={{ position: 'absolute', top: '10px' }}><ChevronLeft style={{ transform: 'rotate(90deg)' }} size={20} /></div>
                            <div className="ptz-arrow" style={{ position: 'absolute', bottom: '10px' }}><ChevronLeft style={{ transform: 'rotate(-90deg)' }} size={20} /></div>
                            <div className="ptz-arrow" style={{ position: 'absolute', left: '10px' }}><ChevronLeft size={20} /></div>
                            <div className="ptz-arrow" style={{ position: 'absolute', right: '10px' }}><ChevronRight size={20} /></div>
                            
                            <div style={{ 
                                width: '60px', height: '60px', borderRadius: '50%', background: '#222', 
                                border: '1px solid #333', boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'grab'
                            }}>
                                <MousePointer2 size={24} color="#2979FF" />
                            </div>
                        </div>
                        <div style={{ marginTop: '1rem', width: '100%', display: 'flex', gap: '8px' }}>
                            <button className="ptz-zoom">+ ZOOM</button>
                            <button className="ptz-zoom">- ZOOM</button>
                        </div>
                    </div>

                    {/* OPTICS FILTERS */}
                    <div>
                        <div style={{ color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '1rem' }}>ADVANCED OPTICS</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            <button onClick={() => setFilter('standard')} className={`filter-btn ${filter === 'standard' ? 'active' : ''}`}><Activity size={14} /> STANDARD</button>
                            <button onClick={() => setFilter('night')} className={`filter-btn ${filter === 'night' ? 'active' : ''}`}><Moon size={14} /> NIGHT VISION</button>
                            <button onClick={() => setFilter('thermal')} className={`filter-btn ${filter === 'thermal' ? 'active' : ''}`}><Thermometer size={14} /> THERMAL</button>
                            <button onClick={() => setVisionLayer(!visionLayer)} className={`filter-btn ${visionLayer ? 'active' : ''}`}><Target size={14} /> AI CANVAS</button>
                        </div>
                        <button 
                            onClick={() => setIsHeatmap(!isHeatmap)}
                            style={{ width: '100%', marginTop: '0.75rem', padding: '12px', background: isHeatmap ? 'rgba(41, 121, 255, 0.1)' : '#111', border: '1px solid #222', color: isHeatmap ? '#2979FF' : '#888', borderRadius: '8px', fontSize: '0.75rem', cursor: 'pointer' }}
                        >
                            DENSITY HEATMAP OVERLAY
                        </button>
                    </div>

                    {/* SETTINGS */}
                    <div style={{ marginTop: 'auto', background: '#0a0a0a', padding: '1rem', borderRadius: '12px', border: '1px solid #111' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.75rem', color: '#666' }}>Auto-Stabilization</span>
                            <div style={{ width: '24px', height: '12px', background: '#00E676', borderRadius: '10px' }}></div>
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#444' }}>Bitrate: 8.4 Mbps // Latency: 42ms</div>
                    </div>

                </div>
            </div>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #111; border-radius: 4px; }
                
                .no-signal-placeholder {
                    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
                    background-size: 100% 2px, 3px 100%;
                    animation: grain 0.5s steps(10) infinite;
                }
                @keyframes grain {
                    0% { transform: translate(0,0); }
                    10% { transform: translate(-1%,-1%); }
                    20% { transform: translate(1%,1%); }
                    30% { transform: translate(-2%,-2%); }
                    40% { transform: translate(2%,2%); }
                    50% { transform: translate(-1%,1%); }
                    60% { transform: translate(1%,-1%); }
                    70% { transform: translate(2%,-2%); }
                    80% { transform: translate(-2%,2%); }
                    90% { transform: translate(-1%,-1%); }
                    100% { transform: translate(1%,1%); }
                }

                .flash-ui {
                    animation: flash-red 1s infinite alternate;
                }
                @keyframes flash-red {
                    from { opacity: 0.5; }
                    to { opacity: 1; box-shadow: 0 0 10px #ef4444; }
                }

                .ptz-arrow {
                    color: #444;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .ptz-arrow:hover {
                    color: #fff;
                    filter: drop-shadow(0 0 5px #2979FF);
                }

                .action-btn {
                    padding: 8px 16px; 
                    background: #111; 
                    border: 1px solid #222; 
                    border-radius: 8px; 
                    color: #fff; 
                    font-size: 0.75rem; 
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .action-btn:hover { background: #222; }

                .ptz-zoom {
                    flex: 1;
                    padding: 8px;
                    background: #111;
                    border: 1px solid #222;
                    border-radius: 6px;
                    color: #888;
                    font-size: 0.7rem;
                    font-weight: bold;
                    cursor: pointer;
                }

                .filter-btn {
                    padding: 10px;
                    background: #111;
                    border: 1px solid #222;
                    border-radius: 8px;
                    color: #666;
                    font-size: 0.7rem;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .filter-btn.active {
                    background: rgba(41, 121, 255, 0.1);
                    border-color: #2979FF;
                    color: #2979FF;
                }
            `}</style>
        </div>
    );
};

export default LiveCameraHub;
