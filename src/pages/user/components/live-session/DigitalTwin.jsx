
import React, { useState, useEffect } from 'react';
import { Shield, Zap, Clock, AlertTriangle, CloudRain, Lock, Unlock, MapPin } from 'lucide-react';
import { formatCurrency } from '../../../../utils/formatCurrency';

const DigitalTwin = ({ session }) => {
    const [elapsed, setElapsed] = useState('00:00:00');
    const [cost, setCost] = useState(0);
    const [pulse, setPulse] = useState(false);

    // Timer & Cost Logic
    useEffect(() => {
        const calculate = () => {
            const now = new Date();
            const start = new Date(session.entryTime);
            const diff = now - start;

            const h = Math.floor(diff / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);
            setElapsed(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);

            // Cost: 40/hr, 1st Free
            const totalHours = Math.ceil(diff / (1000 * 60 * 60));
            const billable = Math.max(0, totalHours - 1);
            setCost(billable * 40);

            setPulse(prev => !prev);
        };
        calculate();
        const interval = setInterval(calculate, 1000);
        return () => clearInterval(interval);
    }, [session.entryTime]);

    return (
        <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>

            {/* --- 3D ENVIRONMENT BG (Mock) --- */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.3, background: 'radial-gradient(circle at 50% 50%, rgba(0, 230, 118, 0.1) 0%, transparent 60%)', zIndex: 0 }}></div>

            {/* --- CAR VISUAL (Digital Twin) --- */}
            <div className="digital-twin-car" style={{ position: 'relative', zIndex: 1, transform: 'scale(1.2)', transition: 'all 0.5s ease-out' }}>
                {/* Fallback Car Image / Graphic */}
                <img
                    src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/838.svg"
                    alt="Digital Twin"
                    style={{ width: '300px', filter: 'drop-shadow(0 0 20px rgba(0, 230, 118, 0.4)) grayscale(100%) brightness(200%) sepia(100%) hue-rotate(90deg) saturate(300%)' }}
                // NOTE: Using a placeholder that looks abstract/techy until real assets are available. The filter makes it look like a hologram.
                />

                {/* Holographic Platform */}
                <div style={{ position: 'absolute', bottom: '-20px', left: '50%', transform: 'translateX(-50%) rotateX(60deg)', width: '250px', height: '250px', border: '2px solid rgba(0, 230, 118, 0.5)', borderRadius: '50%', boxShadow: '0 0 30px rgba(0, 230, 118, 0.2)', animation: 'spin 10s linear infinite' }}></div>
            </div>

            {/* --- HUD OVERLAYS --- */}

            {/* Top Left: Status */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 2 }}>
                <div className="glass-panel" style={{ padding: '10px 15px', backdropFilter: 'blur(10px)', background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 10px #00E676', animation: 'pulse 1s infinite' }}></div>
                    <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '0.9rem', letterSpacing: '1px' }}>PARKED SECURELY</span>
                </div>
            </div>

            {/* Top Right: Security Status */}
            <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 2 }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <div className="glass-panel" style={{ padding: '8px', background: 'rgba(0,0,0,0.6)', borderRadius: '8px', border: session.security?.doors === 'locked' ? '1px solid #00E676' : '1px solid #ff4444' }}>
                        {session.security?.doors === 'locked' ? <Lock size={16} color="#00E676" /> : <Unlock size={16} color="#ff4444" />}
                    </div>
                    {session.battery && (
                        <div className="glass-panel" style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.6)', borderRadius: '8px', border: '1px solid #2979FF', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Zap size={16} color="#2979FF" />
                            <span style={{ color: '#2979FF', fontWeight: 'bold', fontSize: '0.8rem' }}>{session.battery.current}%</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Left: Timer */}
            <div style={{ position: 'absolute', bottom: '40px', left: '20px', zIndex: 2 }}>
                <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px', letterSpacing: '1px' }}>SESSION DURATION</div>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fff', fontFamily: 'monospace', textShadow: '0 0 20px rgba(0, 230, 118, 0.5)' }}>
                    {elapsed}
                </div>
            </div>

            {/* Bottom Right: Cost */}
            <div style={{ position: 'absolute', bottom: '40px', right: '20px', zIndex: 2, textAlign: 'right' }}>
                <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px', letterSpacing: '1px' }}>CURRENT BILL</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', fontFamily: 'monospace' }}>
                    {formatCurrency(cost)}
                </div>
                <div style={{ color: '#00E676', fontSize: '0.8rem' }}> Live Updates </div>
            </div>

            <style>{`
                @keyframes spin { 100% { transform: translateX(-50%) rotateX(60deg) rotate(360deg); } }
                @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
            `}</style>
        </div>
    );
};

export default DigitalTwin;
