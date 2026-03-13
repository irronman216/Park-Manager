import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../../data/adminData';
import { Camera, AlertTriangle, ShieldCheck, Car } from 'lucide-react';

const ANPRFeed = ({ isCompact = false }) => {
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

            {!isCompact && (
                <div style={{ padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0, fontSize: '0.9rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>ANPR Scan Stream</h3>
                    <div style={{ padding: '4px 8px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
                        LIVE FEED SECURED
                    </div>
                </div>
            )}

            <div style={{ flex: 1, overflowY: 'auto', padding: '5px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {anprStream.length === 0 ? (
                    <div style={{ color: '#444', textAlign: 'center', padding: '10px', fontSize: '0.6rem' }}>Waiting...</div>
                ) : (
                    anprStream.map((event, idx) => (
                        <div key={event.id} className="glass-card animate-slide-in" style={{ 
                            padding: '4px 8px', 
                            borderLeft: `2px solid ${event.status === 'blacklist' ? '#FF3D57' : '#00E676'}`,
                            background: event.status === 'blacklist' ? 'rgba(255, 61, 87, 0.15)' : 'rgba(255,255,255,0.02)',
                            animationDelay: `${idx * 0.05}s`
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <Car size={10} color={event.status === 'blacklist' ? '#FF3D57' : '#666'} />
                                    <span style={{ 
                                        fontFamily: 'monospace', 
                                        fontWeight: 'bold', 
                                        fontSize: '0.8rem', 
                                        color: event.status === 'blacklist' ? '#FF3D57' : '#fff'
                                    }}>
                                        {event.plate}
                                    </span>
                                </div>
                                <span style={{ fontSize: '0.55rem', color: '#444' }}>{event.time}</span>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                                <span style={{ fontSize: '0.55rem', color: '#666' }}>{event.gate.toUpperCase()} • {event.type}</span>
                                {event.status === 'blacklist' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                        <AlertTriangle size={8} color="#FF3D57" />
                                        <span style={{ fontSize: '0.5rem', color: '#FF3D57', fontWeight: 'bold' }}>BANNED</span>
                                    </div>
                                )}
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
