import React, { useState } from 'react';
import { Crown, Check, X, Shield, Zap, Sparkles, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ParkPass = () => {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annually'

    const handleUpgrade = (tierName) => {
        alert(`Upgraded to ${tierName} plan successfully!`);
        // In a real app, this would process payment and update the user context mapping
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '80px', animation: 'fadeIn 0.5s ease-out' }}>

            {/* Header section */}
            <header style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
                <div style={{ display: 'inline-flex', padding: '10px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                    <Crown size={32} color="#fbbf24" />
                </div>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '1rem', letterSpacing: '-1px' }}>
                    Upgrade Your Parking Experience.
                </h1>
                <p style={{ color: '#a0a0a0', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
                    Choose the perfect plan to streamline your visits. Unlock exclusive slots, priority valet, and hyper-fast automated exits.
                </p>

                {/* Billing Toggle */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    background: 'rgba(255,255,255,0.05)',
                    padding: '8px',
                    borderRadius: '50px',
                    width: 'fit-content',
                    margin: '0 auto',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <button
                        onClick={() => setBillingCycle('monthly')}
                        style={{
                            padding: '10px 24px',
                            borderRadius: '40px',
                            border: 'none',
                            background: billingCycle === 'monthly' ? '#fff' : 'transparent',
                            color: billingCycle === 'monthly' ? '#000' : '#888',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setBillingCycle('annually')}
                        style={{
                            padding: '10px 24px',
                            borderRadius: '40px',
                            border: 'none',
                            background: billingCycle === 'annually' ? '#fff' : 'transparent',
                            color: billingCycle === 'annually' ? '#000' : '#888',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        Annually
                        <span style={{
                            background: billingCycle === 'annually' ? '#000' : 'rgba(0, 230, 118, 0.1)',
                            color: billingCycle === 'annually' ? '#00E676' : '#00E676',
                            fontSize: '0.7rem',
                            padding: '2px 8px',
                            borderRadius: '10px',
                            border: billingCycle === 'annually' ? 'none' : '1px solid rgba(0, 230, 118, 0.3)'
                        }}>
                            Save 20%
                        </span>
                    </button>
                </div>
            </header>

            {/* 3-Tier Cards Container */}
            <div style={{
                display: 'flex',
                gap: '2rem',
                alignItems: 'flex-start',
                justifyContent: 'center',
                marginBottom: '5rem',
                flexWrap: 'wrap'
            }}>

                {/* Tier 1: Basic (Free) */}
                <div className="glass-card" style={{
                    flex: 1,
                    minWidth: '300px',
                    maxWidth: '350px',
                    padding: '2.5rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '2rem' // align lower
                }}>
                    <h3 style={{ color: '#888', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'normal' }}>Driver</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                        ₹0
                        <span style={{ fontSize: '1rem', color: '#666', fontWeight: 'normal' }}> / month</span>
                    </div>
                    <p style={{ color: '#888', marginBottom: '2rem', fontSize: '0.9rem', minHeight: '40px' }}>Default pay-as-you-go access for all standard users.</p>

                    <button
                        style={{
                            width: '100%',
                            padding: '14px',
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: '#888',
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            marginBottom: '2rem',
                            cursor: 'default'
                        }}
                    >
                        Current Plan
                    </button>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Pay-as-you-go rates</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Standard slot booking</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Standard exit queue</div>
                    </div>
                </div>

                {/* Tier 2: Gold (Value) */}
                <div className="glass-card" style={{
                    flex: 1,
                    minWidth: '300px',
                    maxWidth: '350px',
                    padding: '2.5rem',
                    background: 'radial-gradient(120% 120% at 50% 0%, rgba(251, 191, 36, 0.1) 0%, rgba(0,0,0,0) 100%)',
                    border: '1px solid rgba(251, 191, 36, 0.4)',
                    boxShadow: '0 0 30px rgba(251, 191, 36, 0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '2rem', // align lower
                    position: 'relative'
                }}>
                    <h3 style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prime (Gold)</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                        {billingCycle === 'monthly' ? '₹299' : '₹2,870'}
                        <span style={{ fontSize: '1rem', color: '#888', fontWeight: 'normal' }}> {billingCycle === 'monthly' ? '/ month' : '/ year'}</span>
                    </div>
                    <p style={{ color: '#a0a0a0', marginBottom: '2rem', fontSize: '0.9rem', minHeight: '40px' }}>Perfect for frequent shoppers and local office workers.</p>

                    <button
                        onClick={() => handleUpgrade('Gold Prime')}
                        style={{
                            width: '100%',
                            padding: '14px',
                            background: '#fbbf24',
                            border: 'none',
                            color: '#000',
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            marginBottom: '2rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 15px rgba(251, 191, 36, 0.3)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        Upgrade to Gold
                    </button>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span style={{ fontWeight: 'bold' }}>10% Flat Discount</span> on hourly rates</div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Zero Cancellation Fees</b> on pre-bookings</span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Priority Valet Queue</b> bypass standard line</span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>1 Free Quick-Wash</b> per month</span></div>
                    </div>
                </div>

                {/* Tier 3: Onyx (Luxury) */}
                <div className="glass-card" style={{
                    flex: 1,
                    minWidth: '300px',
                    maxWidth: '350px',
                    padding: '3rem 2.5rem',
                    background: '#050505',
                    border: '1px solid rgba(139, 92, 246, 0.6)', // Neon Purple border
                    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(139, 92, 246, 0.15)',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Glowing animated background accent */}
                    <div style={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0,
                        height: '100%',
                        background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
                        pointerEvents: 'none'
                    }}></div>

                    <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd', padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(139, 92, 246, 0.5)' }}>
                        MOST EXCLUSIVE
                    </div>

                    <h3 style={{ color: '#c4b5fd', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>Signature (Onyx) <Sparkles size={16} /></h3>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                        {billingCycle === 'monthly' ? '₹999' : '₹9,590'}
                        <span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}> {billingCycle === 'monthly' ? '/ month' : '/ year'}</span>
                    </div>
                    <p style={{ color: '#a0a0a0', marginBottom: '2.5rem', fontSize: '0.9rem', minHeight: '40px' }}>The ultimate VIP experience for premium EV owners and executives.</p>

                    <button
                        onClick={() => handleUpgrade('Onyx Signature')}
                        style={{
                            width: '100%',
                            padding: '16px',
                            background: 'linear-gradient(90deg, #8b5cf6 0%, #6d28d9 100%)',
                            border: 'none',
                            color: '#fff',
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            marginBottom: '2.5rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.6)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.4)';
                        }}
                    >
                        Unlock Signature
                    </button>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Shield size={16} color="#c4b5fd" /></div>
                            <span><b>Unlock VIP Slots</b> - Exclusive access to premium bays near elevators.</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Zap size={16} color="#c4b5fd" /></div>
                            <span><b>Free 1st Hour</b> - Every single visit starts on us.</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Crown size={16} color="#c4b5fd" /></div>
                            <span><b>Instant ANPR Gate Open</b> - Zero millisecond latency prioritizing your plates.</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Navigation size={16} color="#c4b5fd" /></div>
                            <span><b>20% Off EV Charging</b> & Priority Hub Access.</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Comparison Matrix Table */}
            <div style={{ maxWidth: '900px', margin: '0 auto', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                <h3 style={{ padding: '2rem', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>Compare Features</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(0,0,0,0.3)' }}>
                            <th style={{ padding: '20px', color: '#888', fontWeight: 'normal', width: '40%' }}>Core Benefit</th>
                            <th style={{ padding: '20px', color: '#fff', textAlign: 'center' }}>Basic</th>
                            <th style={{ padding: '20px', color: '#fbbf24', textAlign: 'center' }}>Gold</th>
                            <th style={{ padding: '20px', color: '#c4b5fd', textAlign: 'center' }}>Onyx</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { name: 'Base Hourly Rate', basic: 'Standard', gold: '10% Off', onyx: 'Free 1st Hr + 10% Off' },
                            { name: 'Book Standard Slots', basic: true, gold: true, onyx: true },
                            { name: 'Book VIP / Premium Slots', basic: false, gold: false, onyx: true },
                            { name: 'Cancellation Fees', basic: 'Standard', gold: 'Free Cancel', onyx: 'Free Cancel' },
                            { name: 'Valet Service Allocation', basic: 'Standard Queue', gold: 'Priority Queue', onyx: 'Instant / Priority' },
                            { name: 'Gate Exit Clearance', basic: 'Standard Flow', gold: 'Priority Flow', onyx: '0ms Latency (Priority)' },
                            { name: 'EV Charging Discount', basic: false, gold: false, onyx: '20% Off Rate' },
                            { name: 'Free Auto-Wash', basic: false, gold: '1 / Month', onyx: 'Unlimited / Stay' },
                        ].map((row, idx) => (
                            <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s', cursor: 'default' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                                <td style={{ padding: '16px 20px', color: '#ccc', fontSize: '0.95rem' }}>{row.name}</td>

                                {/* Basic Col */}
                                <td style={{ padding: '16px 20px', textAlign: 'center', color: '#888', fontSize: '0.95rem' }}>
                                    {typeof row.basic === 'boolean' ? (row.basic ? <Check size={18} color="#666" style={{ margin: '0 auto' }} /> : <X size={18} color="#444" style={{ margin: '0 auto' }} />) : row.basic}
                                </td>

                                {/* Gold Col */}
                                <td style={{ padding: '16px 20px', textAlign: 'center', color: '#fbbf24', fontSize: '0.95rem', fontWeight: typeof row.gold === 'string' ? 'bold' : 'normal' }}>
                                    {typeof row.gold === 'boolean' ? (row.gold ? <Check size={18} color="#fbbf24" style={{ margin: '0 auto' }} /> : <X size={18} color="#666" style={{ margin: '0 auto' }} />) : row.gold}
                                </td>

                                {/* Onyx Col */}
                                <td style={{ padding: '16px 20px', textAlign: 'center', color: '#c4b5fd', fontSize: '0.95rem', fontWeight: typeof row.onyx === 'string' ? 'bold' : 'normal' }}>
                                    {typeof row.onyx === 'boolean' ? (row.onyx ? <Check size={18} color="#c4b5fd" style={{ margin: '0 auto' }} /> : <X size={18} color="#666" style={{ margin: '0 auto' }} />) : row.onyx}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default ParkPass;
