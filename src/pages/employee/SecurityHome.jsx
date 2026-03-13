import React, { useState, useEffect } from 'react';
import { adminStore } from '../../data/adminData';
import SentryFloorMap from './components/security/SentryFloorMap';
import ANPRFeed from './components/security/ANPRFeed';
import { 
    ShieldAlert, MonitorPlay, Zap, Power, AlertTriangle, 
    Navigation, Activity, Phone, MessageSquare, Plus,
    Send, Camera, Shield, User, Clock, CheckCircle, Expand
} from 'lucide-react';

const SecurityHome = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [showReportModal, setShowReportModal] = useState(false);
    const [showCommandCenter, setShowCommandCenter] = useState(false);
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
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px', paddingBottom: '100px' }}>
            
            {/* TOP HEADER: Security Status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', margin: 0, letterSpacing: '-1px' }}>The Watchtower</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '8px' }}>
                        <div style={{ padding: '6px 14px', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.3)', borderRadius: '6px', color: '#2979FF', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2979FF', boxShadow: '0 0 10px #2979FF' }} />
                            SEC-NET ACTIVE • ENCRYPTED FEED
                        </div>
                        <span style={{ color: '#444', fontSize: '0.9rem', fontWeight: 'bold' }}>SENSORS: 100% • GATE COMM: STABLE</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                    <button 
                        onClick={() => setShowCommandCenter(true)}
                        className="hover-scale hover-glow"
                        style={{ padding: '14px 30px', background: 'rgba(41, 121, 255, 0.1)', border: '1px solid #2979FF', borderRadius: '12px', color: '#2979FF', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                    >
                        <Shield size={20} /> COMMAND CENTER
                    </button>
                    <button 
                        onClick={() => setShowReportModal(true)}
                        className="hover-scale hover-glow"
                        style={{ padding: '14px 30px', background: '#FF3D57', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', boxShadow: '0 10px 20px rgba(255, 61, 87, 0.2)' }}
                    >
                        <Plus size={20} /> DISPATCH INCIDENT
                    </button>
                </div>
            </div>

            {/* MAIN DYNAMIC GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                
                {/* LEFT MAIN: ANPR & GATES */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* TOP ROW: ANPR Monitor & Scan Stream (Modularized) */}
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                        {/* Feed Card */}
                        <div className="glass-card" style={{ flex: 1.2, border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
                            <div style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid rgba(255,255,255,0.02)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Camera size={12} /> LIVE FEEDS
                                </span>
                                <button 
                                    onClick={() => setShowCommandCenter(true)}
                                    style={{ background: 'transparent', border: 'none', color: '#444', fontSize: '0.65rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                                >
                                    <Expand size={10} /> FULLSCREEN
                                </button>
                            </div>
                            <div style={{ height: '140px', padding: '10px', display: 'grid', gridTemplateRows: '1fr 1fr', gap: '6px' }}>
                                <div style={{ position: 'relative', borderRadius: '6px', overflow: 'hidden', border: '1px solid #111' }}>
                                    <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
                                    <div style={{ position: 'absolute', top: '5px', left: '5px', background: 'rgba(0,0,0,0.8)', padding: '2px 4px', fontSize: '0.5rem', color: '#2979FF', borderRadius: '2px' }}>CAM-01</div>
                                </div>
                                <div style={{ position: 'relative', borderRadius: '6px', overflow: 'hidden', border: '1px solid #111' }}>
                                    <img src="https://images.unsplash.com/photo-1590674823908-16e6d1c8f420?auto=format&fit=crop&q=80&w=600" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
                                    <div style={{ position: 'absolute', top: '5px', left: '5px', background: 'rgba(0,0,0,0.8)', padding: '2px 4px', fontSize: '0.5rem', color: '#2979FF', borderRadius: '2px' }}>CAM-02</div>
                                </div>
                            </div>
                        </div>

                        {/* Log Card */}
                        <div className="glass-card" style={{ flex: 1, border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
                            <div style={{ padding: '8px 12px', background: 'rgba(41, 121, 255, 0.05)', borderBottom: '1px solid rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Activity size={12} color="#2979FF" />
                                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#2979FF' }}>SCAN STREAM</span>
                            </div>
                            <div style={{ height: '140px' }}>
                                <ANPRFeed isCompact={true} />
                            </div>
                        </div>
                    </div>

                    {/* GATE CONTROLLERS CARDS (Now separate from Monitor) */}
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <div className="glass-card" style={{ flex: 1, padding: '12px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#666' }}>ENTRY BARRIER</span>
                                <div style={{ padding: '2px 6px', background: gateStatus.entry === 'open' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 61, 87, 0.1)', color: gateStatus.entry === 'open' ? '#00E676' : '#FF3D57', borderRadius: '4px', fontSize: '0.65rem' }}>{gateStatus.entry.toUpperCase()}</div>
                            </div>
                            <button 
                                onClick={() => handleGateToggle('entry', gateStatus.entry === 'open' ? 'close' : 'open')}
                                style={{ width: '100%', padding: '8px', background: gateStatus.entry === 'open' ? '#FF3D5722' : '#00E67622', border: `1px solid ${gateStatus.entry === 'open' ? '#FF3D57' : '#00E676'}`, borderRadius: '8px', color: gateStatus.entry === 'open' ? '#FF3D57' : '#00E676', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.8rem' }}
                            >
                                {gateStatus.entry === 'open' ? 'LOCK GATE' : 'UNLOCK GATE'}
                            </button>
                        </div>
                        <div className="glass-card" style={{ flex: 1, padding: '12px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#666' }}>EXIT BARRIER</span>
                                <div style={{ padding: '2px 6px', background: gateStatus.exit === 'open' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 61, 87, 0.1)', color: gateStatus.exit === 'open' ? '#00E676' : '#FF3D57', borderRadius: '4px', fontSize: '0.65rem' }}>{gateStatus.exit.toUpperCase()}</div>
                            </div>
                            <button 
                                onClick={() => handleGateToggle('exit', gateStatus.exit === 'open' ? 'close' : 'open')}
                                style={{ width: '100%', padding: '8px', background: gateStatus.exit === 'open' ? '#FF3D5722' : '#00E67622', border: `1px solid ${gateStatus.exit === 'open' ? '#FF3D57' : '#00E676'}`, borderRadius: '8px', color: gateStatus.exit === 'open' ? '#FF3D57' : '#00E676', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.8rem' }}
                            >
                                {gateStatus.exit === 'open' ? 'LOCK GATE' : 'UNLOCK GATE'}
                            </button>
                        </div>
                    </div>

                    {/* HIGH-FIDELITY SENTRY FLOOR MAP - Balanced Height */}
                    <div className="glass-card" style={{ padding: '15px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', height: '350px', overflow: 'hidden' }}>
                        <SentryFloorMap />
                    </div>
                </div>

                {/* RIGHT SIDEBAR: ALERTS & SHIFT DATA */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    
                    {/* CRITICAL ALERTS SIDEBAR */}
                    <div className="glass-card" style={{ background: 'rgba(255, 61, 87, 0.02)', border: '1px solid rgba(255, 61, 87, 0.1)', borderRadius: '24px', display: 'flex', flexDirection: 'column', height: 'fit-content' }}>
                        <div style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '15px', color: '#FF3D57', borderBottom: '1px solid rgba(255, 61, 87, 0.1)' }}>
                            <AlertTriangle size={24} />
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>Active Threats</h2>
                        </div>
                        
                        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {recentAlerts.filter(a => a.level === 'high').length === 0 ? (
                                <div style={{ color: '#333', textAlign: 'center', padding: '40px', fontSize: '0.9rem' }}>Sector is currently secured.</div>
                            ) : (
                                recentAlerts.filter(a => a.level === 'high').map(alert => (
                                    <div key={alert.id} className="pulse-alert" style={{ padding: '20px', background: 'rgba(255, 61, 87, 0.1)', borderRadius: '16px', border: '1px solid #FF3D57' }}>
                                        <div style={{ fontSize: '0.75rem', color: '#FF3D57', fontWeight: 'bold', marginBottom: '8px' }}>URGENT • {alert.time}</div>
                                        <p style={{ margin: 0, fontSize: '0.9rem', color: '#fff', lineHeight: '1.4' }}>{alert.text}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* SHIFT PERFORMANCE */}
                    <div className="glass-card" style={{ padding: '25px', borderRadius: '24px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '20px', color: '#888' }}>Sentry Overview</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#555', fontSize: '0.9rem' }}>Scan Velocity</span>
                                <span style={{ color: '#fff', fontWeight: 'bold' }}>42 Plates/hr</span>
                            </div>
                            <div style={{ height: '4px', background: 'rgba(255,255,255,0.03)', borderRadius: '2px', overflow: 'hidden' }}>
                                <div style={{ width: '65%', height: '100%', background: '#2979FF' }} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#555', fontSize: '0.9rem' }}>Gate Efficiency</span>
                                <span style={{ color: '#00E676', fontWeight: 'bold' }}>98.2%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#555', fontSize: '0.9rem' }}>Detection Accuracy</span>
                                <span style={{ color: '#2979FF', fontWeight: 'bold' }}>100%</span>
                            </div>
                        </div>
                    </div>

                    {/* SECURITY EXCEPTIONS LOG */}
                    <div className="glass-card" style={{ borderRadius: '24px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <ShieldAlert size={18} color="#FF3D57" />
                            <h2 style={{ fontSize: '1rem', fontWeight: 'bold' }}>Exception Triage</h2>
                        </div>
                        <div style={{ maxHeight: '400px', overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {incidents.filter(inc => inc.title.includes('[SECURITY]')).map(inc => (
                                <div key={inc.id} style={{ padding: '15px', background: 'rgba(255, 61, 87, 0.05)', borderRadius: '12px', borderLeft: '4px solid #FF3D57' }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#fff' }}>{inc.title.replace('[SECURITY] ', '')}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '6px' }}>{inc.location} • {inc.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Command Center Fullscreen Overlay */}
            {showCommandCenter && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: '#000', zIndex: 2000, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '20px 40px', background: 'rgba(41, 121, 255, 0.1)', borderBottom: '2px solid #2979FF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <Shield size={32} color="#2979FF" />
                            <div>
                                <h1 style={{ margin: 0, fontSize: '1.8rem', color: '#fff', letterSpacing: '2px' }}>COMMAND CENTER ALPHA</h1>
                                <div style={{ fontSize: '0.8rem', color: '#2979FF', fontWeight: 'bold' }}>ACTIVE SURVEILLANCE • SECURE PROTOCOL 77-B</div>
                            </div>
                        </div>
                        <button 
                            onClick={() => setShowCommandCenter(false)}
                            style={{ padding: '12px 30px', background: '#FF3D57', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem' }}
                        >
                            EXIT COMMAND MODE
                        </button>
                    </div>

                    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', background: '#111' }}>
                        {/* FEEDS */}
                        <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '2px' }}>
                            <div style={{ position: 'relative', background: '#000' }}>
                                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} />
                                <div style={{ position: 'absolute', top: '30px', left: '30px', background: 'rgba(0,0,0,0.8)', padding: '10px 20px', border: '1px solid #2979FF', borderRadius: '4px', color: '#2979FF', fontWeight: 'bold' }}>ENTRY_GATE_01 • 4K_SURVEILLANCE</div>
                            </div>
                            <div style={{ position: 'relative', background: '#000' }}>
                                <img src="https://images.unsplash.com/photo-1590674823908-16e6d1c8f420?auto=format&fit=crop&q=80&w=1200" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} />
                                <div style={{ position: 'absolute', top: '30px', left: '30px', background: 'rgba(0,0,0,0.8)', padding: '10px 20px', border: '1px solid #2979FF', borderRadius: '4px', color: '#2979FF', fontWeight: 'bold' }}>EXIT_GATE_01 • 4K_SURVEILLANCE</div>
                            </div>
                        </div>
                        {/* LOG SHIFTED TO CENTER FOR COMMAND CENTER */}
                        <div style={{ background: '#0a0a0a', borderLeft: '1px solid rgba(41, 121, 255, 0.2)' }}>
                            <ANPRFeed />
                        </div>
                    </div>

                    {/* QUICK ACTION FOOTER */}
                    <div style={{ padding: '30px 40px', background: '#050505', borderTop: '1px solid #222', display: 'flex', gap: '30px', justifyContent: 'center' }}>
                        <button onClick={() => handleGateToggle('entry', 'open')} style={{ padding: '20px 40px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid #00E676', borderRadius: '12px', color: '#00E676', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.2rem' }}>FORCE OPEN ENTRY</button>
                        <button onClick={() => handleGateToggle('exit', 'open')} style={{ padding: '20px 40px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid #00E676', borderRadius: '12px', color: '#00E676', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.2rem' }}>FORCE OPEN EXIT</button>
                    </div>
                </div>
            )}

            {/* Report Incident Modal */}
            {showReportModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card" style={{ width: '550px', background: '#0a0a0a', border: '1px solid rgba(255, 61, 87, 0.3)', borderRadius: '24px', overflow: 'hidden' }}>
                        <div style={{ padding: '25px', background: 'rgba(255, 61, 87, 0.1)', borderBottom: '1px solid rgba(255, 61, 87, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ margin: 0, color: '#FF3D57', fontSize: '1.4rem', fontWeight: 'bold' }}>Deployment Order</h2>
                            <button onClick={() => setShowReportModal(false)} style={{ background: 'transparent', border: 'none', color: '#555', cursor: 'pointer', fontSize: '1.5rem' }}>✕</button>
                        </div>
                        <form onSubmit={handleReportSubmit} style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '25px' }}>
                            <div>
                                <label style={{ display: 'block', color: '#555', fontSize: '0.8rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>Issue Title</label>
                                <input required type="text" placeholder="e.g. Unauthorized Entry Attempt" value={incidentForm.title} onChange={e => setIncidentForm({...incidentForm, title: e.target.value})} style={{ width: '100%', padding: '15px', background: 'rgba(255,255,255,0.03)', border: '1px solid #222', borderRadius: '12px', color: '#fff' }} />
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#555', fontSize: '0.8rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>Sector</label>
                                    <input required type="text" placeholder="e.g. B1 Zone C" value={incidentForm.location} onChange={e => setIncidentForm({...incidentForm, location: e.target.value})} style={{ width: '100%', padding: '15px', background: 'rgba(255,255,255,0.03)', border: '1px solid #222', borderRadius: '12px', color: '#fff' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#555', fontSize: '0.8rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>Threat Level</label>
                                    <select value={incidentForm.severity} onChange={e => setIncidentForm({...incidentForm, severity: e.target.value})} style={{ width: '100%', padding: '15px', background: 'rgba(255,255,255,0.03)', border: '1px solid #222', borderRadius: '12px', color: '#fff' }}>
                                        <option value="low">Standard Check</option>
                                        <option value="med">Alert Level Alpha</option>
                                        <option value="high">Critical Containment</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', color: '#555', fontSize: '0.8rem', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>Observations</label>
                                <textarea rows="4" placeholder="Document the scene details..." value={incidentForm.notes} onChange={e => setIncidentForm({...incidentForm, notes: e.target.value})} style={{ width: '100%', padding: '15px', background: 'rgba(255,255,255,0.03)', border: '1px solid #222', borderRadius: '12px', color: '#fff', resize: 'none' }} />
                            </div>

                            <button type="submit" style={{ width: '100%', padding: '18px', background: '#FF3D57', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', marginTop: '10px', boxShadow: '0 10px 20px rgba(255, 61, 87, 0.4)' }}>
                                DISPATCH SENTRY TEAM
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{ __html: `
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
