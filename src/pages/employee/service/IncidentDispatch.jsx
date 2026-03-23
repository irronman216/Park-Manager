import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../data/adminData';
import { Navigation, AlertCircle, Plus, CheckCircle, Clock, MapPin, Search } from 'lucide-react';

const IncidentDispatch = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [showReportModal, setShowReportModal] = useState(false);
    const [newIncident, setNewIncident] = useState({ title: '', location: '' });
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { incidents } = storeState;

    const filteredIncidents = incidents.filter(inc =>
        inc.status !== 'resolved' &&
        (inc.title.toLowerCase().includes(searchTerm.toLowerCase()) || inc.location.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleSubmitReport = (e) => {
        e.preventDefault();
        if (!newIncident.title || !newIncident.location) return alert('Please fill all fields');
        adminStore.addIncident(newIncident);
        setNewIncident({ title: '', location: '' });
        setShowReportModal(false);
    };

    const handleAccept = (id) => {
        adminStore.updateIncidentStatus(id, 'in-progress');
    };

    const handleResolve = (id) => {
        adminStore.updateIncidentStatus(id, 'resolved');
    };

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '5px' }}>Incident Dispatch</h1>
                    <p style={{ color: '#FFC107', margin: 0 }}>Active tasks and rapid response tickets</p>
                </div>
                <button
                    onClick={() => setShowReportModal(true)}
                    className="hover-scale hover-glow"
                    style={{ padding: '12px 24px', background: '#FFC107', border: 'none', borderRadius: '12px', color: '#000', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '1rem' }}
                >
                    <Plus size={20} /> Report Fast Issue
                </button>
            </div>

            {/* Controls */}
            <div className="glass-card" style={{ padding: '15px', marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search color="#888" size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                        type="text"
                        placeholder="Search tickets..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '12px 12px 12px 45px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px' }}
                    />
                </div>
                <div style={{ padding: '10px 20px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '8px', color: '#FFC107', fontWeight: 'bold' }}>
                    {filteredIncidents.length} Active Tickets
                </div>
            </div>

            {/* Inbox */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {filteredIncidents.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#888', padding: '60px' }}>
                        <CheckCircle size={50} color="#00E676" style={{ margin: '0 auto 20px', opacity: 0.5 }} />
                        <h2 style={{ fontSize: '1.5rem', color: '#fff' }}>All Clear</h2>
                        <p>No active incidents requiring dispatch.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
                        {filteredIncidents.map(inc => {
                            const isPending = inc.status === 'pending';
                            return (
                                <div key={inc.id} className="glass-card zoom-in" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px', borderTop: `4px solid ${isPending ? '#FF3D57' : '#00E676'}`, background: isPending ? 'rgba(255, 61, 87, 0.05)' : 'rgba(0, 230, 118, 0.05)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: isPending ? '#FF3D57' : '#00E676', fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                                                {isPending ? <AlertCircle size={14} /> : <Clock size={14} />}
                                                {isPending ? 'Action Required' : 'In Progress'}
                                            </div>
                                            <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#fff' }}>{inc.title}</h3>
                                        </div>
                                        <div style={{ color: '#888', fontSize: '0.8rem', fontWeight: 'bold' }}>{inc.time}</div>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '1rem' }}>
                                            <MapPin size={18} color="#FFC107" /> {inc.location}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#888', fontSize: '0.9rem' }}>
                                            <Navigation size={18} /> Reported by: <span style={{ color: '#aaa', fontWeight: 'bold' }}>{inc.reportedBy}</span>
                                        </div>
                                    </div>

                                    {/* Gloved Hands UI - Massive Action Buttons */}
                                    <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                                        {isPending ? (
                                            <button
                                                onClick={() => handleAccept(inc.id)}
                                                className="hover-scale"
                                                style={{ flex: 1, padding: '18px', background: 'rgba(0, 230, 118, 0.2)', border: '1px solid rgba(0, 230, 118, 0.5)', borderRadius: '12px', color: '#00E676', fontWeight: 'bold', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                                            >
                                                <Navigation size={22} /> ACCEPT TICKET
                                            </button>
                                        ) : (
                                            <>
                                                <button
                                                    className="hover-scale"
                                                    style={{ flex: 1, padding: '18px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px', color: '#fff', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                                                >
                                                    <MapPin size={22} /> MAP ROUTE
                                                </button>
                                                <button
                                                    onClick={() => handleResolve(inc.id)}
                                                    className="hover-scale"
                                                    style={{ flex: 1, padding: '18px', background: 'rgba(0, 230, 118, 0.8)', border: '1px solid #00E676', borderRadius: '12px', color: '#000', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', textShadow: '0 1px 2px rgba(255,255,255,0.5)' }}
                                                >
                                                    <CheckCircle size={22} /> MARK RESOLVED
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Report Fast Issue Modal */}
            {showReportModal && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card animate-fade-in" style={{ width: '450px', background: 'var(--bg-secondary)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '16px', padding: '30px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>Report Fast Issue</h2>
                            <AlertCircle color="#FFC107" size={28} />
                        </div>
                        <p style={{ color: '#888', marginBottom: '25px', lineHeight: 1.5 }}>
                            Instantly create a dispatch ticket for spills, broken equipment, or safety hazards. Be descriptive.
                        </p>

                        <form onSubmit={handleSubmitReport} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>Issue Title (What happened?)</label>
                                <input
                                    type="text" required
                                    placeholder="e.g. Severe Oil Spill"
                                    value={newIncident.title} onChange={e => setNewIncident({ ...newIncident, title: e.target.value })}
                                    style={{ width: '100%', padding: '15px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: '#fff', borderRadius: '8px', fontSize: '1rem' }}
                                />
                            </div>
                            <div>
                                <label style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>Exact Location</label>
                                <input
                                    type="text" required
                                    placeholder="e.g. Ramp B2 descending"
                                    value={newIncident.location} onChange={e => setNewIncident({ ...newIncident, location: e.target.value })}
                                    style={{ width: '100%', padding: '15px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: '#fff', borderRadius: '8px', fontSize: '1rem' }}
                                />
                            </div>
                            <button
                                type="submit"
                                className="hover-scale hover-glow"
                                style={{ marginTop: '10px', padding: '18px', background: '#FFC107', border: 'none', borderRadius: '12px', color: '#000', fontWeight: '900', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center' }}
                            >
                                <AlertCircle size={22} /> Broadcast Incident
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowReportModal(false)}
                                style={{ padding: '15px', background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}
                            >
                                Cancel Form
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default IncidentDispatch;
