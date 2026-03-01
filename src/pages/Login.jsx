import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [focusedInput, setFocusedInput] = useState(null);
    const [clickCount, setClickCount] = useState(0);
    const clickTimeoutRef = useRef(null);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const identifier = e.target.identifier.value.toLowerCase();

        // Simulate Single Door API Logic
        let role = 'DRIVER';
        if (identifier.includes('admin') || identifier === '0000') {
            role = 'ADMIN';
        }

        if (role === 'ADMIN') {
            navigate('/admin/dashboard');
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
        border: focusedInput === name ? '1px solid #00E676' : '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        color: '#fff',
        outline: 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: focusedInput === name ? '0 0 10px rgba(0, 230, 118, 0.2)' : 'none'
    });

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background: '#0a0a0a', // Cyber-Industrial deep black
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Cyber-Industrial Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                left: '-10%',
                width: '50vw',
                height: '50vw',
                background: 'radial-gradient(circle, rgba(0, 230, 118, 0.03) 0%, transparent 70%)',
                zIndex: 0
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-20%',
                right: '-10%',
                width: '50vw',
                height: '50vw',
                background: 'radial-gradient(circle, rgba(33, 150, 243, 0.03) 0%, transparent 70%)',
                zIndex: 0
            }} />

            <div className="glass-card animate-fade-in" style={{
                width: '100%',
                maxWidth: '400px',
                padding: '3rem',
                position: 'relative',
                zIndex: 1,
                background: 'rgba(15, 15, 15, 0.6)',
                border: '1px solid rgba(0, 230, 118, 0.1)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 15px rgba(0, 230, 118, 0.05)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h2
                        onClick={handleLogoClick}
                        style={{
                            fontSize: '2.2rem',
                            marginBottom: '0.5rem',
                            color: '#fff',
                            textShadow: '0 0 10px rgba(0, 230, 118, 0.3)',
                            userSelect: 'none',
                            cursor: 'default'
                        }}
                    >
                        {isRegister ? 'Join the Grid' : 'System Login'}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {isRegister ? 'Register your driver profile.' : 'Access your driver dashboard.'}
                    </p>
                </div>

                <form onSubmit={isRegister ? handleRegister : handleLogin}>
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
                        borderRadius: '8px',
                        background: 'linear-gradient(45deg, #00E676, #2196f3)',
                        color: '#000',
                        fontWeight: 'bold',
                        fontSize: '1rem',
                        marginTop: '1.5rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'transform 0.2s, box-shadow 0.2s, filter 0.2s',
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 5px 20px rgba(0, 230, 118, 0.4)';
                            e.target.style.filter = 'brightness(1.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                            e.target.style.filter = 'brightness(1)';
                        }}
                        type="submit"
                    >
                        {isRegister ? 'Initialize Registration' : 'Authenticate'}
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
                            color: '#00E676',
                            background: 'none',
                            padding: 0,
                            fontSize: 'inherit',
                            fontWeight: 'bold',
                            border: 'none',
                            cursor: 'pointer',
                            textShadow: '0 0 8px rgba(0, 230, 118, 0.4)'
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
        </div>
    );
};

export default Login;
