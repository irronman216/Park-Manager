import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';

const Navbar = () => {
    const location = useLocation();

    const [userRole, setUserRole] = useState(sessionStorage.getItem('userRole'));
    const navigate = useNavigate();

    useEffect(() => {
        // Simple event listener for storage changes (works across tabs, but also good for re-renders on mount)
        const checkUser = () => setUserRole(sessionStorage.getItem('userRole'));
        window.addEventListener('storage', checkUser);

        // Also check on location change as login happens in same tab
        checkUser();

        return () => window.removeEventListener('storage', checkUser);
    }, [location]);

    const handleLogout = () => {
        sessionStorage.removeItem('userRole');
        setUserRole(null);
        navigate('/login');
    };

    const navStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1.2rem 4%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    };

    const logoStyle = {
        fontSize: '1.4rem',
        fontWeight: '800',
        letterSpacing: '1px',
        color: '#fff',
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none'
    };

    const linkStyle = {
        marginLeft: '2rem',
        fontSize: '0.9rem',
        fontWeight: '500',
        color: 'rgba(255,255,255,0.7)',
        position: 'relative',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0
    };

    const activeLinkStyle = {
        ...linkStyle,
        color: '#fff'
    };

    return (
        <nav style={navStyle}>
            <Link to="/" style={logoStyle}>
                <Logo size={28} />
                <span>Park Manager</span>
            </Link>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <Link
                    to="/"
                    style={location.pathname === '/' ? activeLinkStyle : linkStyle}
                >
                    HOME
                </Link>

                {userRole === 'user' && (
                    <Link
                        to="/user/dashboard"
                        style={location.pathname === '/user/dashboard' ? activeLinkStyle : linkStyle}
                    >
                        DASHBOARD
                    </Link>
                )}

                {userRole ? (
                    <button
                        onClick={handleLogout}
                        style={linkStyle}
                    >
                        LOGOUT
                    </button>
                ) : (
                    <Link
                        to="/login"
                        style={{
                            ...linkStyle,
                            border: '1px solid #fff',
                            padding: '8px 22px',
                            borderRadius: '999px',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#fff';
                            e.currentTarget.style.color = '#000';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                        }}
                    >
                        LOGIN
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
