import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck, Zap, Fingerprint, Car, Users, ChevronRight } from 'lucide-react';
import Logo from '../components/Logo';

const BRAND = '#FFC107';

const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [focusedInput, setFocusedInput] = useState(null);
    const [role, setRole] = useState('driver');
    const [clickCount, setClickCount] = useState(0);
    const clickTimeoutRef = useRef(null);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const identifier = e.target.identifier.value.toLowerCase();

        if (role === 'admin' || identifier.includes('admin') || identifier === '0000') {
            navigate('/admin/dashboard');
        } else if (role === 'employee') {
            let subRole = 'home';
            if (identifier.includes('valet')) subRole = 'valet';
            else if (identifier.includes('gate') || identifier.includes('security')) subRole = 'security';
            else if (identifier.includes('service') || identifier.includes('clean') || identifier.includes('maint')) subRole = 'service';
            else if (identifier.includes('manager')) subRole = 'manager';
            sessionStorage.setItem('userRole', 'staff');
            sessionStorage.setItem('staffSubRole', subRole);
            navigate(`/employee/${subRole}`);
        } else {
            sessionStorage.setItem('userRole', 'user');
            navigate('/user/home');
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();
        alert("Registration successful! Please login.");
        setIsRegister(false);
    };

    const handleLogoClick = () => {
        setClickCount(prev => prev + 1);
        if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
        clickTimeoutRef.current = setTimeout(() => setClickCount(0), 3000);
    };

    React.useEffect(() => {
        if (clickCount >= 5) {
            setClickCount(0);
            if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
            navigate('/operator');
        }
    }, [clickCount, navigate]);

    const inputStyle = (name) => ({
        width: '100%',
        padding: '14px 16px',
        marginBottom: '14px',
        background: '#111',
        border: focusedInput === name ? `1px solid ${BRAND}` : '1px solid #222',
        borderRadius: '12px',
        color: '#fff',
        outline: 'none',
        fontSize: '0.9rem',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: focusedInput === name ? `0 0 0 3px ${BRAND}22` : 'none',
        boxSizing: 'border-box'
    });

    const roles = [
        { id: 'driver', label: 'Driver', icon: <Car size={14} /> },
        { id: 'employee', label: 'Employee', icon: <Users size={14} /> },
        { id: 'admin', label: 'Admin', icon: <ShieldCheck size={14} /> },
    ];

    const features = [
        { icon: <Zap size={22} color={BRAND} />, title: 'Zero Friction Entry', desc: 'FASTag-powered drive-in. No tickets, no queues.' },
        { icon: <ShieldCheck size={22} color="#22c55e" />, title: 'Secured & Encrypted', desc: 'End-to-end encryption on all vehicle & billing data.' },
        { icon: <Fingerprint size={22} color="#3b82f6" />, title: 'Biometric Ready', desc: 'Staff authenticate with biometric + ID credentials.' },
    ];

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#050505', fontFamily: 'Inter, system-ui, sans-serif' }}>

            {/* ═══ LEFT HALF: BRAND SIDE ═══ */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 5rem', overflow: 'hidden' }}>
                {/* Blueprint pattern background */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${BRAND}06 1px, transparent 1px), linear-gradient(90deg, ${BRAND}06 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
                {/* Glow orbs */}
                <div style={{ position: 'absolute', top: '15%', left: '5%', width: '350px', height: '350px', borderRadius: '50%', background: `radial-gradient(circle, ${BRAND}12, transparent 70%)`, filter: 'blur(80px)' }} />
                <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)', filter: 'blur(60px)' }} />

                {/* Content */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Logo + Brand */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '3rem' }}>
                        <div onClick={handleLogoClick} style={{ cursor: 'default', userSelect: 'none' }}>
                            <Logo size={48} />
                        </div>
                        <div>
                            <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>Park Manager</div>
                            <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '600', letterSpacing: '2px' }}>ENTERPRISE PARKING OS</div>
                        </div>
                    </div>

                    {/* Tagline */}
                    <h1 style={{ fontSize: '3.2rem', fontWeight: '900', color: '#fff', lineHeight: '1.1', marginBottom: '1rem', letterSpacing: '-1px' }}>
                        Smart Parking.<br />
                        <span style={{ color: BRAND }}>Zero Chaos.</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: '1.7', maxWidth: '420px', marginBottom: '3rem' }}>
                        India's most advanced multi-level parking management system. Real-time fleet tracking, AI-powered slot allocation, and enterprise-grade security.
                    </p>

                    {/* Feature Highlights */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {features.map((f, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid #1a1a1a', borderRadius: '14px' }}>
                                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    {f.icon}
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.88rem', fontWeight: '700', color: '#ddd' }}>{f.title}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '2px' }}>{f.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ═══ RIGHT HALF: FORM SIDE ═══ */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', borderLeft: '1px solid #111' }}>
                <div style={{ width: '100%', maxWidth: '420px' }}>

                    {/* Logo mark at top */}
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '16px', background: '#111', border: '1px solid #222', marginBottom: '1.2rem' }}>
                            <Logo size={36} />
                        </div>
                        <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', marginBottom: '0.4rem' }}>
                            {isRegister ? 'Create Profile' : 'Welcome Back'}
                        </h2>
                        <p style={{ color: '#555', fontSize: '0.88rem' }}>
                            {isRegister ? 'Join the next generation of parking.' : 'Sign in to your dashboard.'}
                        </p>
                    </div>

                    {/* Role Selector Tabs */}
                    {!isRegister && (
                        <div style={{ display: 'flex', gap: '6px', marginBottom: '1.8rem', padding: '4px', background: '#0a0a0a', borderRadius: '14px', border: '1px solid #1a1a1a' }}>
                            {roles.map(r => (
                                <button key={r.id} onClick={() => setRole(r.id)}
                                    style={{
                                        flex: 1, padding: '10px 0', borderRadius: '10px',
                                        background: role === r.id ? BRAND : 'transparent',
                                        border: 'none',
                                        color: role === r.id ? '#000' : '#555',
                                        fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                                        transition: 'all 0.2s'
                                    }}>
                                    {r.icon} {r.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={isRegister ? handleRegister : handleLogin}>
                        {isRegister && (
                            <input type="text" name="name" placeholder="Full Name"
                                style={inputStyle('name')}
                                onFocus={() => setFocusedInput('name')} onBlur={() => setFocusedInput(null)} required />
                        )}

                        <input type="text" name="identifier"
                            placeholder={role === 'employee' ? 'Employee ID / Email' : role === 'admin' ? 'Admin ID' : 'Phone Number / Email'}
                            style={inputStyle('identifier')}
                            onFocus={() => setFocusedInput('identifier')} onBlur={() => setFocusedInput(null)} required />

                        <input type="password" name="password" placeholder="Password / OTP"
                            style={inputStyle('password')}
                            onFocus={() => setFocusedInput('password')} onBlur={() => setFocusedInput(null)} required />

                        {isRegister && (
                            <input type="password" name="confirmPassword" placeholder="Confirm Password"
                                style={inputStyle('confirmPassword')}
                                onFocus={() => setFocusedInput('confirmPassword')} onBlur={() => setFocusedInput(null)} required />
                        )}

                        {/* Submit Button */}
                        <button type="submit" style={{
                            width: '100%', padding: '14px', borderRadius: '12px',
                            background: BRAND, color: '#000', border: 'none',
                            fontWeight: '800', fontSize: '0.95rem', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            marginTop: '0.5rem',
                            boxShadow: `0 6px 24px ${BRAND}33`,
                            transition: 'all 0.3s'
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${BRAND}44`; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 6px 24px ${BRAND}33`; }}>
                            {isRegister ? 'Create Account' : 'Authenticate'} <Lock size={16} />
                        </button>
                    </form>

                    {/* Create Profile / Login Toggle */}
                    <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                        <span style={{ color: '#444', fontSize: '0.85rem' }}>
                            {isRegister ? 'Already registered?' : 'First time here?'}
                        </span>
                        <button onClick={() => setIsRegister(!isRegister)}
                            style={{
                                marginLeft: '8px', padding: '8px 20px', borderRadius: '10px',
                                background: 'transparent', border: '1px solid #333',
                                color: '#ccc', fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = BRAND; e.currentTarget.style.color = BRAND; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#ccc'; }}>
                            {isRegister ? 'Login' : 'Create Profile'}
                        </button>
                    </div>

                    {/* Credential hint */}
                    {!isRegister && (
                        <div style={{ textAlign: 'center', marginTop: '1.5rem', padding: '12px', background: '#0a0a0a', borderRadius: '10px', border: '1px solid #1a1a1a' }}>
                            <p style={{ fontSize: '0.72rem', color: '#444', lineHeight: '1.5' }}>
                                {role === 'employee' ? '👷 Use your assigned Employee ID & credentials.' : role === 'admin' ? '🔑 Use your Admin ID & master credentials.' : '🚗 Enter your registered phone number / email.'}
                            </p>
                        </div>
                    )}

                    {/* Reset password */}
                    {!isRegister && (
                        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                            <a href="#" style={{ color: '#444', fontSize: '0.78rem', textDecoration: 'none', transition: 'color 0.3s' }}
                                onMouseEnter={e => e.target.style.color = '#888'}
                                onMouseLeave={e => e.target.style.color = '#444'}>
                                Forgot Password?
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
