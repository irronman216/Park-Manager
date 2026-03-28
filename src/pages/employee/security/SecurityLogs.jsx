import React, { useState, useEffect } from 'react';
import { 
    Search, Filter, ShieldAlert, Clock, Download, 
    Share2, Camera, User, HardDrive, AlertTriangle, 
    CheckCircle2, X, ChevronRight, Sliders, Calendar,
    FileText, Zap, Globe, Cpu, Info, RefreshCcw
} from 'lucide-react';

const SecurityLogs = () => {
    // STATE: Logs & Filtering
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLog, setSelectedLog] = useState(null);
    const [filterSeverity, setFilterSeverity] = useState('All');
    const [filterTime, setFilterTime] = useState('24h');
    const [isExporting, setIsExporting] = useState(false);
    const [showAdvanced, setShowAdvanced] = useState(false);
    
    // MOCK DATA: Exception Logs
    const [logs, setLogs] = useState([
        { 
            id: 'EX-9021', 
            date: '28 Mar',
            time: '14:02:11', 
            event: 'FORCED OPEN', 
            severity: 'Critical', 
            location: 'Gate A - North Entry', 
            actor: 'Vikram S. (Manual)', 
            plate: 'MH-12-RS-4455',
            notes: 'Emergency vehicle bypass authorized by supervisor.',
            telemetry: { voltage: '240V', status: 'Override Active', sensor: 'Optical-12' },
            snapshot: 'https://images.unsplash.com/photo-1590674899484-14264629633c?q=80&w=400&auto=format&fit=crop'
        },
        { 
            id: 'EX-9022', 
            date: '28 Mar',
            time: '13:58:45', 
            event: 'WATCHLIST MATCH', 
            severity: 'Critical', 
            location: 'Gate B - Main Exit', 
            actor: 'System AI', 
            plate: 'KA-05-PV-1100',
            notes: 'High-threat vehicle blacklist hit. Security dispatch notified.',
            telemetry: { voltage: '238V', status: 'Auto-Locked', sensor: 'ANPR-02' },
            snapshot: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=400&auto=format&fit=crop'
        },
        { 
            id: 'EX-8904', 
            date: '27 Mar',
            time: '13:45:22', 
            event: 'TAILGATING DETECTED', 
            severity: 'Warning', 
            location: 'Ramp B1 - Inbound', 
            actor: 'System AI', 
            plate: 'UNRECOGNIZED',
            notes: 'Multiple vehicle detection on single session entry.',
            telemetry: { voltage: '240V', status: 'Logging Only', sensor: 'Induction-Loop-4' },
            snapshot: 'https://images.unsplash.com/photo-1506521743604-5853240e9499?q=80&w=400&auto=format&fit=crop'
        },
        { 
            id: 'EX-8890', 
            date: '26 Mar',
            time: '12:20:10', 
            event: 'MANUAL WALK-IN', 
            severity: 'Info', 
            location: 'Gate A - North Entry', 
            actor: 'Priya V. (Manual)', 
            plate: 'DL-4C-NE-1104',
            notes: 'Dispenser jam, issued physical parking slip.',
            telemetry: { voltage: '242V', status: 'Ready', sensor: 'Optical-12' },
            snapshot: 'https://images.unsplash.com/photo-1621243804936-775306a8f2e3?q=80&w=400&auto=format&fit=crop'
        },
        { 
            id: 'EX-8812', 
            date: '25 Mar',
            time: '11:05:55', 
            event: 'SENSOR SYNC FAIL', 
            severity: 'Warning', 
            location: 'Ramp B2 - Level Select', 
            actor: 'System AI', 
            plate: 'N/A',
            notes: 'Induction loop mismatch with ANPR trigger frame.',
            telemetry: { voltage: '235V', status: 'Degraded', sensor: 'Loop-Sync-B' },
            snapshot: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&auto=format&fit=crop'
        }
    ]);

    // FILTER LOGIC
    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.plate.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              log.actor.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSeverity = filterSeverity === 'All' || log.severity === filterSeverity;
        return matchesSearch && matchesSeverity;
    });

    // EXPORT HANDLER
    const handleExport = () => {
        setIsExporting(true);
        setTimeout(() => {
            setIsExporting(false);
            alert('PDF SUCCESS: System Log Exported (Encrypted - SHIFT_B_AUDIT.pdf)');
        }, 2000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%', position: 'relative', overflow: 'hidden' }}>
            
            {/* TOP: ADVANCED QUERY ENGINE */}
            <div style={{ 
                background: 'rgba(255, 255, 255, 0.02)', border: '1px solid #1a1a1a', 
                borderRadius: '16px', padding: '1.5rem', display: 'flex', gap: '1rem',
                alignItems: 'center', backdropFilter: 'blur(10px)'
            }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={18} style={{ position: 'absolute', left: '15px', top: '15px', color: '#444' }} />
                    <input 
                        type="text" 
                        placeholder="Search Plate, Ticket ID, or Actor..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ 
                            width: '100%', background: '#0a0a0a', border: '1px solid #222', 
                            padding: '14px 14px 14px 45px', borderRadius: '12px', color: '#fff', 
                            fontSize: '0.9rem', outline: 'none' 
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Filter size={14} style={{ position: 'absolute', left: '12px', top: '15px', color: '#666' }} />
                        <select 
                            value={filterSeverity}
                            onChange={(e) => setFilterSeverity(e.target.value)}
                            style={{ background: '#0a0a0a', border: '1px solid #222', padding: '12px 15px 12px 35px', borderRadius: '12px', color: '#888', outline: 'none', appearance: 'none', minWidth: '140px' }}
                        >
                            <option>All Severities</option>
                            <option>Critical</option>
                            <option>Warning</option>
                            <option>Info</option>
                        </select>
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Calendar size={14} style={{ position: 'absolute', left: '12px', top: '15px', color: '#666' }} />
                        <select 
                            value={filterTime}
                            onChange={(e) => setFilterTime(e.target.value)}
                            style={{ background: '#0a0a0a', border: '1px solid #222', padding: '12px 15px 12px 35px', borderRadius: '12px', color: '#888', outline: 'none', appearance: 'none', minWidth: '140px' }}
                        >
                            <option value="24h">Last 24 Hours</option>
                            <option value="3d">Last 3 Days</option>
                            <option value="7d">Last 7 Days</option>
                        </select>
                    </div>

                    <button 
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        style={{ 
                            background: showAdvanced ? '#2979FF20' : '#0a0a0a', 
                            border: `1px solid ${showAdvanced ? '#2979FF50' : '#222'}`, 
                            padding: '12px 15px', borderRadius: '12px', color: showAdvanced ? '#2979FF' : '#888',
                            transition: 'all 0.3s'
                        }}
                    >
                        <Sliders size={16} />
                    </button>
                </div>

                <div style={{ marginLeft: 'auto' }}>
                    <button 
                        onClick={handleExport}
                        disabled={isExporting}
                        style={{ 
                            background: isExporting ? 'rgba(41,121,255,0.1)' : 'transparent', 
                            border: '1px solid #2979FF', 
                            color: '#2979FF', 
                            padding: '12px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.3s',
                            boxShadow: isExporting ? '0 0 20px rgba(41,121,255,0.2)' : 'none'
                        }}
                    >
                        {isExporting ? <RefreshCcw size={16} className="spin-anim" /> : <Download size={16} />} 
                        {isExporting ? 'GENERATING ENCRYPTED PDF...' : 'EXPORT SHIFT REPORT'}
                    </button>
                </div>
            </div>

            {/* ADVANCED FILTER PANEL (Toggled by Sliders) */}
            {showAdvanced && (
                <div style={{ 
                    background: 'rgba(41,121,255,0.03)', border: '1px solid rgba(41,121,255,0.1)', 
                    borderRadius: '16px', padding: '1.25rem', display: 'flex', gap: '2rem',
                    animation: 'fadeIn 0.3s ease-out'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold' }}>LOCATION CONTEXT</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {['Gate A', 'Gate B', 'Ramp B1', 'Ramp B2'].map(loc => (
                                <span key={loc} style={{ padding: '4px 10px', background: '#111', border: '1px solid #222', borderRadius: '6px', fontSize: '0.75rem', color: '#666', cursor: 'pointer' }}>{loc}</span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* TABLE: IMMUTABLE LEDGER */}
            <div style={{ 
                flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', 
                background: 'rgba(0,0,0,0.2)', border: '1px solid #111', borderRadius: '20px'
            }}>
                <div style={{ overflowY: 'auto', flex: 1 }} className="custom-scroll">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ position: 'sticky', top: 0, background: '#050505', zIndex: 10 }}>
                            <tr style={{ borderBottom: '1px solid #111' }}>
                                <th style={{ padding: '1.25rem', color: '#444', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1px' }}>TIMESTAMP</th>
                                <th style={{ padding: '1.25rem', color: '#444', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1px' }}>EVENT / SEVERITY</th>
                                <th style={{ padding: '1.25rem', color: '#444', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1px' }}>TELEMETRY / LOCATION</th>
                                <th style={{ padding: '1.25rem', color: '#444', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1px' }}>ACTOR</th>
                                <th style={{ padding: '1.25rem', color: '#444', fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1px' }}>EVIDENCE</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLogs.map(log => (
                                <tr 
                                    key={log.id} 
                                    onClick={() => setSelectedLog(log)}
                                    style={{ 
                                        borderBottom: '1px solid #0a0a0a', cursor: 'pointer', 
                                        transition: 'background 0.2s', background: selectedLog?.id === log.id ? 'rgba(41,121,255,0.05)' : 'transparent'
                                    }}
                                    className="log-row-hover"
                                >
                                    <td style={{ padding: '1.25rem', fontFamily: 'monospace', color: '#666', fontSize: '0.85rem' }}>
                                        <div style={{ color: '#aaa', fontWeight: 'bold', fontSize: '0.7rem', marginBottom: '4px' }}>{log.date}</div>
                                        <div style={{ letterSpacing: '1px' }}>{log.time}</div>
                                    </td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ 
                                                width: '8px', height: '8px', borderRadius: '50%', 
                                                background: log.severity === 'Critical' ? '#ef4444' : log.severity === 'Warning' ? '#FFAB00' : '#00E676',
                                                boxShadow: `0 0 10px ${log.severity === 'Critical' ? '#ef4444' : log.severity === 'Warning' ? '#FFAB00' : '#00E676'}`
                                            }}></div>
                                            <div>
                                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: log.severity === 'Critical' ? '#ef4444' : '#fff' }}>[{log.severity.toUpperCase()}] {log.event}</div>
                                                <div style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>{log.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <div style={{ fontSize: '0.85rem', color: '#888' }}>{log.location}</div>
                                        <div style={{ fontSize: '0.7rem', color: '#444' }}>{log.telemetry.sensor} | {log.telemetry.voltage}</div>
                                    </td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                                            <User size={14} color="#444" />
                                            <span style={{ color: log.actor === 'System AI' ? '#2979FF' : '#bbb' }}>{log.actor}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <button className="view-btn-tactile">
                                            <Camera size={14} /> VIEW
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* FORENSIC INVESTIGATION DRAWER */}
            {selectedLog && (
                <div style={{ 
                    position: 'absolute', top: 0, right: 0, bottom: 0, width: '400px', 
                    background: '#0a0a0a', borderLeft: '1px solid #222', zIndex: 100,
                    boxShadow: '-20px 0 60px rgba(0,0,0,0.8)', padding: '2rem',
                    display: 'flex', flexDirection: 'column', gap: '2rem',
                    animation: 'drawerSlide 0.4s ease-out forwards'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FileText size={20} color="#2979FF" /> FORENSIC REPORT
                        </h2>
                        <button onClick={() => setSelectedLog(null)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X /></button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* HIGH-RES SNAPSHOT */}
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '10px', left: '10px', background: '#FF3D00', color: '#fff', fontSize: '0.6rem', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>EX-IMAGE-TR-01</div>
                            <img 
                                src={selectedLog.snapshot} 
                                style={{ width: '100%', borderRadius: '16px', aspectRadio: '16/9', objectFit: 'cover', border: '1px solid #111' }}
                                alt="CCTV Snapshot"
                            />
                        </div>

                        {/* HARDWARE TELEMETRY */}
                        <div style={{ background: '#050505', borderRadius: '16px', border: '1px solid #111', padding: '1.25rem' }}>
                            <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '1rem' }}>HARDWARE TELEMETRY</div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <div style={{ color: '#666', fontSize: '0.7rem' }}>Barrier Voltage</div>
                                    <div style={{ color: '#00E676', fontWeight: 'bold' }}>{selectedLog.telemetry.voltage}</div>
                                </div>
                                <div>
                                    <div style={{ color: '#666', fontSize: '0.7rem' }}>Sensor Status</div>
                                    <div style={{ color: '#2979FF', fontWeight: 'bold' }}>{selectedLog.telemetry.status}</div>
                                </div>
                            </div>
                        </div>

                        {/* GUARD NOTES */}
                        <div>
                            <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '0.5rem' }}>AUDIT NOTES</div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid #111', fontSize: '0.85rem', color: '#888', fontStyle: 'italic', lineHeight: '1.5' }}>
                                "{selectedLog.notes}"
                            </div>
                        </div>

                        <button style={{ width: '100%', background: '#222', color: '#fff', border: 'none', padding: '1rem', borderRadius: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <Share2 size={18} /> FLAG FOR MANAGEMENT
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #111; border-radius: 20px; }
                .log-row-hover:hover { background: rgba(255,255,255,0.02) !important; }
                .view-btn-tactile {
                    background: rgba(255,255,255,0.05);
                    border: 1px solid #222;
                    padding: 8px 12px;
                    border-radius: 8px;
                    color: #bbb;
                    font-size: 0.75rem;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .view-btn-tactile:hover {
                    background: rgba(255,255,255,0.1);
                    border-color: #444;
                    color: #fff;
                    transform: translateY(-1px);
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes drawerSlide {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .spin-anim {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default SecurityLogs;
