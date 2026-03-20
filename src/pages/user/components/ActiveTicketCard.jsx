import React, { useState, useEffect } from 'react';
import { MapPin, Clock, ArrowRight, Share2, Navigation, Zap, Shield, Car, Droplets, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../../utils/formatCurrency';

const ActiveTicketCard = ({ session }) => {
    const [elapsed, setElapsed] = useState('00:00:00');
    const [progress, setProgress] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [gateStatus, setGateStatus] = useState('idle'); // idle, checking, opening, open
    const [currentCost, setCurrentCost] = useState(0);

    useEffect(() => {
        const calculate = () => {
            const now = new Date();
            const start = new Date(session.entryTime);
            const diff = now - start;

            const h = Math.floor(diff / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);

            setElapsed(`${h}h ${m}m ${s}s`);

            // Cost Logic: ₹40/hr, 1st Hour Free
            const totalHours = Math.ceil(diff / (1000 * 60 * 60));
            const billableHours = Math.max(0, totalHours - 1);
            setCurrentCost(billableHours * 40);

            // Mock Progress (assuming 4 hour max for visual)
            const totalSeconds = diff / 1000;
            const maxSeconds = 4 * 60 * 60;
            setProgress(Math.min((totalSeconds / maxSeconds) * 100, 100));
        };

        calculate(); // Initial call
        const interval = setInterval(calculate, 1000);
        return () => clearInterval(interval);
    }, [session.entryTime]);

    const handleGateOpen = () => {
        setGateStatus('checking');
        setTimeout(() => {
            if (session.geofence.nearExit) {
                setGateStatus('opening');
                setTimeout(() => setGateStatus('open'), 1500);
            } else {
                setGateStatus('idle');
                alert("You must be near the exit gate!");
            }
        }, 1000);
    };

    return (
        <div className="glass-card" style={{
            padding: '0',
            marginBottom: '3rem',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
        }}>
            {/* --- HEADER --- */}
            <div style={{ padding: '1.5rem 2rem', borderBottom: '1px dashed rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <span className="live-pulse" style={{ width: '10px', height: '10px', background: '#00E676', borderRadius: '50%', boxShadow: '0 0 10px #00E676' }}></span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#00E676', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Session</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => setIsFlipped(!isFlipped)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '8px 12px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Share2 size={14} /> Share
                    </button>
                    <span style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', fontSize: '0.8rem', color: '#888', fontFamily: 'monospace' }}>#{session.id}</span>
                </div>
            </div>

            {/* --- MAIN CONTENT --- */}
            <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: 'minmax(300px, 2fr) 1fr', gap: '40px' }}>

                {/* Left: Info & Timer */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', marginBottom: '0.5rem', lineHeight: '1' }}>{session.vehicle.plate}</h2>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#aaa' }}>
                                <Car size={16} /> {session.vehicle.model}
                                {session.vehicle.type === 'EV' && <span style={{ color: '#00bcd4', fontSize: '0.8rem', padding: '2px 6px', border: '1px solid #00bcd4', borderRadius: '4px' }}>EV</span>}
                            </div>
                        </div>

                        {/* Pulse Timer */}
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>DURATION</div>
                            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff', fontFamily: 'monospace' }}>{elapsed}</div>
                            {/* Simple Progress Bar */}
                            <div style={{ width: '100px', height: '4px', background: '#333', borderRadius: '2px', marginTop: '6px', marginLeft: 'auto', overflow: 'hidden' }}>
                                <div style={{ width: `${progress}%`, height: '100%', background: '#00E676', transition: 'width 1s linear' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                        <div>
                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>LOCATION</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{session.slot.floor} • {session.slot.id}</div>
                            <Link to="/find-parking" style={{ fontSize: '0.8rem', color: '#448aff', display: 'inline-flex', alignItems: 'center', marginTop: '4px', textDecoration: 'none' }}>
                                View on Map <ArrowRight size={12} style={{ marginLeft: '4px' }} />
                            </Link>
                        </div>
                        <div>
                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>COST SO FAR</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(currentCost)}</div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>{formatCurrency(40)}/hr (1st Hr Free)</div>
                        </div>
                        <div>
                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '6px' }}>SERVICES</div>
                            {session.services.map((svc, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(33, 150, 243, 0.1)', padding: '4px 8px', borderRadius: '4px', width: 'fit-content' }}>
                                    <Droplets size={12} color="#2196f3" />
                                    <span style={{ fontSize: '0.8rem', color: '#2196f3' }}>{svc.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ marginTop: '2.5rem', display: 'flex', gap: '15px' }}>
                        <button
                            onClick={handleGateOpen}
                            disabled={gateStatus !== 'idle'}
                            style={{
                                padding: '14px 28px',
                                background: 
                                    gateStatus === 'open' ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)' : 
                                    gateStatus === 'opening' ? 'linear-gradient(135deg, #10b981 0%, #34d399 100%)' :
                                    gateStatus === 'checking' ? 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)' :
                                    'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
                                color: gateStatus === 'idle' ? '#000' : '#fff',
                                border: 'none',
                                borderRadius: '12px',
                                fontWeight: '800',
                                fontSize: '1rem',
                                letterSpacing: '0.5px',
                                cursor: gateStatus === 'idle' ? 'pointer' : 'default',
                                flex: 2,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                transform: gateStatus !== 'idle' ? 'scale(0.98)' : 'scale(1)',
                                boxShadow: 
                                    gateStatus === 'open' ? '0 10px 20px rgba(5, 150, 105, 0.3)' :
                                    gateStatus === 'checking' ? '0 10px 20px rgba(217, 119, 6, 0.3)' :
                                    '0 10px 25px rgba(0,0,0,0.2)',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Inner shimmer effect for active states */}
                            {(gateStatus === 'checking' || gateStatus === 'opening') && (
                                <div style={{
                                    position: 'absolute', top: 0, left: '-100%', width: '100%', height: '100%',
                                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                                    animation: 'shimmer 1.5s infinite'
                                }} />
                            )}

                            {gateStatus === 'idle' && <><Shield size={20} fill="#000" fillOpacity={0.1} /> OPEN BARRIER</>}
                            {gateStatus === 'checking' && <><div className="loading-spinner" /> VERIFYING...</>}
                            {gateStatus === 'opening' && <><Zap size={20} className="animate-pulse" /> OPENING GATE...</>}
                            {gateStatus === 'open' && <><CheckCircle size={20} /> GATE OPEN - DRIVE SAFE</>}
                        </button>

                        <button style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Navigation size={18} /> Navigate to Car
                        </button>

                        <button style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                            Extend Time
                        </button>
                    </div>
                </div>

                {/* Right: QR Flip Card */}
                <div style={{ perspective: '1000px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{
                        width: '200px',
                        height: '250px',
                        position: 'relative',
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                        transition: 'transform 0.6s'
                    }}>
                        {/* Front: Map Preview */}
                        <div style={{
                            position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                            borderRadius: '16px', background: '#222', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.1)'
                        }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', padding: '10px', background: 'rgba(0,0,0,0.6)', zIndex: 2 }}>
                                <span style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 'bold' }}>Floor L1 Map</span>
                            </div>
                            {/* Mini Map Mock */}
                            <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle, #333 10%, #111 100%)', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '40%', left: '60%', width: '10px', height: '10px', background: '#00E676', borderRadius: '50%', boxShadow: '0 0 10px #00E676' }}></div>
                                <div style={{ position: 'absolute', top: '40%', left: '60%', width: '40px', height: '40px', border: '1px dashed #00E676', borderRadius: '50%', transform: 'translate(-15px, -15px)' }}></div>
                            </div>
                            <button onClick={() => setIsFlipped(true)} style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', padding: '6px 12px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)', border: 'none', borderRadius: '20px', color: '#fff', fontSize: '0.8rem', cursor: 'pointer' }}>
                                Flip for QR code
                            </button>
                        </div>

                        {/* Back: QR Code */}
                        <div style={{
                            position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                            borderRadius: '16px', background: '#fff', color: '#000', transform: 'rotateY(180deg)',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px'
                        }}>
                            <div style={{ width: '140px', height: '140px', background: '#000', marginBottom: '15px' }}></div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>SCAN AT EXIT</div>
                            <div style={{ fontSize: '0.7rem', color: '#666', marginTop: '5px' }}>{session.id}</div>
                            <button onClick={() => setIsFlipped(false)} style={{ marginTop: '15px', padding: '6px 12px', background: '#eee', border: 'none', borderRadius: '20px', color: '#333', fontSize: '0.8rem', cursor: 'pointer' }}>
                                Show Map
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
                .live-pulse { animation: pulse 2s infinite; }
                @keyframes pulse {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 230, 0, 0.7); }
                    70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(0, 230, 0, 0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 230, 0, 0); }
                }

                @keyframes shimmer {
                    0% { left: -100%; }
                    100% { left: 100%; }
                }

                .loading-spinner {
                    width: 18px;
                    height: 18px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-radius: 50%;
                    border-top-color: #fff;
                    animation: spin 0.8s linear infinite;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default ActiveTicketCard;
