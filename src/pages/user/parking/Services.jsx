import React, { useState, useEffect } from 'react';
import {
    Car,
    CloudRain,
    Zap,
    Wrench,
    Clock,
    MapPin,
    Smartphone,
    Star,
    Navigation,
    ShieldCheck,
    Sparkles,
    Gauge,
    Droplet,
    Thermometer,
    CheckCircle2,
    Plus,
    Flame,
    Activity,
    UserCheck,
    XCircle,
    Crown
} from 'lucide-react';
import { useVehicles } from '../../../context/USER/VehiclesContext';
import { useBookings } from '../../../context/USER/BookingsContext';
import { useUser } from '../../../context/USER/UserContext';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useNavigate } from 'react-router-dom';

const Services = () => {
    const navigate = useNavigate();
    const { primaryVehicle } = useVehicles();
    const { activeSession, addServiceToSession } = useBookings();
    const { subscription } = useUser();
    const [selectedWash, setSelectedWash] = useState('Basic');
    const [evLimit, setEvLimit] = useState(80);
    const [valetStep, setValetStep] = useState('idle'); // idle, requested, arrived, parked
    const [valetETA, setValetETA] = useState(5);
    const [bookingConfirmation, setBookingConfirmation] = useState(null); // { name, price, type }

    // Simulated Valet Progress Loop
    useEffect(() => {
        let timer;
        if (valetStep === 'requested' && valetETA > 0) {
            timer = setInterval(() => {
                setValetETA(prev => prev - 1);
            }, 1000);
        } else if (valetStep === 'requested' && valetETA === 0) {
            setValetStep('arrived');
        }
        return () => clearInterval(timer);
    }, [valetStep, valetETA]);

    const washOptions = [
        { id: 'Basic', name: 'Exterior basic', price: 149, time: '15m', icon: <Droplet size={20} /> },
        { id: 'Premium', name: 'Hybrid detailing', price: 499, time: '45m', icon: <Sparkles size={20} /> },
        { id: 'detailing', name: 'Deep restoration', price: 999, time: '90m', icon: <Thermometer size={20} /> },
    ];

    const valetDriver = {
        name: 'Arjun K.',
        rating: 4.9,
        trips: 1240,
        photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjun'
    };

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '100px', maxWidth: '1400px', margin: '0 auto' }}>
            {/* HERO / STATUS HEADER */}
            <header style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--text-primary)', letterSpacing: '-1px' }}>
                    Park <span style={{ color: '#00E676' }}>Services</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Premium care for your {primaryVehicle ? primaryVehicle.model : 'vehicle'} while you park.
                </p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
                
                {/* 1. VALET PARKING SECTION */}
                <section className="glass-card" style={{ 
                    padding: '30px', 
                    borderRadius: '24px', 
                    border: '1px solid var(--glass-border)',
                    background: 'linear-gradient(135deg, rgba(255,145,0,0.05) 0%, rgba(10,10,10,0.6) 100%)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00E676', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>
                                <Navigation size={16} /> <Star size={12} fill="#00E676" /> PRECISION VALET
                            </div>
                            <h2 style={{ fontSize: '1.8rem', color: '#fff', margin: 0 }}>Request Pick-up</h2>
                            <div style={{ marginTop: '5px', display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#00E676', fontSize: '0.75rem', background: 'rgba(0,230,118,0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                                <Activity size={10} /> Available Now
                            </div>
                        </div>
                        <div style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', color: '#fff', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.1)' }}>₹99</div>
                    </div>

                    {valetStep === 'idle' && (
                        <div>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '25px', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                Hand over your keys at the entry and we'll handle the rest. Track your car in real-time.
                            </p>
                            <button 
                                onClick={() => { 
                                    const name = 'Valet Pick-up';
                                    const price = 99;
                                    const duration = 5;
                                    addServiceToSession(name, price, duration);
                                    setValetStep('requested'); 
                                    setBookingConfirmation({ name, price, type: 'valet', duration }); 
                                }}
                                style={{ width: '100%', padding: '18px', background: '#00E676', color: '#000', border: 'none', borderRadius: '16px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'all 0.3s' }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <Smartphone size={22} /> Request Valet Driver
                            </button>
                        </div>
                    )}

                    {valetStep === 'requested' && (
                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                           <div style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 20px', border: '3px solid #FF9100', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }}></div>
                           <h3 style={{ color: '#fff', marginBottom: '5px' }}>Finding Driver...</h3>
                           <p style={{ color: '#FF9100', fontWeight: 'bold' }}>ETA: {valetETA} seconds</p>
                        </div>
                    )}

                    {valetStep === 'arrived' && (
                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '20px', border: '1px solid rgba(255,145,0,0.3)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <img src={valetDriver.photo} alt="Driver" style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#222' }} />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ color: '#fff', margin: 0 }}>{valetDriver.name}</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                                        <span style={{ color: '#FFD700', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}><Star size={14} fill="#FFD700" /> {valetDriver.rating}</span>
                                        <span style={{ color: '#888', fontSize: '0.85rem' }}>• {valetDriver.trips} Trips</span>
                                    </div>
                                </div>
                                <button style={{ padding: '10px', background: '#FF9100', color: '#000', border: 'none', borderRadius: '12px', fontWeight: 'bold' }}>Call</button>
                            </div>
                            <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '12px', color: '#00E676', textAlign: 'center', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                DRIVER ARRIVED AT ENTRY POINT
                            </div>
                        </div>
                    )}
                </section>

                {/* 2. CAR WASH SECTION */}
                <section className="glass-card" style={{ 
                    padding: '30px', 
                    borderRadius: '24px', 
                    border: '1px solid var(--glass-border)',
                    background: 'linear-gradient(135deg, rgba(0,229,118,0.05) 0%, rgba(10,10,10,0.6) 100%)',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00E676', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>
                                <CloudRain size={16} /> AUTOMATED WASH HUB
                            </div>
                            <h2 style={{ fontSize: '1.8rem', color: '#fff', margin: 0 }}>Spa Treatment</h2>
                        </div>
                        <div style={{ padding: '4px 10px', background: 'rgba(255,193,7,0.1)', color: '#FFC107', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            ~20m Wait
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
                        {washOptions.map(opt => (
                            <div 
                                key={opt.id}
                                onClick={() => setSelectedWash(opt.id)}
                                style={{
                                    padding: '16px',
                                    borderRadius: '16px',
                                    background: selectedWash === opt.id ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255,255,255,0.03)',
                                    border: selectedWash === opt.id ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.05)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: selectedWash === opt.id ? '#00E676' : '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', color: selectedWash === opt.id ? '#000' : '#888' }}>
                                    {opt.icon}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ color: '#fff', margin: 0, fontSize: '1rem' }}>{opt.name}</h4>
                                    <span style={{ color: '#888', fontSize: '0.8rem' }}><Clock size={10} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {opt.time}</span>
                                </div>
                                <div style={{ color: '#fff', fontWeight: 'bold' }}>₹{opt.price}</div>
                            </div>
                        ))}
                    </div>

                    <button 
                        onClick={() => {
                            const opt = washOptions.find(o => o.id === selectedWash);
                            const duration = parseInt(opt.time.replace('m', ''));
                            addServiceToSession(opt.name, opt.price, duration);
                            setBookingConfirmation({ 
                                name: opt.name, 
                                price: opt.price,
                                type: 'wash',
                                duration
                            });
                        }}
                        style={{ width: '100%', padding: '16px', background: 'rgba(0,230,118,0.15)', color: '#00E676', border: '1px solid #00E676', borderRadius: '16px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}
                    >
                        Confirm {washOptions.find(o => o.id === selectedWash).name} — ₹{washOptions.find(o => o.id === selectedWash).price}
                    </button>
                </section>

                {/* 3. EV CHARGING SECTION */}
                <section className="glass-card" style={{ 
                    padding: '30px', 
                    borderRadius: '24px', 
                    border: '1px solid var(--glass-border)',
                    background: 'linear-gradient(135deg, rgba(41,121,255,0.05) 0%, rgba(10,10,10,0.6) 100%)',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00E676', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>
                                <Zap size={16} /> HYPER-CHARGING
                            </div>
                            <h2 style={{ fontSize: '1.8rem', color: '#fff', margin: 0 }}>Charge Level</h2>
                        </div>
                        <div style={{ fontSize: '2rem', fontWeight: '900', color: '#00E676', textShadow: '0 0 20px rgba(0,230,118,0.3)' }}>{evLimit}%</div>
                    </div>

                    <div style={{ position: 'relative', height: '60px', borderRadius: '30px', background: '#111', padding: '10px', display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
                        <input 
                            type="range" 
                            min="20" 
                            max="100" 
                            step="5"
                            value={evLimit}
                            onChange={(e) => setEvLimit(parseInt(e.target.value))}
                            style={{ 
                                width: '100%', 
                                accentColor: '#00E676',
                                height: '8px',
                                outline: 'none'
                             }} 
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <span style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>Est. Cost</span>
                            <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold', marginTop: '4px' }}>₹{(evLimit * 1.5).toFixed(0)}</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <span style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>Time Left</span>
                            <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold', marginTop: '4px' }}>42m</div>
                        </div>
                    </div>

                    <button 
                        onClick={() => {
                            const name = 'Hyper-Charge Session';
                            const price = parseInt((evLimit * 1.5).toFixed(0));
                            const duration = 30; // 30m default for EV
                            addServiceToSession(name, price, duration);
                            setBookingConfirmation({ name, price, type: 'ev', duration });
                        }}
                        style={{ width: '100%', padding: '14px', background: 'rgba(0,230,118,0.1)', color: '#00E676', border: '1px solid rgba(0,230,118,0.3)', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                        Start Charging Session
                    </button>
                </section>

                {/* 4. MAINTENANCE ADD-ONS */}
                <section className="glass-card" style={{ 
                    padding: '30px', 
                    borderRadius: '24px', 
                    border: '1px solid var(--glass-border)',
                    background: 'rgba(255,255,255,0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>
                        <Wrench size={16} /> Quick Checks
                    </div>
                    <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '20px' }}>Maintenance Add-ons</h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {[
                            { name: 'Tyre Pressure Check', price: 'FREE', icon: <Gauge size={18} />, color: '#FFD700' },
                            { name: 'Fluid Levels Refill', price: '₹299', icon: <Droplet size={18} />, color: '#00E676' },
                            { name: 'Full Safety Scan', price: '₹499', icon: <ShieldCheck size={18} />, color: '#2979FF' }
                        ].map((item, id) => {
                            const isIncluded = (subscription?.tier === 'Onyx' && item.name !== 'Full Safety Scan');
                            return (
                                <div 
                                    key={id} 
                                    onClick={() => {
                                        const price = isIncluded || item.price === 'FREE' ? 0 : parseInt(item.price.replace('₹', ''));
                                        const duration = 15; // 15m default for maintanence
                                        addServiceToSession(item.name, price, duration);
                                        setBookingConfirmation({ name: item.name, price, type: 'maintenance', duration });
                                    }}
                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)', cursor: 'pointer', transition: '0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ color: item.color }}>{item.icon}</div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ color: '#ddd', fontWeight: '500' }}>{item.name}</span>
                                            {isIncluded && (
                                                <span style={{ fontSize: '0.6rem', color: '#c4b5fd', display: 'flex', alignItems: 'center', gap: '3px' }}>
                                                    <Crown size={10} /> Included with Onyx
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <span style={{ color: (item.price === 'FREE' || isIncluded) ? '#00E676' : '#fff', fontWeight: 'bold' }}>{isIncluded ? 'FREE' : item.price}</span>
                                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                            <Plus size={16} />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

            </div>

            {/* CONFIRMATION BOTTOM SHEET MODAL */}
            {bookingConfirmation && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', padding: '20px', overflowY: 'auto' }}>
                    <div style={{ 
                        width: '100%', 
                        maxWidth: '500px', 
                        maxHeight: 'calc(100vh - 40px)',
                        background: '#0a0a0a', 
                        border: '1px solid var(--glass-border)',
                        borderTop: '4px solid #00E676', 
                        borderRadius: '32px', 
                        padding: '40px 30px', 
                        animation: 'modalFadeIn 0.3s ease-out',
                        position: 'relative',
                        overflowY: 'auto',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    }}>
                        <button 
                            onClick={() => setBookingConfirmation(null)}
                            style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', color: '#888', cursor: 'pointer', zIndex: 10 }}
                        >
                            ✕
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                            <div className="checkmark-anim" style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 230, 118, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#00E676' }}>
                                <CheckCircle2 size={48} />
                            </div>
                            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>
                                {activeSession?.services?.length > 1 ? 'Added to Queue!' : 'Service Confirmed!'}
                            </h2>
                            <p style={{ color: '#888', marginTop: '8px', fontSize: '1rem' }}>
                                {activeSession?.services?.length > 1 
                                    ? `Starts after ${activeSession.services[activeSession.services.length-2].name}`
                                    : 'Your request has been beamed to the facility.'}
                            </p>
                        </div>

                        <div className="glass-card" style={{ padding: '20px', borderRadius: '20px', marginBottom: '30px', background: 'rgba(255,255,255,0.02)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '15px' }}>
                                <span style={{ color: '#888' }}>Service Name</span>
                                <span style={{ color: '#fff', fontWeight: 'bold' }}>{bookingConfirmation.name}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '15px' }}>
                                <span style={{ color: '#888' }}>Vehicle</span>
                                <span style={{ color: '#fff', fontWeight: 'bold' }}>{primaryVehicle?.model} • {primaryVehicle?.plate}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#888' }}>{activeSession?.services?.length > 1 ? 'Queue Position' : 'Starts In'}</span>
                                <span style={{ color: '#00E676', fontWeight: 'bold' }}>
                                    {activeSession?.services?.length > 1 ? `#${activeSession.services.length}` : '~10 Minutes'}
                                </span>
                            </div>
                        </div>

                        {/* STATUS TRACKER */}
                        <div style={{ marginBottom: '40px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '0 10px' }}>
                                <div style={{ position: 'absolute', top: '12px', left: '20px', right: '20px', height: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 1 }}>
                                    <div style={{ width: '25%', height: '100%', background: '#00E676' }}></div>
                                </div>
                                {['Confirmed', 'Assigned', 'In Progress', 'Done'].map((step, i) => {
                                    const isQueued = activeSession?.services?.length > 1 && i >= 1;
                                    return (
                                        <div key={i} style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ 
                                                width: '24px', 
                                                height: '24px', 
                                                borderRadius: '50%', 
                                                background: i === 0 ? '#00E676' : isQueued ? '#555' : '#222', 
                                                border: `2px solid ${i === 0 ? '#00E676' : isQueued ? '#555' : '#444'}`, 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'center' 
                                            }}>
                                                {i === 0 && <CheckCircle2 size={12} color="#000" />}
                                                {i === 1 && !isQueued && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#000' }}></div>}
                                            </div>
                                            <span style={{ fontSize: '0.65rem', color: i === 0 ? '#fff' : '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                                {i === 1 && isQueued ? 'Queued' : step}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <button 
                                onClick={() => navigate('/user/live')}
                                style={{ width: '100%', padding: '18px', background: '#00E676', color: '#000', borderRadius: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', border: 'none' }}>
                                <Activity size={20} /> TRACK LIVE IN SESSION
                            </button>
                            <button 
                                onClick={() => setBookingConfirmation(null)}
                                style={{ background: 'transparent', border: 'none', color: '#ff5252', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', opacity: 0.7 }}>
                                Cancel Service
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes modalFadeIn { from { opacity: 0; transform: scale(0.9) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
                .checkmark-anim { animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
                @keyframes scaleIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
            `}</style>
        </div>
    );
};

export default Services;
