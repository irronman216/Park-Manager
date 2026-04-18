import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../Routes/user.js';

import {
    LayoutDashboard,
    MapPin,
    Ticket,
    Zap,
    Wallet,
    CarFront,
    Settings,
    LogOut,
    User,
    MoreVertical,
    Crown,
    Lock,
    ArrowRight,
    Wrench
} from 'lucide-react';
import { useVehicles } from '../context/VehiclesContext';
import { useUser } from '../context/UserContext';

// Breaking point //
const UserSidebar = ({ isCollapsed, toggleSidebar }) => {
    const { vehicles } = useVehicles();
    const hasVehicle = vehicles.length > 0;
    const location = useLocation();
    const { user } = useUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        alert("Yuo")
        logout();
        sessionStorage.removeItem('userRole');
        navigate('/login');
    };

    

    const menuItems = [
        { name: 'Home', path: '/user/home', icon: <LayoutDashboard size={20} /> },
        { name: 'Find Parking', path: '/user/find-parking', icon: <MapPin size={20} /> },
        { name: 'My Bookings', path: '/user/bookings', icon: <Ticket size={20} /> },
        { name: 'Services', path: '/user/services', icon: <Wrench size={20} /> },
        { name: 'ParkPass', path: '/user/parkpass', icon: <Crown size={20} /> },
        { name: 'Live Session', path: '/user/live', icon: <Zap size={20} /> },
        { name: 'Wallet & Pay', path: '/user/wallet', icon: <Wallet size={20} /> },
        { name: 'My Vehicles', path: '/user/vehicles', icon: <CarFront size={20} /> },
        { name: 'Settings', path: '/user/settings', icon: <Settings size={20} /> },
    ];



    return (
        <aside style={{
            width: isCollapsed ? '80px' : '260px',
            padding: '2rem 1rem',
            background: 'var(--bg-secondary)',
            borderRight: '1px solid var(--glass-border)',
            display: 'flex',
            flexDirection: 'column',
            transition: 'width 0.3s ease, background 0.3s ease',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            height: '100vh',
            position: 'sticky',
            top: 0
        }}>
            {/* Header / Toggle */}
            <div style={{
                padding: isCollapsed ? '0 0.5rem 2rem' : '0 1rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: isCollapsed ? 'center' : 'space-between',
                minHeight: '80px',
                gap: isCollapsed ? 0 : '10px',
                flexShrink: 0 // Prevent header from shrinking
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {/* Logo Icon - Always Visible */}
                    <Logo size={32} />

                    {/* Logo Text - Hides on Collapse */}
                    <div style={{
                        opacity: isCollapsed ? 0 : 1,
                        transition: 'all 0.3s ease',
                        maxWidth: isCollapsed ? 0 : '200px',
                        overflow: 'hidden',
                        whiteSpace: 'nowrap'
                    }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>Park Manager</h2>
                    </div>
                </div>

                <button
                    onClick={toggleSidebar}
                    style={{
                        background: 'transparent',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '8px',
                        borderRadius: '8px',
                        marginLeft: isCollapsed ? 0 : 'auto',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    <MoreVertical size={20} />
                </button>
            </div>

            <nav style={{
                flex: 1,
                overflowY: 'auto',
                overflowX: 'hidden',
                scrollbarWidth: 'none', // Firefox
                msOverflowStyle: 'none', // IE/Edge
                display: 'flex',
                flexDirection: 'column'
            }}>
                <style>{`
                    nav::-webkit-scrollbar { display: none; } /* Chrome/Safari/Opera */
                `}</style>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;

                        const isLocked = !hasVehicle && ['Find Parking', 'My Bookings', 'Services', 'ParkPass', 'Live Session', 'Wallet & Pay'].includes(item.name);

                        console.log(hasVehicle)
                        
                        return (
                            <li key={item.name} style={{ marginBottom: '0.5rem' }}>
                                <Link
                                    to={isLocked ? '#' : item.path}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: isCollapsed ? 'center' : 'flex-start',
                                        gap: '12px',
                                        padding: '12px 16px',
                                        borderRadius: '12px',
                                        color: isActive ? '#00E676' : 'var(--text-secondary)',
                                        background: isActive ? 'rgba(0, 230, 118, 0.12)' : 'transparent',
                                        fontWeight: isActive ? '700' : '400',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        position: 'relative',
                                        textDecoration: 'none',
                                        whiteSpace: 'nowrap',
                                        margin: '0 8px',
                                        borderLeft: isActive ? '4px solid #00E676' : '4px solid transparent',
                                        transform: isActive ? 'translateX(2px)' : 'scale(1) translateX(0)',
                                        boxShadow: isActive ? '0 8px 24px rgba(0, 230, 118, 0.15)' : 'none',
                                        opacity: isLocked ? 0.3 : 1,
                                        pointerEvents: isLocked ? 'none' : 'auto'
                                    }}
                                    title={isCollapsed ? (isLocked ? `${item.name} (Locked)` : item.name) : ''}
                                    onMouseEnter={(e) => {
                                        if (!isActive && !isLocked) {
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                            e.currentTarget.style.color = '#fff';
                                            e.currentTarget.style.transform = 'translateX(2px)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive && !isLocked) {
                                            e.currentTarget.style.background = 'transparent';
                                            e.currentTarget.style.color = 'var(--text-secondary)';
                                            e.currentTarget.style.transform = 'translateX(0)';
                                        }
                                    }}
                                >

                                    <div style={{ minWidth: '20px', display: 'flex', justifyContent: 'center' }}>
                                        {item.icon}
                                    </div>

                                    <span style={{
                                        opacity: isCollapsed ? 0 : 1,
                                        transition: 'all 0.2s ease',
                                        maxWidth: isCollapsed ? 0 : '200px',
                                        overflow: 'hidden',
                                        whiteSpace: 'nowrap',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px'
                                    }}>
                                        {item.name}
                                        {isLocked && !isCollapsed && <Lock size={14} color="#FF5252" style={{ filter: 'drop-shadow(0 0 4px rgba(255,82,82,0.8))' }} />}
                                    </span>
                                    {isLocked && isCollapsed && (
                                        <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                                            <Lock size={10} color="#FF5252" style={{ filter: 'drop-shadow(0 0 4px rgba(255,82,82,0.8))' }} />
                                        </div>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer / User Profile */}
            <div style={{
                padding: isCollapsed ? '1rem 0' : '1rem',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: isCollapsed ? 'center' : 'space-between',
                marginTop: 'auto',
                flexDirection: isCollapsed ? 'column' : 'row',
                gap: isCollapsed ? '20px' : '0'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {/* Avatar - Always Visible */}
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'var(--sidebar-active-bg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: '1px solid var(--glass-border)'
                    }}>
                        <User size={18} color="var(--text-primary)" />
                    </div>

                    {/* User Info - Hides on Collapse */}
                    <div style={{
                        opacity: isCollapsed ? 0 : 1,
                        transition: 'all 0.2s ease',
                        maxWidth: isCollapsed ? 0 : '150px',
                        overflow: 'hidden',
                        marginLeft: isCollapsed ? 0 : '10px',
                        whiteSpace: 'nowrap'
                    }}>
                        <p style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', margin: 0 }}>{user?.name || 'Loading...'}</p>
                        <Link to="/user/parkpass" style={{ fontSize: '0.75rem', color: '#FFD700', margin: 0, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {user?.tier || '...'} Tier <ArrowRight size={10} />
                        </Link>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    style={{
                        color: '#888',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        display: 'flex'
                    }}
                    title="Logout"
                >
                    <LogOut size={18} />
                </button>
            </div>
        </aside>
    );
};

export default UserSidebar;
