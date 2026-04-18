import React from 'react';
import { useBookings } from '../../../context/BookingsContext';
import DigitalTwin from '../components/live-session/DigitalTwin';
import ActionDock from '../components/live-session/ActionDock';
import LiveFeed from '../components/live-session/LiveFeed';
import { ArrowLeft, Clock, HelpCircle, LogOut, CloudRain, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const LiveSession = () => {
    const navigate = useNavigate();
    // Access the mock active session and endSession method
    const { activeSession: session, endSession } = useBookings();

    const handleAction = (actionId) => {
        console.log(`Action triggered: ${actionId}`);
    };

    const handleEndSession = () => {
        if (window.confirm("Are you sure you want to end your parking session? Final billing will be calculated.")) {
            endSession();
            navigate('/user');
        }
    };

    if (!session) {
        return (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', paddingTop: '100px', background: '#0a0a0a' }}>
                <div className="glass-card" style={{ padding: '30px', textAlign: 'center', maxWidth: '400px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🅿️</div>
                    <h2 style={{ color: '#fff', marginBottom: '10px' }}>No Active Session</h2>
                    <p style={{ color: '#888', marginBottom: '20px' }}>You don't currently have a vehicle parked in our facilities.</p>
                    <Link to="/user" style={{ padding: '10px 20px', background: '#2979FF', color: '#fff', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
                        Return to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{
            height: '100%',
            overflowY: 'auto',
            overflowX: 'hidden',
            background: 'radial-gradient(circle at 50% 10%, rgba(0, 230, 118, 0.08) 0%, #0a0a0a 60%)',
            position: 'relative',
            paddingBottom: '120px', // Extra space for dock
            scrollBehavior: 'smooth'
        }}>
            {/* SUBTLE CYBER GRID BG */}
            <div style={{ position: 'fixed', inset: 0, backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: 0, pointerEvents: 'none' }}></div>

            {/* HEADER NAV */}
            <header style={{ position: 'sticky', top: 0, zIndex: 100, padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(to bottom, rgba(10,10,10,0.9), transparent)', backdropFilter: 'blur(10px)' }}>
                <Link to="/user" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', textDecoration: 'none', padding: '8px 12px', background: 'rgba(255,255,255,0.1)', borderRadius: '50px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <ArrowLeft size={16} /> Dashboard
                </Link>
                <div style={{ padding: '6px 12px', background: 'rgba(0, 230, 118, 0.15)', border: '1px solid #00E676', borderRadius: '20px', color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676', animation: 'pulse 1.5s infinite' }}></div>
                    LIVE CONNECTION
                </div>
            </header>

            {/* QUICK STATUS BAR */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)', padding: '12px 20px', position: 'relative', zIndex: 50 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', textAlign: 'center' }}>
                    <div style={{ borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                        <p style={{ color: '#555', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '1px', fontWeight: 'bold' }}>Parked Since</p>
                        <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1rem' }}>{session.parkedSince || '10:30 AM'}</p>
                    </div>
                    <div style={{ borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                        <p style={{ color: '#555', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '1px', fontWeight: 'bold' }}>Expected Exit</p>
                        <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1rem' }}>{session.expectedExit || '01:30 PM'}</p>
                    </div>
                    <div>
                        <p style={{ color: '#555', fontSize: '0.65rem', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '1px', fontWeight: 'bold' }}>Reserved Until</p>
                        <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1rem' }}>{session.reservedUntil || '02:00 PM'}</p>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT WRAPPER */}
            <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px', padding: '20px 20px 0 20px' }}>

                {/* 1. DIGITAL TWIN (Wireframe Car + HUD) */}
                <div style={{ minHeight: '400px', width: '100%' }}>
                    <DigitalTwin session={session} />
                </div>

                {/* 2. LIVE WIDGET FEED */}
                <div style={{ width: '100%' }}>
                    <h2 style={{ color: '#fff', fontSize: '1.4rem', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '4px', height: '24px', background: '#00E676', borderRadius: '2px' }}></div>
                        Session Controls
                    </h2>
                    <LiveFeed session={session} />
                </div>

                {/* --- NEW: SERVICES DASHBOARD --- */}
                <div style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
                        <h2 style={{ color: '#fff', fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '4px', height: '24px', background: '#2979FF', borderRadius: '2px' }}></div>
                            Active Services
                        </h2>
                        <Link to="/user/services" style={{ color: '#2979FF', fontSize: '0.9rem', fontWeight: 'bold', textDecoration: 'none' }}>+ Request New</Link>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                        {session.services?.map((svc, idx) => (
                            <div key={idx} className="glass-card" style={{ padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(41, 121, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2979FF' }}>
                                    {svc.name.includes('Wash') ? <CloudRain size={20} /> : <Zap size={20} />}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ color: '#fff', margin: 0, fontSize: '0.95rem' }}>{svc.name}</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676' }}></div>
                                        <span style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: 'bold' }}>{svc.status}</span>
                                        <span style={{ color: '#666', fontSize: '0.75rem' }}>• {svc.timeLeft} left</span>
                                    </div>
                                </div>
                                <Clock size={16} color="#444" />
                            </div>
                        ))}
                        {(!session.services || session.services.length === 0) && (
                            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                                <p style={{ color: '#555', margin: 0 }}>No active services for this session.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* 3. SUPPORT & END ACTIONS */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
                    <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
                        <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
                            <HelpCircle size={24} />
                        </div>
                        <div>
                            <h4 style={{ color: '#fff', margin: 0 }}>Need Help?</h4>
                            <p style={{ color: '#666', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Chat with our 24/7 support hub.</p>
                        </div>
                        <button style={{ marginLeft: 'auto', padding: '8px 16px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}>Contact</button>
                    </div>

                    <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid rgba(255, 82, 82, 0.3)', background: 'rgba(255, 82, 82, 0.05)', borderRadius: '16px' }}>
                        <div>
                            <h4 style={{ color: '#fff', margin: 0 }}>Done Parking?</h4>
                            <p style={{ color: '#888', fontSize: '0.85rem', margin: '4px 0 0 0' }}>Release your slot and finalize billing.</p>
                        </div>
                        <button 
                            onClick={handleEndSession}
                            style={{ 
                                padding: '12px 24px', 
                                background: '#FF5252', 
                                border: 'none',
                                borderRadius: '12px', 
                                color: '#fff', 
                                fontWeight: '900', 
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: '0 10px 20px rgba(255, 82, 82, 0.2)',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <LogOut size={18} /> END SESSION
                        </button>
                    </div>
                </div>

            </div>

            {/* 3. FLOATING ACTION DOCK (Bottom iOS Style) */}
            <div style={{ position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', zIndex: 100, width: 'calc(100% - 40px)', maxWidth: '600px' }}>
                <ActionDock onAction={handleAction} />
            </div>

            <style>{`
                 @keyframes pulse { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.2); } 100% { opacity: 1; transform: scale(1); } }
            `}</style>
        </div>
    );
};

export default LiveSession;

