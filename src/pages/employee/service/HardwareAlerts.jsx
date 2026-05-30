import React, { useState, useEffect, useRef } from 'react';
import { 
    Activity, Shield, AlertTriangle, Radio, 
    Wifi, WifiOff, Zap, Camera, HardDrive, 
    ChevronRight, ExternalLink, RefreshCcw as RefreshCw, 
    ArrowRight, Terminal, X,
    Loader2, MapPin, Clock, Filter, Cpu, Play
} from 'lucide-react';
import { useEmployeeServiceHub } from '../../../context/EMPLOYEE/EmployeeServiceHUB';

const HardwareAlerts = () => {
    const { stats, faults, isLoading, resolveFault } = useEmployeeServiceHub();
    const [selectedFault, setSelectedFault] = useState(null);
    const [logs, setLogs] = useState([
        { id: 1, text: '> Initializing Diagnostic Terminal...', type: 'system' },
    ]);

    const [isTerminalVisible, setIsTerminalVisible] = useState(true);
    const [terminalSize, setTerminalSize] = useState('normal'); // 'normal', 'minimized', 'maximized'

    const terminalEndRef = useRef(null);

    // Default to first fault if none selected
    const currentFault = selectedFault || faults[0];

    // AUTO-SCROLL TERMINAL
    useEffect(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    // SIMULATED PING LOGIC
    const runPing = () => {
        if (!currentFault) return;
        
        const lines = [
            { text: `> Pinging ${currentFault.device} [${currentFault.mac}]...`, type: 'info' },
            { text: '> Request timed out.', type: 'error' },
            { text: '> Attempting remote power-cycle...', type: 'info' },
            { text: '> [ERROR] FAILED. Physical intervention required.', type: 'error' },
        ];

        setLogs(prev => [...prev, { id: Date.now(), text: `> Initiating ping sequence for ${currentFault.device}...`, type: 'system' }]);

        lines.forEach((line, index) => {
            setTimeout(() => {
                setLogs(prev => [...prev, { id: Date.now() + index + 1, ...line }]);
            }, (index + 1) * 800);
        });
    };

    const runTracert = () => {
        if (!currentFault) return;
        
        const lines = [
            { text: `> Tracing route to ${currentFault.device} [${currentFault.mac}]...`, type: 'info' },
            { text: '> Hop 1: 192.168.1.1 (Gateway) - 2ms', type: 'system' },
            { text: '> Hop 2: 10.0.4.22 (Switch-B4) - 5ms', type: 'system' },
            { text: '> Hop 3: * * * (Request timed out)', type: 'error' },
            { text: '> Trace complete. Point of failure identified at Switch-B4.', type: 'error' },
        ];

        setLogs(prev => [...prev, { id: Date.now(), text: `> Initiating traceroute for ${currentFault.device}...`, type: 'system' }]);

        lines.forEach((line, index) => {
            setTimeout(() => {
                setLogs(prev => [...prev, { id: Date.now() + index + 1, ...line }]);
            }, (index + 1) * 600);
        });
    };

    const handleDispatch = () => {
        if (!currentFault) return;
        
        setLogs(prev => [...prev, { id: Date.now(), text: `> Dispatching work order for ${currentFault.device} to Active Taskboard...`, type: 'info' }]);
        
        setTimeout(() => {
            setLogs(prev => [...prev, { id: Date.now() + 1, text: '> Work order #WO-2026-088 created successfully.', type: 'info' }]);
            setLogs(prev => [...prev, { id: Date.now() + 2, text: `> Removing ${currentFault.device} from active fault feed.`, type: 'system' }]);
            
            setTimeout(() => {
                resolveFault(currentFault.id);
                setSelectedFault(null);
            }, 1500);
        }, 1000);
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
                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>ANPR Cameras</div>
            </div>

            {/* BARRIERS CARD */}
            <div style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <Zap size={18} color={COLORS.critical} />
                    <span style={{ fontSize: '0.6rem', color: COLORS.critical, fontWeight: 'bold' }}>1 Fault</span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff' }}>{stats.barriers.online}/{stats.barriers.total}</div>
                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>Boom Barriers</div>
            </div>

            {/* SENSORS CARD */}
            <div style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <Cpu size={18} color={COLORS.warning} />
                    <span style={{ fontSize: '0.6rem', color: COLORS.warning, fontWeight: 'bold' }}>2 Low Battery</span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '900', color: '#fff' }}>{stats.sensors.online}/{stats.sensors.total}</div>
                <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>Occupancy Sensors</div>
            </div>
        </div>
    );

    const FaultFeedCard = ({ item }) => (
        <div 
            onClick={() => setSelectedFault(item)}
            style={{ 
                background: selectedFault?.id === item.id ? '#1a1a1a' : COLORS.zinc900,
                borderRadius: '20px', padding: '1.25rem', 
                border: `1px solid ${selectedFault?.id === item.id ? COLORS.warning : COLORS.border}`,
                cursor: 'pointer', transition: 'all 0.2s ease',
                display: 'flex', flexDirection: 'column', gap: '15px',
                position: 'relative', overflow: 'hidden',
                flexShrink: 0,
                minHeight: '120px',
                opacity: selectedFault?.id === item.id ? 1 : 0.8,
                boxShadow: selectedFault?.id === item.id ? `0 4px 20px ${COLORS.warning}11` : 'none'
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
                        <MapPin size={12} color={COLORS.warning} /> {item.loc}
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: '900', marginBottom: '4px', letterSpacing: '0.5px' }}>ERROR CODE</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '900', color: COLORS.critical, fontFamily: 'monospace', letterSpacing: '1px' }}>{item.error}</div>
                </div>
            </div>
        </div>
    );

    if (isLoading) {
        return (
            <div style={{ height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                <Loader2 size={40} className="animate-spin" />
                <p style={{ fontWeight: 'bold', letterSpacing: '1px' }}>INITIALIZING IOT DIAGNOSTICS...</p>
            </div>
        );
    }

    const activeFault = currentFault;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', padding: '0 1rem 1rem' }}>
            <FleetHealthRow />

            <div style={{ display: 'flex', gap: '2rem', flex: 1, minHeight: 0 }}>
                {/* LEFT: FAULT FEED */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', overflowY: 'auto' }} className="custom-scroll">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: '900', color: '#fff', margin: 0 }}>Active Fault Feed</h2>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <div style={{ background: '#111', padding: '6px 12px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Filter size={14} color="#555" />
                                <span style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold' }}>Severity: All</span>
                            </div>
                        </div>
                    </div>
                    {faults.map(item => (
                        <FaultFeedCard key={item.id} item={item} />
                    ))}
                </div>

                {/* RIGHT: REMOTE DIAGNOSTICS */}
                <div style={{ width: '450px', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
                    {!isTerminalVisible ? (
                        <button 
                            onClick={() => setIsTerminalVisible(true)}
                            style={{ 
                                background: COLORS.zinc900, border: `1px solid ${COLORS.border}`, 
                                borderRadius: '12px', padding: '15px', color: '#fff', 
                                fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                width: '100%'
                            }}>
                            <Terminal size={16} color={COLORS.stable} /> Open Diagnostics Terminal
                        </button>
                    ) : (
                        <div style={{ 
                            width: terminalSize === 'maximized' ? 'auto' : '100%',
                            height: terminalSize === 'minimized' ? '45px' : '100%',
                            flex: terminalSize === 'maximized' ? 1 : (terminalSize === 'minimized' ? 'none' : 1),
                            position: terminalSize === 'maximized' ? 'fixed' : 'relative',
                            top: terminalSize === 'maximized' ? '20px' : 'auto',
                            left: terminalSize === 'maximized' ? '20px' : 'auto',
                            right: terminalSize === 'maximized' ? '20px' : 'auto',
                            bottom: terminalSize === 'maximized' ? '20px' : 'auto',
                            zIndex: terminalSize === 'maximized' ? 1000 : 1,
                            background: '#050505', borderRadius: '24px', 
                            border: `1px solid ${COLORS.border}`, display: 'flex', 
                            flexDirection: 'column', overflow: 'hidden',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: terminalSize === 'maximized' ? '0 20px 50px rgba(0,0,0,0.8)' : 'none'
                        }}>
                            {/* TERMINAL HEADER */}
                            <div style={{ background: '#111', padding: '12px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Terminal size={16} color={COLORS.stable} />
                                    <span style={{ fontSize: '0.7rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>Diagnostics Terminal</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <div 
                                        onClick={() => setIsTerminalVisible(false)}
                                        style={{ width: '12px', height: '12px', borderRadius: '50%', background: COLORS.critical, cursor: 'pointer' }} 
                                        title="Close"
                                    />
                                    <div 
                                        onClick={() => setTerminalSize(terminalSize === 'minimized' ? 'normal' : 'minimized')}
                                        style={{ width: '12px', height: '12px', borderRadius: '50%', background: COLORS.warning, cursor: 'pointer' }} 
                                        title="Minimize"
                                    />
                                    <div 
                                        onClick={() => setTerminalSize(terminalSize === 'maximized' ? 'normal' : 'maximized')}
                                        style={{ width: '12px', height: '12px', borderRadius: '50%', background: COLORS.stable, cursor: 'pointer' }} 
                                        title="Maximize"
                                    />
                                </div>
                            </div>

                            {/* TERMINAL LOGS */}
                            {terminalSize !== 'minimized' && (
                                <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', fontFamily: 'monospace', position: 'relative' }} className="custom-scroll">
                                    {/* SCANLINE EFFECT */}
                                    <div style={{ 
                                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
                                        background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)', 
                                        backgroundSize: '100% 4px', pointerEvents: 'none', opacity: 0.15 
                                    }} />
                                    
                                    {logs.map(log => (
                                        <div key={log.id} 
                                            className="log-line"
                                            style={{ 
                                                fontSize: '0.85rem', marginBottom: '8px', 
                                                color: log.type === 'error' ? COLORS.critical : log.type === 'info' ? COLORS.stable : '#888',
                                                textShadow: log.type === 'error' ? `0 0 5px ${COLORS.critical}44` : log.type === 'info' ? `0 0 5px ${COLORS.stable}44` : 'none'
                                            }}>
                                            {log.text}
                                        </div>
                                    ))}
                                    <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem', color: '#888' }}>
                                        {'>'} <span style={{ 
                                            width: '8px', height: '14px', 
                                            background: COLORS.stable, 
                                            display: 'inline-block', 
                                            animation: 'blink 1s step-end infinite',
                                            marginLeft: '4px'
                                        }} />
                                    </div>
                                    <div ref={terminalEndRef} />
                                </div>
                            )}

                            {/* TERMINAL FOOTER: ACTIONS */}
                            {terminalSize !== 'minimized' && (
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
                                        <button 
                                            onClick={runTracert}
                                            style={{ 
                                                background: 'transparent', border: `1px solid ${COLORS.border}`, 
                                                borderRadius: '12px', padding: '12px', color: '#fff', 
                                                fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                            }}>
                                            <Play size={14} /> RUN TRACERT
                                        </button>
                                    </div>
                                    <button 
                                        onClick={handleDispatch}
                                        style={{ 
                                            background: COLORS.warning, color: '#000', border: 'none',
                                            borderRadius: '12px', padding: '14px', fontSize: '0.8rem', fontWeight: '900', 
                                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                                        }}>
                                        <RefreshCw size={16} color="#000" /> DISPATCH TO TASKBOARD
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
                
                .log-line {
                    animation: fadeIn 0.2s ease-out forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes blink {
                    from, to { opacity: 0; }
                    50% { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default HardwareAlerts;
