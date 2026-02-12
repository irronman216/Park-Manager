
import React, { useState } from 'react';
import { Zap, Shield, Navigation, CreditCard, Camera, Key, AlertTriangle, CheckCircle, Smartphone } from 'lucide-react';
import { formatCurrency } from '../../../../utils/formatCurrency';

const LiveFeed = ({ session }) => {
    const [activeTab, setActiveTab] = useState('ev');
    const [chargeLimit, setChargeLimit] = useState(80);

    const tabs = [
        { id: 'ev', icon: <Zap size={18} />, label: 'EV Command' },
        { id: 'security', icon: <Shield size={18} />, label: 'Security' },
        { id: 'wayfinding', icon: <Navigation size={18} />, label: 'Find Car' },
        { id: 'exit', icon: <CreditCard size={18} />, label: 'Exit Prep' },
    ];

    return (
        <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(20px)' }}>

            {/* --- TABS --- */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            flex: 1,
                            padding: '15px',
                            background: activeTab === tab.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                            border: 'none',
                            borderBottom: activeTab === tab.id ? '2px solid #00E676' : '2px solid transparent',
                            color: activeTab === tab.id ? '#fff' : '#888',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        {tab.icon}
                        <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{tab.label}</span>
                    </button>
                ))}
            </div>

            {/* --- CONTENT AREA --- */}
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>

                {/* 1. EV COMMAND CENTER */}
                {activeTab === 'ev' && (
                    <div className="animate-fade-in">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>Charging Status</h3>
                            <span style={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: '6px' }}><Zap size={14} fill="#00E676" /> {session.battery?.power}kW Fast Charge</span>
                        </div>

                        {/* Battery Visual (Simple Bar) */}
                        <div style={{ height: '40px', background: '#333', borderRadius: '8px', overflow: 'hidden', position: 'relative', marginBottom: '10px' }}>
                            <div style={{ width: `${session.battery?.current}%`, height: '100%', background: 'linear-gradient(90deg, #00E676 0%, #69F0AE 100%)', transition: 'width 1s ease' }}></div>
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                                {session.battery?.current}% Charged
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.8rem', marginBottom: '30px' }}>
                            <span>Added: {session.battery?.added}kWh</span>
                            <span>Target: 80%</span>
                        </div>

                        {/* Controls */}
                        <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', color: '#fff' }}>
                                <span>Stop Charging Limit</span>
                                <span style={{ color: '#00E676', fontWeight: 'bold' }}>{chargeLimit}%</span>
                            </label>

                            {/* Slider */}
                            <input
                                type="range"
                                min="0"
                                max="100"
                                step="5"
                                value={chargeLimit}
                                onChange={(e) => setChargeLimit(Number(e.target.value))}
                                style={{ width: '100%', accentColor: '#00E676', marginBottom: '20px', cursor: 'pointer' }}
                            />

                            {/* Presets */}
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {[20, 40, 60, 80, 85, 90, 95, 100].map(limit => (
                                    <button
                                        key={limit}
                                        onClick={() => setChargeLimit(limit)}
                                        style={{
                                            padding: '6px 12px',
                                            borderRadius: '20px',
                                            border: chargeLimit === limit ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.1)',
                                            background: chargeLimit === limit ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.05)',
                                            color: chargeLimit === limit ? '#00E676' : '#888',
                                            fontSize: '0.8rem',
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
                )}

                {/* 2. SECURITY & SENTINEL */}
                {activeTab === 'security' && (
                    <div className="animate-fade-in">
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                            <div className="glass-panel" style={{ padding: '15px', background: 'rgba(255, 68, 68, 0.1)', border: '1px solid rgba(255, 68, 68, 0.3)', borderRadius: '12px' }}>
                                <h4 style={{ color: '#ff4444', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Shield size={16} /> Sentry Mode</h4>
                                <div style={{ fontSize: '0.9rem', color: '#fff' }}>{session.sentry?.status}</div>
                                <button style={{ marginTop: '10px', width: '100%', padding: '8px', background: '#ff4444', border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <Camera size={14} /> Request Snapshot
                                </button>
                            </div>
                            <div className="glass-panel" style={{ padding: '15px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
                                <h4 style={{ color: '#aaa', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Key size={16} /> Valet Key</h4>
                                <div style={{ fontSize: '0.9rem', color: '#fff' }}>{session.valet?.keyLocation}</div>
                                <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '4px' }}>Driver: {session.valet?.driverName}</div>
                            </div>
                        </div>
                        {session.sentry?.alerts?.length > 0 ? (
                            <div style={{ padding: '10px', background: 'rgba(255, 165, 0, 0.2)', borderRadius: '8px', color: '#ffa500', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <AlertTriangle size={18} /> warning: Trunk Left Open!
                            </div>
                        ) : (
                            <div style={{ padding: '10px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '8px', color: '#00E676', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <CheckCircle size={18} /> All Systems Secure.
                            </div>
                        )}
                    </div>
                )}

                {/* 3. WAYFINDING */}
                {activeTab === 'wayfinding' && (
                    <div className="animate-fade-in" style={{ textAlign: 'center' }}>
                        <div style={{ padding: '30px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', marginBottom: '20px' }}>
                            <Navigation size={40} color="#2979FF" style={{ marginBottom: '15px' }} />
                            <h3 style={{ color: '#fff', marginBottom: '10px' }}>AR Navigation Ready</h3>
                            <p style={{ color: '#888', marginBottom: '20px', fontSize: '0.9rem' }}>Point your camera at the floor to see arrows guiding you to Slot {session.slot?.id}.</p>
                            <button style={{ padding: '12px 25px', background: '#2979FF', border: 'none', borderRadius: '50px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto' }}>
                                <Smartphone size={18} /> Launch AR Guide
                            </button>
                        </div>
                    </div>
                )}

                {/* 4. EXIT PREP */}
                {activeTab === 'exit' && (
                    <div className="animate-fade-in">
                        <div style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(0,230,118,0.1) 0%, rgba(0,0,0,0) 100%)', border: '1px solid rgba(0,230,118,0.3)', borderRadius: '12px', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                <span style={{ color: '#ccc' }}>Total Due Now</span>
                                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(session.estCost)}</span>
                            </div>
                            <button style={{ width: '100%', padding: '15px', background: '#00E676', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                Pre-Pay & Skip Queue <Zap size={16} fill="#000" />
                            </button>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '10px' }}>Backup Exit Code</div>
                            <div style={{ background: '#fff', padding: '10px', display: 'inline-block', borderRadius: '8px' }}>
                                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${session.qrCode}`} alt="QR" />
                            </div>
                            <p style={{ color: '#666', fontSize: '0.8rem', marginTop: '10px' }}>Show this if FASTag fails.</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default LiveFeed;
