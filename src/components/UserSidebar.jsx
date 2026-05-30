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
    Wrench,
    ChevronDown,
    Plus,
    Check
} from 'lucide-react';
import { useVehicles } from '../context/USER/VehiclesContext';
import { useUser } from '../context/USER/UserContext';
import { useFacility } from '../context/FacilityContext';
import { FLOORS } from '../config/constants';
import { generateFloorData, getAvailableSlotsCount } from '../utils/mockData';

// Breaking point //
const UserSidebar = ({ isCollapsed, toggleSidebar }) => {
    const { vehicles } = useVehicles();
    const hasVehicle = vehicles.length > 0;
    const location = useLocation();
    const { user, subscription } = useUser();
    const navigate = useNavigate();
    const { selectedFacility, setSelectedFacility, mockFacilities, bookedSlots } = useFacility();
    const [showFacilityMenu, setShowFacilityMenu] = useState(false);

    const handleLogout = () => {
        alert("Logging out...")
        logout();
        sessionStorage.removeItem('userRole');
        navigate('/login');
    };

    const hasActivePass = subscription?.active;
    const tierName = subscription?.tier || 'Basic';

    const menuItems = [
        { name: 'Home', path: '/user/home', icon: <LayoutDashboard size={20} /> },
        { name: 'Find Parking', path: '/user/find-parking', icon: <MapPin size={20} /> },
        { name: 'My Bookings', path: '/user/bookings', icon: <Ticket size={20} /> },
        { name: 'Services', path: '/user/services', icon: <Wrench size={20} /> },
        { name: 'ParkPass', path: '/user/parkpass', icon: <Crown size={20} />, badge: hasActivePass ? tierName : null },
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
            overflow: 'visible',
            whiteSpace: 'nowrap',
            height: '100vh',
            position: 'sticky',
            top: 0,
            zIndex: 1000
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

            {/* LOCATION SELECTOR - RELOCATED FROM HEADER */}
            <div style={{ padding: '0 1rem 1.5rem', position: 'relative' }}>
                <button
                    onClick={() => setShowFacilityMenu(!showFacilityMenu)}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: isCollapsed ? 'center' : 'space-between',
                        gap: '10px',
                        padding: '12px',
                        borderRadius: '16px',
                        background: 'rgba(255,251,235,0.03)',
                        border: '1px solid var(--glass-border)',
                        color: 'var(--text-primary)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <MapPin size={20} color="#FFD700" style={{ filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.4))' }} />
                        {!isCollapsed && (
                            <span style={{ fontWeight: '800', fontSize: '0.85rem', letterSpacing: '0.5px' }}>
                                {selectedFacility ? selectedFacility.name.toUpperCase() : 'SELECT MALL'}
                            </span>
                        )}
                    </div>
                    {!isCollapsed && <ChevronDown size={16} color="#FFD700" style={{ opacity: 0.6 }} />}
                </button>

                {/* Dropdown Menu (Sidebar Version) */}
                {showFacilityMenu && (
                    <>
                        <div style={{ position: 'fixed', inset: 0, zIndex: 1100 }} onClick={() => setShowFacilityMenu(false)}></div>
                        <div className="animate-slide-up" style={{
                            position: 'absolute',
                            top: isCollapsed ? '20px' : '60px',
                            left: isCollapsed ? '75px' : '10px',
                            width: '290px',
                            background: 'rgba(18, 18, 18, 0.98)',
                            backdropFilter: 'blur(20px)',
                            borderRadius: '24px',
                            zIndex: 1200,
                            boxShadow: '0 25px 60px rgba(0,0,0,0.9), 0 0 30px rgba(251, 191, 36, 0.05)',
                            border: '1px solid rgba(255, 215, 0, 0.15)',
                            padding: '1.2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px'
                        }}>
                            <h3 style={{ fontSize: '0.75rem', color: '#555', margin: '0 0 10px 10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px' }}>Pick a Mall</h3>
                            {mockFacilities.map(fac => {
                                const facBookedSlots = bookedSlots?.[fac.id] || [];
                                const dynamicSlots = getAvailableSlotsCount(generateFloorData(FLOORS, fac.id, facBookedSlots));
                                const isSelected = selectedFacility?.id === fac.id;

                                return (
                                    <div
                                        key={fac.id}
                                        onClick={() => { setSelectedFacility(fac); setShowFacilityMenu(false); }}
                                        style={{
                                            padding: '14px',
                                            borderRadius: '16px',
                                            background: isSelected ? 'rgba(251, 191, 36, 0.1)' : 'transparent',
                                            border: isSelected ? '1px solid rgba(251, 191, 36, 0.3)' : '1px solid transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }}
                                        onMouseEnter={e => !isSelected && (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                                        onMouseLeave={e => !isSelected && (e.currentTarget.style.background = 'transparent')}
                                    >
                                        <div style={{ flex: 1 }}>
                                            <div style={{ color: isSelected ? '#fbbf24' : '#fff', fontWeight: '800', fontSize: '1rem', marginBottom: '2px' }}>{fac.name}</div>
                                            <div style={{ color: '#666', fontSize: '0.75rem', fontWeight: '500' }}>{fac.distance} • {fac.rate}</div>
                                        </div>
                                        <div style={{ 
                                            background: 'rgba(0, 230, 118, 0.1)', 
                                            color: '#00E676', 
                                            padding: '4px 10px', 
                                            borderRadius: '8px', 
                                            fontSize: '0.75rem', 
                                            fontWeight: '900',
                                            whiteSpace: 'nowrap'
                                        }}>
                                            {dynamicSlots.totalEmpty} Slots
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </>
                )}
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
                                        {item.badge && !isCollapsed && (
                                            <span style={{
                                                fontSize: '0.65rem',
                                                padding: '2px 8px',
                                                background: item.badge === 'Onyx' ? 'linear-gradient(90deg, #8b5cf6, #6d28d9)' : '#FFD700',
                                                color: item.badge === 'Onyx' ? '#fff' : '#000',
                                                borderRadius: '50px',
                                                fontWeight: 'bold',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {item.badge}
                                            </span>
                                        )}
                                    </span>
                                    {isLocked && isCollapsed && (
                                        <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                                            <Lock size={10} color="#FF5252" style={{ filter: 'drop-shadow(0 0 4px rgba(255,82,82,0.8))' }} />
                                        </div>
                                    )}
                                    {item.badge && isCollapsed && (
                                        <div style={{ 
                                            position: 'absolute', 
                                            top: '10px', 
                                            right: '10px', 
                                            width: '6px', 
                                            height: '6px', 
                                            background: item.badge === 'Onyx' ? '#8b5cf6' : '#FFD700', 
                                            borderRadius: '50%',
                                            boxShadow: `0 0 8px ${item.badge === 'Onyx' ? '#8b5cf6' : '#FFD700'}`
                                        }}></div>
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
                        <Link to="/user/parkpass" style={{ fontSize: '0.75rem', color: tierName === 'Onyx' ? '#c4b5fd' : '#FFD700', margin: 0, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {tierName} Tier {hasActivePass && <ArrowRight size={10} />}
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
