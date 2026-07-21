import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingScreen from '../components/LoadingScreen';

const OperatorLogin = () => {
    const [focusedInput, setFocusedInput] = useState(null);
    const [errorMsg, setErrorMsg] = useState("");
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const navigate = useNavigate();

    const triggerLoadingScreen = (path) => {
        sessionStorage.setItem('userRole', 'admin');
        setIsAuthenticating(true);
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const identifier = e.target.identifier.value.toLowerCase();

        // Simulate strict Admin login
        if (identifier.includes('admin') || identifier === '0000') {
            sessionStorage.setItem('userRole', 'admin');
            setIsAuthenticating(true);
        } else {
            setErrorMsg("Unauthorized Access. Incident logged.");
        }
    };

    const inputStyle = (name) => ({
        width: '100%',
        padding: '1rem',
        marginBottom: '1rem',
        background: 'rgba(20, 0, 0, 0.6)',
        border: focusedInput === name ? '1px solid #ff3333' : '1px solid rgba(255, 50, 50, 0.2)',
        borderRadius: '4px',
        color: '#ff9999',
        outline: 'none',
        fontFamily: 'monospace',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: focusedInput === name ? '0 0 10px rgba(255, 50, 50, 0.3)' : 'none'
    });

    if (isAuthenticating) {
        return <LoadingScreen role="admin" redirectTo="/admin/dashboard" />;
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background: '#050000', // Deep dark red/black
            position: 'relative',
            overflow: 'hidden',
            fontFamily: 'monospace'
        }}>
            {/* Warning Grid Background */}
            <div style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'linear-gradient(rgba(255, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 0, 0.03) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            <div className="animate-fade-in" style={{
                width: '100%',
                maxWidth: '450px',
                padding: '3rem',
                position: 'relative',
                zIndex: 1,
                background: 'rgba(10, 0, 0, 0.8)',
                border: '1px solid rgba(255, 50, 50, 0.3)',
                boxShadow: '0 0 30px rgba(255, 0, 0, 0.1)',
                backdropFilter: 'blur(10px)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        border: '1px solid #ff3333',
                        color: '#ff3333',
                        fontWeight: 'bold',
                        letterSpacing: '2px',
                        marginBottom: '1.5rem',
                        boxShadow: 'inset 0 0 10px rgba(255, 50, 50, 0.2)'
                    }}>
                        RESTRICTED AREA
                    </div>
                    <h2 style={{
                        fontSize: '1.8rem',
                        color: '#fff',
                        margin: 0,
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Operator Terminal
                    </h2>
                </div>

                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        name="identifier"
                        placeholder="Employee ID / Operator Email"
                        style={inputStyle('identifier')}
                        onFocus={() => setFocusedInput('identifier')}
                        onBlur={() => setFocusedInput(null)}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Secure Password"
                        style={inputStyle('password')}
                        onFocus={() => setFocusedInput('password')}
                        onBlur={() => setFocusedInput(null)}
                        required
                    />

                    {errorMsg && (
                        <div style={{
                            color: '#ff3333',
                            fontSize: '0.9rem',
                            marginTop: '-0.5rem',
                            marginBottom: '1rem',
                            textAlign: 'center',
                            textShadow: '0 0 5px rgba(255, 50, 50, 0.5)'
                        }}>
                            [!] {errorMsg}
                        </div>
                    )}

                    <button style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'transparent',
                        color: '#ff3333',
                        fontWeight: 'bold',
                        fontSize: '1rem',
                        marginTop: '1rem',
                        border: '1px solid #ff3333',
                        cursor: 'pointer',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        transition: 'all 0.2s',
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 50, 50, 0.1)';
                            e.target.style.boxShadow = '0 0 15px rgba(255, 50, 50, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.boxShadow = 'none';
                        }}
                        type="submit"
                    >
                        Establish Connection
                    </button>
                </form>
            </div>
        </div>
    );
};

export default OperatorLogin;
