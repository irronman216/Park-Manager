import React, { useState, useEffect } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo';
import { useLegalContext } from '../../context/LegalContext';

const TermsPolicy = () => {
    const { termsData, isLoadingTerms } = useLegalContext();
    const [activeTab, setActiveTab] = useState('terms'); // 'terms' | 'privacy'
    const [activeSection, setActiveSection] = useState('intro');

    // Smooth scroll handler
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            // Offset for navbar and sticky header
            const y = element.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    // Intersection Observer to highlight active TOC item
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-120px 0px -60% 0px' }
        );

        const sections = document.querySelectorAll('.policy-section');
        sections.forEach((s) => observer.observe(s));

        return () => sections.forEach((s) => observer.unobserve(s));
    }, [activeTab]); // re-run when tab changes

    const toc = [
        { id: 'intro', label: '1. Introduction' },
        { id: 'acceptance', label: '2. Acceptance of Terms' },
        { id: 'services', label: '3. Use of Services' },
        { id: 'data', label: '4. Data & Privacy' },
        { id: 'payments', label: '5. Payments & Refunds' },
        { id: 'termination', label: '6. Termination' },
        { id: 'law', label: '7. Governing Law' },
        { id: 'contact', label: '8. Contact' }
    ];

    return (
        <div style={{
            background: '#0a0a0a',
            color: '#fff',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Inter", sans-serif'
        }}>
            {isLoadingTerms ? (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
                    <Loader2 size={40} color="#FFD700" style={{ animation: 'spin 1s linear infinite' }} />
                    <p style={{ color: '#888' }}>Loading Policies from Database...</p>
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
                    transition: 'color 0.2s',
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

            {/* Header Section */}
            <div style={{ textAlign: 'center', marginBottom: '60px', padding: '0 20px' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '16px', letterSpacing: '-1px' }}>
                    Terms & Policy
                </h1>
                <p style={{ color: '#666', fontSize: '1rem', marginBottom: '40px' }}>
                    Last updated: {termsData?.lastUpdated || 'January 2026'}
                </p>

                {/* Pill Tabs */}
                <div style={{
                    display: 'inline-flex',
                    background: 'rgba(255,255,255,0.05)',
                    padding: '6px',
                    borderRadius: '50px',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <button
                        onClick={() => setActiveTab('terms')}
                        style={{
                            padding: '12px 32px',
                            borderRadius: '40px',
                            border: 'none',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            background: activeTab === 'terms' ? '#fff' : 'transparent',
                            color: activeTab === 'terms' ? '#000' : '#888',
                            boxShadow: activeTab === 'terms' ? '0 4px 15px rgba(255,255,255,0.2)' : 'none'
                        }}
                    >
                        Terms of Service
                    </button>
                    <button
                        onClick={() => setActiveTab('privacy')}
                        style={{
                            padding: '12px 32px',
                            borderRadius: '40px',
                            border: 'none',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            background: activeTab === 'privacy' ? '#fff' : 'transparent',
                            color: activeTab === 'privacy' ? '#000' : '#888',
                            boxShadow: activeTab === 'privacy' ? '0 4px 15px rgba(255,255,255,0.2)' : 'none'
                        }}
                    >
                        Privacy Policy
                    </button>
                </div>
            </div>

            {/* Layout Structure */}
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                width: '100%',
                display: 'flex',
                gap: '60px',
                padding: '0 40px 100px 40px',
                flex: 1
            }}>
                {/* LEFT - Sticky TOC */}
                <div style={{
                    width: '220px',
                    flexShrink: 0,
                    position: 'relative'
                }}>
                    <div style={{
                        position: 'sticky',
                        top: '120px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        paddingRight: '20px'
                    }}>
                        <h4 style={{ color: '#fff', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>
                            Contents
                        </h4>
                        {toc.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    textAlign: 'left',
                                    padding: '0',
                                    fontSize: '0.9rem',
                                    color: activeSection === item.id ? '#FFD700' : '#666',
                                    fontWeight: activeSection === item.id ? '600' : '400',
                                    cursor: 'pointer',
                                    transition: 'color 0.2s',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px'
                                }}
                                onMouseEnter={(e) => {
                                    if (activeSection !== item.id) e.currentTarget.style.color = '#aaa';
                                }}
                                onMouseLeave={(e) => {
                                    if (activeSection !== item.id) e.currentTarget.style.color = '#666';
                                }}
                            >
                                {/* Visual dot indicator for active */}
                                <div style={{
                                    width: '6px',
                                    height: '6px',
                                    borderRadius: '50%',
                                    background: activeSection === item.id ? '#FFD700' : 'transparent',
                                    transition: 'background 0.3s'
                                }}></div>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* RIGHT - Content */}
                <div style={{
                    flex: 1,
                    borderLeft: '1px solid rgba(255,255,255,0.05)',
                    paddingLeft: '60px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '60px'
                }}>
                    
                    {activeTab === 'terms' ? (
                        <>
                            <section id="intro" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>1. Introduction</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '16px' }}>
                                    Welcome to Park Manager. These Terms of Service ("Terms") govern your access to and use of the Park Manager platform, including our mobile applications, web portals, IoT hardware integrations, and APIs (collectively, the "Services").
                                </p>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    By accessing or using our Services, you agree to be bound by these Terms and our Privacy Policy. If you are using the Services on behalf of an organization (such as a parking facility operator), you represent that you have the authority to bind that organization.
                                </p>
                            </section>

                            <section id="acceptance" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>2. Acceptance of Terms</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '16px' }}>
                                    You must be of legal age in your jurisdiction to form a binding contract. By registering an account, you warrant that all information provided is accurate and that you will maintain the security of your account credentials.
                                </p>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    Park Manager reserves the right to modify these Terms at any time. We will provide notice of significant changes via the platform or email. Continued use of the Services after such changes constitutes acceptance of the new Terms.
                                </p>
                            </section>

                            <section id="services" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>3. Use of Services</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '16px' }}>
                                    <strong>Facility Operators:</strong> You are granted a limited, non-exclusive license to use the platform for managing your registered facilities. You agree not to reverse engineer, scrape, or otherwise attempt to extract source code or bypass security measures.
                                </p>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    <strong>End Users:</strong> You agree to use the booking and payment features solely for lawful parking purposes. We are not liable for vehicle damage, theft, or incidents occurring within third-party facilities utilizing our platform.
                                </p>
                            </section>

                            <section id="data" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>4. Data & Privacy</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    Our data collection and processing activities are governed by the DPDP Act (India) and applicable local regulations. We utilize Automatic Number Plate Recognition (ANPR) and IoT sensors. This data is strictly used for authentication, security, and billing, and is retained only as long as necessary. Please switch to the Privacy Policy tab for comprehensive details.
                                </p>
                            </section>

                            <section id="payments" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>5. Payments & Refunds</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '16px' }}>
                                    All payments made via UPI, FASTag, or credit/debit cards are processed by secure third-party gateways. Park Manager acts as an intermediary connecting users to facility operators.
                                </p>
                                <ul style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', paddingLeft: '24px' }}>
                                    <li style={{ marginBottom: '8px' }}>Pre-bookings cancelled 24 hours prior are eligible for a full refund.</li>
                                    <li style={{ marginBottom: '8px' }}>Overstays are automatically calculated and deducted from your linked digital wallet or FASTag balance.</li>
                                    <li>Refund processing may take 5-7 business days depending on your banking institution.</li>
                                </ul>
                            </section>

                            <section id="termination" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>6. Termination</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    We reserve the right to suspend or terminate your access to the Services immediately, without prior notice or liability, for any reason, including without limitation if you breach the Terms. Upon termination, your right to use the Services will cease immediately.
                                </p>
                            </section>

                            <section id="law" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>7. Governing Law</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    These Terms shall be governed and construed in accordance with the laws of India. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Gujarat, India.
                                </p>
                            </section>

                            <section id="contact" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>8. Contact</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    If you have any questions about these Terms, please contact our legal team at:
                                    <br /><br />
                                    <strong style={{ color: '#fff' }}>legal@parkmanager.in</strong><br />
                                    Park Manager HQ, Navrangpura,<br />
                                    Ahmedabad, Gujarat 380009
                                </p>
                            </section>
                        </>
                    ) : (
                        <>
                            <section id="intro" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>1. Introduction</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    At Park Manager, we take your privacy seriously. This Privacy Policy details how we collect, use, and protect your personal information when you use our platform, apps, and connected hardware infrastructure across partner parking facilities.
                                </p>
                            </section>

                            <section id="acceptance" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>2. Data Collection</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '16px' }}>
                                    We collect information to provide better, faster, and more secure parking experiences. This includes:
                                </p>
                                <ul style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem', paddingLeft: '24px' }}>
                                    <li style={{ marginBottom: '8px' }}><strong>Personal Data:</strong> Name, phone number, email address, and vehicle registration numbers (License Plates).</li>
                                    <li style={{ marginBottom: '8px' }}><strong>Automated Data (ANPR):</strong> Camera logs capturing vehicle entry/exit times and plate numbers for boom-barrier automation.</li>
                                    <li style={{ marginBottom: '8px' }}><strong>Payment Data:</strong> FASTag IDs and transaction hashes (we do not store full credit card details).</li>
                                </ul>
                            </section>

                            <section id="services" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>3. How We Use Your Data</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    Your data is strictly used for operational purposes: to authenticate facility access, automate billing, provide live occupancy stats, and ensure security. We do not sell your personal data to third-party marketing agencies or data brokers.
                                </p>
                            </section>

                            <section id="data" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>4. Data Security</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    We implement bank-grade encryption (AES-256) for data at rest and TLS 1.3 for data in transit. Access to sensitive logs is restricted to authorized facility administrators and is governed by strict Role-Based Access Control (RBAC). 
                                </p>
                            </section>

                            <section id="payments" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>5. Third-Party Sharing</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    We may share necessary data with payment gateways (e.g., Razorpay, NPCI for FASTag) to process transactions, or with law enforcement agencies if legally mandated by a valid court order.
                                </p>
                            </section>

                            <section id="termination" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>6. Data Retention</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    ANPR camera snapshots are automatically purged after 30 days unless flagged for a security incident. Transaction records are maintained for 7 years as required by Indian financial regulations.
                                </p>
                            </section>
                            
                            <section id="law" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>7. User Rights</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    Under the DPDP Act, you have the right to request access to your data, ask for corrections, or request deletion of your account. You can manage your vehicles and personal details directly from the User Dashboard.
                                </p>
                            </section>

                            <section id="contact" className="policy-section">
                                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '24px', color: '#fff' }}>8. Privacy Contact</h2>
                                <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    For data removal requests or privacy concerns, reach out to our Data Protection Officer at:
                                    <br /><br />
                                    <strong style={{ color: '#fff' }}>privacy@parkmanager.in</strong>
                                </p>
                            </section>
                        </>
                    )}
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
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                `}
            </style>
        </div>
    );
};

export default TermsPolicy;
