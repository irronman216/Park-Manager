
import React, { useState, useEffect } from 'react';
import { Shield, Zap, Clock, AlertTriangle, CloudRain, Lock, Unlock, MapPin, Navigation, Compass } from 'lucide-react';
import { formatCurrency } from '../../../../utils/formatCurrency';

const DigitalTwin = ({ session }) => {
    const [elapsed, setElapsed] = useState('00:00:00');
    const [cost, setCost] = useState(0);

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
        };
        calculate();
        const interval = setInterval(calculate, 1000);
        return () => clearInterval(interval);
    }, [session.entryTime]);

    return (
        <div style={{ position: 'relative', width: '100%', height: '450px', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

            {/* --- CENTRAL SVG CAR (Top Down Wireframe) --- */}
            <div style={{ position: 'relative', zIndex: 10, width: '140px', height: '320px', perspective: '1000px' }}>

                {/* Scanner Beam */}
                <div style={{
                    position: 'absolute', top: 0, left: '-20%', right: '-20%', height: '10px',
                    background: 'linear-gradient(to bottom, #00E676, transparent)',
                    boxShadow: '0 5px 20px #00E676',
                    animation: 'scan 3s ease-in-out infinite alternate',
                    zIndex: 20, pointerEvents: 'none', borderRadius: '50%'
                }}></div>

                {/* SVG Car Outline */}
                <svg viewBox="0 0 100 220" style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 0 10px rgba(0, 230, 118, 0.4))' }}>
                    <path
                        d="M 20 40 Q 50 10 80 40 L 90 80 L 95 150 Q 80 210 50 210 Q 20 210 5 150 L 10 80 Z"
                        fill="rgba(0,0,0,0.6)"
                        stroke="#00E676"
                        strokeWidth="2"
                    />
                    <path
                        d="M 25 55 Q 50 30 75 55 L 80 85 L 85 130 Q 50 150 15 130 L 20 85 Z"
                        fill="rgba(0,230,118,0.1)"
                        stroke="#00E676"
                        strokeWidth="1"
                        strokeDasharray="4 2"
                    />
                    {/* Wheels */}
                    <rect x="0" y="50" width="8" height="25" rx="3" fill="#111" stroke="#333" />
                    <rect x="92" y="50" width="8" height="25" rx="3" fill="#111" stroke="#333" />
                    <rect x="0" y="150" width="8" height="25" rx="3" fill="#111" stroke="#333" />
                    <rect x="92" y="150" width="8" height="25" rx="3" fill="#111" stroke="#333" />
                </svg>

                {/* Glowing Base Platform */}
                <div style={{
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    width: '200px', height: '380px',
                    border: '1px solid rgba(0, 230, 118, 0.2)',
                    borderRadius: '16px',
                    boxShadow: 'inset 0 0 30px rgba(0, 230, 118, 0.05)',
                    zIndex: -1
                }}></div>
            </div>

            {/* --- FLOATING HUD BADGES --- */}

            {/* 1. Security (Top Left) */}
            <div className="glass-card" style={{ position: 'absolute', top: '20px', left: '0', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '3px solid #00E676', borderRadius: '16px', animation: 'float 4s ease-in-out infinite' }}>
                <div style={{ padding: '8px', background: 'rgba(0, 230, 118, 0.15)', borderRadius: '50%' }}>
                    {session.security?.doors === 'locked' ? <Lock size={18} color="#00E676" /> : <Unlock size={18} color="#ff4444" />}
                </div>
                <div>
                    <div style={{ color: '#888', fontSize: '0.75rem', letterSpacing: '1px' }}>SECURITY</div>
                    <div style={{ color: '#fff', fontWeight: 'bold' }}>{session.security?.doors === 'locked' ? 'LOCKED' : 'UNLOCKED'}</div>
                </div>
            </div>

            {/* 2. Battery (Top Right) */}
            <div className="glass-card" style={{ position: 'absolute', top: '40px', right: '0', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', borderRight: '3px solid #2979FF', borderRadius: '16px', animation: 'float 5s ease-in-out infinite reverse' }}>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#888', fontSize: '0.75rem', letterSpacing: '1px' }}>BATTERY</div>
                    <div style={{ color: '#2979FF', fontWeight: '900', fontSize: '1.2rem' }}>{session.battery?.current || 0}%</div>
                </div>
                <div style={{ padding: '8px', background: 'rgba(41, 121, 255, 0.15)', borderRadius: '50%' }}>
                    <Zap size={18} fill="rgba(41, 121, 255, 0.5)" color="#2979FF" />
                </div>
            </div>

            {/* 3. Location (Bottom Left) */}
            <div className="glass-card" style={{ position: 'absolute', bottom: '60px', left: '10%', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '2px solid rgba(255,255,255,0.1)', borderRadius: '16px', animation: 'float 6s ease-in-out infinite' }}>
                <Compass size={20} color="#FFC107" />
                <div>
                    <div style={{ color: '#888', fontSize: '0.75rem' }}>LOCATION</div>
                    <div style={{ color: '#fff', fontWeight: 'bold' }}>{session.slot?.id || 'Zone A'}</div>
                </div>
            </div>

            {/* 4. Timer & Cost (Bottom Right) */}
            {/* 4. Timer & Cost (Bottom Right) */}
            <div style={{ position: 'absolute', bottom: '20px', right: '0', textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <div style={{ color: '#888', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '4px' }}>ELAPSED</div>
                    <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', fontFamily: 'monospace', textShadow: '0 0 20px rgba(0, 230, 118, 0.2)', lineHeight: '1' }}>
                        {elapsed}
                    </div>
                </div>
                <div>
                    <div style={{ color: '#888', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '4px' }}>CURRENT BILLING</div>
                    <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#00E676', fontFamily: 'monospace', lineHeight: '1' }}>
                        {formatCurrency(cost)}
                    </div>
                </div>
            </div>


            <style>{`
                @keyframes scan { 
                    0% { top: -2%; opacity: 0; } 
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 102%; opacity: 0; } 
                }
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
            `}</style>
        </div>
    );
};

export default DigitalTwin;
