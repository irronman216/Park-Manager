import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../../data/adminData';
import { Camera, AlertTriangle, ShieldCheck, Car } from 'lucide-react';

const ANPRFeed = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [flashRed, setFlashRed] = useState(false);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { anprStream = [] } = storeState;

    // Detect new blacklist entries to trigger the flash
    useEffect(() => {
        if (anprStream[0]?.status === 'blacklist') {
            setFlashRed(true);
            const timer = setTimeout(() => setFlashRed(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [anprStream]);

    return (
        <div style={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            background: flashRed ? 'rgba(255, 61, 87, 0.1)' : 'transparent',
            transition: 'background 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {flashRed && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: '#FF3D57', boxShadow: '0 0 15px #FF3D57', zIndex: 10, animation: 'blink 0.5s infinite' }} />
            )}

            <div style={{ padding: '15px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(90deg, rgba(255, 61, 87, 0.1) 0%, transparent 100%)' }}>
                <h3 style={{ margin: 0, fontSize: '0.9rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>ANPR SCAN STREAM</h3>
                <div style={{ padding: '4px 8px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
                    LIVE FEED SECURED
                </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {anprStream.length === 0 ? (
                    <div style={{ color: '#444', textAlign: 'center', padding: '20px', fontSize: '0.9rem' }}>Waiting for capture...</div>
                ) : (
                    anprStream.map((event, idx) => (
                        <div key={event.id} className="glass-card animate-slide-in" style={{ 
                            padding: '16px 20px', 
                            borderLeft: `3px solid ${event.status === 'blacklist' ? '#FF3D57' : '#00E676'}`,
                            background: event.status === 'blacklist' ? 'rgba(255, 61, 87, 0.1)' : 'rgba(255,255,255,0.03)',
                            boxShadow: event.status === 'blacklist' ? '0 0 15px rgba(255, 61, 87, 0.1)' : 'none',
                            animationDelay: `${idx * 0.05}s`
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Car size={16} color={event.status === 'blacklist' ? '#FF3D57' : '#888'} />
                                    <span style={{ 
                                        fontFamily: 'monospace', 
                                        fontWeight: 'bold', 
                                        fontSize: '1.2rem', 
                                        color: event.status === 'blacklist' ? '#FF3D57' : '#fff',
                                        letterSpacing: '1px' 
                                    }}>
                                        {event.plate}
                                    </span>
                                </div>
                                <span style={{ fontSize: '0.75rem', color: '#444' }}>{event.time}</span>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                                <span style={{ fontSize: '0.8rem', color: '#666' }}>{event.gate} Gate • {event.type}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    {event.status === 'blacklist' ? (
                                        <>
                                            <AlertTriangle size={12} color="#FF3D57" />
                                            <span style={{ fontSize: '0.7rem', color: '#FF3D57', fontWeight: 'bold' }}>BANNED</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShieldCheck size={12} color="#00E676" />
                                            <span style={{ fontSize: '0.7rem', color: '#00E676', fontWeight: 'bold' }}>VERIFIED</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes blink {
                    0% { opacity: 0; }
                    50% { opacity: 1; }
                    100% { opacity: 0; }
                }
                .animate-slide-in {
                    animation: slideIn 0.3s ease-out forwards;
                }
                @keyframes slideIn {
                    from { transform: translateX(20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}} />
        </div>
    );
};

export default ANPRFeed;
