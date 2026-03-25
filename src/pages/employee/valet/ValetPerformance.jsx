import React, { useState } from 'react';
import { TrendingUp, Clock, Zap, DollarSign, Award, ArrowUpRight, LogOut, Activity } from 'lucide-react';

const ValetPerformance = () => {
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

    // Personal Mock Data
    const metrics = {
        avgReturnTime: '4m 12s',
        vehiclesParked: 24,
        speedRank: '#2',
        digitalTips: '450',
        shiftStart: '08:00 AM'
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>My Shift & Tips</h1>
                    <p style={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ width: '8px', height: '8px', background: '#00E676', borderRadius: '50%', animation: 'pulse 1.5s infinite' }}></span>
                        Active Shift: {metrics.shiftStart}
                    </p>
                </div>
                
                <button 
                    style={{ 
                        padding: '12px 24px', 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        border: '1px solid rgba(239, 68, 68, 0.3)', 
                        color: '#ef4444', 
                        borderRadius: '12px', 
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                >
                    <LogOut size={20} /> Clock Out
                </button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {/* Tip Jar */}
                <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(251, 191, 36, 0.3)', background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.05) 0%, transparent 100%)' }}>
                    <div style={{ color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                        <DollarSign size={20} /> <span style={{ fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>DIGITAL TIP JAR</span>
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>₹{metrics.digitalTips}</div>
                    <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '10px' }}>Earned Today</p>
                </div>

                {/* Speed Rank */}
                <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(0, 230, 118, 0.3)', background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.05) 0%, transparent 100%)' }}>
                    <div style={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                        <Award size={20} /> <span style={{ fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>STATION RANK</span>
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>{metrics.speedRank}</div>
                    <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '10px' }}>Top 5% Performers</p>
                </div>

                {/* Avg Return */}
                <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(41, 121, 255, 0.3)', background: 'linear-gradient(135deg, rgba(41, 121, 255, 0.05) 0%, transparent 100%)' }}>
                    <div style={{ color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                        <Clock size={20} /> <span style={{ fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>AVG RETURN</span>
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>{metrics.avgReturnTime}</div>
                    <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '10px' }}>Goal: Under 5m</p>
                </div>

                {/* Vehicles Count */}
                <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(168, 85, 247, 0.3)', background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.05) 0%, transparent 100%)' }}>
                    <div style={{ color: '#a855f7', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                        <TrendingUp size={20} /> <span style={{ fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>INTAKES done</span>
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>{metrics.vehiclesParked}</div>
                    <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '10px' }}>+3 from yesterday</p>
                </div>
            </div>

            {/* Performance Graph & Motivation */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', flex: 1, minHeight: 0 }}>
                <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Activity size={20} color="#00E676" /> Performance Trend
                    </h3>
                    <div style={{ flex: 1, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px' }}>
                        {[40, 60, 45, 90, 65, 80, 50, 70, 85, 60].map((h, i) => (
                            <div key={i} style={{ 
                                flex: 1, 
                                height: `${h}%`, 
                                background: i === 9 ? '#00E676' : 'rgba(0, 230, 118, 0.2)', 
                                borderRadius: '4px 4px 0 0',
                                position: 'relative'
                            }}>
                                <div style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.6rem', color: '#888' }}>{9+i}:00</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '2rem', background: 'rgba(0, 230, 118, 0.05)', border: '1px solid rgba(0, 230, 118, 0.1)' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>Motivation Booster</h3>
                    <div style={{ background: '#000', padding: '1.5rem', borderRadius: '15px', marginTop: '1rem' }}>
                        <p style={{ fontStyle: 'italic', color: '#ccc', lineHeight: '1.6' }}>
                            "Speed is great, but care is premium. You're maintaining a 5-star rating today. Keep up the hustle!"
                        </p>
                        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#00E676', fontWeight: 'bold', fontSize: '0.8rem' }}>
                            <ArrowUpRight size={16} /> MANAGER COMMENDATION
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes pulse {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.5); opacity: 0.5; }
                    100% { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default ValetPerformance;
