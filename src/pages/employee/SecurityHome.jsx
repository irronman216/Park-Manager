import React, { useState, useEffect } from 'react';
import { adminStore } from '../../data/adminData';
import SentryMap from './components/security/SentryMap';
import ANPRFeed from './components/security/ANPRFeed';
import { 
    ShieldAlert, MonitorPlay, Zap, Power, AlertTriangle, 
    Navigation, Activity, Phone, MessageSquare, Plus,
    Send, Camera, Shield, User, Clock, CheckCircle
} from 'lucide-react';

const SecurityHome = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [showReportModal, setShowReportModal] = useState(false);
    const [incidentForm, setIncidentForm] = useState({ title: '', location: '', type: 'accident', severity: 'med', notes: '' });

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { gateStatus = { entry: 'closed', exit: 'closed' }, recentAlerts = [], incidents = [] } = storeState;

    const handleGateToggle = (gate, action) => {
        adminStore.toggleGate(gate, action);
    };

    const handleReportSubmit = (e) => {
        e.preventDefault();
        adminStore.addIncident({
            title: `[SECURITY] ${incidentForm.title}`,
            location: incidentForm.location,
            reportedBy: 'Security Lead'
        });
        setShowReportModal(false);
        setIncidentForm({ title: '', location: '', type: 'accident', severity: 'med', notes: '' });
    };

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* TOP HEADER: Security Status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', margin: 0 }}>Security Desk</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
                        <div style={{ padding: '4px 12px', background: 'rgba(41, 121, 255, 0.2)', border: '1px solid #2979FF', borderRadius: '4px', color: '#2979FF', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Shield size={14} /> LIVE SECTOR B MONITORING
                        </div>
                        <span style={{ color: '#555', fontSize: '0.8rem' }}>• SHIFT: MORNING (06:00 - 14:00)</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                    <button 
                        onClick={() => setShowReportModal(true)}
                        className="hover-scale hover-glow"
                        style={{ padding: '12px 25px', background: '#FF3D57', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                    >
                        <Plus size={20} /> REPORT INCIDENT
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', flex: 1, minHeight: 0 }}>
                
                {/* COLUMN 1: ANPR MONITOR & GATES */}
                <div style={{ flex: '1.2', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Camera Feeds */}
                    <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        <div style={{ padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <MonitorPlay size={18} color="#2979FF" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Live ANPR Streams</h2>
                        </div>
                        
                        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', padding: '15px' }}>
                            {/* Gate Entry Feed */}
                            <div style={{ position: 'relative', background: '#000', borderRadius: '8px', overflow: 'hidden', border: '1px solid #222' }}>
                                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400" alt="Gate Entry" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                                <div style={{ position: 'absolute', top: '10px', left: '10px', padding: '4px 8px', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(41, 121, 255, 0.5)', borderRadius: '4px', color: '#2979FF', fontSize: '0.65rem', fontWeight: 'bold' }}>CAM-01: ENTRY GATE</div>
                                <div style={{ position: 'absolute', bottom: '10px', right: '10px', color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', fontFamily: 'monospace' }}>REC ● 1080P/60FPS</div>
                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
                                    <div style={{ width: '60px', height: '40px', border: '1px solid rgba(0, 230, 118, 0.5)', position: 'relative' }}>
                                        <div style={{ position: 'absolute', top: -1, left: -1, width: '10px', height: '10px', borderTop: '2px solid #00E676', borderLeft: '2px solid #00E676' }} />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Gate Exit Feed */}
                            <div style={{ position: 'relative', background: '#000', borderRadius: '8px', overflow: 'hidden', border: '1px solid #222' }}>
                                <img src="https://images.unsplash.com/photo-1590674823908-16e6d1c8f420?auto=format&fit=crop&q=80&w=400" alt="Gate Exit" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                                <div style={{ position: 'absolute', top: '10px', left: '10px', padding: '4px 8px', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(41, 121, 255, 0.5)', borderRadius: '4px', color: '#2979FF', fontSize: '0.65rem', fontWeight: 'bold' }}>CAM-02: EXIT GATE</div>
                                <div style={{ position: 'absolute', bottom: '10px', right: '10px', color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', fontFamily: 'monospace' }}>REC ● 1080P/60FPS</div>
                            </div>
                        </div>

                        {/* Gate Control Dashboard */}
                        <div style={{ padding: '20px', background: 'rgba(0,0,0,0.2)', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            
                            {/* Entry Override */}
                            <div className="glass-card" style={{ padding: '15px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#888' }}>ENTRY OVERRIDE</span>
                                    <span style={{ fontSize: '0.7rem', color: gateStatus.entry === 'open' ? '#00E676' : '#FF3D57', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                        {gateStatus.entry}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button 
                                        onClick={() => handleGateToggle('entry', gateStatus.entry === 'open' ? 'close' : 'open')}
                                        style={{ flex: 2, padding: '12px', background: gateStatus.entry === 'open' ? 'rgba(255, 61, 87, 0.1)' : 'rgba(0, 230, 118, 0.1)', border: `1px solid ${gateStatus.entry === 'open' ? '#FF3D57' : '#00E676'}`, borderRadius: '6px', color: gateStatus.entry === 'open' ? '#FF3D57' : '#00E676', fontWeight: 'bold', cursor: 'pointer' }}
                                    >
                                        {gateStatus.entry === 'open' ? 'FORCE CLOSE' : 'FORCE OPEN'}
                                    </button>
                                    <button style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #444', borderRadius: '6px', color: '#888', cursor: 'pointer' }}>
                                        <Phone size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Exit Override */}
                            <div className="glass-card" style={{ padding: '15px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#888' }}>EXIT OVERRIDE</span>
                                    <span style={{ fontSize: '0.7rem', color: gateStatus.exit === 'open' ? '#00E676' : '#FF3D57', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                        {gateStatus.exit}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button 
                                        onClick={() => handleGateToggle('exit', gateStatus.exit === 'open' ? 'close' : 'open')}
                                        style={{ flex: 2, padding: '12px', background: gateStatus.exit === 'open' ? 'rgba(255, 61, 87, 0.1)' : 'rgba(0, 230, 118, 0.1)', border: `1px solid ${gateStatus.exit === 'open' ? '#FF3D57' : '#00E676'}`, borderRadius: '6px', color: gateStatus.exit === 'open' ? '#FF3D57' : '#00E676', fontWeight: 'bold', cursor: 'pointer' }}
                                    >
                                        {gateStatus.exit === 'open' ? 'FORCE CLOSE' : 'FORCE OPEN'}
                                    </button>
                                    <button style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #444', borderRadius: '6px', color: '#888', cursor: 'pointer' }}>
                                        <Phone size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sentry Map Widget */}
                    <div className="glass-card" style={{ height: '320px', overflow: 'hidden' }}>
                        <SentryMap />
                    </div>
                </div>

                {/* COLUMN 2: ANALYTICS & LOGS */}
                <div style={{ flex: '1.2', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* ANPR Log Scroller */}
                    <div className="glass-card" style={{ flex: '1.5', overflow: 'hidden' }}>
                        <ANPRFeed />
                    </div>

                    {/* Recent Security Incidents */}
                    <div className="glass-card" style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Activity size={18} color="#FF3D57" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Security Exceptions</h2>
                        </div>
                        <div style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {incidents.filter(inc => inc.title.includes('[SECURITY]')).length === 0 ? (
                                <div style={{ color: '#444', textAlign: 'center', padding: '20px' }}>No active security exceptions.</div>
                            ) : (
                                incidents.filter(inc => inc.title.includes('[SECURITY]')).map(inc => (
                                    <div key={inc.id} style={{ padding: '12px', background: 'rgba(255, 61, 87, 0.05)', borderRadius: '8px', borderLeft: '3px solid #FF3D57' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>{inc.title.replace('[SECURITY] ', '')}</div>
                                        <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>{inc.location} • {inc.time}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* COLUMN 3: ALERT SIDEBAR (URGENT) */}
                <div style={{ flex: '0.6', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="glass-card" style={{ height: '100%', background: 'rgba(255, 61, 87, 0.03)', border: '1px solid rgba(255, 61, 87, 0.1)', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255, 61, 87, 0.1)', display: 'flex', alignItems: 'center', gap: '10px', color: '#FF3D57' }}>
                            <AlertTriangle size={20} />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>CRITICAL ALERTS</h2>
                        </div>
                        
                        <div style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {recentAlerts.filter(a => a.level === 'high').map(alert => (
                                <div key={alert.id} className="pulse-alert" style={{ padding: '15px', background: 'rgba(255, 61, 87, 0.1)', borderRadius: '10px', border: '1px solid #FF3D57' }}>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#fff', fontWeight: 'bold' }}>{alert.text}</p>
                                    <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginTop: '8px', display: 'block' }}>{alert.time}</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ padding: '20px', background: 'rgba(0,0,0,0.3)' }}>
                            <div style={{ fontSize: '0.75rem', color: '#555', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>Sentry Status</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                    <span style={{ color: '#ccc' }}>Sensor Relay</span>
                                    <span style={{ color: '#00E676' }}>ACTIVE</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                    <span style={{ color: '#ccc' }}>Local Backup</span>
                                    <span style={{ color: '#00E676' }}>100%</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                    <span style={{ color: '#ccc' }}>Last Sync</span>
                                    <span style={{ color: '#888' }}>1s ago</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Report Incident Modal */}
            {showReportModal && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ width: '500px', background: '#111', border: '1px solid rgba(255, 61, 87, 0.3)', borderRadius: '16px', overflow: 'hidden' }}>
                        <div style={{ padding: '20px', background: 'rgba(255, 61, 87, 0.1)', borderBottom: '1px solid rgba(255, 61, 87, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ margin: 0, color: '#FF3D57', fontSize: '1.2rem', fontWeight: 'bold' }}>Security Incident Report</h2>
                            <button onClick={() => setShowReportModal(false)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }}>✕</button>
                        </div>
                        <form onSubmit={handleReportSubmit} style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '8px' }}>Incident Title</label>
                                <input required type="text" placeholder="e.g. Unauthorized Entry Attempt" value={incidentForm.title} onChange={e => setIncidentForm({...incidentForm, title: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff' }} />
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '8px' }}>Location</label>
                                    <input required type="text" placeholder="e.g. B1 Zone C" value={incidentForm.location} onChange={e => setIncidentForm({...incidentForm, location: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '8px' }}>Severity</label>
                                    <select value={incidentForm.severity} onChange={e => setIncidentForm({...incidentForm, severity: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}>
                                        <option value="low">Low (Info)</option>
                                        <option value="med">Medium (Attention)</option>
                                        <option value="high">High (Critical)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '8px' }}>Detailed Notes</label>
                                <textarea rows="4" placeholder="Describe the scene..." value={incidentForm.notes} onChange={e => setIncidentForm({...incidentForm, notes: e.target.value})} style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', resize: 'none' }} />
                            </div>

                            <button type="submit" style={{ width: '100%', padding: '15px', background: '#FF3D57', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', marginTop: '10px' }}>
                                DISPATCH REPORT
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{ __html: `
                .pulse-alert {
                    animation: pulse-border 2s infinite;
                }
                @keyframes pulse-border {
                    0% { border-color: #FF3D57; box-shadow: 0 0 0px rgba(255, 61, 87, 0); }
                    50% { border-color: #FF3D57; box-shadow: 0 0 10px rgba(255, 61, 87, 0.4); }
                    100% { border-color: #FF3D57; box-shadow: 0 0 0px rgba(255, 61, 87, 0); }
                }
            `}} />
        </div>
    );
};

export default SecurityHome;
