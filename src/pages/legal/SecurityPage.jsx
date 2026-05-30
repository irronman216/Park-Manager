import React from 'react';
import { ArrowLeft, Lock, Shield, Server, CheckCircle2, ShieldAlert, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo'; // Required for footer
import { useLegalContext } from '../../context/LegalContext';

const SecurityPage = () => {
    const { securityData, isLoadingSecurity } = useLegalContext();
    return (
        <div style={{
            background: '#0a0a0a',
            color: '#fff',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Inter", sans-serif'
        }}>
            {isLoadingSecurity ? (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
                    <Loader2 size={40} color="#FFD700" style={{ animation: 'spin 1s linear infinite' }} />
                    <p style={{ color: '#888' }}>Loading Security Info from Database...</p>
                </div>
            ) : (
                <>
            {/* Top Action Bar */}
            <div style={{
                padding: '120px 40px 20px 40px', // padding top for Navbar
                maxWidth: '1200px',
                margin: '0 auto',
                width: '100%',
                display: 'flex',
                alignItems: 'center'
            }}>
                <Link to="/" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#888',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid transparent',
                    background: 'transparent'
                }}
                className="back-btn"
                onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.border = '1px solid rgba(255,255,255,0.1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#888';
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.border = '1px solid transparent';
                }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>

            {/* Hero Section */}
            <div style={{ textAlign: 'center', marginBottom: '80px', padding: '0 20px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-100%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(0,230,118,0.05) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }}></div>
                
                <h1 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '16px', letterSpacing: '-1px', position: 'relative', zIndex: 1 }}>
                    Security at Park Manager
                </h1>
                <p style={{ color: '#9ca3af', fontSize: '1.2rem', marginBottom: '40px', position: 'relative', zIndex: 1 }}>
                    Enterprise-grade security built for parking infrastructure
                </p>

                {/* Status Pill */}
                <Link to="#" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: securityData?.status === 'operational' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    border: securityData?.status === 'operational' ? '1px solid rgba(0, 230, 118, 0.2)' : '1px solid rgba(245, 158, 11, 0.2)',
                    padding: '8px 24px',
                    borderRadius: '50px',
                    textDecoration: 'none',
                    color: securityData?.status === 'operational' ? '#00E676' : '#f59e0b',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    transition: 'all 0.3s',
                    position: 'relative',
                    zIndex: 1
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = securityData?.status === 'operational' ? 'rgba(0, 230, 118, 0.15)' : 'rgba(245, 158, 11, 0.15)';
                    e.currentTarget.style.boxShadow = securityData?.status === 'operational' ? '0 0 20px rgba(0, 230, 118, 0.2)' : '0 0 20px rgba(245, 158, 11, 0.2)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = securityData?.status === 'operational' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(245, 158, 11, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '8px', height: '8px', background: securityData?.status === 'operational' ? '#00E676' : '#f59e0b', borderRadius: '50%' }}></div>
                        <div style={{ position: 'absolute', width: '100%', height: '100%', background: securityData?.status === 'operational' ? '#00E676' : '#f59e0b', borderRadius: '50%', animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite', opacity: 0.7 }}></div>
                    </div>
                    {securityData?.status === 'operational' ? 'All Systems Operational' : 'Degraded Performance'}
                </Link>
            </div>

            {/* Main Content Area */}
            <div style={{
                maxWidth: '900px',
                margin: '0 auto',
                width: '100%',
                padding: '0 20px 100px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '80px',
                position: 'relative',
                zIndex: 1
            }}>
                
                {/* 3-Column Highlights */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                    <div 
                        style={{ background: 'rgba(255,255,255,0.02)', padding: '40px 24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.5)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0,230,118,0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)'; }}
                    >
                        <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.08)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Lock size={32} color="#fff" />
                        </div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '12px' }}>Data Encryption</h3>
                        <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: '1.6' }}>Military-grade AES-256 encryption for all data at rest and TLS 1.3 in transit.</p>
                    </div>
                    <div 
                        style={{ background: 'rgba(255,255,255,0.02)', padding: '40px 24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.5)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0,230,118,0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)'; }}
                    >
                        <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.08)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Shield size={32} color="#fff" />
                        </div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '12px' }}>Access Control</h3>
                        <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: '1.6' }}>Strict role-based access control (RBAC) and mandatory 2FA for administrative operations.</p>
                    </div>
                    <div 
                        style={{ background: 'rgba(255,255,255,0.02)', padding: '40px 24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.5)'; e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0,230,118,0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)'; }}
                    >
                        <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.08)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Server size={32} color="#fff" />
                        </div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '12px' }}>Infrastructure</h3>
                        <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: '1.6' }}>Hosted on resilient global edge networks ensuring 99.9% guaranteed uptime.</p>
                    </div>
                </div>

                {/* Section: Data Protection */}
                <div style={{ paddingBottom: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px' }}>Data Protection</h2>
                    <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '32px' }}>
                        We utilize industry-leading standards to ensure that sensitive facility data and user profiles remain completely isolated and impenetrable.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {(securityData?.dataProtection || []).map((text, i) => (
                            <CheckListItem key={i} text={text} />
                        ))}
                    </div>
                </div>

                {/* Section: Access & Authentication */}
                <div style={{ paddingBottom: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px' }}>Access & Authentication</h2>
                    <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '32px' }}>
                        Park Manager implements precise access control hierarchies, ensuring personnel only have access to what they explicitly need.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {(securityData?.accessAuth || []).map((text, i) => (
                            <CheckListItem key={i} text={text} />
                        ))}
                    </div>
                </div>

                {/* Section: Infrastructure */}
                <div style={{ paddingBottom: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px' }}>Infrastructure</h2>
                    <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '32px' }}>
                        Our platform is built to withstand massive throughput, ensuring your barrier gates open in milliseconds, no matter the load.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {(securityData?.infrastructure || []).map((text, i) => (
                            <CheckListItem key={i} text={text} />
                        ))}
                    </div>
                </div>

                {/* Section: Responsible Disclosure (Callout) */}
                <div style={{
                    background: 'rgba(245, 158, 11, 0.05)',
                    border: '1px solid rgba(245, 158, 11, 0.1)',
                    borderLeft: '4px solid #f59e0b',
                    borderRadius: '12px',
                    padding: '32px',
                    marginTop: '-40px' // Tightens the gap between Infrastructure and this callout
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <ShieldAlert size={24} color="#f59e0b" />
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', margin: 0 }}>Responsible Disclosure</h2>
                    </div>
                    <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '24px' }}>
                        We take security seriously and highly value the input of the security research community. If you believe you've found a security vulnerability in Park Manager, please let us know immediately.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#e5e7eb' }}>
                        <div><strong>Email:</strong> <a href="mailto:security@parkmanager.in" style={{ color: '#f59e0b', textDecoration: 'none' }}>security@parkmanager.in</a></div>
                        <div><strong>Response Time:</strong> We commit to acknowledging reports within 24 hours.</div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '16px' }}>Have security questions?</h2>
                    <p style={{ color: '#888', fontSize: '1.1rem', marginBottom: '32px' }}>Our team responds within 24 hours.</p>
                    <Link to="/contact" style={{
                        display: 'inline-block',
                        background: '#FFD700',
                        color: '#000',
                        padding: '14px 40px',
                        borderRadius: '50px',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        textDecoration: 'none',
                        transition: 'all 0.3s',
                        boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 215, 0, 0.4)';
                        e.currentTarget.style.background = '#eab308';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 215, 0, 0.3)';
                        e.currentTarget.style.background = '#FFD700';
                    }}>
                        Contact Us
                    </Link>
                </div>
            </div>

            {/* Reused Footer from Landing Page */}
            <footer style={{ padding: '80px 20px', borderTop: '2px solid rgba(255,255,255,0.05)', background: '#000', textAlign: 'center', marginTop: 'auto' }}>
                <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto 40px auto', height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '20px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <Logo size={32} />
                        <span style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '1px' }}>PARK MANAGER</span>
                    </div>
                    <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>India's smartest multi-floor parking management platform</p>
                    <p style={{ color: '#444', fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} Park Manager. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <Link to="/terms" style={{ color: '#666', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = '#666'}>Terms & Policy</Link>
                        <Link to="/security" style={{ color: '#666', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = '#666'}>Security</Link>
                        <Link to="/contact" style={{ color: '#666', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = '#666'}>Contact Us</Link>
                    </div>
                </div>
            </footer>
            </>
            )}
            
            <style>
                {`
                @keyframes ping {
                    75%, 100% {
                        transform: scale(2.5);
                        opacity: 0;
                    }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                `}
            </style>
        </div>
    );
};

// Helper component for checklist items
const CheckListItem = ({ text }) => (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        <div style={{ marginTop: '2px', color: '#00E676', flexShrink: 0 }}>
            <CheckCircle2 size={20} />
        </div>
        <div style={{ color: '#d1d5db', fontSize: '1.05rem', lineHeight: '1.6' }}>
            {text}
        </div>
    </div>
);

export default SecurityPage;
