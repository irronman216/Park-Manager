import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsPolicy = () => {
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
                    textAlign: 'center'
                }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '20px' }}>Terms & Policy</h1>
                    <div style={{
                        width: '60px',
                        height: '4px',
                        background: 'linear-gradient(90deg, #2196f3, #00E676)',
                        margin: '0 auto 40px auto',
                        borderRadius: '2px'
                    }}></div>

                    <p style={{ fontSize: '1.5rem', color: '#888', marginBottom: '10px' }}>Coming Soon</p>
                    <p style={{ color: '#666' }}>We are currently updating our legal documentation for 2026.</p>
                </div>
            </div>
        </div>
    );
};

export default TermsPolicy;
