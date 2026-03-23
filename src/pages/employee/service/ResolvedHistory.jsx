import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../data/adminData';
import { CheckCircle, Clock, MapPin, Search, Calendar, User } from 'lucide-react';

const ResolvedHistory = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { incidents = [] } = storeState;

    const resolvedIncidents = incidents.filter(inc => 
        inc.status === 'resolved' && 
        (inc.title.toLowerCase().includes(searchTerm.toLowerCase()) || inc.location.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ marginBottom: '20px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '5px' }}>Resolved Tickets</h1>
                <p style={{ color: '#00E676', margin: 0 }}>Incident History & Resolution Log</p>
            </div>

            {/* Controls */}
            <div className="glass-card" style={{ padding: '15px', marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search color="#888" size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input 
                        type="text" 
                        placeholder="Search history..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '12px 12px 12px 45px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px' }}
                    />
                </div>
                <div style={{ padding: '10px 20px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '8px', color: '#00E676', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle size={18} /> {resolvedIncidents.length} Resolved
                </div>
            </div>

            {/* History List */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {resolvedIncidents.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#888', padding: '60px' }}>
                        <Clock size={50} style={{ margin: '0 auto 20px', opacity: 0.3 }} />
                        <h2 style={{ fontSize: '1.5rem', color: '#fff' }}>No History Found</h2>
                        <p>Resolved incidents will appear here for audit tracking.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
                        {resolvedIncidents.map(inc => (
                            <div key={inc.id} className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px', borderLeft: '4px solid #00E676' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{inc.title}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.85rem', marginTop: '5px' }}>
                                            <MapPin size={14} color="#FFC107" /> {inc.location}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ padding: '4px 8px', background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                            Resolved
                                        </div>
                                    </div>
                                </div>

                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '5px 0' }}></div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                    <div>
                                        <label style={{ color: '#555', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Reported By</label>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.9rem', marginTop: '4px' }}>
                                            <User size={14} /> {inc.reportedBy}
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ color: '#555', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Resolution Time</label>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '0.9rem', marginTop: '4px', fontWeight: 'bold' }}>
                                            <Calendar size={14} color="#00E676" /> {inc.resolvedTime || inc.time || 'N/A'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResolvedHistory;
