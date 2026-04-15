import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ShieldCheck, Zap, Lock } from 'lucide-react';
import { API_BASE } from '../constants';
import { UserData } from './user/userData/userData';

const Login = () => {
    // view: 'login' | 'register' | 'otp'
    const [view, setView] = useState('login');
    const [focusedInput, setFocusedInput] = useState(null);
    const [clickCount, setClickCount] = useState(0);
    const [registeredPhone, setRegisteredPhone] = useState('');
    const clickTimeoutRef = useRef(null);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (isRegister==false){
            const identifier = e.target.identifier.value.toLowerCase();
            const pass = e.target.password.value;

            const payload = {
                'email' : identifier,
                'password' : pass
            }

        if (identifier.includes('admin') || identifier === '0000') {
            sessionStorage.setItem('userRole', 'admin');
            navigate('/admin/dashboard');
        } else if (identifier.includes('valet')) {
            sessionStorage.setItem('userRole', 'staff');
            sessionStorage.setItem('staffSubRole', 'valet');
            navigate('/employee/valet');
        } else if (identifier.includes('gate') || identifier.includes('security')) {
            sessionStorage.setItem('userRole', 'staff');
            sessionStorage.setItem('staffSubRole', 'security');
            navigate('/employee/security');
        } else if (identifier.includes('service') || identifier.includes('clean') || identifier.includes('maint')) {
            sessionStorage.setItem('userRole', 'staff');
            sessionStorage.setItem('staffSubRole', 'service');
            navigate('/employee/service');
        } else if (identifier.includes('manager')) {
            sessionStorage.setItem('userRole', 'staff');
            sessionStorage.setItem('staffSubRole', 'manager');
            navigate('/employee/manager');
        } else if (identifier.includes('staff') || identifier.includes('employee')) {
            sessionStorage.setItem('userRole', 'staff');
            sessionStorage.setItem('staffSubRole', 'home');
            navigate('/employee/home');
        } else {
            sessionStorage.setItem('userRole', 'user');
            navigate('/user/home');
            try {
                const res = await fetch(`${API_BASE}/login`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(payload)
                }
            )
                const rawText = await res.text();
                const data = JSON.parse(rawText);
                console.log(data)

                if (data.role == 'admin'){
                    sessionStorage.setItem('USerRole', 'admin');
                    navigate('/admin/dashboard');
                } else if (data.role == 'user'){
                    sessionStorage.setItem('USerRole', 'admin');
                    
                    navigate('/user/home');
                } else {
                    console.error("Unknown Role Received", data.role);
                }
            } catch(error){
                console.error("failed to send Message", error);
            }
        }

        if (isRegister==true){
            const name = e.target.elements.name.value;
            const identifier = e.target.elements.identifier.value.toLowerCase();
            const pass = e.target.elements.password.value;
            const confirmPass = e.target.elements.confirmPassword.value;
            const profile = {
                'name' :  name,
                'password' :  pass,
                'email' :  identifier,
                'type' :  "Driver",
                'balance' : 0,
                'points' : 0
            }

            try {
                const res = await fetch(`${API_BASE}/add-new-profile`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(profile)
                }
            )
                
            const rawText = await res.text();
            const data = JSON.parse(rawText)

            if (data.Status=='Success'){
                alert("Welcome!! Registration Successful Please Login");
                setIsRegister(false);
            } else if (data.Status=='Error') {
                alert("Registration Unsuccessful Please Try Later");
                console.log(data.detail)
            }
                
            } catch(error){
                console.error("failed to send Message", error);
            }
        }

        
        
    };

    // Register → go to OTP
    const handleRegister = (e) => {
        e.preventDefault();
        const phone = e.target.identifier.value;
        const masked = phone.length > 4 ? phone.slice(0, -4).replace(/./g, 'X') + phone.slice(-4) : phone;
        setRegisteredPhone(masked);
        setOtp(['', '', '', '', '', '']);
        setResendTimer(30);
        setView('otp');
    };

    // OTP verify
    const handleVerifyOtp = () => {
        if (!otpComplete) return;
        alert('Account verified successfully! Please login.');
        setView('login');
    };

    // Easter egg
    const handleLogoClick = () => {
        setClickCount(prev => prev + 1);
        if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
        clickTimeoutRef.current = setTimeout(() => setClickCount(0), 3000);
    };

    useEffect(() => {
        if (clickCount >= 5) {
            setClickCount(0);
            if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
            navigate('/operator');
        }
    }, [clickCount, navigate]);

    // Resend countdown
    useEffect(() => {
        if (view !== 'otp' || resendTimer <= 0) return;
        const t = setInterval(() => setResendTimer(p => p - 1), 1000);
        return () => clearInterval(t);
    }, [view, resendTimer]);

    // Auto-focus first OTP box
    useEffect(() => {
        if (view === 'otp') otpRefs[0].current?.focus();
    }, [view]);

    // OTP input handlers
    const handleOtpChange = useCallback((index, value) => {
        if (value.length > 1) {
            // Paste support
            const digits = value.replace(/\D/g, '').split('').slice(0, 6);
            const newOtp = [...otp];
            digits.forEach((d, i) => { if (index + i < 6) newOtp[index + i] = d; });
            setOtp(newOtp);
            const focusIdx = Math.min(index + digits.length, 5);
            otpRefs[focusIdx].current?.focus();
            return;
        }
        if (!/^\d?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 5) otpRefs[index + 1].current?.focus();
    }, [otp]);

    const handleOtpKeyDown = useCallback((index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs[index - 1].current?.focus();
        }
    }, [otp]);

    const handleOtpPaste = useCallback((e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (!paste) return;
        const newOtp = ['', '', '', '', '', ''];
        paste.split('').forEach((d, i) => { newOtp[i] = d; });
        setOtp(newOtp);
        otpRefs[Math.min(paste.length, 5)].current?.focus();
    }, []);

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

    const features = [
        { icon: <Zap size={22} color={BRAND} />, title: 'Zero Friction Entry', desc: 'FASTag-powered drive-in. No tickets, no queues.' },
        { icon: <ShieldCheck size={22} color="#22c55e" />, title: 'Secured & Encrypted', desc: 'End-to-end encryption on all vehicle & billing data.' },
        { icon: <Fingerprint size={22} color="#3b82f6" />, title: 'Biometric Ready', desc: 'Staff authenticate with biometric + ID credentials.' },
    ];

    // ═══ RIGHT PANEL CONTENT ═══
    const renderRightPanel = () => {
        // ── OTP VERIFICATION ──
        if (view === 'otp') {
            return (
                <div style={{ width: '100%', maxWidth: '420px' }}>
                    {/* Back arrow */}
                    <button onClick={() => setView('register')}
                        style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', marginBottom: '2.5rem', padding: 0 }}
                        onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#555'}>
                        <ArrowLeft size={18} /> Back to Create Profile
                    </button>

                    {/* Icon + Heading */}
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '14px', background: '#111', border: '1px solid #222', marginBottom: '1rem' }}>
                            <Smartphone size={24} color="#666" />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '0.5rem' }}>Verify Your Account</h2>
                        <p style={{ color: '#555', fontSize: '0.85rem' }}>We sent a 6-digit code to <span style={{ color: '#aaa', fontWeight: '700' }}>+91 {registeredPhone}</span></p>
                    </div>

<<<<<<< main
                    {/* OTP Boxes */}
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '2rem' }} onPaste={handleOtpPaste}>
                        {otp.map((digit, i) => (
                            <input key={i} ref={otpRefs[i]} type="text" inputMode="numeric" maxLength={6}
                                value={digit}
                                onChange={e => handleOtpChange(i, e.target.value)}
                                onKeyDown={e => handleOtpKeyDown(i, e)}
                                style={{
                                    width: '52px', height: '60px', textAlign: 'center',
                                    fontSize: '1.4rem', fontWeight: '800', color: '#fff',
                                    background: digit ? `${BRAND}08` : '#111',
                                    border: digit ? `2px solid ${BRAND}` : '1px solid #222',
                                    borderRadius: '14px', outline: 'none',
                                    transition: 'all 0.2s',
                                    boxShadow: digit ? `0 0 0 3px ${BRAND}15` : 'none',
                                    caretColor: BRAND
                                }}
=======
                    <form onSubmit={handleLogin}>
                        {isRegister && (
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                style={inputStyle('name')}
                                onFocus={() => setFocusedInput('name')}
                                onBlur={() => setFocusedInput(null)}
                                required
>>>>>>> main
                            />
                        ))}
                    </div>

                    {/* Verify Button */}
                    <button onClick={handleVerifyOtp} disabled={!otpComplete}
                        style={{
                            width: '100%', padding: '14px', borderRadius: '12px',
                            background: otpComplete ? BRAND : '#1e1e1e',
                            color: otpComplete ? '#000' : '#555', border: 'none',
                            fontWeight: '800', fontSize: '0.95rem',
                            cursor: otpComplete ? 'pointer' : 'not-allowed',
                            boxShadow: otpComplete ? `0 6px 24px ${BRAND}33` : 'none',
                            transition: 'all 0.3s',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }}>
                        Verify OTP <Lock size={16} />
                    </button>

                    {/* Resend */}
                    <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                        {resendTimer > 0 ? (
                            <span style={{ color: '#444', fontSize: '0.82rem' }}>Didn't receive a code? <span style={{ color: '#666', fontWeight: '700' }}>Resend in {resendTimer}s</span></span>
                        ) : (
                            <span style={{ color: '#444', fontSize: '0.82rem' }}>Didn't receive a code?{' '}
                                <button onClick={() => setResendTimer(30)}
                                    style={{ background: 'none', border: 'none', color: BRAND, fontWeight: '700', cursor: 'pointer', fontSize: '0.82rem', padding: 0, textDecoration: 'underline' }}>
                                    Resend OTP
                                </button>
                            </span>
                        )}
                    </div>

                    {/* Wrong number */}
                    <div style={{ textAlign: 'center', marginTop: '1.2rem' }}>
                        <button onClick={() => setView('register')}
                            style={{ background: 'none', border: 'none', color: '#333', fontSize: '0.75rem', cursor: 'pointer', padding: 0 }}
                            onMouseEnter={e => e.currentTarget.style.color = '#888'} onMouseLeave={e => e.currentTarget.style.color = '#333'}>
                            Wrong number? Go back and edit.
                        </button>
                    </div>
                </div>
            );
        }

        // ── LOGIN / REGISTER ──
        const isRegister = view === 'register';
        return (
            <div style={{ width: '100%', maxWidth: '420px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', marginBottom: '0.4rem' }}>
                        {isRegister ? 'Create Profile' : 'Welcome Back'}
                    </h2>
                    <p style={{ color: '#555', fontSize: '0.88rem' }}>
                        {isRegister ? 'Join the next generation of parking.' : 'Sign in to your dashboard.'}
                    </p>
                </div>

                <form onSubmit={isRegister ? handleRegister : handleLogin}>
                    {isRegister && (
                        <input type="text" name="name" placeholder="Full Name"
                            style={inputStyle('name')}
                            onFocus={() => setFocusedInput('name')} onBlur={() => setFocusedInput(null)} required />
                    )}

                    <input type="text" name="identifier" placeholder="Phone Number / Email"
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

                {/* Toggle */}
                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <span style={{ color: '#444', fontSize: '0.85rem' }}>
                        {isRegister ? 'Already registered?' : 'First time here?'}
                    </span>
                    <button onClick={() => setView(isRegister ? 'login' : 'register')}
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

                {/* Forgot password — login only */}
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
        );
    };

    return (
        <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#050505', fontFamily: 'Inter, system-ui, sans-serif' }}>

            {/* ═══ LEFT HALF: BRAND SIDE ═══ */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 5rem', overflow: 'hidden', minHeight: '100vh', boxSizing: 'border-box' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${BRAND}06 1px, transparent 1px), linear-gradient(90deg, ${BRAND}06 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
                <div style={{ position: 'absolute', top: '15%', left: '5%', width: '350px', height: '350px', borderRadius: '50%', background: `radial-gradient(circle, ${BRAND}12, transparent 70%)`, filter: 'blur(80px)' }} />
                <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)', filter: 'blur(60px)' }} />

                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '3rem' }}>
                        <div onClick={handleLogoClick} style={{ cursor: 'default', userSelect: 'none' }}>
                            <Logo size={48} />
                        </div>
                        <div>
                            <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>Park Manager</div>
                            <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '600', letterSpacing: '2px' }}>ENTERPRISE PARKING OS</div>
                        </div>
                    </div>

                    <h1 style={{ fontSize: '3.2rem', fontWeight: '900', color: '#fff', lineHeight: '1.1', marginBottom: '1rem', letterSpacing: '-1px' }}>
                        Smart Parking.<br />
                        <span style={{ color: BRAND }}>Zero Chaos.</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: '1.7', maxWidth: '420px', marginBottom: '3rem' }}>
                        India's most advanced multi-level parking management system. Real-time fleet tracking, AI-powered slot allocation, and enterprise-grade security.
                    </p>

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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: '#080808', borderLeft: '1px solid #151515' }}>
                {renderRightPanel()}
            </div>
        </div>
    );
};

export default Login;
