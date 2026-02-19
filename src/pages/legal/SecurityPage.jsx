import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const SecurityPage = () => {
    return (
        <div style={{
            minHeight: '100vh',
            background: '#050505',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            padding: '40px 20px'
        }}>
            <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Link to="/" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#888',
                    textDecoration: 'none',
                    marginBottom: '40px',
                    transition: 'color 0.2s'
                }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#888'}
                >
                    <ArrowLeft size={20} /> Back to Home
                </Link>

                <div style={{
                    padding: '40px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '20px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <div style={{
                        padding: '20px',
                        background: 'rgba(0, 230, 118, 0.1)',
                        borderRadius: '50%',
                        marginBottom: '20px',
                        color: '#00E676'
                    }}>
                        <ShieldCheck size={48} />
                    </div>

                    <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '20px' }}>Security</h1>

                    <p style={{ fontSize: '1.5rem', color: '#888', marginBottom: '10px' }}>Coming Soon</p>
                    <p style={{ color: '#666' }}>Comprehensive details about our bank-grade infrastructure.</p>
                </div>
            </div>
        </div>
    );
};

export default SecurityPage;
