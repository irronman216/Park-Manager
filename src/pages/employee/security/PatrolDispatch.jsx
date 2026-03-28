import React, { useState, useEffect } from 'react';
import { 
    AlertTriangle, ShieldAlert, Timer, CheckCircle, 
    Navigation, UserPlus, Info, Check, X, Camera,
    Download, RefreshCcw, Bell, Share2, MapPin,
    AlertCircle, ChevronRight
} from 'lucide-react';

const PatrolDispatch = () => {
    // STATE: Incidents Lifecycle
    const [incidents, setIncidents] = useState([
        { 
            id: 'INC-7701', 
            location: 'LEVEL B2 • SECTOR C', 
            report: 'Valet Ramesh reports unauthorized vehicle blocking the VIP ramp.', 
            urgency: 'high', 
            type: 'Security Threat', 
            status: 'pending', 
            createdAt: Date.now() - 252000, // 4m 12s ago
            lastDate: '28 Mar'
        },
        { 
            id: 'INC-7705', 
            location: 'LOBBY EAST • RAMP A', 
            report: 'Customer requesting assistance with a dead car battery.', 
            urgency: 'medium', 
            type: 'Assistance', 
            status: 'pending', 
            createdAt: Date.now() - 45000, // 45s ago
            lastDate: '28 Mar'
        },
        { 
            id: 'INC-7690', 
            location: 'VALET HUB • MAIN PKG', 
            report: 'Suspicious individual loitering near key drop zone.', 
            urgency: 'high', 
            type: 'Security Threat', 
            status: 'en_route', 
            actor: 'Guard Rohit P.',
            createdAt: Date.now() - 480000, 
            lastDate: '28 Mar'
        },
        { 
            id: 'INC-7650', 
            location: 'LEVEL B1 • ELEVATOR 4', 
            report: 'Minor parking scrape reported on pillar C-42.', 
            urgency: 'medium', 
            type: 'Audit Log', 
            status: 'resolved', 
            actor: 'Guard Vikram S.',
            resCode: 'Handled Verbally',
            createdAt: Date.now() - 3600000, // 1h ago
            lastDate: '28 Mar'
        }
    ]);

    const [isExporting, setIsExporting] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [currentTime, setCurrentTime] = useState(Date.now());
    
    // UPDATING TIMERS
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatElapsedTime = (start) => {
        const diff = Math.floor((currentTime - start) / 1000);
        const mins = Math.floor(diff / 60);
        const secs = diff % 60;
        return `${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
    };

    const isDelayed = (start) => (currentTime - start) > 300000; // 5 mins

    // HANDLERS
    const acceptDispatch = (id) => {
        setIncidents(incidents.map(inc => inc.id === id ? { ...inc, status: 'en_route', actor: 'Guard You' } : inc));
    };

    const markArrived = (id) => {
        setIncidents(incidents.map(inc => inc.id === id ? { ...inc, arrived: true } : inc));
    };

    const resolveIncident = (inc) => {
        setSelectedIncident(inc);
    };

    const finalizeResolution = (code) => {
        setIncidents(incidents.map(inc => inc.id === selectedIncident.id ? { ...inc, status: 'resolved', resCode: code } : inc));
        setSelectedIncident(null);
    };

    const handleExport = () => {
        setIsExporting(true);
        setTimeout(() => {
            setIsExporting(false);
            alert('PDF SUCCESS: Shift Dispatch Report Generated (28 Mar • 14:35:31)');
        }, 2000);
    };

    const Column = ({ title, status, count, color }) => (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0.5rem' }}>
                <h3 style={{ fontSize: '0.8rem', color: '#666', fontWeight: 'bold', letterSpacing: '1px' }}>
                    <span style={{ color }}>●</span> {title.toUpperCase()}
                </h3>
                <span style={{ background: '#111', color: '#888', padding: '2px 8px', borderRadius: '12px', fontSize: '0.7rem' }}>{count}</span>
            </div>
            
            <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {incidents.filter(inc => inc.status === status).map(inc => (
                    <div 
                        key={inc.id}
                        style={{ 
                            background: '#0a0a0a', border: '1px solid #1a1a1a', 
                            borderLeft: `4px solid ${inc.urgency === 'high' ? '#ef4444' : '#FFAB00'}`,
                            borderRadius: '12px', padding: '1.5rem',
                            boxShadow: `0 0 15px ${inc.urgency === 'high' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(255, 171, 0, 0.05)'}`,
                            opacity: inc.status === 'resolved' ? 0.6 : 1,
                            transition: 'all 0.3s'
                        }}
                        className={inc.status === 'pending' && isDelayed(inc.createdAt) ? 'pulse-delayed' : ''}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                            <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>{inc.id}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: isDelayed(inc.createdAt) && inc.status !== 'resolved' ? '#ef4444' : '#666' }}>
                                <Timer size={14} /> {formatElapsedTime(inc.createdAt)}
                            </div>
                        </div>

                        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.75rem', letterSpacing: '0.5px' }}>{inc.location}</h2>
                        
                        <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: '1.5', marginBottom: '1.5rem', minHeight: '3em' }}>{inc.report}</p>

                        {inc.status === 'pending' && (
                            <button 
                                onClick={() => acceptDispatch(inc.id)}
                                style={{ 
                                    width: '100%', padding: '12px', background: '#2979FF', border: 'none', 
                                    color: '#fff', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer',
                                    textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.75rem'
                                }}
                            >
                                Accept Dispatch
                            </button>
                        )}

                        {inc.status === 'en_route' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {!inc.arrived ? (
                                        <button 
                                            onClick={() => markArrived(inc.id)}
                                            style={{ flex: 1, padding: '10px', background: '#00E676', border: 'none', color: '#000', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                                        >
                                            <MapPin size={14} /> Mark Arrived
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => resolveIncident(inc)}
                                            style={{ flex: 1, padding: '10px', background: '#fff', border: 'none', color: '#000', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                                        >
                                            <CheckCircle size={14} /> RESOLVE MISSION 
                                        </button>
                                    )}
                                    <button style={{ 
                                        padding: '10px', background: 'rgba(239, 68, 68, 0.05)', 
                                        border: '1px solid rgba(239, 68, 68, 0.2)', color: '#ef4444', 
                                        borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s'
                                    }} className="panic-btn-hover">
                                        <Bell size={16} />
                                    </button>
                                </div>
                                <div style={{ fontSize: '0.7rem', color: '#444', textAlign: 'center', fontStyle: 'italic' }}>Active Mission: {inc.actor}</div>
                            </div>
                        )}

                        {inc.status === 'resolved' && (
                            <div style={{ borderTop: '1px solid #111', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.7rem', background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '2px 8px', borderRadius: '4px' }}>{inc.resCode}</span>
                                    <span style={{ fontSize: '0.7rem', color: '#333' }}>{inc.lastDate}</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', position: 'relative', overflow: 'hidden', padding: '0 1rem 1rem 1rem' }}>
            
            {/* AUDIT & NAVIGATION BAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#111', padding: '8px 16px', borderRadius: '8px', border: '1px solid #222', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ShieldAlert size={16} color="#ef4444" />
                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>SENTRY_DISPATCH_v2.4</span>
                    </div>
                    <div style={{ color: '#444', fontSize: '0.85rem' }}>Active Shift History: 12 Resolves</div>
                </div>
                
                <button 
                    onClick={handleExport}
                    disabled={isExporting}
                    style={{ 
                        background: 'transparent', border: '1px solid #2979FF', color: '#2979FF', 
                        padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.3s'
                    }}
                >
                    {isExporting ? <RefreshCcw size={16} className="spin-anim" /> : <Download size={16} />} 
                    {isExporting ? 'GENERATING REPORT...' : 'EXPORT SHIFT REPORT'}
                </button>
            </div>

            {/* MISSION BOARD */}
            <div style={{ display: 'flex', gap: '2rem', flex: 1, minHeight: 0 }}>
                <Column 
                    title="Pending Dispatches" 
                    status="pending" 
                    color="#ef4444" 
                    count={incidents.filter(i => i.status === 'pending').length} 
                />
                <Column 
                    title="En Route" 
                    status="en_route" 
                    color="#2979FF" 
                    count={incidents.filter(i => i.status === 'en_route').length} 
                />
                <Column 
                    title="Resolved Missions" 
                    status="resolved" 
                    color="#00E676" 
                    count={incidents.filter(i => i.status === 'resolved').length} 
                />
            </div>

            {/* RESOLUTION MODAL */}
            {selectedIncident && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ width: '450px', background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px', padding: '2.5rem', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>Mission Resolution Audit</h3>
                                <div style={{ fontSize: '0.75rem', color: '#2979FF', fontWeight: 'bold', marginTop: '4px' }}>{selectedIncident.id} | {selectedIncident.location}</div>
                            </div>
                            <button onClick={() => setSelectedIncident(null)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X /></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <div style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '8px' }}>RESOLUTION CODE</div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                    {['False Alarm', 'Handled Verbally', 'Escalated', 'No Action Taken'].map(code => (
                                        <button 
                                            key={code}
                                            onClick={() => finalizeResolution(code)}
                                            style={{ padding: '12px', background: '#111', border: '1px solid #333', color: '#888', borderRadius: '10px', fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s' }}
                                            className="modal-select-btn"
                                        >
                                            {code}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button style={{ 
                                width: '100%', padding: '15px', background: 'rgba(255,255,255,0.03)', 
                                border: '1px dashed #333', color: '#666', borderRadius: '12px', 
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer'
                            }}>
                                <Camera size={18} /> Add Photo Proof (Optional)
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 5px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
                
                .pulse-delayed {
                    animation: delay-pulse 2s infinite alternate;
                }
                @keyframes delay-pulse {
                    from { border-color: #ef4444; }
                    to { border-color: #ef4444; box-shadow: 0 0 20px rgba(239, 68, 68, 0.4); }
                }

                .spin-anim {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                .modal-select-btn:hover {
                    background: #222 !important;
                    border-color: #2979FF !important;
                    color: #fff !important;
                }
                .panic-btn-hover:hover {
                    background: rgba(239, 68, 68, 0.15) !important;
                    border-color: rgba(239, 68, 68, 0.5) !important;
                    box-shadow: 0 0 15px rgba(239, 68, 68, 0.2);
                }
            `}</style>
        </div>
    );
};

export default PatrolDispatch;
