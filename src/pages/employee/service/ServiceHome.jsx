import React, { useState, useEffect } from 'react';
import { 
    Zap, Droplets, Wrench, Users, 
    AlertTriangle, ArrowRight, Battery, 
    CheckCircle2, Bell, Clock, Terminal,
    Activity, ShieldAlert, ChevronRight,
    Play, Info
} from 'lucide-react';

const ServiceHome = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    // COLOR PALETTE
    const COLORS = {
        safetyYellow: '#FFC107',
        neonRed: '#ef4444',
        neonGreen: '#00E676',
        securityBlue: '#2979FF',
        bg: '#0a0a0a',
        card: '#111',
        border: '#1a1a1a',
        textMuted: '#a1a1aa' // Brightened for visibility
    };

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // 1. FACILITY VITALS
    const VitalsRow = () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {[
                { label: '⚡ EV NETWORK', val: '8/10', sub: 'Bays Active', color: COLORS.neonGreen },
                { label: '💧 WASH QUEUE', val: '05', sub: 'Bottleneck! (+12m)', color: COLORS.safetyYellow },
                { label: '🔧 HARDWARE HEALTH', val: '98.5%', sub: '2 Sensors Offline', color: COLORS.neonRed, action: 'View →' },
                { label: '👷 ACTIVE TECHS', val: '04', sub: 'On Duty Floor', color: COLORS.safetyYellow }
            ].map((stat, idx) => (
                <div key={idx} style={{ 
                    background: COLORS.card, border: `1px solid ${COLORS.border}`, 
                    borderRadius: '24px', padding: '1.75rem', position: 'relative', overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: stat.color }} />
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: COLORS.textMuted, letterSpacing: '2px', marginBottom: '8px' }}>{stat.label}</div>
                    <div style={{ fontSize: '3.5rem', fontWeight: '900', color: '#fff', lineHeight: '1' }}>{stat.val}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: stat.color }}>{stat.sub}</div>
                        {stat.action && (
                            <a href="#sensors" style={{ fontSize: '0.8rem', fontWeight: 'bold', color: COLORS.neonRed, textDecoration: 'none' }}>{stat.action}</a>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );

    // 2. URGENT TRIAGE BOARD (LEFT)
    const TriageBoard = () => (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '32px', padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>Urgent Dispatch Triage</h3>
                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#000', background: COLORS.safetyYellow, padding: '4px 8px', borderRadius: '12px' }}>LVL: PRIORITY-1 [ACTIVE]</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                    { id: 'HW-44', type: 'CRITICAL', title: 'Boom Barrier Gate B - Motor Jammed', loc: 'Level B2 Entry', color: COLORS.neonRed },
                    { id: 'SRV-12', type: 'REQUEST', title: 'Customer Requested Jump-Start', loc: 'Slot C4 - Level B2', color: COLORS.safetyYellow },
                    { id: 'EV-03', type: 'HARDWARE', title: 'EV-Station 03 - Comm Failure', loc: 'Level B1 - EV Zone', color: COLORS.neonRed },
                    { id: 'WSH-05', type: 'QUEUE', title: 'Wash Bay 2 - Water Pressure Drop', loc: 'Level B1 - Wash Zone', color: COLORS.safetyYellow }
                ].map((alert, idx) => (
                    <div key={idx} style={{ 
                        background: '#050505', border: '1px solid #1a1a1a', borderRadius: '20px', 
                        padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        position: 'relative', borderLeft: `4px solid ${alert.color}`,
                        boxShadow: `inset 10px 0 20px ${alert.color}05`
                    }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    fontWeight: '900', 
                                    color: alert.color, 
                                    letterSpacing: '1px',
                                    background: `rgba(${alert.color === COLORS.neonRed ? '239, 68, 68' : '255, 193, 7'}, 0.1)`,
                                    padding: '2px 6px',
                                    borderRadius: '4px'
                                }}>{alert.type}</span>
                                <span style={{ color: '#333' }}>|</span>
                                <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#444' }}>ID: {alert.id}</span>
                            </div>
                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{alert.title}</div>
                            <div style={{ fontSize: '0.75rem', color: '#666', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Clock size={12} /> Live since {idx + 2}m ago • {alert.loc}
                            </div>
                        </div>
                        <button style={{ 
                            background: COLORS.safetyYellow, color: '#050505', border: 'none', 
                            padding: '12px 20px', borderRadius: '12px', fontWeight: '900', fontSize: '0.75rem',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                            boxShadow: `0 0 20px ${COLORS.safetyYellow}22`
                        }}>
                            DISPATCH TECH <ArrowRight size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );

    // 3. PREMIUM SERVICES TELEMETRY (RIGHT)
    const TelemetryGrid = () => {
        const getBatteryColor = (val) => {
            if (val >= 80) return COLORS.neonGreen;
            if (val >= 40) return COLORS.safetyYellow;
            return COLORS.neonRed;
        };

        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* EV GRID */}
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '32px', padding: '2rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.5rem', color: COLORS.neonGreen }}>⚡ PREMIUM EV GRID</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                        {[
                            { id: 'B1', val: 82 }, { id: 'B2', val: 45 }, { id: 'B3', val: 99 },
                            { id: 'B4', val: 12 }, { id: 'B5', val: 68 }, { id: 'B6', val: 100 }
                        ].map(bay => (
                            <div key={bay.id} style={{ 
                                background: '#050505', border: '1px solid #1a1a1a', borderRadius: '16px', 
                                padding: '12px', textAlign: 'center' 
                            }}>
                                <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold', marginBottom: '6px' }}>BAY {bay.id}</div>
                                <Battery size={20} color={getBatteryColor(bay.val)} style={{ marginBottom: '4px' }} />
                                <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#fff' }}>{bay.val}%</div>
                                {bay.val === 100 && (
                                    <button style={{ 
                                        marginTop: '8px', width: '100%', background: 'linear-gradient(45deg, #FFC107, #FF8F00)', border: 'none',
                                        padding: '6px', borderRadius: '8px', fontSize: '0.65rem', fontWeight: 'bold', color: '#000', cursor: 'pointer',
                                        boxShadow: '0 4px 10px rgba(255, 193, 7, 0.3)'
                                    }}>
                                        🛎️ PING VALET
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* WASH PIPELINE */}
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: '32px', padding: '2rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.5rem', color: COLORS.safetyYellow }}>💧 WASH PIPELINE</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { id: 'BAY A', status: 'FOAMING', car: 'BMW MH-01', p: 40, active: true },
                            { id: 'BAY B', status: 'DRYING', car: 'AUDI DL-8C', p: 85, active: true },
                            { id: 'BAY C', status: 'IDLE', car: 'None', p: 0, active: false }
                        ].map(bay => (
                            <div key={bay.id} style={{ background: '#050505', borderRadius: '16px', padding: '16px', border: '1px solid #1a1a1a', opacity: bay.active ? 1 : 0.5 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#888' }}>{bay.id} : {bay.car}</span>
                                    <span style={{ fontSize: '0.65rem', fontWeight: '900', color: bay.active ? COLORS.safetyYellow : '#444' }}>{bay.status}</span>
                                </div>
                                {bay.active && (
                                    <div style={{ height: '6px', background: '#111', borderRadius: '10px', overflow: 'hidden' }}>
                                        <div style={{ width: `${bay.p}%`, height: '100%', background: COLORS.safetyYellow }} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    // 4. MAINTENANCE FEED (BOTTOM)
    const MaintenanceFeed = () => (
        <div style={{ background: '#050505', border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '1.5rem', height: 'auto', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem', color: '#fff' }}>
                <Terminal size={18} />
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px' }}>LIVE MAINTENANCE INFRASTRUCTURE FEED</span>
            </div>
            <div style={{ fontFamily: '"Cascadia Code", "Fira Code", monospace', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ background: COLORS.neonRed, color: '#000', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>CRITICAL</span>
                    <span style={{ color: '#aaa' }}>14:22:01 - Sector B2 Occupancy Sensor (Node 44) Offline. Auto-creating Work Order...</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ background: '#444', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>INFO</span>
                    <span style={{ color: '#aaa' }}>14:21:45 - Level A1 HVAC recalibration completed. Systems optimal.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ background: COLORS.safetyYellow, color: '#000', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>ALERT</span>
                    <span style={{ color: '#aaa' }}>14:20:12 - Gate B motor heat spike detected (68°C). Monitoring...</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ background: COLORS.neonGreen, color: '#000', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>STATUS</span>
                    <span style={{ color: '#aaa' }}>14:18:30 - EV Supercharger EV-104 handshake successful. Charging started.</span>
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflowY: 'auto' }} className="custom-scroll">
            <VitalsRow />
            
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                <TriageBoard />
                <TelemetryGrid />
            </div>

            <MaintenanceFeed />

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ServiceHome;
