import React from 'react';
import { Wrench } from 'lucide-react';

const ServiceHome = () => {
    return (
        <div className="animate-fade-in" style={{ height: '100%', padding: '20px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>Service Hub</h1>
            <p style={{ color: '#FFC107', marginBottom: '30px' }}>Facility maintenance and incident response.</p>
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '1px dashed #FFC107' }}>
                <Wrench size={40} color="#FFC107" style={{ margin: '0 auto 20px' }} />
                <h3>Awaiting UI Implementation</h3>
            </div>
        </div>
    );
};

export default ServiceHome;
