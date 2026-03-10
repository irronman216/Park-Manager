import React from 'react';
import { Briefcase } from 'lucide-react';

const ValetHome = () => {
    return (
        <div className="animate-fade-in" style={{ height: '100%', padding: '20px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>Valet Hub</h1>
            <p style={{ color: '#00E676', marginBottom: '30px' }}>Live vehicle requests and intake.</p>
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '1px dashed #00E676' }}>
                <Briefcase size={40} color="#00E676" style={{ margin: '0 auto 20px' }} />
                <h3>Awaiting UI Implementation</h3>
            </div>
        </div>
    );
};

export default ValetHome;
