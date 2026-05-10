import React, { useState, useEffect, useMemo } from 'react';
import { 
    TrendingUp, Clock, Zap, DollarSign, Award, ArrowUpRight, 
    LogOut, Activity, Star, ShieldCheck, Timer, ChevronRight, 
    MessageSquare, ThumbsUp, Trophy, User
} from 'lucide-react';

const ValetPerformance = () => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [hoveredBar, setHoveredBar] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // 1. MOCK DATA & STATE
    const metrics = {
        avgReturnTime: '4m 12s',
        vehiclesParked: 24,
        speedRank: '#2',
        digitalTips: '450',
        shiftStart: '08:00 AM',
        safetyScore: '99.8%',
        rating: 4.9,
    };

    const recentTips = [
        { id: 1, amount: 100, plate: 'MH-07-LF-8307', car: 'BMW X5', comment: 'Super fast, thanks!', time: '10m ago' },
        { id: 2, amount: 50, plate: 'MH-01-AB-1234', car: 'Tesla Model 3', comment: 'Perfect parking.', time: '25m ago' },
        { id: 3, amount: 150, plate: 'MH-12-XY-9999', car: 'Mercedes S-Class', comment: 'Very professional.', time: '1h ago' },
        { id: 4, amount: 80, plate: 'MH-04-DE-2022', car: 'Audi A6', comment: 'Always reliable!', time: '2h ago' },
        { id: 5, amount: 70, plate: 'MH-02-ZZ-0001', car: 'Range Rover', comment: 'Great service.', time: '3h ago' },
    ];

    const leaderboard = [
        { id: 1, name: 'Ramesh P.', avg: '3m 45s', rank: 1 },
        { id: 2, name: 'You', avg: '4m 12s', rank: 2 },
        { id: 3, name: 'Suresh D.', avg: '5m 10s', rank: 3 },
    ];

    const chartData = [
        20, 15, 10, 5, 5, 10, 30, 50, 70, 85, 90, 80, 
        75, 85, 95, 80, 70, 65, 80, 95, 80, 60, 40, 25
    ];

    // 2. TIMERS LOGIC
    const calculateCountdown = (targetHour) => {
        const now = new Date();
        const target = new Date();
        target.setHours(targetHour, 0, 0, 0);
        if (now > target) target.setDate(target.getDate() + 1);
        
        const diff = target - now;
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return h > 0 ? `${h}h ${m}m` : `${m}m`;
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: '100vh', color: '#fff', background: '#050505', paddingBottom: '2rem' }}>
            
            {/* HEADER SECTION */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <div>
                    <h1 style={{ fontSize: '2.4rem', fontWeight: 'bold', marginBottom: '0.4rem' }}>My Shift & Tips</h1>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <p style={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                            <span style={{ width: '8px', height: '8px', background: '#00E676', borderRadius: '50%', animation: 'pulse-dot 1.5s infinite' }}></span>
                            Active Shift: {metrics.shiftStart}
                        </p>
                        <p style={{ color: '#888', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                            <Clock size={14} /> Current: {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                    </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: 'bold', letterSpacing: '1px' }}>SHIFTS & BREAKS</div>
                        <div style={{ display: 'flex', gap: '15px', marginTop: '4px' }}>
                            <div style={{ fontSize: '0.85rem' }}>Next Break: <span style={{ color: '#00E676', fontWeight: 'bold' }}>45m</span></div>
                            <div style={{ fontSize: '0.85rem' }}>Ends in: <span style={{ color: '#00E676', fontWeight: 'bold' }}>4h 15m</span></div>
                        </div>
                    </div>
                    <button 
                        className="hover-glow"
                        style={{ 
                            padding: '12px 24px', 
                            background: 'transparent', 
                            border: '1px solid rgba(255, 255, 255, 0.2)', 
                            color: '#fff', 
                            borderRadius: '12px', 
                            fontWeight: 'bold',
                            display: 'flex', alignItems: 'center', gap: '10px',
                            cursor: 'pointer', transition: 'all 0.3s'
                        }}
                    >
                        <LogOut size={20} /> Clock Out
                    </button>
                </div>
            </header>

            {/* TOP METRICS ROW */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1.2rem', flexShrink: 0 }}>
                <div className="metric-card" style={{ '--color': '#fbbf24' }}>
                    <DollarSign size={20} className="icon" />
                    <div className="label">DIGITAL TIPS</div>
                    <div className="value">₹{metrics.digitalTips}</div>
                    <div className="subtext">Earned Today</div>
                </div>
                <div className="metric-card" style={{ '--color': '#00E676' }}>
                    <Award size={20} className="icon" />
                    <div className="label">STATION RANK</div>
                    <div className="value">{metrics.speedRank}</div>
                    <div className="subtext">Top 5% Performer</div>
                </div>
                <div className="metric-card" style={{ '--color': '#2979FF' }}>
                    <Clock size={20} className="icon" />
                    <div className="label">AVG RETURN</div>
                    <div className="value">{metrics.avgReturnTime}</div>
                    <div className="subtext">Goal: Under 5m</div>
                </div>
                <div className="metric-card" style={{ '--color': '#a855f7' }}>
                    <ShieldCheck size={20} className="icon" />
                    <div className="label">SAFETY SCORE</div>
                    <div className="value">{metrics.safetyScore}</div>
                    <div className="subtext">Claim-Free Hero</div>
                </div>
                <div className="metric-card" style={{ '--color': '#ff5722' }}>
                    <Star size={20} className="icon" />
                    <div className="label">USER RATING</div>
                    <div className="value">{metrics.rating} ★</div>
                    <div className="subtext">From 12 Reviews</div>
                </div>
            </div>

            {/* MAIN CONTENT AREA - RESTRUCTURED TO PREVENT SQUEEZE */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: 0 }}>
                
                {/* 1. PERFORMANCE CHART (Full Width) */}
                <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Activity size={22} color="#00E676" /> 24h Performance Trend
                        </h3>
                        <select style={{ fontSize: '0.8rem', color: '#ccc', border: '1px solid #333', padding: '4px 12px', borderRadius: '6px', background: '#0a0a0a', cursor: 'pointer', outline: 'none' }}>
                            <option>Metric: Vehicles / hour</option>
                            <option>Metric: Tips</option>
                            <option>Metric: Return time</option>
                        </select>
                    </div>
                    
                    <div style={{ flex: 1, display: 'flex', gap: '20px', paddingBottom: '20px' }}>
                        {/* Y-Axis Labels */}
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingBottom: '35px', color: '#444', fontSize: '0.8rem', fontWeight: 'bold', width: '60px', textAlign: 'right', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '-25px', right: 0, fontSize: '0.7rem', color: '#666', whiteSpace: 'nowrap' }}>Vehicles/hr</div>
                            <span>10</span>
                            <span>8</span>
                            <span>6</span>
                            <span>4</span>
                            <span>2</span>
                            <span>0</span>
                        </div>

                        <div className="custom-scroll" style={{ flex: 1, overflowX: 'auto', display: 'flex', alignItems: 'flex-end', paddingBottom: '35px', paddingTop: '60px', position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', minWidth: '1000px', height: '100%', position: 'relative' }}>
                                {/* Grid Lines */}
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} style={{ borderTop: i === 5 ? '1px solid #444' : '1px solid rgba(255,255,255,0.03)', width: '100%' }} />
                                    ))}
                                </div>

                                {chartData.map((h, i) => {
                                    const currentHour = new Date().getHours();
                                    const isCurrentHour = i === currentHour;
                                    
                                    return (
                                        <div 
                                            key={i} 
                                            onMouseEnter={() => setHoveredBar({ h, i })}
                                            onMouseLeave={() => setHoveredBar(null)}
                                            style={{ 
                                                flex: 1, 
                                                height: `${h}%`, 
                                                background: isCurrentHour ? 'linear-gradient(to top, #10b981, #34d399)' : 'rgba(16, 185, 129, 0.15)', 
                                                borderRadius: '4px 4px 0 0',
                                                position: 'relative',
                                                cursor: 'help',
                                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                                zIndex: 1
                                            }}
                                        >
                                            <div style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.65rem', color: isCurrentHour ? '#10b981' : '#555', fontWeight: 'bold' }}>
                                                {i.toString().padStart(2, '0')}
                                            </div>
                                            
                                            {hoveredBar && hoveredBar.i === i && (
                                                <div style={{ 
                                                    position: 'absolute', top: '-50px', left: '50%', transform: 'translateX(-50%)',
                                                    background: '#fff', color: '#000', padding: '8px 16px', borderRadius: '8px',
                                                    fontSize: '0.8rem', fontWeight: 'bold', zIndex: 10, whiteSpace: 'nowrap',
                                                    boxShadow: '0 15px 35px rgba(0,0,0,0.6)', border: '1px solid #00E676'
                                                }}>
                                                    <div style={{ color: '#666', fontSize: '0.65rem', marginBottom: '2px' }}>HOUR: {i}:00</div>
                                                    {Math.floor(h / 10)} Vehicles Handled
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#333', fontWeight: 'bold', letterSpacing: '3px', marginTop: '10px' }}>
                        24-HOUR PERFORMANCE CYCLE
                    </div>
                </div>

                {/* Lower Row: Gratuity & Podium (Side by Side) */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', minHeight: '400px' }}>
                    
                    {/* 2. RECENT GRATUITY FEED */}
                    <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', background: 'rgba(251, 191, 36, 0.02)' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <ThumbsUp size={20} color="#fbbf24" /> Recent Gratuity Feed
                        </h3>
                        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {recentTips.map(tip => (
                                <div key={tip.id} style={{ 
                                    background: 'rgba(255,255,255,0.03)', 
                                    padding: '16px', 
                                    borderRadius: '12px', 
                                    borderLeft: `4px solid ${tip.amount >= 100 ? '#00E676' : tip.amount >= 50 ? '#fbbf24' : '#444'}`,
                                    transition: 'transform 0.2s'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ color: '#00E676', fontWeight: 'bold', fontSize: '1.1rem' }}>+ ₹{tip.amount}</span>
                                        <span style={{ fontSize: '0.75rem', color: '#666' }}>{tip.time}</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#ccc' }}>{tip.plate} • {tip.car}</div>
                                    {tip.comment && (
                                        <div style={{ fontSize: '0.85rem', color: '#fff', fontStyle: 'italic', marginTop: '8px', display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px' }}>
                                            <MessageSquare size={14} color="#00E676" /> "{tip.comment}"
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3. THE PODIUM (LEADERBOARD) */}
                    <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', background: 'rgba(0, 230, 118, 0.02)' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Trophy size={20} color="#00E676" /> The Podium
                        </h3>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {leaderboard.map(user => (
                                <div key={user.id} style={{ 
                                    display: 'flex', alignItems: 'center', gap: '15px', 
                                    padding: '20px', borderRadius: '15px',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: user.name === 'You' ? '2px solid #00E676' : '1px solid transparent',
                                    transition: 'all 0.3s'
                                }}>
                                    <div style={{ 
                                        width: '32px', height: '32px', borderRadius: '50%', 
                                        background: user.rank === 1 ? '#fbbf24' : user.rank === 2 ? '#a0a0a0' : '#cd7f32',
                                        color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 'bold', fontSize: '0.9rem'
                                    }}>
                                        #{user.rank}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>{user.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#888' }}>Avg Return: {user.avg}</div>
                                    </div>
                                    {user.name === 'You' && <div style={{ fontSize: '0.65rem', background: '#00E676', color: '#000', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>ME</div>}
                                </div>
                            ))}
                            
                            {/* Sticky Hustle Alert */}
                            <div style={{ 
                                position: 'sticky', 
                                bottom: 0, 
                                marginTop: 'auto', 
                                padding: '1.2rem', 
                                background: '#0a0a0a', 
                                borderRadius: '12px', 
                                fontSize: '0.85rem', 
                                color: '#ccc', 
                                border: '1px solid rgba(0, 230, 118, 0.2)', 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '12px',
                                boxShadow: '0 -10px 20px rgba(0,0,0,0.5)'
                            }}>
                                <Zap size={20} color="#00E676" />
                                <div>
                                    <span style={{ color: '#00E676', fontWeight: 'bold' }}>Hustle Alert:</span> Shaving off 27 seconds from your next return puts you at <span style={{ color: '#fbbf24' }}>Rank #1!</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

            <style>{`
                .metric-card {
                    background: rgba(255,255,255,0.01);
                    border: 1px solid rgba(255,255,255,0.05);
                    borderLeft: 4px solid var(--color);
                    padding: 1.2rem;
                    border-radius: 12px;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .metric-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255,255,255,0.03);
                    box-shadow: 0 10px 30px -10px var(--color);
                }
                .metric-card .icon { color: #fff; margin-bottom: 0.8rem; }
                .metric-card .label { font-size: 0.65rem; font-weight: 800; color: #666; letter-spacing: 1px; }
                .metric-card .value { font-size: 1.8rem; font-weight: 800; color: #fff; margin: 0.2rem 0; }
                .metric-card .subtext { font-size: 0.75rem; color: #666; }

                .hover-glow-red:hover { box-shadow: 0 0 20px rgba(239, 68, 68, 0.2); }
                
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }

                @keyframes pulse-dot {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.5); opacity: 0.5; }
                    100% { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default ValetPerformance;
