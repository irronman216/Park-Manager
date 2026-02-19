import React, { useState } from 'react';
import { X, Smartphone, Monitor, Apple, AppWindow } from 'lucide-react';

const DownloadOptionsModal = ({ isOpen, onClose }) => {

    if (!isOpen) return null;

    const platforms = [
        { id: 'ios', label: 'iOS', icon: <Apple size={30} />, color: '#fff', desc: 'App Store' },
        { id: 'android', label: 'Android', icon: <Smartphone size={30} />, color: '#00E676', desc: 'Play Store' },
        { id: 'windows', label: 'Windows', icon: <AppWindow size={30} />, color: '#2979FF', desc: 'Microsoft Store' },
        { id: 'mac', label: 'macOS', icon: <Monitor size={30} />, color: '#e0e0e0', desc: 'DMG Installer' },
    ];

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(5px)',
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? 'auto' : 'none',
            transition: 'opacity 0.3s ease'
        }}>
            <style>{`
                @keyframes popUp {
                    0% { transform: scale(0.9) translateY(20px); opacity: 0; }
                    60% { transform: scale(1.02) translateY(-5px); opacity: 1; }
                    100% { transform: scale(1) translateY(0); opacity: 1; }
                }
                .platform-card {
                    opacity: 0;
                    animation: popUp 0.5s cubic-bezier(0.19, 1, 0.22, 1) forwards;
                    transition: transform 0.2s, background 0.2s;
                }
                .platform-card:hover {
                    transform: translateY(-5px);
                    background: rgba(255,255,255,0.1) !important;
                }
            `}</style>

            <div className="animate-fade-in-up" style={{
                background: '#111',
                border: '1px solid #333',
                borderRadius: '24px',
                width: '100%',
                maxWidth: '600px', // Wider for grid
                padding: '40px',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'transparent',
                        border: 'none',
                        color: '#666',
                        cursor: 'pointer',
                        zIndex: 10
                    }}
                >
                    <X size={24} />
                </button>

                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>Download App</h2>
                <p style={{ color: '#888', marginBottom: '40px', textAlign: 'center' }}>Select your platform to get started.</p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                    gap: '20px',
                    width: '100%'
                }}>
                    {platforms.map((platform, index) => (
                        <a
                            key={platform.id}
                            href="#"
                            onClick={(e) => { e.preventDefault(); alert(`Downloading for ${platform.label}...`); }}
                            className="platform-card"
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '20px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '16px',
                                textDecoration: 'none',
                                animationDelay: `${index * 0.1}s` // Staggered delay
                            }}
                        >
                            <div style={{
                                marginBottom: '15px',
                                color: platform.color,
                                filter: `drop-shadow(0 0 10px ${platform.color}40)`
                            }}>
                                {platform.icon}
                            </div>
                            <span style={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px' }}>{platform.label}</span>
                            <span style={{ color: '#666', fontSize: '0.8rem' }}>{platform.desc}</span>
                        </a>
                    ))}
                </div>

                <p style={{ marginTop: '30px', color: '#444', fontSize: '0.8rem' }}>
                    Latest Version: v2.4.0 • Updated: Today
                </p>

            </div>
        </div>
    );
};

export default DownloadOptionsModal;
