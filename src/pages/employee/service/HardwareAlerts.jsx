import React, { useState, useEffect, useRef } from 'react';
import { 
    Activity, ShieldAlert, Cpu, HardDrive, 
    Terminal, Zap, AlertTriangle, ArrowRight,
    RefreshCw, MapPin, Clock,
    Search, Filter, ChevronRight, Play,
    CheckCircle2, XCircle
} from 'lucide-react';

const HardwareAlerts = () => {
    // MOCK DATA: Fleet Health
    const [stats, setStats] = useState({
        uptime: '99.2%',
        anpr: { online: 12, total: 12, status: 'stable' },
        barriers: { online: 3, total: 4, status: 'fault' },
        sensors: { online: 418, total: 420, status: 'warning' }
    });

    // MOCK DATA: Fault Feed
    const [faults, setFaults] = useState([
        { id: 1, device: 'GATE-B-CAM', mac: '8A:B2:C4:DE:90:11', loc: 'North Exit Ramp', severity: 'CRITICAL', error: 'VIDEO_LOSS_TIMEOUT', timeDown: '14m', type: 'Camera' },
        { id: 2, device: 'SNS-B2-045', mac: 'BC:88:E2:C4:44:90', loc: 'Level B2 • Slot 45', severity: 'WARNING', error: 'LOW_BATTERY', timeDown: '2h', type: 'Sensor' },
        { id: 3, device: 'BARRIER-01', mac: '00:1A:2B:3C:4D:5E', loc: 'Main Entrance', severity: 'OFFLINE', error: 'NO_PING_TIMEOUT', timeDown: '5m', type: 'Barrier' },
        { id: 4, device: 'SNS-A1-102', mac: 'CC:99:A1:B2:C3:D4', loc: 'Level A1 • Slot 102', severity: 'WARNING', error: 'SIGNAL_INTERFERENCE', timeDown: '31m', type: 'Sensor' },
    ]);

    const [selectedFault, setSelectedFault] = useState(faults[0]);
    const [logs, setLogs] = useState([
        { id: 1, text: '> Initializing Diagnostic Terminal...', type: 'system' },
        { id: 2, text: `> Target: ${selectedFault.device} [${selectedFault.mac}]`, type: 'info' },
    ]);

    const terminalEndRef = useRef(null);

    // AUTO-SCROLL TERMINAL
    useEffect(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    // SIMULATED PING LOGIC
    const runPing = () => {
        const newLogs = [
            ...logs,
            { id: Date.now() + 1, text: `> Pinging ${selectedFault.device} [192.168.1.44]...`, type: 'info' },
            { id: Date.now() + 2, text: '> Request timed out.', type: 'error' },
            { id: Date.now() + 3, text: '> Attempting remote power-cycle...', type: 'info' },
            { id: Date.now() + 4, text: '> [ERROR] FAILED. Physical intervention required.', type: 'error' },
        ];
        setLogs(newLogs);
    };

    // UI COLORS
    const COLORS = {
        bg: '#0a0a0a',
        terminalBg: '#050505',
        zinc900: '#18181b',
        zinc800: '#27272a',
        critical: '#ef4444',
        warning: '#fbbf24',
        offline: '#52525b',
        stable: '#00E676',
        info: '#3b82f6',
        border: '#222'
    };

    const FleetHealthRow = () => (
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            {/* MASSIVE UPTIME CARD */}
            <div style={{ background: COLORS.zinc900, padding: '1.5rem', borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ background: `${COLORS.stable}15`, padding: '15px', borderRadius: '20px' }}>
                    <Activity color={COLORS.stable} size={32} />
                </div>
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: '900', color: COLORS.stable }}>{stats.uptime}</div>
                    <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>System Health Index</div>
                </div>
            </div>

            {/* ANPR CARD */}
            <div style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <HardDrive size={18} color="#aaa" />
                    <span style={{ fontSize: '0.6rem', color: COLORS.stable, fontWeight: 'bold' }}>STABLE</span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff' }}>{stats.anpr.online}/{stats.anpr.total}</div>
                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>ANPR CAMERAS</div>
            </div>

            {/* BARRIERS CARD */}
            <div style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <Zap size={18} color={COLORS.critical} />
                    <span style={{ fontSize: '0.6rem', color: COLORS.critical, fontWeight: 'bold' }}>1 FAULT</span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff' }}>{stats.barriers.online}/{stats.barriers.total}</div>
                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>BOOM BARRIERS</div>
            </div>

            {/* SENSORS CARD */}
            <div style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <Cpu size={18} color={COLORS.warning} />
                    <span style={{ fontSize: '0.6rem', color: COLORS.warning, fontWeight: 'bold' }}>2 LOW BATTERY</span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff' }}>{stats.sensors.online}/{stats.sensors.total}</div>
                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>OCCUPANCY SENSORS</div>
            </div>
        </div>
    );

    const FaultFeedCard = ({ item }) => (
        <div 
            onClick={() => setSelectedFault(item)}
            style={{ 
                background: selectedFault?.id === item.id ? '#1a1a1a' : COLORS.zinc900,
                borderRadius: '20px', padding: '1.25rem', 
                border: `1px solid ${selectedFault?.id === item.id ? COLORS.info : COLORS.border}`,
                cursor: 'pointer', transition: 'all 0.2s ease',
                display: 'flex', flexDirection: 'column', gap: '15px',
                position: 'relative', overflow: 'hidden',
                flexShrink: 0,
                minHeight: '120px'
            }}>
            {/* SEVERITY ACCENT */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: item.severity === 'CRITICAL' ? COLORS.critical : item.severity === 'WARNING' ? COLORS.warning : COLORS.offline }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ 
                        fontSize: '0.6rem', fontWeight: '900', padding: '2px 8px', borderRadius: '4px',
                        background: `${item.severity === 'CRITICAL' ? COLORS.critical : item.severity === 'WARNING' ? COLORS.warning : COLORS.offline}22`,
                        color: item.severity === 'CRITICAL' ? COLORS.critical : item.severity === 'WARNING' ? COLORS.warning : COLORS.offline
                    }}>
                        {item.severity}
                    </span>
                    <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#fff', letterSpacing: '0.5px' }}>{item.device}</span>
                </div>
                <div style={{ fontSize: '0.7rem', color: '#666', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
                    <Clock size={12} /> {item.timeDown}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '15px', marginTop: '4px' }}>
                <div>
                    <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '900', marginBottom: '4px', letterSpacing: '0.5px' }}>LOCATION</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#aaa', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} color={COLORS.info} /> {item.loc}
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '900', marginBottom: '4px', letterSpacing: '0.5px' }}>ERROR CODE</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '900', color: COLORS.critical, fontFamily: 'monospace', letterSpacing: '1px' }}>{item.error}</div>
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: '2rem' }}>
            <FleetHealthRow />

            <div style={{ display: 'flex', gap: '2rem', flex: 1, minHeight: 0 }}>
                {/* LEFT: FAULT FEED */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', overflowY: 'auto' }} className="custom-scroll">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: '900', color: '#fff', margin: 0 }}>ACTIVE FAULT FEED</h2>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <div style={{ background: '#111', padding: '6px 12px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Filter size={14} color="#555" />
                                <span style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold' }}>SEVERITY: ALL</span>
                            </div>
                        </div>
                    </div>
                    {faults.map(item => (
                        <FaultFeedCard key={item.id} item={item} />
                    ))}
                </div>

                {/* RIGHT: REMOTE DIAGNOSTICS */}
                <div style={{ width: '450px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ 
                        flex: 1, background: '#050505', borderRadius: '24px', 
                        border: `1px solid ${COLORS.border}`, display: 'flex', 
                        flexDirection: 'column', overflow: 'hidden'
                    }}>
                        {/* TERMINAL HEADER */}
                        <div style={{ background: '#111', padding: '12px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Terminal size={16} color={COLORS.stable} />
                                <span style={{ fontSize: '0.7rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>DIAGNOSTICS TERMINAL</span>
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS.critical }} />
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS.warning }} />
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS.stable }} />
                            </div>
                        </div>

                        {/* TERMINAL LOGS */}
                        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', fontFamily: 'monospace' }} className="custom-scroll">
                            {logs.map(log => (
                                <div key={log.id} style={{ 
                                    fontSize: '0.85rem', marginBottom: '8px', 
                                    color: log.type === 'error' ? COLORS.critical : log.type === 'info' ? COLORS.stable : '#888',
                                    textShadow: log.type === 'error' ? `0 0 5px ${COLORS.critical}44` : 'none'
                                }}>
                                    {log.text}
                                </div>
                            ))}
                            <div ref={terminalEndRef} />
                        </div>

                        {/* TERMINAL FOOTER: ACTIONS */}
                        <div style={{ padding: '1.5rem', background: '#0a0a0a', borderTop: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <button 
                                    onClick={runPing}
                                    style={{ 
                                        background: 'transparent', border: `1px solid ${COLORS.border}`, 
                                        borderRadius: '12px', padding: '12px', color: '#fff', 
                                        fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                    }}>
                                    <RefreshCw size={14} /> REMOTE REBOOT
                                </button>
                                <button style={{ 
                                    background: 'transparent', border: `1px solid ${COLORS.border}`, 
                                    borderRadius: '12px', padding: '12px', color: '#fff', 
                                    fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                }}>
                                    <Play size={14} /> RUN TRACERT
                                </button>
                            </div>
                            <button style={{ 
                                background: COLORS.warning, color: '#000', border: 'none',
                                borderRadius: '12px', padding: '14px', fontSize: '0.8rem', fontWeight: '900', 
                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                            }}>
                                <RefreshCw size={16} /> DISPATCH TO TASKBOARD
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default HardwareAlerts;
