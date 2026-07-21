import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoComponent from './Logo';

/**
 * LoadingScreen - Premium App Launch Screen
 * 
 * Shows after login for 2.5s with role-specific branding.
 * Props:
 *   role: 'user' | 'staff' | 'admin'
 *   redirectTo: the path to navigate to after loading
 */

const ROLE_CONFIG = {
    user: {
        accent: '#FFC107',
        message: 'Setting up your parking experience...',
        glow: 'rgba(255, 193, 7, 0.15)',
    },
    staff: {
        accent: '#00E676',
        message: 'Loading your shift dashboard...',
        glow: 'rgba(0, 230, 118, 0.15)',
    },
    admin: {
        accent: '#ffffff',
        message: 'Initializing command center...',
        glow: 'rgba(255, 255, 255, 0.1)',
    },
};

const LoadingScreen = ({ role = 'user', redirectTo = '/' }) => {
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);
    const [logoVisible, setLogoVisible] = useState(false);
    const [textVisible, setTextVisible] = useState(false);
    const [fadeOut, setFadeOut] = useState(false);

    const config = ROLE_CONFIG[role] || ROLE_CONFIG.user;

    useEffect(() => {
        // Phase 1: Logo scales in (instant → 300ms)
        const logoTimer = setTimeout(() => setLogoVisible(true), 50);

        // Phase 2: Text fades in (200ms after logo)
        const textTimer = setTimeout(() => setTextVisible(true), 300);

        // Phase 3: Progress bar fills over 2.5 seconds
        const startTime = Date.now();
        const duration = 2500;
        const progressInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const pct = Math.min((elapsed / duration) * 100, 100);
            setProgress(pct);

            if (pct >= 100) {
                clearInterval(progressInterval);
            }
        }, 16); // ~60fps

        // Phase 4: Fade out at 2.5s, navigate at 3s
        const fadeTimer = setTimeout(() => setFadeOut(true), 2500);
        const navTimer = setTimeout(() => navigate(redirectTo), 3000);

        return () => {
            clearTimeout(logoTimer);
            clearTimeout(textTimer);
            clearInterval(progressInterval);
            clearTimeout(fadeTimer);
            clearTimeout(navTimer);
        };
    }, [navigate, redirectTo]);

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999999,
            background: '#050505',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, system-ui, sans-serif',
            transition: 'opacity 0.5s ease',
            opacity: fadeOut ? 0 : 1,
        }}>

            {/* ═══ SUBTLE DOT GRID BACKGROUND ═══ */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `radial-gradient(circle, ${config.accent}06 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
                opacity: 0.4,
                pointerEvents: 'none',
            }} />

            {/* ═══ ACCENT GLOW (behind logo) ═══ */}
            <div style={{
                position: 'absolute',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${config.glow}, transparent 70%)`,
                filter: 'blur(80px)',
                pointerEvents: 'none',
            }} />

            {/* ═══ CENTER CONTENT ═══ */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '24px',
            }}>

                {/* Logo + Brand Name */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    transform: logoVisible ? 'scale(1)' : 'scale(0.9)',
                    opacity: logoVisible ? 1 : 0,
                    transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease',
                }}>
                    <LogoComponent size={52} />
                    <div>
                        <div style={{
                            fontSize: '1.4rem',
                            fontWeight: '900',
                            color: '#fff',
                            letterSpacing: '-0.5px',
                            lineHeight: 1.2,
                        }}>
                            PARK MANAGER
                        </div>
                        <div style={{
                            fontSize: '0.6rem',
                            color: config.accent,
                            fontWeight: '700',
                            letterSpacing: '3px',
                            marginTop: '2px',
                        }}>
                            ENTERPRISE PARKING OS
                        </div>
                    </div>
                </div>

                {/* Role-specific message */}
                <div style={{
                    fontSize: '0.95rem',
                    color: '#666',
                    fontWeight: '500',
                    letterSpacing: '0.3px',
                    opacity: textVisible ? 1 : 0,
                    transform: textVisible ? 'translateY(0)' : 'translateY(8px)',
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}>
                    {config.message}
                </div>

                {/* Progress Bar */}
                <div style={{
                    width: '400px',
                    maxWidth: '80vw',
                    height: '3px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    marginTop: '8px',
                    opacity: textVisible ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                }}>
                    <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: `linear-gradient(90deg, ${config.accent}88, ${config.accent})`,
                        borderRadius: '4px',
                        transition: 'width 0.05s linear',
                        boxShadow: `0 0 12px ${config.accent}44`,
                    }} />
                </div>
            </div>

            {/* ═══ FOOTER ═══ */}
            <div style={{
                position: 'absolute',
                bottom: '32px',
                fontSize: '0.7rem',
                color: '#333',
                fontWeight: '500',
                letterSpacing: '0.5px',
                opacity: textVisible ? 1 : 0,
                transition: 'opacity 0.5s ease 0.3s',
            }}>
                Park Manager v2.0 • Secured & Encrypted
            </div>
        </div>
    );
};

export default LoadingScreen;
