
import React, { useState } from 'react';
import { Zap, Shield, Navigation, CreditCard, Camera, Key, AlertTriangle, CheckCircle, Smartphone } from 'lucide-react';
import { formatCurrency } from '../../../../utils/formatCurrency';

const LiveFeed = ({ session }) => {
    const [chargeLimit, setChargeLimit] = useState(80);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', alignItems: 'stretch' }}>

            {/* 1. EV COMMAND WIDGET */}
            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', background: 'linear-gradient(145deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)', border: '1px solid rgba(0, 230, 118, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Zap size={20} color="#00E676" /> EV Command
                    </h3>
                    <span style={{ color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', background: 'rgba(0,230,118,0.1)', padding: '4px 8px', borderRadius: '12px' }}>{session.battery?.power}kW FASTR</span>
                </div>

                {/* Battery Visual */}
                <div style={{ height: '40px', background: '#111', borderRadius: '12px', overflow: 'hidden', position: 'relative', marginBottom: '10px', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.8)' }}>
                    <div style={{ width: `${session.battery?.current || 0}%`, height: '100%', background: 'linear-gradient(90deg, #00E676 0%, #009624 100%)', transition: 'width 1s ease', position: 'relative' }}>
                        {/* Glow tip */}
                        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '20px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8))', filter: 'blur(4px)' }}></div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.8rem', marginBottom: '20px' }}>
                    <span>{session.battery?.current}% Charged</span>
                    <span>Target: {chargeLimit}%</span>
                </div>

                <label style={{ display: 'block', marginBottom: '10px', color: '#fff', fontSize: '0.9rem' }}>Charge Limit</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {[50, 80, 100].map(limit => (
                        <button
                            key={limit}
                            onClick={() => setChargeLimit(limit)}
                            style={{
                                flex: 1,
                                padding: '8px',
                                borderRadius: '8px',
                                border: chargeLimit === limit ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.1)',
                                background: chargeLimit === limit ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.05)',
                                color: chargeLimit === limit ? '#00E676' : '#888',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {limit}%
                        </button>
                    ))}
                </div>
            </div>

            {/* 2. SECURITY WIDGET */}
            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', background: 'linear-gradient(145deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)', border: '1px solid rgba(255, 68, 68, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <Shield size={20} color="#ff4444" /> Sentinel Mode
                </h3>

                <div style={{ flex: 1, background: '#000', borderRadius: '8px', position: 'relative', overflow: 'hidden', border: '1px solid #333', minHeight: '120px', marginBottom: '15px' }}>
                    {/* Fake Camera Feed Overlay */}
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)', pointerEvents: 'none', zIndex: 2 }}></div>
                    <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', alignItems: 'center', gap: '6px', zIndex: 3 }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff4444', animation: 'pulse 1s infinite' }}></div>
                        <span style={{ color: '#ff4444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px' }}>REC</span>
                    </div>
                    <div style={{ position: 'absolute', bottom: '10px', right: '10px', color: '#fff', fontSize: '0.7rem', fontFamily: 'monospace', zIndex: 3 }}>
                        CAM_02_FRONT
                    </div>
                    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#333', gap: '8px' }}>
                        <Camera size={40} />
                        <span style={{ fontSize: '0.7rem', color: '#555', fontWeight: 'bold', letterSpacing: '1px' }}>LIVE FEED</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>STATUS</div>
                        <div style={{ color: '#fff', fontSize: '0.9rem' }}>{session.sentry?.status || 'Active'}</div>
                    </div>
                    <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                        <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>VALET KEY</div>
                        <div style={{ color: '#fff', fontSize: '0.9rem' }}>{session.valet?.keyLocation || 'Inside'}</div>
                    </div>
                </div>
            </div>

            {/* 3. AR WAYFINDING WIDGET */}
            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', background: 'linear-gradient(145deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)', border: '1px solid rgba(41, 121, 255, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <div style={{ padding: '20px', background: 'rgba(41, 121, 255, 0.1)', borderRadius: '50%', marginBottom: '15px' }}>
                    <Navigation size={32} color="#2979FF" />
                </div>
                <h3 style={{ color: '#fff', marginBottom: '10px' }}>AR Wayfinder</h3>
                <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '10px' }}>Can't find your car? Launch AR arrows to Slot {session.slot?.id || 'A23'}.</p>

                {/* 4. FAST EXIT WIDGET */}
                <div style={{ width: '100%', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
                        <span style={{ color: '#888', fontSize: '0.8rem' }}>Fast Exit Fee:</span>
                        <span style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(80)}</span>
                    </div>
                    <button style={{ width: '100%', padding: '12px', background: 'rgba(0, 230, 118, 0.15)', border: '1px solid rgba(0, 230, 118, 0.3)', borderRadius: '12px', color: '#00E676', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.25)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.15)'}>
                        Skip Queue <Zap size={16} fill="#00E676" />
                    </button>
                </div>
            </div>

        </div>
    );
};

export default LiveFeed;
