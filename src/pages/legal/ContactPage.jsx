import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Clock, Wrench, Briefcase, Handshake, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo';
import { useLegalContext } from '../../context/LegalContext';

const ContactPage = () => {
    const { contactInfo, isLoadingContact, submitContactForm } = useLegalContext();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const MAX_CHARS = 500;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === 'message' && value.length > MAX_CHARS) return;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            setIsSubmitting(true);
            try {
                // Actual DB call via Context
                await submitContactForm(formData);
                setIsSubmitting(false);
                setIsSubmitted(true);
            } catch (err) {
                console.error(err);
                setIsSubmitting(false);
                setErrors({ ...errors, message: 'Failed to send message. Please try again.' });
            }
        }
    };

    const inputStyle = {
        width: '100%',
        padding: '14px 16px',
        background: '#1f1f1f',
        border: '1px solid #333',
        borderRadius: '8px',
        color: '#fff',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border-color 0.2s',
        fontFamily: 'inherit'
    };

    const labelStyle = {
        display: 'block',
        color: '#9ca3af',
        fontSize: '0.9rem',
        marginBottom: '8px',
        fontWeight: '500'
    };

    const InfoCard = ({ icon: Icon, title, lines }) => (
        <div style={{
            background: '#111',
            padding: '24px',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            gap: '16px'
        }}>
            <div style={{ color: '#FFD700', marginTop: '2px' }}>
                <Icon size={24} />
            </div>
            <div>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '8px' }}>{title}</h4>
                {lines.map((line, i) => (
                    <div key={i} style={{ color: '#9ca3af', fontSize: '0.95rem', lineHeight: '1.6' }}>{line}</div>
                ))}
            </div>
        </div>
    );

    const QuickLinkCard = ({ icon: Icon, title, actionText, link }) => (
        <Link to={link} style={{ textDecoration: 'none' }}>
            <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderLeft: '4px solid transparent',
                padding: '24px',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                height: '100%',
                transition: 'all 0.3s',
                cursor: 'pointer'
            }}
            className="quick-link-card"
            onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.borderLeftColor = '#FFD700';
                e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.borderLeftColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
            }}>
                <Icon size={28} color="#FFD700" />
                <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 'bold' }}>{title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '0.9rem', marginTop: 'auto' }}>
                    {actionText} <ArrowRight size={16} />
                </div>
            </div>
        </Link>
    );

    return (
        <div style={{
            background: '#0a0a0a',
            color: '#fff',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Inter", sans-serif'
        }}>
            {/* Top Action Bar */}
            <div style={{
                padding: '120px 40px 20px 40px',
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
                    Get in Touch
                </h1>
                <p style={{ color: '#9ca3af', fontSize: '1.2rem' }}>
                    Whether it's a sales query, support request, or partnership — we're here.
                </p>
            </div>

            {/* Main Content Area (Two Columns) */}
            <div className="contact-grid" style={{
                maxWidth: '1200px',
                margin: '0 auto',
                width: '100%',
                padding: '0 40px 80px 40px',
                display: 'grid',
                gap: '60px',
                alignItems: 'start'
            }}>
                {/* Left Column - Contact Form */}
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {isSubmitted ? (
                        <div style={{ textAlign: 'center', padding: '60px 20px', animation: 'fadeIn 0.5s ease' }}>
                            <div style={{ width: '80px', height: '80px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00E676', margin: '0 auto 24px auto' }}>
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '16px', color: '#fff' }}>Message sent!</h2>
                            <p style={{ color: '#9ca3af', fontSize: '1.1rem' }}>We'll get back to you within 24 hours.</p>
                            <button 
                                onClick={() => { setIsSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' }); }}
                                style={{ marginTop: '32px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '10px 24px', borderRadius: '50px', cursor: 'pointer' }}
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                                <div>
                                    <label style={labelStyle}>Full Name</label>
                                    <input 
                                        type="text" name="name" value={formData.name} onChange={handleInputChange} 
                                        style={{ ...inputStyle, borderColor: errors.name ? '#ef4444' : '#333' }} 
                                        placeholder="Jane Doe" 
                                        onFocus={(e) => { if (!errors.name) e.target.style.borderColor = '#FFD700' }}
                                        onBlur={(e) => { if (!errors.name) e.target.style.borderColor = '#333' }}
                                    />
                                    {errors.name && <div style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '6px' }}>{errors.name}</div>}
                                </div>
                                <div>
                                    <label style={labelStyle}>Email Address</label>
                                    <input 
                                        type="email" name="email" value={formData.email} onChange={handleInputChange} 
                                        style={{ ...inputStyle, borderColor: errors.email ? '#ef4444' : '#333' }} 
                                        placeholder="jane@company.com" 
                                        onFocus={(e) => { if (!errors.email) e.target.style.borderColor = '#FFD700' }}
                                        onBlur={(e) => { if (!errors.email) e.target.style.borderColor = '#333' }}
                                    />
                                    {errors.email && <div style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '6px' }}>{errors.email}</div>}
                                </div>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                                <div>
                                    <label style={labelStyle}>Phone Number <span style={{ color: '#666', fontSize: '0.8rem' }}>(optional)</span></label>
                                    <input 
                                        type="tel" name="phone" value={formData.phone} onChange={handleInputChange} 
                                        style={inputStyle} 
                                        placeholder="+91 98765 43210" 
                                        onFocus={(e) => e.target.style.borderColor = '#FFD700'}
                                        onBlur={(e) => e.target.style.borderColor = '#333'}
                                    />
                                </div>
                                <div>
                                    <label style={labelStyle}>Subject</label>
                                    <div style={{ position: 'relative' }}>
                                        <select 
                                            name="subject" value={formData.subject} onChange={handleInputChange} 
                                            style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: '40px' }}
                                            onFocus={(e) => e.target.style.borderColor = '#FFD700'}
                                            onBlur={(e) => e.target.style.borderColor = '#333'}
                                        >
                                            <option>General Inquiry</option>
                                            <option>Sales</option>
                                            <option>Technical Support</option>
                                            <option>Partnership</option>
                                            <option>Report an Issue</option>
                                        </select>
                                        <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9ca3af' }}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px' }}>
                                    <label style={{ ...labelStyle, marginBottom: 0 }}>Message</label>
                                    <span style={{ fontSize: '0.8rem', color: formData.message.length >= MAX_CHARS ? '#ef4444' : '#666' }}>
                                        {formData.message.length} / {MAX_CHARS}
                                    </span>
                                </div>
                                <textarea 
                                    name="message" value={formData.message} onChange={handleInputChange} 
                                    style={{ ...inputStyle, minHeight: '120px', resize: 'vertical', borderColor: errors.message ? '#ef4444' : '#333' }} 
                                    placeholder="How can we help you?"
                                    onFocus={(e) => { if (!errors.message) e.target.style.borderColor = '#FFD700' }}
                                    onBlur={(e) => { if (!errors.message) e.target.style.borderColor = '#333' }}
                                ></textarea>
                                {errors.message && <div style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '6px' }}>{errors.message}</div>}
                            </div>

                            <button type="submit" disabled={isSubmitting} style={{
                                width: '100%',
                                padding: '16px',
                                background: isSubmitting ? '#ca8a04' : '#FFD700',
                                color: '#000',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                transition: 'all 0.3s',
                                marginTop: '10px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '12px'
                            }}
                            onMouseEnter={(e) => { if (!isSubmitting) e.currentTarget.style.background = '#eab308' }}
                            onMouseLeave={(e) => { if (!isSubmitting) e.currentTarget.style.background = '#FFD700' }}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div style={{ width: '20px', height: '20px', border: '3px solid rgba(0,0,0,0.1)', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                                        Sending...
                                    </>
                                ) : (
                                    'Send Message'
                                )}
                            </button>
                        </form>
                    )}
                </div>

                {/* Right Column - Info Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {isLoadingContact ? (
                        <div style={{ padding: '40px', textAlign: 'center' }}>
                            <Loader2 size={30} color="#FFD700" style={{ animation: 'spin 1s linear infinite', margin: '0 auto 16px auto' }} />
                            <p style={{ color: '#888' }}>Loading contact details...</p>
                        </div>
                    ) : (
                        <>
                            <InfoCard 
                                icon={Mail} 
                                title="Email Us" 
                                lines={contactInfo?.emails || ['hello@parkmanager.in', 'support@parkmanager.in']} 
                            />
                            <InfoCard 
                                icon={Phone} 
                                title="Call Us" 
                                lines={contactInfo?.phones || ['+91 79 4567 8900', 'Mon–Sat, 9AM–7PM IST']} 
                            />
                            <InfoCard 
                                icon={MapPin} 
                                title="Office" 
                                lines={contactInfo?.office || ['Karnavati Business Park', 'Ahmedabad, Gujarat 380015']} 
                            />
                            <InfoCard 
                                icon={Clock} 
                                title="Response Time" 
                                lines={contactInfo?.responseTimes || ['Support: Within 4 hours', 'Sales: Within 24 hours']} 
                            />
                        </>
                    )}
                </div>
            </div>

            {/* Quick Links Row */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 40px 100px 40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                    <QuickLinkCard icon={Wrench} title="Technical Support" actionText="Raise a ticket" link="#" />
                    <QuickLinkCard icon={Briefcase} title="Sales & Pricing" actionText="Book a demo" link="#" />
                    <QuickLinkCard icon={Handshake} title="Partnerships" actionText="Let's talk" link="#" />
                </div>
            </div>

            {/* Footer */}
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
            
            <style>
                {`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                .contact-grid {
                    grid-template-columns: 1.2fr 1fr;
                }
                @media (max-width: 900px) {
                    .contact-grid {
                        grid-template-columns: 1fr;
                    }
                }
                `}
            </style>
        </div>
    );
};

export default ContactPage;
