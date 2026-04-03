import React, { useState, useEffect } from 'react';
import {
    Shield, AlertTriangle, Camera, Activity, Radio,
    Eye, X, Clock, ChevronRight, Users, Cpu,
    Crosshair, Zap
} from 'lucide-react';

const C = { magenta: '#E91E63', cyan: '#22d3ee', green: '#00E676', blue: '#2979FF', red: '#FF3D00', yellow: '#FFC107', bg: '#0a0a0a', card: '#0d0d0d', border: '#1a1a1a' };

// Parking grid: 1=occupied, 0=empty
const FLOOR_DATA = {
    'LEVEL B1': { capacity: 84, guards: 3, health: 'NOMINAL', grid: [1,1,0,1,1,1,0,1,1,1,0,0,1,1,1,0,1,0,1,1,1,1,1,0,0,1,1,1,0,1,1,0,1,1,0,0,1,1,1,1,0,1,0,1,1,1,1,0,1,1,0,1,1,1,0,0,1,1,1,1,1,0,1,1,0,1,0,1,1,1,0,1,1,1,0,0,1,1,0,1] },
    'LEVEL B2': { capacity: 62, guards: 2, health: 'NOMINAL', grid: [1,0,0,1,1,0,1,1,0,0,1,1,0,1,0,0,1,1,1,0,0,0,1,1,0,1,0,1,0,0,1,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,1,0,0,1,0,1,0,0,1,1,0,0,1,1,0,1,0,0,1,0,1,0,0,1,1,0,0,1,0,1,0,0,1,0] },
    'GROUND':   { capacity: 45, guards: 1, health: 'ADVISORY', grid: [1,1,1,0,0,1,1,0,1,0,0,1,1,1,0,1,0,1,0,0,1,1,0,0,1,0,1,1,0,0,0,1,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0] }
};

const GUARDS = {
    'LEVEL B1': [{ id: 'G1', name: 'Vikram S.', x: 28, y: 32 }, { id: 'G2', name: 'Anita D.', x: 65, y: 58 }, { id: 'G3', name: 'Ravi K.', x: 82, y: 18 }],
    'LEVEL B2': [{ id: 'G1', name: 'Ajay M.', x: 35, y: 45 }, { id: 'G2', name: 'Kavya P.', x: 72, y: 70 }],
    'GROUND':   [{ id: 'G1', name: 'Suresh N.', x: 50, y: 40 }],
};

const CAMERAS = [
    { id: 'CAM-01', x: 2, y: 2, angle: 135, label: 'NW Corner' },
    { id: 'CAM-02', x: 95, y: 2, angle: 225, label: 'NE Corner' },
    { id: 'CAM-03', x: 2, y: 92, angle: 45, label: 'SW Corner' },
    { id: 'CAM-04', x: 95, y: 92, angle: 315, label: 'SE Corner' },
    { id: 'CAM-05', x: 50, y: 2, angle: 180, label: 'North Mid' },
];

const ANOMALY_FEED = [
    { time: '11:42 PM', icon: '📷', msg: 'CAM-04: Vehicle idling in fire lane > 5 mins.' },
    { time: '11:38 PM', icon: '🚶', msg: 'ANOMALY: Pedestrian detected on exit ramp.' },
    { time: '11:35 PM', icon: '🔓', msg: 'CAM-01: Unauthorized tailgating at Boom B1.' },
    { time: '11:28 PM', icon: '🚗', msg: 'OVERSTAY: MH-12-AB-1234 parked 48h+ (Slot B1-22).' },
    { time: '11:22 PM', icon: '⚡', msg: 'SENSOR: Ultrasonic node B2-14 offline.' },
    { time: '11:15 PM', icon: '📷', msg: 'CAM-03: Unattended bag near Staircase C.' },
    { time: '11:08 PM', icon: '🔥', msg: 'THERMAL: Elevated heat signature EV Bay 3.' },
    { time: '10:55 PM', icon: '🚶', msg: 'CAM-05: Loitering detected near North Entry 2+ mins.' },
];

const SentryView = () => {
    const [activeFloor, setActiveFloor] = useState('LEVEL B1');
    const [selectedCam, setSelectedCam] = useState(null);
    const [scanY, setScanY] = useState(0);
    const [time, setTime] = useState(new Date());

    const floor = FLOOR_DATA[activeFloor];
    const guards = GUARDS[activeFloor];

    useEffect(() => {
        const t1 = setInterval(() => setScanY(p => (p + 0.5) % 100), 40);
        const t2 = setInterval(() => setTime(new Date()), 1000);
        return () => { clearInterval(t1); clearInterval(t2); };
    }, []);

    const fovPoints = (cam) => {
        const spread = 35;
        const len = 22;
        const rad = (a) => (a * Math.PI) / 180;
        const x1 = cam.x + len * Math.cos(rad(cam.angle - spread));
        const y1 = cam.y + len * Math.sin(rad(cam.angle - spread));
        const x2 = cam.x + len * Math.cos(rad(cam.angle + spread));
        const y2 = cam.y + len * Math.sin(rad(cam.angle + spread));
        return `${cam.x},${cam.y} ${x1},${y1} ${x2},${y2}`;
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', height: 'calc(100vh - 180px)', gap: 0, borderRadius: '24px', overflow: 'hidden', border: `1px solid ${C.border}`, background: C.bg }}>

            {/* ═══ LEFT INTEL PANEL (30%) ═══ */}
            <div style={{ background: '#080808', borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* Floor Navigation */}
                <div style={{ padding: '20px', borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        {Object.keys(FLOOR_DATA).map(f => (
                            <button key={f} onClick={() => { setActiveFloor(f); setSelectedCam(null); }}
                                style={{ flex: 1, padding: '10px 0', borderRadius: '10px', border: activeFloor === f ? `1px solid ${C.cyan}` : `1px solid ${C.border}`, background: activeFloor === f ? `${C.cyan}15` : 'transparent', color: activeFloor === f ? C.cyan : '#555', fontSize: '0.72rem', fontWeight: '800', cursor: 'pointer', letterSpacing: '0.5px' }}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Floor Vitals */}
                <div style={{ padding: '20px', borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: '800', letterSpacing: '2px', marginBottom: '14px' }}>FLOOR VITALS</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>Capacity</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '60px', height: '6px', background: '#111', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${floor.capacity}%`, height: '100%', background: floor.capacity > 85 ? C.red : floor.capacity > 60 ? C.yellow : C.green, borderRadius: '4px' }} />
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#fff' }}>{floor.capacity}%</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>Active Guards</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '800', color: C.blue }}>{floor.guards}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>System Health</span>
                            <span style={{ fontSize: '0.75rem', fontWeight: '800', color: floor.health === 'NOMINAL' ? C.green : C.yellow, padding: '2px 8px', borderRadius: '6px', background: floor.health === 'NOMINAL' ? `${C.green}15` : `${C.yellow}15` }}>{floor.health}</span>
                        </div>
                    </div>
                </div>

                {/* Live Sentry Feed */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.red, animation: 'blink 1s infinite' }} />
                        <span style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '1px' }}>LIVE SENTRY FEED</span>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }} className="sentry-scroll">
                        {ANOMALY_FEED.map((a, i) => (
                            <div key={i} style={{ padding: '10px 12px', borderLeft: `2px solid ${i === 0 ? C.red : '#222'}`, marginBottom: '8px', background: i === 0 ? 'rgba(255,61,0,0.04)' : 'transparent', borderRadius: '0 8px 8px 0' }}>
                                <div style={{ fontSize: '0.6rem', color: '#444', fontFamily: 'monospace', marginBottom: '4px' }}>{a.time}</div>
                                <div style={{ fontSize: '0.78rem', color: i === 0 ? '#ccc' : '#777', lineHeight: '1.4' }}>{a.icon} {a.msg}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timestamp */}
                <div style={{ padding: '14px 20px', borderTop: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.65rem', color: '#333', fontWeight: '700' }}>TACTICAL LINK</span>
                    <span style={{ fontSize: '0.75rem', color: C.cyan, fontFamily: 'monospace', fontWeight: '700' }}>{time.toLocaleTimeString('en-GB', { hour12: false })}</span>
                </div>
            </div>

            {/* ═══ RIGHT BLUEPRINT CANVAS (70%) ═══ */}
            <div style={{ position: 'relative', background: C.bg, overflow: 'hidden' }}>

                {/* Blueprint grid lines */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${C.cyan}08 1px, transparent 1px), linear-gradient(90deg, ${C.cyan}08 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />

                {/* Scan sweep */}
                <div style={{ position: 'absolute', left: 0, right: 0, top: `${scanY}%`, height: '2px', background: `linear-gradient(90deg, transparent, ${C.cyan}33, transparent)`, zIndex: 5 }} />

                {/* Parking grid overlay */}
                <div style={{ position: 'absolute', inset: '50px 40px 70px 40px', display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gridTemplateRows: 'repeat(8, 1fr)', gap: '6px', zIndex: 3 }}>
                    {floor.grid.map((slot, i) => (
                        <div key={i} style={{
                            borderRadius: '4px',
                            border: slot ? `1px solid ${C.green}33` : `1px dashed #1a1a1a`,
                            background: slot ? `${C.green}0a` : 'transparent',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.3s'
                        }}>
                            {slot ? (
                                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: `${C.green}44` }} />
                            ) : (
                                <span style={{ fontSize: '0.45rem', color: '#1a1a1a' }}>{i + 1}</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Guard dots */}
                {guards.map(g => (
                    <div key={g.id} style={{ position: 'absolute', left: `${g.x}%`, top: `${g.y}%`, zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'translate(-50%, -50%)' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: `${C.blue}33`, border: `2px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 16px ${C.blue}44`, cursor: 'default' }}>
                            <span style={{ fontSize: '0.6rem', fontWeight: '900', color: '#fff' }}>{g.id}</span>
                        </div>
                        <span style={{ fontSize: '0.55rem', color: C.blue, fontWeight: '700', marginTop: '4px', background: 'rgba(0,0,0,0.8)', padding: '1px 6px', borderRadius: '4px' }}>{g.name}</span>
                    </div>
                ))}

                {/* Camera icons + FOV cones */}
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 6, pointerEvents: 'none' }}>
                    {CAMERAS.map(cam => (
                        <polygon key={`fov-${cam.id}`}
                            points={fovPoints(cam)}
                            fill={selectedCam?.id === cam.id ? `${C.cyan}18` : 'transparent'}
                            stroke={selectedCam?.id === cam.id ? `${C.cyan}44` : 'transparent'}
                            strokeWidth="1"
                            style={{ transition: 'all 0.4s' }}
                        />
                    ))}
                </svg>

                {CAMERAS.map(cam => (
                    <div key={cam.id} onClick={() => setSelectedCam(selectedCam?.id === cam.id ? null : cam)}
                        style={{ position: 'absolute', left: `${cam.x}%`, top: `${cam.y}%`, zIndex: 12, cursor: 'pointer', transform: 'translate(-50%, -50%)' }}>
                        <div style={{
                            width: '30px', height: '30px', borderRadius: '8px',
                            background: selectedCam?.id === cam.id ? `${C.cyan}22` : '#111',
                            border: `1px solid ${selectedCam?.id === cam.id ? C.cyan : '#222'}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.3s'
                        }}>
                            <Camera size={14} color={selectedCam?.id === cam.id ? C.cyan : '#444'} />
                        </div>
                    </div>
                ))}

                {/* Camera Feed Modal */}
                {selectedCam && (
                    <div style={{ position: 'absolute', bottom: '20px', right: '20px', width: '320px', background: '#0a0a0a', border: `1px solid ${C.cyan}33`, borderRadius: '16px', overflow: 'hidden', zIndex: 20, boxShadow: `0 20px 60px rgba(0,0,0,0.9)` }}>
                        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.red, animation: 'blink 1s infinite' }} />
                                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#fff' }}>{selectedCam.id} — {selectedCam.label}</span>
                            </div>
                            <button onClick={() => setSelectedCam(null)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}><X size={16} /></button>
                        </div>
                        <div style={{ height: '180px', background: '#050505', position: 'relative', overflow: 'hidden' }}>
                            {/* Fake CCTV feed */}
                            <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
                            <div style={{ position: 'absolute', left: 0, right: 0, top: `${scanY}%`, height: '1px', background: `linear-gradient(90deg, transparent, ${C.green}22, transparent)` }} />

                            {/* Mock silhouettes */}
                            <div style={{ position: 'absolute', left: '25%', top: '30%', width: '30px', height: '60px', border: `1px solid ${C.green}55`, borderRadius: '3px' }}>
                                <span style={{ position: 'absolute', top: '-14px', left: 0, fontSize: '0.5rem', color: C.green, background: '#000', padding: '0 4px', whiteSpace: 'nowrap' }}>PERSON 1</span>
                            </div>
                            <div style={{ position: 'absolute', left: '60%', top: '40%', width: '28px', height: '55px', border: `1px solid ${C.yellow}55`, borderRadius: '3px' }}>
                                <span style={{ position: 'absolute', top: '-14px', left: 0, fontSize: '0.5rem', color: C.yellow, background: '#000', padding: '0 4px', whiteSpace: 'nowrap' }}>PERSON 2</span>
                            </div>

                            <div style={{ position: 'absolute', top: '10px', left: '12px', fontSize: '0.6rem', color: '#333', fontFamily: 'monospace' }}>{time.toLocaleTimeString('en-GB', { hour12: false })} IST</div>
                            <div style={{ position: 'absolute', bottom: '10px', right: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.red, animation: 'blink 1s infinite' }} />
                                <span style={{ fontSize: '0.6rem', color: C.red, fontWeight: '700' }}>REC</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom legend */}
                <div style={{ position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '24px', alignItems: 'center', background: 'rgba(0,0,0,0.85)', padding: '10px 24px', borderRadius: '30px', border: `1px solid ${C.border}`, zIndex: 15 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '2px', border: `1px dashed #333` }} />
                        <span style={{ fontSize: '0.65rem', color: '#666', fontWeight: '700' }}>EMPTY</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: `${C.green}22`, border: `1px solid ${C.green}44` }} />
                        <span style={{ fontSize: '0.65rem', color: '#666', fontWeight: '700' }}>OCCUPIED</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: C.blue, boxShadow: `0 0 6px ${C.blue}` }} />
                        <span style={{ fontSize: '0.65rem', color: '#666', fontWeight: '700' }}>GUARD</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Camera size={10} color="#666" />
                        <span style={{ fontSize: '0.65rem', color: '#666', fontWeight: '700' }}>CAMERA</span>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.15; } }
                .sentry-scroll::-webkit-scrollbar { width: 3px; }
                .sentry-scroll::-webkit-scrollbar-track { background: transparent; }
                .sentry-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default SentryView;
