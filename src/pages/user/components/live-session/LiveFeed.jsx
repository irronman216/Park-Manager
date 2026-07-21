
import React, { useState } from 'react';
import { Zap, Shield, Navigation, Camera, CloudRain, CheckCircle2, Clock } from 'lucide-react';
import { formatCurrency } from '../../../../utils/formatCurrency';

const LiveFeed = ({ session }) => {
    const [chargeLimit, setChargeLimit] = useState(80);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* 1. EV COMMAND WIDGET (FULL WIDTH) */}
            <div className="glass-panel" style={{ padding: '25px', borderRadius: '24px', background: 'linear-gradient(145deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)', border: '1px solid rgba(0, 230, 118, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Zap size={20} color="#00E676" /> EV Command
                    </h3>
                    <span style={{ color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', background: 'rgba(0,230,118,0.1)', padding: '4px 12px', borderRadius: '12px' }}>{session.battery?.power}kW FASTR</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', alignItems: 'center' }}>
                    <div>
                        {/* Battery Visual */}
                        <div style={{ height: '40px', background: '#111', borderRadius: '12px', overflow: 'hidden', position: 'relative', marginBottom: '10px', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.8)' }}>
                            <div style={{ width: `${session.battery?.current || 0}%`, height: '100%', background: 'linear-gradient(90deg, #00E676 0%, #009624 100%)', transition: 'width 1s ease', position: 'relative' }}>
                                <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '20px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8))', filter: 'blur(4px)' }}></div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.85rem' }}>
                            <span style={{ color: '#00E676', fontWeight: 'bold' }}>{session.battery?.current}% Charged</span>
                            <span>Target: {chargeLimit}%</span>
                        </div>
                    </div>

                    <div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {[50, 80, 100].map(limit => (
                                <button
                                    key={limit}
                                    onClick={() => setChargeLimit(limit)}
                                    style={{
                                        flex: 1,
                                        padding: '12px 0',
                                        borderRadius: '12px',
                                        border: chargeLimit === limit ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.1)',
                                        background: chargeLimit === limit ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255,255,255,0.03)',
                                        color: chargeLimit === limit ? '#00E676' : '#888',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {limit}%
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 2nd Row: Security & Wayfinder Split */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {/* SECURITY WIDGET */}
                <div className="glass-panel" style={{ padding: '25px', borderRadius: '24px', background: 'linear-gradient(145deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)', border: '1px solid rgba(255, 68, 68, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <Shield size={20} color="#ff4444" /> Sentinel Mode
                    </h3>

                    <div style={{ flex: 1, background: '#000', borderRadius: '12px', position: 'relative', overflow: 'hidden', border: '1px solid #333', minHeight: '140px', marginBottom: '15px' }}>
                        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)', pointerEvents: 'none', zIndex: 2 }}></div>
                        <div style={{ position: 'absolute', top: '15px', left: '15px', display: 'flex', alignItems: 'center', gap: '6px', zIndex: 3 }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff4444', animation: 'pulse 1s infinite' }}></div>
                            <span style={{ color: '#ff4444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px' }}>REC</span>
                        </div>
                        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#333', gap: '8px' }}>
                            <Camera size={40} />
                            <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>FRONT HUB ACTIVE</span>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div style={{ padding: '12px', background: 'rgba(255,145,0,0.05)', borderRadius: '12px', border: '1px solid rgba(255,145,0,0.1)' }}>
                            <div style={{ fontSize: '0.65rem', color: '#888', marginBottom: '4px', textTransform: 'uppercase' }}>Status</div>
                            <div style={{ color: '#fff', fontSize: '1rem', fontWeight: 'bold' }}>{session.sentry?.status || 'Active'}</div>
                        </div>
                        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ fontSize: '0.65rem', color: '#888', marginBottom: '4px', textTransform: 'uppercase' }}>Valet Key</div>
                            <div style={{ color: '#fff', fontSize: '1rem', fontWeight: 'bold' }}>{session.valet?.keyLocation || 'Inside'}</div>
                        </div>
                    </div>
                </div>

                {/* AR WAYFINDING WIDGET */}
                <div className="glass-panel" style={{ padding: '25px', borderRadius: '24px', background: 'linear-gradient(145deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,1) 100%)', border: '1px solid rgba(0, 230, 118, 0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div style={{ width: '70px', height: '70px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                        <Navigation size={36} color="#00E676" />
                    </div>
                    <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '10px' }}>AR Wayfinder</h3>
                    <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.5' }}>Launch precision 3D arrows to locate your vehicle at Slot {session.slot?.id || 'A23'}.</p>

                    <button style={{ width: '100%', padding: '14px', background: 'rgba(0, 230, 118, 0.2)', border: '1px solid #00E676', borderRadius: '14px', color: '#00E676', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.3)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.2)'}>
                        Launch AR Navigation <Navigation size={18} fill="#00E676" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LiveFeed;
