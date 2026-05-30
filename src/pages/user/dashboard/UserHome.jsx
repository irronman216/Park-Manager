import React, { useState, useEffect } from 'react';
import {
    Bell,
    User,
    Car,
    Bike,
    Zap,
    Clock,
    MapPin,
    ArrowRight,
    Wallet,
    QrCode,
    RotateCcw,
    Droplets,
    CheckCircle,
    Settings,
    LogOut,
    Crown
} from 'lucide-react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { formatCurrency } from '../../../utils/formatCurrency';
import { FLOORS } from '../../../config/constants';
import { generateFloorData, getAvailableSlotsCount } from '../../../utils/mockData';
import { fetchUserData, isNewUser } from '../../../Routes/user';
import { UserData } from '../userData/userData';
import { useFacility } from '../../../context/FacilityContext';
import { useVehicles } from '../../../context/USER/VehiclesContext';
import { useBookings } from '../../../context/USER/BookingsContext';
import { useUser } from '../../../context/USER/UserContext';

const UserHome = () => {
    const navigate = useNavigate();
    const { vehicles, primaryVehicle, isLoading: vehiclesLoading } = useVehicles();
    const { activeSession, startSession, endSession, isLoading: bookingsLoading } = useBookings();
    const hasVehicle = vehicles.length > 0;
    const { selectedFacility, setSelectedFacility, mockFacilities, bookedSlots } = useFacility();
    const { user, wallet, isLoading: userLoading } = useUser();
    
    // Derived state from context
    const isParked = !!activeSession;
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    // Mock Notifications Data
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Session Ending Soon', message: 'Your parking session expires in 15 mins.', time: '2 mins ago', unread: true },
        { id: 2, title: 'Payment Successful', message: '₹40 deducted from your wallet.', time: '1 hour ago', unread: true },
        { id: 3, title: 'Welcome to Park Manager', message: 'Manage your parking efficiently!', time: '1 day ago', unread: false }
    ]);
    
    const unreadCount = notifications.filter(n => n.unread).length;

    // Live Session Timer Logic
    const [sessionStartTime, setSessionStartTime] = useState(activeSession ? new Date(activeSession.entryTime).getTime() : null);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    const HOURLY_RATE = 40; // ₹40 / hr

    // Logic for checking if current user is new user (moved to useEffect to prevent infinite loop)
    useEffect(() => {
        // isNewUser(setHasVehicle); // Removed crashing undefined reference
    }, []);

    useEffect(() => {
        if (activeSession && !sessionStartTime) {
            setSessionStartTime(new Date(activeSession.entryTime).getTime());
        } else if (!activeSession) {
            setSessionStartTime(null);
        }
    }, [activeSession, sessionStartTime]);

    useEffect(() => {
        let interval;
        if (isParked && sessionStartTime) {
            interval = setInterval(() => {
                setElapsedSeconds(Math.floor((Date.now() - sessionStartTime) / 1000));
            }, 1000);
        } else if (!isParked) {
            setElapsedSeconds(0);
            if (interval) clearInterval(interval);
        }
        return () => { if (interval) clearInterval(interval); };
    }, [isParked, sessionStartTime]);

    const formatTime = (totalSeconds) => {
        const hours = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    // Calculate dynamic bill: Base 1 hour + fractional usage if exceeding 1 hour.
    // For demo visual speed, we could do per-second, but per-minute/hour is realistic. 
    // We'll show base rate instantly, then add per-second fractions just so user sees it tick up if they wait, or just base rate if simplistic. Let's make it increment playfully for the demo.
    const dynamicBill = Math.max(HOURLY_RATE, HOURLY_RATE + (HOURLY_RATE * (elapsedSeconds / 3600)));

    const { subscription } = useUser();
    
    // Calculate days remaining for ParkPass
    const getDaysRemaining = () => {
        if (!subscription?.expiry) return 0;
        const expiry = new Date(subscription.expiry);
        const today = new Date();
        const diff = expiry - today;
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    };
    const daysLeft = getDaysRemaining();
    const progressPercent = Math.min(100, Math.max(0, (daysLeft / 30) * 100));

    const handleLogout = () => {
        sessionStorage.removeItem('userRole');
        navigate('/login');
    };
    
    

    useEffect(() => {
        if (!userLoading && !user) {
            navigate('/login');
        }
    }, [user, userLoading, navigate]);
    
    // Derived UI strings from Context User
    const greeting = user ? `Good Evening, ${user.name}` : "Good Evening";
    const tier = user ? `Park Manager Member • ${user.tier} Tier` : "Park Manager Member • Guest";

    // Stats Matrix Data
    const walletBalance = formatCurrency(wallet.balance);
    const vehicle = primaryVehicle ? primaryVehicle.plate : "No Vehicle";

    if (vehiclesLoading || bookingsLoading || userLoading) {
        return <div style={{ height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>Syncing...</div>;
    }

    // Mock Data computation connected to global facility ID
    const facilityBookedSlots = bookedSlots?.[selectedFacility?.id] || [];
    const availableSlots = getAvailableSlotsCount(generateFloorData(FLOORS, selectedFacility?.id, facilityBookedSlots));

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '80px' }}>

            {/* Module 1: Smart Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem'
            }}>
                <div>
                    <h1 style={{
                        fontSize: '1.8rem',
                        fontWeight: 'bold',
                        color: '#fff',
                        marginBottom: '4px'
                    }}>
                        {greeting}
                    </h1>
                    <p style={{
                        color: '#a0a0a0',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        <span style={{
                            width: '8px',
                            height: '8px',
                            background: '#FFD700', // Gold
                            borderRadius: '50%',
                            boxShadow: '0 0 8px #FFD700'
                        }}></span>
                        {tier}
                    </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ position: 'relative' }}>
                        <div className="glass-card"
                            onClick={() => setShowNotifications(!showNotifications)}
                            style={{
                                padding: '10px',
                                borderRadius: '12px',
                                position: 'relative',
                                cursor: 'pointer',
                                background: showNotifications ? 'rgba(59, 130, 246, 0.1)' : 'var(--glass-card-bg)', // Active state
                                border: showNotifications ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid var(--glass-border)',
                                transition: 'all 0.3s ease'
                            }}>
                            <Bell size={20} color={showNotifications ? '#60a5fa' : '#fff'} />

                            {unreadCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '8px',
                                    right: '8px',
                                    width: '10px',
                                    height: '10px',
                                    background: '#FF5252',
                                    borderRadius: '50%',
                                    border: '2px solid #121212',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.6rem',
                                    fontWeight: 'bold',
                                    color: '#fff'
                                }}></span>
                            )}
                        </div>

                        {/* Notifications Dropdown Menu */}
                        {showNotifications && (
                            <>
                                {/* Invisible overlay to close dropdown */}
                                <div
                                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 90 }}
                                    onClick={() => setShowNotifications(false)}
                                ></div>

                                <div className="animate-slide-up" style={{
                                    position: 'absolute',
                                    top: '60px',
                                    right: 0,
                                    width: '320px',
                                    background: '#121212',
                                    borderRadius: '16px',
                                    zIndex: 100,
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.8), 0 0 20px rgba(59, 130, 246, 0.05)',
                                    border: '1px solid rgba(255,255,255,0.15)',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        padding: '1rem',
                                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <h3 style={{ margin: 0, fontSize: '1rem', color: '#fff', fontWeight: 'bold' }}>Notifications</h3>
                                        {unreadCount > 0 && (
                                            <button
                                                onClick={() => setNotifications(notifications.map(n => ({ ...n, unread: false })))}
                                                style={{ background: 'transparent', border: 'none', color: '#60a5fa', fontSize: '0.8rem', cursor: 'pointer' }}
                                            >
                                                Mark all as read
                                            </button>
                                        )}
                                    </div>

                                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                        {notifications.length === 0 ? (
                                            <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                                No new notifications
                                            </div>
                                        ) : (
                                            notifications.map((notif) => (
                                                <div key={notif.id} style={{
                                                    padding: '1rem',
                                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                                    background: notif.unread ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
                                                    cursor: 'pointer',
                                                    transition: 'background 0.2s'
                                                }}
                                                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.background = notif.unread ? 'rgba(59, 130, 246, 0.05)' : 'transparent' }}
                                                >
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                        <span style={{ color: '#fff', fontWeight: notif.unread ? 'bold' : 'normal', fontSize: '0.9rem' }}>
                                                            {notif.title}
                                                        </span>
                                                        <span style={{ color: '#666', fontSize: '0.75rem' }}>{notif.time}</span>
                                                    </div>
                                                    <p style={{ margin: 0, color: '#a0a0a0', fontSize: '0.8rem', lineHeight: '1.4' }}>
                                                        {notif.message}
                                                    </p>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                    <div style={{ position: 'relative' }}>
                        <div
                            onClick={() => setShowProfileMenu(!showProfileMenu)}
                            style={{
                                width: '45px',
                                height: '45px',
                                borderRadius: '50%',
                                border: '2px solid rgba(59, 130, 246, 0.5)', // Blue glow
                                background: 'url(https://i.pravatar.cc/150?u=krish) center/cover no-repeat', // Placeholder avatar
                                boxShadow: showProfileMenu ? '0 0 20px rgba(59, 130, 246, 0.6)' : '0 0 15px rgba(59, 130, 246, 0.2)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                transform: showProfileMenu ? 'scale(1.05)' : 'scale(1)'
                            }}
                        ></div>

                        {/* Profile Dropdown Menu */}
                        {showProfileMenu && (
                            <>
                                {/* Invisible overlay to close dropdown when clicking outside */}
                                <div
                                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 90 }}
                                    onClick={() => setShowProfileMenu(false)}
                                ></div>

                                <div className="animate-slide-up" style={{
                                    position: 'absolute',
                                    top: '60px',
                                    right: 0,
                                    width: '260px',
                                    padding: '1.5rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '12px',
                                    zIndex: 100,
                                    background: '#121212', // Solid dark background
                                    borderRadius: '16px',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.8), 0 0 20px rgba(59, 130, 246, 0.1)',
                                    border: '1px solid rgba(255,255,255,0.15)'
                                }}>
                                    {/* User Info Header */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'url(https://i.pravatar.cc/150?u=krish) center/cover', border: '2px solid #3b82f6' }}></div>
                                        <div>
                                            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', margin: 0 }}>Krish</h3>
                                            <p style={{ fontSize: '0.8rem', color: '#60a5fa', margin: 0 }}>Gold Tier Member</p>
                                        </div>
                                    </div>

                                    {/* Menu Items */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                        <button
                                            onClick={() => { navigate('/user/settings'); setShowProfileMenu(false); }}
                                            style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'transparent', border: 'none', color: '#fff', width: '100%', textAlign: 'left', borderRadius: '8px', cursor: 'pointer', transition: 'background 0.2s' }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <User size={18} color="#a0a0a0" />
                                            <span>Manage Profile</span>
                                        </button>

                                        <button
                                            onClick={() => { navigate('/user/settings'); setShowProfileMenu(false); }}
                                            style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'transparent', border: 'none', color: '#fff', width: '100%', textAlign: 'left', borderRadius: '8px', cursor: 'pointer', transition: 'background 0.2s' }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <Settings size={18} color="#a0a0a0" />
                                            <span>Account Settings</span>
                                        </button>

                                        <button
                                            onClick={handleLogout}
                                            style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'rgba(255, 68, 68, 0.1)', border: '1px solid rgba(255, 68, 68, 0.2)', color: '#ff4444', width: '100%', textAlign: 'left', borderRadius: '8px', cursor: 'pointer', marginTop: '10px', transition: 'all 0.2s' }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 68, 68, 0.2)'; e.currentTarget.style.borderColor = '#ff4444'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 68, 68, 0.1)'; e.currentTarget.style.borderColor = 'rgba(255, 68, 68, 0.2)'; }}
                                        >
                                            <LogOut size={18} />
                                            <span style={{ fontWeight: 'bold' }}>Sign Out</span>
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {!hasVehicle? (
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '60vh',
                    textAlign: 'center',
                    padding: '2rem 1rem'
                }}>
                    <div className="glass-card animate-fade-in" style={{
                        padding: '4rem 3rem',
                        maxWidth: '600px',
                        width: '100%',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        boxShadow: '0 0 40px rgba(59, 130, 246, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1.5rem',
                        background: 'linear-gradient(180deg, rgba(15,15,15,0.8) 0%, rgba(20,20,20,0.9) 100%)'
                    }}>
                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            background: 'rgba(59, 130, 246, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1rem',
                            border: '1px dashed rgba(59, 130, 246, 0.4)'
                        }}>
                            <Car size={64} color="#60a5fa" style={{ opacity: 0.8 }} />
                        </div>

                        <h2 style={{
                            fontSize: '2.4rem',
                            fontWeight: 'bold',
                            color: '#fff',
                            margin: 0,
                            letterSpacing: '-1px'
                        }}>Let's Get Your Garage Ready.</h2>

                        <p style={{
                            color: '#a0a0a0',
                            fontSize: '1.1rem',
                            lineHeight: '1.6',
                            margin: 0,
                            maxWidth: '450px'
                        }}>
                            Register your vehicle now. This unlocks automatic automated gate entry, live sensor maps, and faster booking.
                        </p>

                        <button
                            onClick={() => navigate('/user/vehicles')}
                            className="animate-pulse"
                            style={{
                                marginTop: '1.5rem',
                                padding: '16px 36px',
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                color: '#fff',
                                background: 'linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%)',
                                border: 'none',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                boxShadow: '0 0 25px rgba(37, 99, 235, 0.4)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.05)';
                                e.currentTarget.style.boxShadow = '0 0 35px rgba(37, 99, 235, 0.6)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.boxShadow = '0 0 25px rgba(37, 99, 235, 0.4)';
                            }}
                        >
                            + Register First Vehicle
                        </button>
                    </div>
                </div>
            ) : !selectedFacility ? (
                /* Module: FacilitySearchHero (Interstitial) */
                <div className="animate-fade-in" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginTop: '2rem'
                }}>
                    {/* Search Bar Area */}
                    <div className="glass-card" style={{
                        width: '100%',
                        maxWidth: '850px',
                        padding: '2.5rem 2rem',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1.2rem',
                        background: 'linear-gradient(145deg, rgba(20,20,20,0.95) 0%, rgba(10,10,10,0.98) 100%)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        marginBottom: '3rem',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Background Decoration */}
                        <div style={{
                            position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px',
                            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)',
                            pointerEvents: 'none'
                        }}></div>

                        <div style={{
                            width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.2rem',
                            border: '1px dashed rgba(59, 130, 246, 0.5)'
                        }}>
                            <MapPin size={30} color="#60a5fa" />
                        </div>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>
                            Where are you parking today?
                        </h2>

                        <div style={{ width: '100%', maxWidth: '600px' }}>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem' }}>
                                <input
                                    type="text"
                                    placeholder="Search malls, airports, venues..."
                                    style={{
                                        flex: 1, padding: '14px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                                        background: 'rgba(255,255,255,0.03)', color: '#fff', fontSize: '1rem', outline: 'none'
                                    }}
                                />
                                <button style={{
                                    padding: '14px 24px', background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa',
                                    border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '12px', fontWeight: 'bold',
                                    display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'}
                                >
                                    <span style={{ fontSize: '1.2rem' }}>🎯</span> Locate
                                </button>
                            </div>

                            {/* Recent Locations Chips */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <span style={{ color: '#666', fontSize: '0.85rem', fontWeight: 'bold' }}>RECENT:</span>
                                {['TRP Mall', 'Paladium', 'Nexus East'].map(loc => (
                                    <button
                                        key={loc}
                                        onClick={() => setSelectedFacility(mockFacilities.find(f => f.name.toLowerCase().includes(loc.toLowerCase())))}
                                        style={{
                                            padding: '6px 14px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)',
                                            border: '1px solid rgba(255,255,255,0.1)', color: '#a0a0a0', fontSize: '0.8rem',
                                            cursor: 'pointer', transition: 'all 0.2s'
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#fff'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#a0a0a0'; }}
                                    >
                                        {loc}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Select Grid */}
                    <div style={{ width: '100%', maxWidth: '900px' }}>
                        <h3 className="animate-slide-up" style={{ color: '#888', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ width: '20px', height: '1px', background: 'rgba(255,255,255,0.1)' }}></span> Recommended Near You
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {mockFacilities.map((fac, idx) => {
                                const facBookedSlots = bookedSlots?.[fac.id] || [];
                                const dynamicSlots = getAvailableSlotsCount(generateFloorData(FLOORS, fac.id, facBookedSlots));

                                return (
                                    <div
                                        key={fac.id}
                                        onClick={() => setSelectedFacility(fac)}
                                        className="glass-card animate-slide-up"
                                        style={{
                                            padding: '1.2rem 2rem',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                            border: '1px solid rgba(255,255,255,0.05)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '2rem',
                                            animationDelay: `${0.1 + (idx * 0.1)}s`
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'scale(1.01)';
                                            e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'scale(1)';
                                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                                            e.currentTarget.style.background = 'var(--glass-card-bg)';
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
                                            <div style={{ width: '45px', height: '45px', borderRadius: '10px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <MapPin size={22} color="#60a5fa" />
                                            </div>
                                            <div>
                                                <h4 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', margin: 0 }}>{fac.name}</h4>
                                                <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '2px' }}>Shopping Mall • Security Verified</div>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>{fac.distance}</div>
                                                <div style={{ color: '#666', fontSize: '0.75rem' }}>Distance</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ color: '#FFD700', fontWeight: 'bold', fontSize: '1rem' }}>{fac.rate}</div>
                                                <div style={{ color: '#666', fontSize: '0.75rem' }}>Pricing</div>
                                            </div>
                                            <div style={{ textAlign: 'right', minWidth: '100px' }}>
                                                <div style={{ color: '#00E676', fontWeight: 'bold', fontSize: '1.1rem' }}>{dynamicSlots.totalEmpty}</div>
                                                <div style={{ color: '#666', fontSize: '0.75rem' }}>Slots Free</div>
                                            </div>
                                            <button style={{
                                                padding: '10px 20px', background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa',
                                                border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '8px', fontWeight: 'bold',
                                                fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s'
                                            }}>
                                                Select Facility
                                            </button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    {/* Module 2: The "State-Switching" Hero */}
                    <section className="glass-card animate-slide-up" style={{
                        padding: '2rem',
                        marginBottom: '2rem',
                        border: isParked ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.1)',
                        boxShadow: isParked ? '0 0 20px rgba(0, 230, 118, 0.1)' : 'none',
                        position: 'relative',
                        overflow: 'hidden',
                        animationDelay: '0.1s'
                    }}>
                        {/* Background Effect */}
                        <div style={{
                            position: 'absolute',
                            top: 0, right: 0, bottom: 0, left: 0,
                            background: `
                                radial-gradient(circle at 80% 50%, ${isParked ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255, 215, 0, 0.05)'} 0%, transparent 60%),
                                url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23666' fill-opacity='0.05' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1'/%3E%3C/g%3E%3C/svg%3E")
                            `,
                            pointerEvents: 'none'
                        }}></div>

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <span className="animate-fade-in" style={{
                                        padding: '6px 12px',
                                        background: isParked ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 215, 0, 0.1)',
                                        color: isParked ? '#00E676' : '#FFD700',
                                        borderRadius: '20px',
                                        fontSize: '0.8rem',
                                        fontWeight: 'bold',
                                        marginBottom: '1rem',
                                        display: 'inline-block',
                                        border: isParked ? '1px solid rgba(0, 230, 118, 0.2)' : '1px solid rgba(255, 215, 0, 0.2)'
                                    }}>
                                        {isParked ? '● LIVE SESSION' : 'Ready to book'}
                                    </span>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '0.5rem' }}>
                                        <h2 className="animate-slide-up" style={{
                                            fontSize: '2.5rem',
                                            fontWeight: 'bold',
                                            color: '#fff',
                                            margin: 0,
                                            lineHeight: '1.2',
                                            fontFamily: isParked ? "'Space Mono', monospace" : 'inherit',
                                            animationDelay: '0.2s'
                                        }}>
                                            {isParked ? formatTime(elapsedSeconds) : 'Reserve Your Spot'}
                                        </h2>
                                        {!isParked && (
                                            <div style={{
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                padding: '4px 10px',
                                                borderRadius: '6px',
                                                color: '#FFD700',
                                                fontSize: '0.85rem',
                                                fontWeight: 'bold',
                                                border: '1px solid rgba(255, 215, 0, 0.3)'
                                            }}>
                                                Starts at {formatCurrency(40)}/hr
                                            </div>
                                        )}
                                    </div>

                                    <p className="animate-slide-up" style={{ color: '#a0a0a0', fontSize: '1rem', marginBottom: '2.5rem', maxWidth: '400px', animationDelay: '0.3s' }}>
                                        {isParked
                                            ? 'Floor L2 • Slot B-45'
                                            : 'Secure a premium slot near the elevator. Pre-booking saves 10%.'
                                        }
                                    </p>
                                </div>

                                {/* Interactive Toggle for Demo */}
                                <button
                                    onClick={() => {
                                        if (!isParked) {
                                            const newSession = {
                                                id: `TKT-${Math.floor(Math.random() * 9000) + 1000}`,
                                                vehicle: primaryVehicle || { plate: 'MH-01-AB-1234', model: 'Guest Car', type: 'Petrol' },
                                                slot: { id: 'B-45', floor: 'L2', type: 'Standard' },
                                                entryTime: new Date(),
                                                estCost: 40.00,
                                            };
                                            startSession(newSession);
                                            setSessionStartTime(Date.now());
                                        } else {
                                            endSession();
                                        }
                                    }}
                                    className="animate-pop"
                                    style={{
                                        padding: '10px 20px',
                                        fontSize: '0.9rem',
                                        fontWeight: 'bold',
                                        borderRadius: '30px',
                                        border: isParked ? '1px solid #FF5252' : '1px solid #00E676',
                                        background: isParked ? 'rgba(255, 82, 82, 0.1)' : 'rgba(0, 230, 118, 0.1)',
                                        color: isParked ? '#FF5252' : '#00E676',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        animationDelay: '0.4s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = isParked ? 'rgba(255, 82, 82, 0.2)' : 'rgba(0, 230, 118, 0.2)';
                                        e.currentTarget.style.boxShadow = isParked ? '0 0 15px rgba(255, 82, 82, 0.3)' : '0 0 15px rgba(0, 230, 118, 0.3)';
                                        e.currentTarget.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = isParked ? 'rgba(255, 82, 82, 0.1)' : 'rgba(0, 230, 118, 0.1)';
                                        e.currentTarget.style.boxShadow = 'none';
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                >
                                    {isParked ? 'End Parking Session' : 'Park Now'}
                                </button>
                            </div>

                            <div className="animate-slide-up" style={{ display: 'flex', gap: '15px', alignItems: 'center', animationDelay: '0.5s' }}>
                                {!isParked && (
                                    <button onClick={() => navigate('/user/find-parking')} style={{
                                        padding: '14px 32px',
                                        background: 'linear-gradient(90deg, #FFD700 0%, #FFB900 100%)',
                                        color: '#000',
                                        border: 'none',
                                        borderRadius: '12px',
                                        fontWeight: 'bold',
                                        fontSize: '1rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)',
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 25px rgba(255, 215, 0, 0.5)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 215, 0, 0.3)'; }}
                                    >
                                        Book Parking Now <ArrowRight size={18} />
                                    </button>
                                )}

                                {!isParked && (
                                    <button style={{
                                        background: 'transparent',
                                        color: '#fff',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        padding: '13px 24px',
                                        borderRadius: '12px',
                                        cursor: 'pointer',
                                        fontSize: '0.95rem',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        transition: 'all 0.2s'
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                                    >
                                        <QrCode size={18} /> Scan QR at Gate
                                    </button>
                                )}

                                {isParked && (
                                    <div className="animate-fade-in" style={{ marginLeft: 'auto', textAlign: 'right' }}>
                                        <div style={{ color: '#a0a0a0', fontSize: '0.9rem' }}>Current Bill</div>
                                        <div style={{ color: '#00E676', fontSize: '1.5rem', fontWeight: 'bold', fontFamily: "'Space Mono', monospace" }}>{formatCurrency(dynamicBill)}</div>
                                    </div>
                                )}
                            </div>

                        </div>
                    </section>

                    {/* Module 3: Availability & Pricing Grid */}
                    <section className="animate-slide-up" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '2rem',
                        animationDelay: '0.3s'
                    }}>
                        {/* Car Slot */}
                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ padding: '10px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '8px', color: '#00E676' }}>
                                    <Car size={24} />
                                </div>

                                <span style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', color: '#a0a0a0', fontSize: '0.75rem', height: 'fit-content' }}>
                                    {formatCurrency(40)}/hr
                                </span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>
                                {availableSlots.carEmpty.toString().padStart(2, '0')} <span style={{ fontSize: '1.2rem', fontWeight: 'normal' }}>Free</span>
                            </h3>
                            <p style={{ color: '#00E676', fontSize: '0.9rem' }}>Available</p>
                        </div>

                        {/* Bike Slot */}
                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: '#60a5fa' }}>
                                    <Bike size={24} />
                                </div>

                                <span style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', color: '#a0a0a0', fontSize: '0.75rem', height: 'fit-content' }}>
                                    {formatCurrency(20)}/hr
                                </span>
                            </div>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>
                                {availableSlots.bikeEmpty.toString().padStart(2, '0')} <span style={{ fontSize: '1.2rem', fontWeight: 'normal' }}>Free</span>
                            </h3>
                            <p style={{ color: '#60a5fa', fontSize: '0.9rem' }}>Available</p>
                        </div >

                        {/* EV Slot */}
                        < div className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ padding: '10px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px', color: '#f59e0b' }}>
                                    <Zap size={24} />
                                </div>

                                <span style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', color: '#a0a0a0', fontSize: '0.75rem', height: 'fit-content' }}>
                                    {formatCurrency(15)}/kWh
                                </span>
                            </div >
                                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>
                                {availableSlots.evEmpty.toString().padStart(2, '0')} <span style={{ fontSize: '1.2rem', fontWeight: 'normal' }}>Free</span>
                            </h3>
                            <p style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 'bold' }}>Limited</p>
                        </div >
                    </section >

                    {/* Module 4: The "Quick Stats" Matrix */}
                    <section className="animate-slide-up" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem',
                        animationDelay: '0.4s'
                    }}>
                        {/* ParkPass Status Widget */}
                        {subscription?.active && (
                            <div className="glass-card" 
                                onClick={() => navigate('/user/parkpass')}
                                style={{ 
                                    padding: '1.5rem', 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    justifyContent: 'space-between', 
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                                    cursor: 'pointer',
                                    background: subscription.tier === 'Onyx' 
                                        ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(0,0,0,1) 100%)' 
                                        : 'linear-gradient(135deg, rgba(251, 191, 36, 0.05) 0%, rgba(10,10,10,1) 100%)',
                                    border: subscription.tier === 'Onyx' 
                                        ? '1px solid rgba(139, 92, 246, 0.3)' 
                                        : '1px solid rgba(251, 191, 36, 0.4)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = subscription.tier === 'Onyx' 
                                        ? '0 10px 30px rgba(139, 92, 246, 0.2)' 
                                        : '0 10px 30px rgba(251, 191, 36, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ 
                                            padding: '8px', 
                                            background: subscription.tier === 'Onyx' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(251, 191, 36, 0.2)', 
                                            borderRadius: '10px' 
                                        }}>
                                            <Crown size={20} color={subscription.tier === 'Onyx' ? '#c4b5fd' : '#fbbf24'} />
                                        </div>
                                        <span style={{ color: '#fff', fontWeight: '800', letterSpacing: '0.5px' }}>{subscription.tier} ParkPass</span>
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: '#888', fontWeight: 'bold' }}>
                                        {daysLeft} Days Left
                                    </div>
                                </div>
                                
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#666', marginBottom: '8px' }}>
                                        <span>Plan Validity</span>
                                        <span>{progressPercent.toFixed(0)}%</span>
                                    </div>
                                    <div style={{ height: '6px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                                        <div style={{ 
                                            width: `${progressPercent}%`, 
                                            height: '100%', 
                                            background: subscription.tier === 'Onyx' ? '#8b5cf6' : '#fbbf24',
                                            boxShadow: `0 0 10px ${subscription.tier === 'Onyx' ? '#8b5cf6' : '#fbbf24'}`
                                        }}></div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                    <div>
                                        <div style={{ color: '#666', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: '800' }}>Mo. Savings</div>
                                        <div style={{ color: '#00E676', fontSize: '1.2rem', fontWeight: 'bold' }}>₹{subscription.savingsThisMonth || 0}</div>
                                    </div>
                                    <button style={{ 
                                        padding: '8px 16px', 
                                        background: 'rgba(255,255,255,0.05)', 
                                        border: '1px solid rgba(255,255,255,0.1)', 
                                        borderRadius: '8px', 
                                        color: '#fff', 
                                        fontSize: '0.75rem', 
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}>
                                        {daysLeft <= 7 ? 'Renew' : 'Manage'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Card 1: Wallet */}
                        <div className="glass-card" 
                            onClick={() => navigate('/user/wallet')}
                            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'transform 0.2s', cursor: 'pointer' }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={{ color: '#a0a0a0' }}>Wallet Balance</span>
                                <div style={{ cursor: 'pointer', padding: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}>
                                    <ArrowRight size={14} color="#fff" />
                                </div>
                            </div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                                {walletBalance}
                            </div>
                            {/* Mini Visual Graph */}
                            <div style={{ height: '4px', width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                                <div style={{ width: '60%', height: '100%', background: '#00E676' }}></div>
                            </div>
                        </div>

                        {/* Card 2: My Vehicle */}
                        <div className="glass-card" 
                            onClick={() => navigate('/user/vehicles')}
                            style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer' }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={{ color: '#a0a0a0' }}>My Vehicle</span>
                                <Car size={18} color="#a0a0a0" />
                            </div>
                            <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', fontFamily: 'monospace', marginBottom: '0.5rem' }}>
                                {vehicle}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00E676', fontSize: '0.9rem' }}>
                                <CheckCircle size={14} /> FASTag Active
                            </div>
                        </div>

                        {/* Card 3: Active Service / Offer */}
                        <div className="glass-card" 
                            onClick={() => navigate('/user/services')}
                            style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer' }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={{ color: '#a0a0a0' }}>Service Status</span>
                                <Droplets size={18} color="#60a5fa" />
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                                Car Wash: Queued
                            </div>
                            <div style={{ color: '#f59e0b', fontSize: '0.9rem' }}>Est. Wait: 25 mins</div>
                        </div>

                        {/* Card 4: Recent History */}
                        <div className="glass-card" 
                            onClick={() => navigate('/user/bookings')}
                            style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer' }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={{ color: '#a0a0a0' }}>Recent</span>
                                <RotateCcw size={18} color="#a0a0a0" />
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                City Center Mall
                            </div>
                            <button style={{
                                background: 'transparent',
                                color: '#60a5fa',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                padding: 0,
                                display: 'flex', alignItems: 'center', gap: '4px',
                                transition: 'color 0.2s'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#60a5fa'}
                            >
                                Re-book <ArrowRight size={14} />
                            </button>
                        </div>
                    </section>
                </>
            )}

        </div>
    );
};

export default UserHome;
