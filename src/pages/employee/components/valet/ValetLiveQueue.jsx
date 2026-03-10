import React, { useState, useEffect } from 'react';
import { Clock, Key, ArrowRight } from 'lucide-react';
import SlideToAccept from './SlideToAccept';
import { adminStore } from '../../../../data/adminData'; // Import centralized store

const ValetLiveQueue = () => {
    const [data, setData] = useState(adminStore.state);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe((newState) => setData(newState));
        return () => unsubscribe();
    }, []);

    // Filter to only show outbound/retrieval ones to match initial UI logic
    const outboundRequests = data.valetQueue.filter(r => r.type === 'retrieval');

    const handleAcceptRetrieval = (id) => {
        // Find index exactly
        const requestIndex = adminStore.valetQueue.findIndex(req => req.id === id);
        if (requestIndex > -1) {
            // Temporarily flag it internally or simply remove it
            adminStore.valetQueue.splice(requestIndex, 1);
            adminStore.recalcStats();
            adminStore.notify();
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: '100%', overflowY: 'auto', paddingRight: '10px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ArrowRight size={20} color="#FF5252" /> Outbound Retrievals
            </h2>

            {outboundRequests.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '15px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                    <p style={{ color: '#888' }}>No active requests. You're all caught up!</p>
                </div>
            ) : (
                outboundRequests.map(req => {
                    const isOverdue = parseInt(req.timeWait.split(':')[0]) >= 10;

                    return (
                        <div key={req.id} className="glass-card animate-fade-in hover-lift" style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: `1px solid ${isOverdue ? 'rgba(255, 82, 82, 0.5)' : req.isVip ? 'rgba(255, 215, 0, 0.5)' : 'rgba(255,255,255,0.1)'}`,
                            borderRadius: '15px',
                            padding: '20px',
                            boxShadow: isOverdue ? '0 0 20px rgba(255, 82, 82, 0.2)' : 'none',
                            transition: 'all 0.3s ease'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>{req.plate}</h3>
                                        {req.isVip && <span style={{ background: 'rgba(255,215,0,0.2)', color: '#FFD700', padding: '2px 8px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(255,215,0,0.5)' }}>VIP</span>}
                                    </div>
                                    <p style={{ color: '#888', fontSize: '1rem' }}>{req.model}</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: isOverdue ? '#FF5252' : '#00E676', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                        <Clock size={16} className={isOverdue ? 'animate-pulse' : ''} /> {req.timeWait}
                                    </div>
                                    <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '2px' }}>Waiting</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2979FF' }}></div>
                                    <div>
                                        <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Parked Slot</p>
                                        <p style={{ color: '#fff', fontWeight: 'bold' }}>{req.slot}</p>
                                    </div>
                                </div>
                                <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Key size={16} color="#FFC107" />
                                    <div>
                                        <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Key Hook</p>
                                        <p style={{ color: '#fff', fontWeight: 'bold' }}>#{req.hook}</p>
                                    </div>
                                </div>
                            </div>

                            <SlideToAccept onAccept={() => handleAcceptRetrieval(req.id)} label="Slide to Accept Retrieval" color="#00E676" />
                        </div>
                    );
                })
            )}
        </div>
    );
};

export default ValetLiveQueue;
