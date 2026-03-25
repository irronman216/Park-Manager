import React from 'react';
import { Orbit, Loader2 } from 'lucide-react';

const UnderConstruction = ({ title = "Feature Coming Soon", subtitle = "We're working hard to bring this feature to life. Stay tuned!" }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            width: '100%',
            padding: '2rem',
            textAlign: 'center',
        }}>
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
                {/* Improved Orbit Animation */}
                <div style={{
                    position: 'relative',
                    width: '192px',
                    height: '192px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {/* Glassmorphic Container (Replaces White Box) */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '24px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to bottom right, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))'
                        }} />
                    </div>

                    {/* Orbiting Elements */}
                    <div style={{
                        position: 'absolute',
                        width: '128px',
                        height: '128px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '50%',
                        animation: 'spin 10s linear infinite'
                    }} />
                    <div style={{
                        position: 'absolute',
                        width: '160px',
                        height: '160px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '50%',
                        animation: 'spinReverse 15s linear infinite'
                    }} />
                    
                    {/* The "Balls" */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        marginLeft: '-8px',
                        width: '16px',
                        height: '16px',
                        background: '#f97316',
                        borderRadius: '50%',
                        boxShadow: '0 0 15px rgba(249, 115, 22, 0.6)',
                        animation: 'pulse 1.5s infinite'
                    }} />
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        marginLeft: '-8px',
                        width: '16px',
                        height: '16px',
                        background: '#10b981',
                        borderRadius: '50%',
                        boxShadow: '0 0 15px rgba(16, 185, 129, 0.6)',
                        animation: 'pulse 1.5s infinite'
                    }} />

                    <Orbit size={64} style={{ color: 'rgba(255, 255, 255, 0.2)', animation: 'pulse 2s infinite' }} />
                </div>
            </div>

            <h1 style={{
                fontSize: '1.875rem',
                fontWeight: 'bold',
                color: '#fff',
                marginBottom: '1rem',
                letterSpacing: '-0.025em'
            }}>{title}</h1>
            <p style={{
                color: '#9ca3af',
                maxWidth: '28rem',
                margin: '0 auto',
                lineHeight: '1.625'
            }}>
                {subtitle}
            </p>
            
            <div style={{
                marginTop: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                color: '#6b7280'
            }}>
                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite', color: '#818cf8' }} />
                <span>Development in progress</span>
            </div>

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes spinReverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
                @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.1); } }
            `}</style>
        </div>
    );
};

export default UnderConstruction;
