import React from 'react';
import { useBookings } from '../../../context/BookingsContext';
import DigitalTwin from '../components/live-session/DigitalTwin';
import ActionDock from '../components/live-session/ActionDock';
import LiveFeed from '../components/live-session/LiveFeed';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const LiveSession = () => {
    // Access the mock active session
    const { activeSession: session } = useBookings();

    const handleAction = (actionId) => {
        console.log(`Action triggered: ${actionId}`);
        // In a real app, this would dispatch an event to the backend
        // alert(`Command Sent: ${actionId.toUpperCase()}`);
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
            paddingBottom: '100px', // Space for the floating dock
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

            {/* MAIN CONTENT WRAPPER */}
            <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px', padding: '0 20px' }}>

                {/* 1. DIGITAL TWIN (Wireframe Car + HUD) */}
                <div style={{ minHeight: '400px', width: '100%' }}>
                    <DigitalTwin session={session} />
                </div>

                {/* 2. LIVE WIDGET FEED */}
                <div style={{ width: '100%' }}>
                    <h2 style={{ color: '#fff', fontSize: '1.4rem', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>Telemetry & Control Feed</h2>
                    <LiveFeed session={session} />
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
