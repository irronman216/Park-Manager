import React, { useState } from 'react';
import { useBookings } from '../../../context/USER/BookingsContext';
import DigitalTwin from '../components/live-session/DigitalTwin';
import ActionDock from '../components/live-session/ActionDock';
import LiveFeed from '../components/live-session/LiveFeed';
import { ArrowLeft, Clock, HelpCircle, LogOut, CloudRain, Zap, Loader2, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const LiveSession = () => {
    const navigate = useNavigate();
    // Access the mock active session and endSession method
    const { activeSession: session, endSession } = useBookings();

    const [supportStatus, setSupportStatus] = useState('idle'); // idle, connecting, connected

    const handleAction = (actionId) => {
        console.log(`Action triggered: ${actionId}`);
    };

    const handleContactSupport = () => {
        setSupportStatus('connecting');
        setTimeout(() => {
            setSupportStatus('connected');
        }, 2000);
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

                {/* --- NEW: SERVICES DASHBOARD (TIMELINE QUEUE) --- */}
                <div style={{ width: '100%', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                        <div>
                            <h2 style={{ color: '#fff', fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '4px', height: '24px', background: '#00E676', borderRadius: '2px' }}></div>
                                Active Services
                            </h2>
                            {session.services?.length > 0 && (
                                <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#888', background: 'rgba(255,255,255,0.03)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        All done by <span style={{ color: '#00E676', fontWeight: 'bold' }}>
                                            ~{(() => {
                                                const totalMins = session.services.reduce((acc, s) => acc + (s.duration || 15), 0);
                                                const doneTime = new Date(Date.now() + totalMins * 60000);
                                                return doneTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                                            })()}
                                        </span>
                                    </span>
                                </div>
                            )}
                        </div>
                        <Link to="/user/services" style={{ 
                            color: '#00E676', 
                            fontSize: '0.85rem', 
                            fontWeight: 'bold', 
                            textDecoration: 'none',
                            padding: '6px 14px',
                            background: 'rgba(0, 230, 118, 0.1)',
                            border: '1px solid rgba(0, 230, 118, 0.3)',
                            borderRadius: '20px',
                            transition: '0.2s'
                        }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.2)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(0, 230, 118, 0.1)'}>
                            + Request New
                        </Link>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                        {session.services?.map((svc, idx) => {
                            const isFirst = idx === 0;
                            const isLast = idx === session.services.length - 1;
                            const isDone = svc.status === 'Done';
                            const isInProgress = svc.status === 'In Progress';
                            const isUpNext = !isFirst && session.services[idx-1]?.status === 'In Progress';
                            const isQueued = !isFirst && !isUpNext && !isDone;
                            
                            const statusColor = isInProgress ? '#00E676' : isUpNext ? '#FFB300' : isDone ? '#444' : '#666';
                            const iconBg = isInProgress ? 'rgba(0, 230, 118, 0.15)' : isUpNext ? 'rgba(255, 179, 0, 0.1)' : 'rgba(255,255,255,0.05)';

                            return (
                                <div key={idx} style={{ display: 'flex', gap: '20px', position: 'relative' }}>
                                    {/* Vertical Connector Line */}
                                    {!isLast && (
                                        <div style={{ 
                                            position: 'absolute', 
                                            left: '23px', 
                                            top: '48px', 
                                            bottom: '-12px', 
                                            width: '2px', 
                                            backgroundImage: `linear-gradient(to bottom, ${statusColor} 50%, transparent 50%)`,
                                            backgroundSize: '2px 8px',
                                            opacity: 0.3,
                                            zIndex: 1
                                        }}></div>
                                    )}

                                    {/* Icon Column */}
                                    <div style={{ position: 'relative', zIndex: 2 }}>
                                        <div style={{ 
                                            width: '48px', 
                                            height: '48px', 
                                            borderRadius: '14px', 
                                            background: iconBg, 
                                            border: `1px solid ${isInProgress ? 'rgba(0, 230, 118, 0.3)' : 'rgba(255,255,255,0.05)'}`,
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center', 
                                            color: statusColor,
                                            boxShadow: isInProgress ? '0 0 20px rgba(0,230,118,0.1)' : 'none'
                                        }}>
                                            {isDone ? <CheckCircle2 size={24} /> : (svc.name.includes('Wash') ? <CloudRain size={24} /> : <Zap size={24} />)}
                                        </div>
                                    </div>

                                    {/* Content Column */}
                                    <div style={{ flex: 1, paddingBottom: isLast ? '0' : '40px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <h4 style={{ color: isDone ? '#555' : '#fff', margin: 0, fontSize: '1.05rem', fontWeight: 'bold' }}>{svc.name}</h4>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                                                    {isInProgress && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676', animation: 'pulse 1s infinite' }}></div>}
                                                    <span style={{ color: statusColor, fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                        {isInProgress ? 'IN PROGRESS' : isUpNext ? 'UP NEXT' : isQueued ? 'QUEUED' : 'COMPLETED'}
                                                    </span>
                                                    {!isDone && <span style={{ color: '#555', fontSize: '0.8rem' }}>• {isUpNext ? `Starts after ${session.services[idx-1].name}` : `${svc.timeLeft} left`}</span>}
                                                </div>
                                            </div>
                                            {!isDone && (
                                                <Link to="/user/services" style={{ color: '#444', fontSize: '0.75rem', fontWeight: 'bold', textDecoration: 'none', border: '1px solid #333', padding: '4px 8px', borderRadius: '6px' }}>CANCEL</Link>
                                            )}
                                        </div>

                                        {/* Progress Bar (Only for In Progress) */}
                                        {isInProgress && (
                                            <div style={{ width: '100%', maxWidth: '400px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden', marginTop: '15px' }}>
                                                <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg, #00C853, #64DD17)', borderRadius: '2px', boxShadow: '0 0 10px rgba(0,230,118,0.5)' }}></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                        
                        {(!session.services || session.services.length === 0) && (
                            <div style={{ textAlign: 'center', padding: '50px 20px', background: 'rgba(255,255,255,0.01)', borderRadius: '24px', border: '1px dashed rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                                <div style={{ padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '50%', color: '#444' }}>
                                    <CloudRain size={32} />
                                </div>
                                <div>
                                    <p style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '5px' }}>No Active Services</p>
                                    <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>Request car wash, valet or charging above.</p>
                                </div>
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
                        <button 
                            onClick={handleContactSupport}
                            disabled={supportStatus !== 'idle'}
                            style={{ 
                                marginLeft: 'auto', padding: '8px 16px', 
                                background: supportStatus === 'connected' ? '#00E676' : 'rgba(255,255,255,0.1)', 
                                border: 'none', borderRadius: '6px', color: supportStatus === 'connected' ? '#000' : '#fff', 
                                fontSize: '0.8rem', fontWeight: 'bold', cursor: supportStatus === 'idle' ? 'pointer' : 'default',
                                transition: '0.3s', display: 'flex', alignItems: 'center', gap: '6px'
                            }}
                        >
                            {supportStatus === 'connecting' && <Loader2 size={14} className="animate-spin" />}
                            {supportStatus === 'idle' ? 'Contact' : supportStatus === 'connecting' ? 'Connecting...' : 'Agent Assigned!'}
                        </button>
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

