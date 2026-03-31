import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ShieldCheck, Zap, Lock } from 'lucide-react';
import { API_BASE } from '../constants';
import { UserData } from './user/userData/userData';
const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [focusedInput, setFocusedInput] = useState(null);
    const [clickCount, setClickCount] = useState(0);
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

    const handleRegister = (e) => {
        e.preventDefault();
        alert("Registration successful! Please login.");
        setIsRegister(false);
    };

    const handleLogoClick = () => {
        setClickCount(prev => prev + 1);

        if (clickTimeoutRef.current) {
            clearTimeout(clickTimeoutRef.current);
        }

        clickTimeoutRef.current = setTimeout(() => {
            setClickCount(0); // Reset after 3 seconds of inactivity
        }, 3000);
    };

    // Effect for the Easter Egg
    React.useEffect(() => {
        if (clickCount >= 5) {
            setClickCount(0);
            if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
            navigate('/operator');
        }
    }, [clickCount, navigate]);

    const inputStyle = (name) => ({
        width: '100%',
        padding: '1rem',
        marginBottom: '1rem',
        background: 'rgba(255, 255, 255, 0.05)',
        border: focusedInput === name ? '1px solid #fff' : '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        color: '#fff',
        outline: 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: focusedInput === name ? '0 0 10px rgba(255, 255, 255, 0.1)' : 'none'
    });

    return (
        <div style={{
            background: '#050505',
            color: '#fff',
            scrollBehavior: 'smooth',
            overflowX: 'hidden'
        }}>
            {/* HERO LOGIN SECTION */}
            <section style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                position: 'relative',
                overflow: 'hidden',
                background: 'radial-gradient(circle at 50% 50%, #151515 0%, #050505 100%)'
            }}>
                {/* Home.jsx style Background Elements */}
                <div style={{
                    position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(68, 138, 255, 0.1) 0%, transparent 70%)', filter: 'blur(60px)',
                    zIndex: 0, animation: 'float 6s ease-in-out infinite'
                }}></div>
                <div style={{
                    position: 'absolute', bottom: '20%', right: '10%', width: '400px', height: '400px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 152, 0, 0.05) 0%, transparent 70%)', filter: 'blur(80px)',
                    zIndex: 0, animation: 'float 8s ease-in-out infinite reverse'
                }}></div>

                {/* Login Card */}
                <div className="glass-card animate-fade-in" style={{
                    width: '100%',
                    maxWidth: '430px',
                    padding: '3rem',
                    position: 'relative',
                    zIndex: 1,
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '24px',
                }}>
                    <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <h2
                            onClick={handleLogoClick}
                            style={{
                                fontSize: '2.2rem',
                                marginBottom: '0.5rem',
                                color: '#fff',
                                userSelect: 'none',
                                cursor: 'default',
                                fontWeight: '800'
                            }}
                        >
                            {isRegister ? 'Create Profile' : 'Login'}
                        </h2>
                        <p style={{ color: '#888', fontSize: '1rem' }}>
                            {isRegister ? 'Join the next generation of parking.' : 'Securely access your dashboard.'}
                        </p>
                    </div>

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
                            />
                        )}

                        <input
                            type="text"
                            name="identifier"
                            placeholder="Phone Number / Email"
                            style={inputStyle('identifier')}
                            onFocus={() => setFocusedInput('identifier')}
                            onBlur={() => setFocusedInput(null)}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password / OTP"
                            style={inputStyle('password')}
                            onFocus={() => setFocusedInput('password')}
                            onBlur={() => setFocusedInput(null)}
                            required
                        />

                        {isRegister && (
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                style={inputStyle('confirmPassword')}
                                onFocus={() => setFocusedInput('confirmPassword')}
                                onBlur={() => setFocusedInput(null)}
                                required
                            />
                        )}

                        <button style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '50px',
                            background: '#fff',
                            color: '#000',
                            fontWeight: '600',
                            fontSize: '1rem',
                            marginTop: '1.5rem',
                            border: '1px solid #fff',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '8px',
                            transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                            boxShadow: '0 0 20px rgba(255,255,255,0.2)'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.03)';
                                e.currentTarget.style.boxShadow = '0 0 30px rgba(255,255,255,0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.boxShadow = '0 0 20px rgba(255,255,255,0.2)';
                            }}
                            type="submit"
                        >
                            {isRegister ? 'Register' : 'Authenticate'} <Lock size={18} />
                        </button>
                    </form>

                    <p style={{
                        textAlign: 'center',
                        marginTop: '2rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem'
                    }}>
                        {isRegister ? "Already registered? " : "First time here? "}
                        <button
                            type="button"
                            onClick={() => setIsRegister(!isRegister)}
                            style={{
                                color: '#fff',
                                background: 'none',
                                padding: 0,
                                fontSize: 'inherit',
                                fontWeight: '600',
                                border: 'none',
                                cursor: 'pointer',
                                textDecoration: 'underline'
                            }}
                        >
                            {isRegister ? "Login" : "Create Profile"}
                        </button>
                    </p>

                    {!isRegister && (
                        <p style={{
                            textAlign: 'center',
                            marginTop: '1rem',
                            fontSize: '0.8rem'
                        }}>
                            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s' }}
                                onMouseEnter={(e) => e.target.style.color = '#fff'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                            >
                                Reset Password
                            </a>
                        </p>
                    )}
                </div>

                {/* Bouncy Scroll Indicator */}
                <div style={{
                    position: 'absolute',
                    bottom: '40px',
                    color: '#444',
                    animation: 'bounce 2s infinite',
                    cursor: 'pointer',
                    zIndex: 10
                }} onClick={() => {
                    const nextSection = document.getElementById('login-features');
                    if (nextSection) {
                        nextSection.scrollIntoView({ behavior: 'smooth' });
                    } else {
                        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
                    }
                }}>
                    <ChevronDown size={32} />
                </div>
            </section>

            {/* INFO SECTION (To scroll into) */}
            <section id="login-features" style={{ padding: '80px 20px', background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', color: '#fff' }}>Why <span style={{ color: '#00E676' }}>Join?</span></h2>
                        <p style={{ color: '#888', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>Getting a reliable parking space used to be a hassle. Not anymore.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                        {[
                            { title: 'Zero Friction', icon: <Zap size={28} color="#00bcd4" />, desc: 'Pre-book, drive in via FASTag, and seamlessly depart. We handle the rest.' },
                            { title: 'Secured Data', icon: <ShieldCheck size={28} color="#00E676" />, desc: 'End-to-end encryption ensures your personal vehicle and billing information remain completely private.' }
                        ].map((feat, i) => (
                            <div key={i} className="glass-card feature-card" style={{
                                padding: '2rem',
                                borderRadius: '20px',
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                            }}>
                                <div style={{
                                    padding: '12px',
                                    borderRadius: '12px',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    display: 'inline-block',
                                    width: 'fit-content'
                                }}>
                                    {feat.icon}
                                </div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#fff' }}>{feat.title}</h3>
                                <p style={{ color: '#888', lineHeight: '1.6' }}>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Login;
