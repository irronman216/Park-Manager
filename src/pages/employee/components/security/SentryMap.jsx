import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../../data/adminData';
import { MapPin, AlertCircle, Zap, Shield } from 'lucide-react';

const SentryMap = () => {
    const [storeState, setStoreState] = useState(adminStore.state);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { incidents = [], chargers = [] } = storeState;

    // Simulation of slot positions for the sentry view
    const renderSlots = () => {
        const slots = [];
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 15; c++) {
                const id = r * 15 + c;
                // Randomly assign some active chargers to slots for visual effect
                const charger = chargers[id % chargers.length];
                const activeIncident = incidents.find(inc => inc.id % 75 === id && inc.status !== 'resolved');

                slots.push(
                    <div 
                        key={id}
                        style={{
                            width: '12px',
                            height: '18px',
                            background: activeIncident ? 'rgba(255, 61, 87, 0.4)' : 'rgba(255,255,255,0.05)',
                            border: activeIncident ? '1px solid #FF3D57' : '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '2px',
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        {activeIncident && (
                            <div className="pulse-red" style={{ position: 'absolute', width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(255, 61, 87, 0.3)', zIndex: 1 }} />
                        )}
                        {charger && charger.status === 'charging' && !activeIncident && (
                            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 5px #00E676' }} />
                        )}
                    </div>
                );
            }
        }
        return slots;
    };

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Sentry Floor Overlay</h3>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: '#888' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#FF3D57' }} /> Incident
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: '#888' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#00E676' }} /> EV Active
                    </div>
                </div>
            </div>

            <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                {/* Background Grid Lines */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(rgba(41, 121, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(41, 121, 255, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                <div style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gap: '8px' }}>
                    {renderSlots()}
                </div>

                {/* Legend / Overlay Info */}
                <div style={{ position: 'absolute', bottom: '15px', right: '15px', textAlign: 'right', pointerEvents: 'none' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#2979FF' }}>B1 LEVEL - ZONE ALPHA</div>
                    <div style={{ fontSize: '0.7rem', color: '#555' }}>SENSORS ONLINE • FEED SECURE</div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes pulse-red {
                    0% { transform: scale(1); opacity: 0.8; }
                    100% { transform: scale(2.5); opacity: 0; }
                }
                .pulse-red {
                    animation: pulse-red 2s infinite ease-out;
                }
            `}} />
        </div>
    );
};

export default SentryMap;
