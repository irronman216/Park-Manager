import React, { useState } from 'react';
import RequestDemoModal from '../components/RequestDemoModal';
import DownloadOptionsModal from '../components/DownloadOptionsModal';
import { Link } from 'react-router-dom';
import {
    MapPin,
    Smartphone,
    Key,
    CreditCard,
    LayoutDashboard,
    Zap,
    ShieldCheck,
    ChevronDown,
    ArrowRight,
    Search,
    User,
    Menu,
    Activity,
    Users,
    DollarSign,
    Lock,
    Eye,
    Server,
    Wifi,
    Car,
    AlertTriangle,
    IndianRupee,
    ArrowUpRight
} from 'lucide-react';
import Logo from '../components/Logo';
import { formatCurrency } from '../utils/formatCurrency';

// --- COMPONENTS ---

// 1. Feature Card (Reused for Service Hub)
const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="glass-card feature-card" style={{
        padding: '2.5rem 2rem',
        borderRadius: '24px',
        background: '#0f0f0f',
        border: '1px solid rgba(255,255,255,0.08)',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
    }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-12px)'; e.currentTarget.style.borderColor = '#FFD700'; e.currentTarget.style.boxShadow = '0 20px 40px -15px rgba(0,0,0,0.4)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}>
        <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            background: 'rgba(255, 215, 0, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFD700',
            border: '1px solid rgba(255, 215, 0, 0.1)'
        }}>
            <Icon size={28} />
        </div>
        <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.8rem' }}>{title}</h3>
            <p style={{ color: '#888', lineHeight: '1.6', fontSize: '0.95rem' }}>{description}</p>
        </div>
    </div>
);

const AnimatedFooterButton = ({ children, onClick, variant = 'white' }) => {
    const [isClicked, setIsClicked] = useState(false);

    const handleClick = () => {
        setIsClicked(true);
        setTimeout(() => {
            onClick();
            // Reset state after animation duration or when modal closes (simulated here)
            setTimeout(() => setIsClicked(false), 500);
        }, 300); // Delay for color swap effect
    };

    const isWhite = variant === 'white';

    // Base styles
    const baseStyle = {
        padding: '15px 30px',
        borderRadius: '50px',
        fontWeight: 'bold',
        fontSize: '1.1rem',
        cursor: 'pointer',
        border: '1px solid #fff',
        transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        // Dynamic styles based on state
        background: isClicked ? (isWhite ? '#000' : '#fff') : (isWhite ? '#fff' : 'transparent'),
        color: isClicked ? (isWhite ? '#fff' : '#000') : (isWhite ? '#000' : '#fff'),
        transform: isClicked ? 'scale(0.95)' : 'scale(1)',
        boxShadow: isClicked ? '0 0 15px rgba(255,255,255,0.3)' : 'none'
    };

    return (
        <button onClick={handleClick} style={baseStyle}>
            {children}
        </button>
    );
};

// 2. Mock Admin Card (For Dashboard)
const AdminCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div style={{
        background: 'rgba(255,255,255,0.02)',
        borderRadius: '12px',
        padding: '1.2rem',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.8rem' }}>
            <div style={{ padding: '8px', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', color: color }}>
                <Icon size={18} />
            </div>
            <span style={{ fontSize: '0.7rem', color: color === '#FF5252' ? '#FF5252' : '#00E676', display: 'flex', alignItems: 'center', gap: '2px' }}>
                {color === '#FF5252' ? '-2%' : '+12%'} <ArrowUpRight size={12} />
            </span>
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{value}</div>
        <div style={{ fontSize: '0.8rem', color: '#888' }}>{title}</div>
        <div style={{ fontSize: '0.75rem', color: '#555', marginTop: 'auto', paddingTop: '8px' }}>{subtext}</div>
    </div>
);




const Home = () => {
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

    return (
        <div style={{
            background: '#050505',
            color: '#fff',
            scrollBehavior: 'smooth',
            overflowX: 'hidden'
        }}>
            <RequestDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
            <DownloadOptionsModal isOpen={isDownloadModalOpen} onClose={() => setIsDownloadModalOpen(false)} />
            {/* --- HERO SECTION --- */}
            <section style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'center',
                textAlign: 'center',
                paddingTop: '160px',
                paddingBottom: '80px',
                position: 'relative',
                overflow: 'hidden',
                background: '#000'
            }}>
                <div style={{
                    position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 215, 0, 0.05) 0%, transparent 70%)', filter: 'blur(60px)',
                    zIndex: 0, animation: 'float 6s ease-in-out infinite'
                }}></div>
                <div style={{
                    position: 'absolute', bottom: '20%', right: '10%', width: '400px', height: '400px', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 215, 0, 0.03) 0%, transparent 70%)', filter: 'blur(80px)',
                    zIndex: 0, animation: 'float 8s ease-in-out infinite reverse'
                }}></div>



                <div className="container animate-slide-up" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', fontWeight: '800', lineHeight: '1.1', marginBottom: '1rem', letterSpacing: '-2px' }}>
                        Manage Your Park <br />
                        <span style={{ background: 'linear-gradient(90deg, #fff 0%, #888 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Like a </span>
                        <span style={{ color: '#FFD700' }}>Pro</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#888', maxWidth: '600px', margin: '0 auto 2.5rem auto', lineHeight: '1.6' }}>
                        Experience the premium standard in park administration. Streamlined, efficient, and elegantly designed for modern needs.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center', marginBottom: '2.5rem' }}>
                        <Link to="/login" style={{ textDecoration: 'none' }}>
                            <button style={{
                                padding: '1rem 2.5rem', fontSize: '1.1rem', fontWeight: 'bold', color: '#000',
                                background: '#FFD700', borderRadius: '50px', border: 'none', cursor: 'pointer',
                                transition: 'all 0.3s ease', boxShadow: '0 0 20px rgba(255,215,0,0.2)',
                                display: 'inline-flex', alignItems: 'center', gap: '10px'
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.background = '#eab308'; e.currentTarget.style.boxShadow = '0 0 40px rgba(255,215,0,0.4)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = '#FFD700'; e.currentTarget.style.boxShadow = '0 0 20px rgba(255,215,0,0.2)'; }}>
                                Get Started <ArrowRight size={20} />
                            </button>
                        </Link>
                        <button
                            onClick={() => setIsDemoModalOpen(true)}
                            style={{
                                padding: '1rem 2.5rem', fontSize: '1.1rem', fontWeight: 'bold', color: '#fff',
                                background: 'transparent', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.3)',
                                cursor: 'pointer', transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}
                        >
                            See Demo
                        </button>
                    </div>

                    {/* Stats Strip */}
                    <div style={{
                        width: '100%',
                        padding: '24px 0',
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        position: 'relative',
                        zIndex: 1,
                        marginBottom: '40px'
                    }}>
                        <div className="container" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            maxWidth: '1200px',
                            margin: '0 auto',
                            padding: '0 20px'
                        }}>
                            {[
                                { value: '500+', label: 'Parking Facilities' },
                                { value: '1M+', label: 'Parkings Completed' },
                                { value: '99.9%', label: 'Uptime Guaranteed' },
                                { value: '4.8★', label: 'Average App Rating' }
                            ].map((stat, i, arr) => (
                                <React.Fragment key={i}>
                                    <div style={{ textAlign: 'center', flex: 1 }}>
                                        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#fff' }}>{stat.value}</div>
                                        <div style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>{stat.label}</div>
                                    </div>
                                    {i < arr.length - 1 && (
                                        <div style={{ height: '40px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
                <div style={{ position: 'absolute', bottom: '40px', color: '#FFD700', animation: 'bounce 2.5s infinite', cursor: 'pointer', transition: 'transform 0.3s ease' }} onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
                    <ChevronDown size={42} style={{ filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.3))' }} />
                </div>
            </section>

            {/* --- SCROLL 1: COMMAND CENTER (God Mode) --- */}
            <section style={{ padding: '100px 20px 180px 20px', position: 'relative', borderTop: '1px solid rgba(255,255,255,0.05)', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: '#fff' }}>
                            <span style={{ color: '#FFD700', display: 'inline-block' }}>God-Mode</span> for Your Parking Lot.
                        </h2>
                        <p style={{ color: '#888', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>Ditch the paper tickets. Monitor occupancy, revenue, and security in real-time from a single glass pane.</p>
                    </div>

                    {/* 3D Dashboard Mockup - REFINED */}
                    <div style={{
                        width: '100%',
                        maxWidth: '1000px',
                        height: '550px',
                        background: '#0a0a0a', // Darker background for contrast
                        borderRadius: '16px',
                        border: '1px solid #333',
                        boxShadow: '0 50px 100px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)',
                        transform: 'perspective(1200px) rotateX(15deg)', // Slightly more tilt
                        transformOrigin: 'center bottom',
                        position: 'relative',
                        overflow: 'hidden',
                        padding: '24px',
                        display: 'grid',
                        gridTemplateColumns: '220px 1fr',
                        gap: '24px',
                        opacity: 0.95
                    }}>
                        {/* Sidebar (Mock) */}
                        <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '15px', paddingRight: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontWeight: 'bold', paddingLeft: '10px', paddingBottom: '20px' }}>
                                <div style={{ width: '24px', height: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '6px' }}></div>
                                PARK MGR
                            </div>
                            {['Dashboard', 'Live Map', 'Revenue', 'Staff', 'Alerts', 'Settings'].map((item, i) => (
                                <div key={item} style={{
                                    padding: '10px 15px',
                                    borderRadius: '8px',
                                    background: i === 0 ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                                    color: i === 0 ? '#fff' : '#666',
                                    fontSize: '0.9rem',
                                    fontWeight: i === 0 ? '600' : '400',
                                    display: 'flex', alignItems: 'center', gap: '10px',
                                    border: i === 0 ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent'
                                }}>
                                    {i === 0 && <LayoutDashboard size={14} />}
                                    {item}
                                </div>
                            ))}
                        </div>

                        {/* Main Content Area (Synced with AdminDashboard) */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {/* Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Dashboard Overview</h3>
                                <div style={{ fontSize: '0.8rem', color: '#666' }}>Updated Live</div>
                            </div>

                            {/* Stats Row */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                                <AdminCard title="Occupancy" value="87%" subtext="435/500 Slots" icon={Car} color="#FFD700" />
                                <AdminCard title="Daily Revenue" value={formatCurrency(124500)} subtext={`v/s ${formatCurrency(110000)} yest.`} icon={IndianRupee} color="#00E676" />
                                <AdminCard title="Pending Alerts" value="3" subtext="Requires Attention" icon={AlertTriangle} color="#FF5252" />
                            </div>

                            {/* Bottom Row: Chart (Mock SVG) & Alerts */}
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '15px', flex: 1 }}>
                                {/* Chart Mock */}
                                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '10px' }}>Occupancy Trend</div>
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%', background: 'linear-gradient(0deg, rgba(33, 150, 243, 0.2) 0%, transparent 100%)' }}></div>
                                    <svg viewBox="0 0 100 50" style={{ width: '100%', height: '100%', position: 'absolute', bottom: '0', left: 0 }} preserveAspectRatio="none">
                                        <path d="M0,50 L0,30 C10,25 20,35 30,20 C40,10 50,40 60,30 C70,20 80,10 90,25 L100,20 L100,50 Z" fill="rgba(33, 150, 243, 0.1)" stroke="#2196f3" strokeWidth="0.5" />
                                    </svg>
                                </div>
                                {/* Alerts Mock */}
                                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', padding: '1.2rem' }}>
                                    <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '10px' }}>Recent Alerts</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        {[
                                            { t: 'Unauthorized Entry', c: '#ff4444' },
                                            { t: 'Gate 2 Malfunction', c: '#ffbb33' },
                                            { t: 'VIP Slot Booking', c: '#00C851' }
                                        ].map((a, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', paddingBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: a.c }}></div>
                                                <span style={{ color: '#ccc' }}>{a.t}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SCROLL 2: DRIVER EXPERIENCE (Phone Mockup) --- */}
            <section style={{ padding: '100px 20px', background: '#000', position: 'relative' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap-reverse', gap: '60px' }}>
                    
                    {/* Text Side */}
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', color: '#fff' }}>Zero Friction. <br /><span style={{ color: '#00E676' }}>Zero Tickets.</span></h2>
                        <p style={{ color: '#888', fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                            Your customers pre-book, drive in via FASTag, and leave without rolling down their window.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {[
                                'Pre-Booking: Reserve a spot before leaving home.',
                                'Find My Car: Never get lost in the basement again.',
                                'Digital Wallet: Auto-deduction via UPI or FASTag.',
                                'Live Session: Track your parking duration and cost in real time.'
                            ].map((feat, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(0, 230, 118, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00E676' }}><CheckCircleIcon /></div>
                                    <span style={{ fontSize: '1.1rem', color: '#ccc' }}>{feat}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Phone Mockup Side */}
                    <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
                        <div style={{
                            width: '300px',
                            height: '600px',
                            background: '#000',
                            borderRadius: '40px',
                            border: '8px solid #333',
                            position: 'relative',
                            boxShadow: '0 0 40px rgba(0, 230, 118, 0.08)',
                            overflow: 'hidden'
                        }}>
                            {/* Notch */}
                            <div style={{ position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '150px', height: '25px', background: '#333', borderBottomLeftRadius: '20px', borderBottomRightRadius: '20px', zIndex: 10 }}></div>

                            {/* Fake App UI */}
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '20px', paddingTop: '50px', background: 'linear-gradient(180deg, #111, #000)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                                    <div style={{ color: '#fff' }}>Hello, <b>Krish</b></div>
                                    <div style={{ width: '30px', height: '30px', background: '#333', borderRadius: '50%' }}></div>
                                </div>
                                <div style={{ background: 'linear-gradient(45deg, #00E676, #00C853)', padding: '20px', borderRadius: '20px', color: '#000', marginBottom: '20px' }}>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>ACTIVE SESSION</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '10px 0' }}>01:12:45</div>
                                    <div style={{ fontSize: '0.9rem' }}>Slot A-12 • Floor L1</div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                    {[
                                        { label: 'Find My Car', icon: '📍', color: 'rgba(68, 138, 255, 0.1)', iconColor: '#448aff' },
                                        { label: 'Wallet ₹450', icon: '💳', color: 'rgba(255, 215, 0, 0.1)', iconColor: '#FFD700' },
                                        { label: 'My Bookings', icon: '📅', color: 'rgba(255, 255, 255, 0.05)', iconColor: '#fff' },
                                        { label: 'Live Session', icon: '⚡', color: 'rgba(0, 230, 118, 0.1)', iconColor: '#00E676' }
                                    ].map((card, i) => (
                                        <div key={i} style={{
                                            height: '100px',
                                            background: 'rgba(255,255,255,0.03)',
                                            borderRadius: '16px',
                                            border: '1px solid rgba(255,255,255,0.05)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px'
                                        }}>
                                            <div style={{
                                                width: '32px', height: '32px', borderRadius: '8px',
                                                background: card.color, display: 'flex', alignItems: 'center',
                                                justifyContent: 'center', fontSize: '1rem'
                                            }}>
                                                {card.icon}
                                            </div>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888' }}>{card.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SCROLL 3: HARDWARE ECOSYSTEM --- */}
            <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#0a0a0a' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: '#fff' }}>We Speak <span style={{ color: '#FFD700' }}>Hardware.</span></h2>
                    <p style={{ color: '#888', marginBottom: '60px' }}>Compatible with 99% of existing barrier gates, sensors, and cameras.</p>

                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px', position: 'relative' }}>
                        {[
                            { icon: Eye, label: 'ANPR Cameras', desc: 'Auto license plate recognition' },
                            { icon: Wifi, label: 'IoT Sensors', desc: 'Real-time slot occupancy detection' },
                            { icon: Server, label: 'Cloud Server', desc: '99.9% uptime guaranteed' },
                            { icon: LayoutDashboard, label: 'Barrier Gates', desc: 'Seamless entry and exit control' }
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', maxWidth: '180px' }}>
                                <div style={{ position: 'relative', zIndex: 1, background: '#111', borderRadius: '50%', border: '2px solid #333', width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(0,0,0,0.5)', transition: 'all 0.3s ease' }}
                                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFD700'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.transform = 'scale(1)'; }}>
                                    <item.icon size={32} color={i === 2 ? '#00E676' : '#fff'} />
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff', display: 'block', marginBottom: '4px' }}>{item.label}</span>
                                    <p style={{ fontSize: '0.75rem', color: '#666', lineHeight: '1.4', margin: 0 }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- SCROLL 4: SERVICE HUB (Reusing Features) --- */}
            <section style={{ padding: '100px 20px', background: '#000' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', color: '#fff' }}>More Than Just Parking.</h2>
                        <p style={{ color: '#888', fontSize: '1.2rem' }}>Turn your lot into a service destination. Upsell amenities directly through the app.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                        <FeatureCard icon={Zap} title="EV Charging" description="Manage kWh rates and charger health. Users can start/stop charging from the app." />
                        <FeatureCard icon={MapPin} title="Wash & Detail" description="Queuing system for on-site car washes. Auto-notify users when ready." />
                        <FeatureCard icon={Key} title="Valet Service" description="Digital valet requests with zero wait time. Ticketless handover." />
                    </div>
                </div>
            </section>

            {/* --- SCROLL 5: TRUST & SECURITY --- */}
            <section style={{ padding: '100px 20px', textAlign: 'center', background: '#0a0a0a', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.03) 0%, transparent 70%)' }}></div>
                <div className="container" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <div style={{ marginBottom: '40px', display: 'inline-block', padding: '16px', background: 'rgba(34, 197, 94, 0.15)', borderRadius: '50%', width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 30px auto' }}>
                        <ShieldCheck size={48} color="#22c55e" />
                    </div>
                    <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '20px', color: '#fff' }}>Bank-Grade Security.</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        {[
                            { title: 'Data Privacy', desc: 'GDPR & DPDP Compliant. We wipe user data automatically.' },
                            { title: 'Fraud Detection', desc: 'AI detects revenue leakage and ticket swapping.' },
                            { title: '99.9% Uptime', desc: 'Reliable cloud infrastructure guaranteed.' }
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '0 20px', borderLeft: i === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.15)', textAlign: 'left' }}>
                                <h3 style={{ color: '#fff', marginBottom: '12px', fontSize: '1.2rem' }}>{item.title}</h3>
                                <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- SCROLL 6: FOOTER --- */}
            <footer style={{ padding: '100px 20px', borderTop: '2px solid rgba(255,255,255,0.05)', background: '#000', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '10px', color: '#fff' }}>Ready to Upgrade?</h2>
                <p style={{ color: '#888', fontSize: '1.2rem', marginBottom: '40px' }}>Join 500+ parking facilities already running on Park Manager</p>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '80px', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => setIsDemoModalOpen(true)}
                        style={{
                            padding: '16px 40px',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            background: '#FFD700',
                            color: '#000',
                            border: 'none',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#eab308'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = '#FFD700'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        Request Demo
                    </button>
                    <button
                        onClick={() => setIsDownloadModalOpen(true)}
                        style={{
                            padding: '16px 40px',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            background: 'transparent',
                            color: '#fff',
                            border: '1px solid #fff',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        Download App
                    </button>
                </div>
                
                {/* Horizontal Divider */}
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

            <style>{`
                 @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0px); } }
                 @keyframes bounce { 0%, 20%, 50%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-12px); } 60% { transform: translateY(-6px); } }
                 .glass-card { background: rgba(255,255,255,0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.05); }
             `}</style>
        </div>
    );
};

// Helper Icon for Check
const CheckCircleIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

export default Home;
