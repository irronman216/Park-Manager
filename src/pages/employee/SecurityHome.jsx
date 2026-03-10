import React from 'react';
import { Shield } from 'lucide-react';

const SecurityHome = () => {
    return (
        <div className="animate-fade-in" style={{ height: '100%', padding: '20px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>Security Desk</h1>
            <p style={{ color: '#2979FF', marginBottom: '30px' }}>Gate control, surveillance, and exceptions.</p>
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '1px dashed #2979FF' }}>
                <Shield size={40} color="#2979FF" style={{ margin: '0 auto 20px' }} />
                <h3>Awaiting UI Implementation</h3>
            </div>
        </div>
    );
};

export default SecurityHome;
