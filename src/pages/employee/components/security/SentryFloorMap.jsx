import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../../data/adminData';

const SentryFloorMap = () => {
    const [storeState, setStoreState] = useState(adminStore.state);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { incidents = [] } = storeState;

    // Generate a clean grid 
    const rows = 4;
    const cols = 15;
    const gridNodes = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const nodeId = `node-${r}-${c}`;
            // Simulate some incident locations based on real data or pattern
            const hasIncident = (r === 2 && (c >= 6 && c <= 8)) || incidents.some(inc => inc.location.includes(`${r}${c}`));
            const isEV = (r === 0 || r === 3) && (c % 2 === 0);
            gridNodes.push({ id: nodeId, hasIncident, isEV });
        }
    }

    return (
        <div style={{ 
            width: '100%', 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            background: 'rgba(0,0,0,0.2)',
            borderRadius: '20px',
            padding: '24px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: '0.9rem', color: '#888', fontWeight: 'bold', letterSpacing: '1px' }}>SENTRY FLOOR OVERLAY</h3>
                </div>
                {/* Legend */}
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '10px', height: '10px', background: '#FF3D57', borderRadius: '2px' }} />
                        <span style={{ fontSize: '0.75rem', color: '#888' }}>Incident</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '10px', height: '10px', background: '#00E676', borderRadius: '2px' }} />
                        <span style={{ fontSize: '0.75rem', color: '#888' }}>EV Active</span>
                    </div>
                </div>
            </div>

            {/* Grid Container */}
            <div style={{ 
                flex: 1, 
                display: 'grid', 
                gridTemplateColumns: `repeat(${cols}, 1fr)`, 
                gridTemplateRows: `repeat(${rows}, 1fr)`,
                gap: '8px',
                padding: '20px 0'
            }}>
                {gridNodes.map(node => (
                    <div key={node.id} style={{ 
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div style={{ 
                            width: '14px', 
                            height: '10px', 
                            background: node.hasIncident ? '#FF3D57' : (node.isEV ? '#00E676' : '#222'),
                            borderRadius: '2px',
                            border: node.hasIncident ? 'none' : '1px solid rgba(255,255,255,0.05)',
                            transition: 'all 0.3s ease',
                            zIndex: 2
                        }} />
                        {node.hasIncident && (
                            <div className="sentry-pulse-overlay" style={{ 
                                position: 'absolute', 
                                width: '30px', 
                                height: '20px', 
                                background: 'rgba(255, 61, 87, 0.4)', 
                                borderRadius: '4px',
                                filter: 'blur(4px)',
                                zIndex: 1
                            }} />
                        )}
                    </div>
                ))}
            </div>

            <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                <div style={{ color: '#2979FF', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>B1 LEVEL - ZONE ALPHA</div>
                <div style={{ color: '#444', fontSize: '0.65rem', marginTop: '4px', letterSpacing: '0.5px' }}>SENSORS ONLINE • FEED SECURE</div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes sentry-pulse {
                    0% { transform: scale(0.9); opacity: 0.3; }
                    50% { transform: scale(1.2); opacity: 0.6; }
                    100% { transform: scale(0.9); opacity: 0.3; }
                }
                .sentry-pulse-overlay {
                    animation: sentry-pulse 2s infinite ease-in-out;
                }
            `}} />
        </div>
    );
};

export default SentryFloorMap;
