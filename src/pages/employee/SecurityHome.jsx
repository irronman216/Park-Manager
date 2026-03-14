import React, { useState, useEffect } from 'react';
import { adminStore } from '../../data/adminData';
import { Link } from 'react-router-dom';
import SentryFloorMap from './components/security/SentryFloorMap';
import ANPRFeed from './components/security/ANPRFeed';
import { 
    ShieldAlert, MonitorPlay, Zap, Power, AlertTriangle, 
    Navigation, Activity, Phone, MessageSquare,
    Plus, Send, Camera, Shield, User, Clock, CheckCircle, Expand,
    ChevronRight, Play
} from 'lucide-react';

const SecurityHome = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [showReportModal, setShowReportModal] = useState(false);
    const [incidentForm, setIncidentForm] = useState({ title: '', location: '', type: 'accident', severity: 'med', notes: '' });

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { gateStatus = { entry: 'closed', exit: 'closed' }, recentAlerts = [] } = storeState;

    const handleGateToggle = (gateId, newState) => {
        adminStore.toggleGate(gateId, newState);
    };

    const handleReportSubmit = (e) => {
        e.preventDefault();
        adminStore.addIncident({
            title: `[SECURITY] ${incidentForm.title}`,
            location: incidentForm.location,
            reportedBy: 'Security Lead',
            severity: incidentForm.severity,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        setShowReportModal(false);
        setIncidentForm({ title: '', location: '', type: 'accident', severity: 'med', notes: '' });
    };

    return (
        <div style={{ padding: '30px', color: '#fff', minHeight: '100vh', background: '#0a0a0a' }} className="animate-fade-in">
            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0, letterSpacing: '-1px' }}>Security Desk</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
                        <div style={{ background: 'rgba(41, 121, 255, 0.15)', color: '#2979FF', padding: '5px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(41, 121, 255, 0.2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Shield size={14} />
                            LIVE SECTOR B MONITORING
                        </div>
                        <span style={{ fontSize: '0.8rem', color: '#444', fontWeight: '500' }}>• SHIFT: MORNING (06:00 - 14:00)</span>
                    </div>
                </div>
                <button 
                    onClick={() => setShowReportModal(true)}
                    className="pulse-critical-button"
                    style={{ 
                        background: '#FF3D57', 
                        color: '#fff', 
                        border: 'none', 
                        padding: '12px 28px', 
                        borderRadius: '10px', 
                        fontWeight: 'bold', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        cursor: 'pointer',
                        fontSize: '0.85rem'
                    }}
                >
                    <Plus size={18} strokeWidth={3} /> REPORT INCIDENT
                </button>
            </div>

            {/* Main Grid Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr) 300px', gap: '20px' }}>
                
                {/* COLUMN 1: FEEDS & MAP */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Live Streams Preview */}
                    <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <MonitorPlay size={20} color="#2979FF" />
                                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>Live Camera Feeds</h2>
                            </div>
                            <Link to="/employee/security/cameras" style={{ fontSize: '0.75rem', color: '#2979FF', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                VIEW FULL GRID <ChevronRight size={14} />
                            </Link>
                        </div>
                        <Link to="/employee/security/cameras" style={{ textDecoration: 'none', display: 'block' }}>
                            <div style={{ height: '160px', borderRadius: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden' }}>
                                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }} />
                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Play size={20} color="#2979FF" />
                                    </div>
                                    <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold', letterSpacing: '1px' }}>INITIALIZING STREAMS...</span>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Sentry Floor Overlay */}
                    <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                            <div>
                                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 5px 0' }}>SENTRY FLOOR OVERLAY</h2>
                                <span style={{ fontSize: '0.75rem', color: '#555', letterSpacing: '1px' }}>B1 LEVEL - ZONE ALPHA</span>
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <div style={{ width: '8px', height: '8px', background: '#FF3D57', borderRadius: '2px' }} />
                                    <span style={{ fontSize: '0.65rem', color: '#888' }}>Incident</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <div style={{ width: '8px', height: '8px', background: '#00E676', borderRadius: '2px' }} />
                                    <span style={{ fontSize: '0.65rem', color: '#888' }}>EV Active</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ height: '350px' }}>
                            <SentryFloorMap />
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '0.7rem', color: '#333', letterSpacing: '1px' }}>SENSORS ONLINE • FEED SECURE</div>
                    </div>
                </div>

                {/* COLUMN 2: SCAN STREAM & EXCEPTIONS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {/* Live ANPR Log */}
                    <div className="glass-card" style={{ height: '520px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflow: 'hidden' }}>
                        <ANPRFeed />
                    </div>

                    {/* Security Exceptions */}
                    <div className="glass-card" style={{ flex: 1, padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Activity size={20} color="#FF3D57" />
                                <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>Security Exceptions</h2>
                            </div>
                            <Link to="/employee/security/logs" style={{ fontSize: '0.75rem', color: '#2979FF', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                VIEW ALL <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {storeState.incidents && storeState.incidents.length > 0 ? (
                                storeState.incidents.map(incident => (
                                    <div key={incident.id} style={{ padding: '15px', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '4px' }}>{incident.title}</div>
                                            <div style={{ fontSize: '0.75rem', color: '#555' }}>{incident.location} • {incident.time}</div>
                                        </div>
                                        <div style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: '4px', background: incident.status === 'pending' ? 'rgba(255,61,87,0.1)' : 'rgba(0,230,118,0.1)', color: incident.status === 'pending' ? '#FF3D57' : '#00E676', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                            {incident.status}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div style={{ height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333', fontSize: '0.9rem' }}>
                                    No active security exceptions.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* COLUMN 3: SIDEBAR */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Critical Alerts */}
                    <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', background: 'rgba(255, 61, 87, 0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                            <ShieldAlert size={20} color="#FF3D57" />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0, letterSpacing: '1px' }}>CRITICAL ALERTS</h2>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {recentAlerts.map(alert => (
                                <div key={alert.id} className={alert.level === 'high' ? 'pulse-alert' : ''} style={{ padding: '15px', borderRadius: '16px', border: `1px solid ${alert.level === 'high' ? 'rgba(255, 61, 87, 0.3)' : 'rgba(255,255,255,0.05)'}`, background: alert.level === 'high' ? 'rgba(255, 61, 87, 0.05)' : 'rgba(255,255,255,0.02)' }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '5px', color: alert.level === 'high' ? '#FF3D57' : '#fff' }}>{alert.text}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#666' }}>{alert.time}</div>
                                </div>
                            ))}
                        </div>
                    {/* Sentry Status */}
                    <div className="glass-card" style={{ padding: '20px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', background: 'rgba(255,255,255,0.01)' }}>
                        <h3 style={{ fontSize: '0.7rem', color: '#444', letterSpacing: '1px', marginBottom: '15px', textTransform: 'uppercase', fontWeight: 'bold' }}>Sentry Status</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.8rem', color: '#666' }}>Sensor Relay</span>
                                <span style={{ fontSize: '0.8rem', color: '#00E676', fontWeight: 'bold' }}>ACTIVE</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.8rem', color: '#666' }}>Local Backup</span>
                                <span style={{ fontSize: '0.8rem', color: '#00E676', fontWeight: 'bold' }}>100%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.8rem', color: '#666' }}>Last Sync</span>
                                <span style={{ fontSize: '0.8rem', color: '#444' }}>1s ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            </div>

            {/* Deployment Briefing Modal */}
            {showReportModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)', zIindex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card animate-pop" style={{ width: '550px', background: '#0a0a0a', border: '1px solid rgba(255, 61, 87, 0.3)', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 0 50px rgba(255, 61, 87, 0.1)' }}>
                        <div style={{ padding: '30px', background: 'rgba(255, 61, 87, 0.1)', borderBottom: '1px solid rgba(255, 61, 87, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h2 style={{ margin: 0, color: '#FF3D57', fontSize: '1.4rem', fontWeight: 'bold', letterSpacing: '1px' }}>DEPLOYMENT BRIEFING</h2>
                                <span style={{ fontSize: '0.7rem', color: '#555', letterSpacing: '2px' }}>SECURE CHANNEL 77-B</span>
                            </div>
                            <button onClick={() => setShowReportModal(false)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', fontSize: '0.9rem' }}>✕</button>
                        </div>
                        <form onSubmit={handleReportSubmit} style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '25px' }}>
                            <div>
                                <label style={{ display: 'block', color: '#444', fontSize: '0.75rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Designated Threat</label>
                                <input required type="text" placeholder="e.g. Unauthorized Vehicle Entry" value={incidentForm.title} onChange={e => setIncidentForm({...incidentForm, title: e.target.value})} style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.5)', border: '1px solid #222', borderRadius: '12px', color: '#fff', fontSize: '0.9rem' }} />
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#444', fontSize: '0.75rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Sector / Zone</label>
                                    <input required type="text" placeholder="e.g. B1 Zone Alpha" value={incidentForm.location} onChange={e => setIncidentForm({...incidentForm, location: e.target.value})} style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.5)', border: '1px solid #222', borderRadius: '12px', color: '#fff', fontSize: '0.9rem' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#444', fontSize: '0.75rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Severity Level</label>
                                    <select value={incidentForm.severity} onChange={e => setIncidentForm({...incidentForm, severity: e.target.value})} style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.5)', border: '1px solid #222', borderRadius: '12px', color: '#fff', fontSize: '0.9rem', cursor: 'pointer' }}>
                                        <option value="low">Standard Check</option>
                                        <option value="med">Alert Level Amber</option>
                                        <option value="high">Critical Threat Alpha</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', color: '#444', fontSize: '0.75rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Operational Notes</label>
                                <textarea rows="4" placeholder="Briefly document the situation..." value={incidentForm.notes} onChange={e => setIncidentForm({...incidentForm, notes: e.target.value})} style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.5)', border: '1px solid #222', borderRadius: '12px', color: '#fff', resize: 'none', fontSize: '0.9rem' }} />
                            </div>

                            <button type="submit" style={{ width: '100%', padding: '18px', background: '#FF3D57', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', marginTop: '10px', boxShadow: '0 10px 30px rgba(255, 61, 87, 0.3)', transition: 'all 0.3s ease' }}>
                                DISPATCH RESPONSE UNIT
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{ __html: `
                .pulse-critical-button:hover {
                    box-shadow: 0 0 30px rgba(255, 61, 87, 0.5) !important;
                    transform: translateY(-2px);
                }
                .pulse-critical-button:active {
                    transform: translateY(0);
                }
                .pulse-alert {
                    animation: watchtower-alert 2s infinite;
                }
                @keyframes watchtower-alert {
                    0% { border-color: #FF3D57; box-shadow: 0 0 0px rgba(255, 61, 87, 0); }
                    50% { border-color: #FF3D57; box-shadow: 0 0 20px rgba(255, 61, 87, 0.3); }
                    100% { border-color: #FF3D57; box-shadow: 0 0 0px rgba(255, 61, 87, 0); }
                }
            `}} />
        </div>
    );
};

export default SecurityHome;
