import React, { useState } from 'react';
import { bookingsStore } from '../../data/user/bookingsData';
import DigitalTwin from './components/live-session/DigitalTwin';
import ActionDock from './components/live-session/ActionDock';
import LiveFeed from './components/live-session/LiveFeed';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const LiveSession = () => {
    // Access the mock active session
    const session = bookingsStore.activeSession;

    const handleAction = (actionId) => {
        console.log(`Action triggered: ${actionId}`);
        // Mock notification or feedback would go here
        alert(`Service Requested: ${actionId.toUpperCase()}`);
    };

    if (!session) {
        return <div style={{ color: '#fff', textAlign: 'center', marginTop: '50px' }}>No Active Session found.</div>;
    }

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>

            {/* Header / Back */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
                <Link to="/user/dashboard" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', alignItems: 'center', gap: '8px', color: '#fff', textDecoration: 'none', background: 'rgba(0,0,0,0.5)', padding: '8px 16px', borderRadius: '50px', backdropFilter: 'blur(5px)', userSelect: 'none' }}>
                    <ArrowLeft size={18} /> <div style={{ minWidth: '35px', textAlign: 'center' }}>Back</div>
                </Link>
            </div>

            {/* 1. DIGITAL TWIN (Top 45%) */}
            <div style={{ height: '45%', position: 'relative', borderBottom: '1px solid rgba(0, 230, 118, 0.2)' }}>
                <DigitalTwin session={session} />
            </div>

            {/* 2. ACTION DOCK (Middle 15%) */}
            <div style={{ height: '15%', position: 'relative', zIndex: 5 }}>
                <ActionDock onAction={handleAction} />
            </div>

            {/* 3. LIVE FEED (Bottom 40%) */}
            <div style={{ height: '40%', position: 'relative', zIndex: 4, background: '#000' }}>
                <LiveFeed session={session} />
            </div>

        </div>
    );
};

export default LiveSession;
