import React, { useState } from 'react';
import { Crown, Check, X, Shield, Zap, Sparkles, Navigation, Clock, ChevronDown, Plus, Minus, MessageCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { tierChange } from '../../../Routes/user';

const ParkPass = () => {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [openFaq, setOpenFaq] = useState(null);

    const handleUpgrade = (tierName) => {
        tierChange(tierName)
        // In a real app, this would process payment and update the user context mapping
    };

    const faqs = [
        {
            q: "Can I cancel anytime?",
            a: "Yes, you can cancel your subscription at any time. Your benefits will continue until the end of the current billing period."
        },
        {
            q: "Does Gold work at all facilities?",
            a: "Absolutely! The Gold plan benefits apply across our entire network of parking facilities nationwide."
        },
        {
            q: "What happens to my bookings if I downgrade?",
            a: "Existing bookings remain unaffected. Any new bookings made after the downgrade will follow your new plan's rules and rates."
        }
    ];

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '100px', overflowX: 'hidden' }}>
            <style>
                {`
                @keyframes floatCard {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
                @keyframes pulseGlowGold {
                    0% { box-shadow: 0 0 20px rgba(251, 191, 36, 0.1); border-color: rgba(251, 191, 36, 0.3); }
                    50% { box-shadow: 0 0 40px rgba(251, 191, 36, 0.3); border-color: rgba(251, 191, 36, 0.7); }
                    100% { box-shadow: 0 0 20px rgba(251, 191, 36, 0.1); border-color: rgba(251, 191, 36, 0.3); }
                }
                @keyframes pulseGlowPurple {
                    0% { box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(139, 92, 246, 0.2); border-color: rgba(139, 92, 246, 0.4); }
                    50% { box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 60px rgba(139, 92, 246, 0.5); border-color: rgba(139, 92, 246, 0.9); }
                    100% { box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(139, 92, 246, 0.2); border-color: rgba(139, 92, 246, 0.4); }
                }
                @keyframes slideUpFade {
                    0% { opacity: 0; transform: translateY(40px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .stagger-1 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards; opacity: 0; }
                .stagger-2 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards; opacity: 0; }
                .stagger-3 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards; opacity: 0; }
                .stagger-4 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards; opacity: 0; }
                .stagger-5 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards; opacity: 0; }
                .stagger-table { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.7s forwards; opacity: 0; }
                `}
            </style>

            {/* Header section */}
            <header style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
                <div className="stagger-1" style={{ display: 'inline-flex', padding: '12px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid rgba(251, 191, 36, 0.3)', animation: 'slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards, floatCard 4s ease-in-out infinite' }}>
                    <Crown size={36} color="#fbbf24" style={{ filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.5))' }} />
                </div>
                <h1 className="stagger-2" style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem', letterSpacing: '-1.5px', color: '#fff' }}>
                    Upgrade Your Parking Experience.
                </h1>
                <p className="stagger-3" style={{ color: '#a0a0a0', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', lineHeight: '1.6' }}>
                    Choose your plan. Unlock exclusive slots, priority valet, and faster exits.
                </p>

                {/* Billing Toggle */}
                <div className="stagger-4" style={{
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
                            background: billingCycle === 'monthly' ? '#fbbf24' : 'transparent',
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
                            background: billingCycle === 'annually' ? '#fbbf24' : 'transparent',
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
                            background: billingCycle === 'annually' ? '#000' : '#fbbf24',
                            color: billingCycle === 'annually' ? '#fbbf24' : '#000',
                            fontSize: '0.7rem',
                            padding: '2px 8px',
                            borderRadius: '10px',
                            fontWeight: 'bold'
                        }}>
                            Save 20%
                        </span>
                    </button>
                </div>
            </header>

            {/* 3-Tier Cards Container */}
            <div style={{
                display: 'flex',
                gap: '2.5rem',
                alignItems: 'stretch',
                justifyContent: 'center',
                marginBottom: '6rem',
                flexWrap: 'wrap'
            }}>

                {/* Tier 1: Basic */}
                <div className="glass-card stagger-3" style={{
                    flex: 1,
                    minWidth: '300px',
                    maxWidth: '350px',
                    padding: '3rem 2.5rem',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '24px',
                    transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    position: 'relative'
                }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                    <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                        YOUR PLAN
                    </div>
                    <h3 style={{ color: '#888', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'normal' }}>Basic</h3>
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
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Scan QR at Gate</div>
                    </div>
                </div>

                {/* Tier 2: Gold */}
                <div className="stagger-4" style={{
                    flex: 1,
                    minWidth: '300px',
                    maxWidth: '350px',
                    padding: '3rem 2.5rem',
                    background: 'radial-gradient(120% 120% at 50% 0%, rgba(251, 191, 36, 0.15) 0%, rgba(10,10,10,1) 100%)',
                    borderRadius: '24px',
                    border: '1px solid rgba(251, 191, 36, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    backdropFilter: 'blur(20px)',
                    animation: 'slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards, pulseGlowGold 4s infinite alternate',
                    transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                >
                    <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: '#fbbf24', color: '#000', padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(251, 191, 36, 0.3)' }}>
                        MOST POPULAR
                    </div>
                    <h3 style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Gold</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                        {billingCycle === 'monthly' ? '₹299' : '₹2,870'}
                        <span style={{ fontSize: '1rem', color: '#888', fontWeight: 'normal' }}> {billingCycle === 'monthly' ? '/ month' : '/ year'}</span>
                    </div>
                    <p style={{ color: '#a0a0a0', marginBottom: '2rem', fontSize: '0.9rem', minHeight: '40px' }}>Perfect for frequent shoppers and local office workers.</p>

                    <button
                        onClick={() => handleUpgrade('Gold')}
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
                    >
                        Upgrade to Gold
                    </button>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span style={{ fontWeight: 'bold' }}>10% Flat Discount</span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Zero Cancellation Fees</b></span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Priority Valet Queue</b></span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>1 Free Quick-Wash</b></span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Priority customer support</b></span></div>
                    </div>
                </div>

                {/* Tier 3: Onyx */}
                <div className="stagger-5" style={{
                    flex: 1,
                    minWidth: '320px',
                    maxWidth: '380px',
                    padding: '3rem 2.5rem',
                    background: 'linear-gradient(180deg, #111 0%, #000 100%)',
                    borderRadius: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    animation: 'slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards, pulseGlowPurple 4s infinite alternate',
                    transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-20px) scale(1.03)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                >
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.15) 0%, transparent 50%)', pointerEvents: 'none' }}></div>
                    <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd', padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(139, 92, 246, 0.5)' }}>
                        MOST EXCLUSIVE
                    </div>

                    <h3 style={{ color: '#c4b5fd', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>Onyx <Sparkles size={16} /></h3>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>
                        {billingCycle === 'monthly' ? '₹999' : '₹9,590'}
                        <span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}> {billingCycle === 'monthly' ? '/ month' : '/ year'}</span>
                    </div>
                    <p style={{ color: '#a0a0a0', marginBottom: '2.5rem', fontSize: '0.9rem', minHeight: '40px' }}>The ultimate VIP experience for premium EV owners and executives.</p>

                    <button
                        onClick={() => handleUpgrade('Onyx')}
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
                    >
                        Unlock Onyx
                    </button>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Crown size={16} color="#c4b5fd" /></div>
                            <span><b>Unlock VIP Slots</b></span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Clock size={16} color="#c4b5fd" /></div>
                            <span><b>Free 1st Hour</b></span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Zap size={16} color="#c4b5fd" /></div>
                            <span><b>Instant ANPR Gate Open</b></span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#fff', fontSize: '0.95rem' }}>
                            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '4px', borderRadius: '50%' }}><Navigation size={16} color="#c4b5fd" /></div>
                            <span><b>20% Off EV Charging</b></span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Comparison Matrix Table */}
            <div className="stagger-table" style={{ maxWidth: '950px', margin: '0 auto 6rem auto', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.15)', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
                <h3 style={{ padding: '2.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontSize: '1.8rem', fontWeight: 'bold', background: 'rgba(255,255,255,0.01)' }}>Feature Breakdown</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(0,0,0,0.3)' }}>
                            <th style={{ padding: '20px', color: '#888', fontWeight: 'normal', width: '40%' }}>Core Benefit</th>
                            <th style={{ padding: '20px', color: '#ccc', textAlign: 'center' }}>Basic</th>
                            <th style={{ padding: '20px', color: '#fbbf24', textAlign: 'center' }}>Gold</th>
                            <th style={{ padding: '20px', color: '#c4b5fd', textAlign: 'center' }}>Onyx</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { name: 'Base Hourly Rate', basic: 'Standard', gold: '10% Off', onyx: 'Free 1st Hr + 10% Off' },
                            { name: 'Scan QR at Gate', basic: true, gold: true, onyx: true },
                            { name: 'Book Standard Slots', basic: true, gold: true, onyx: true },
                            { name: 'Book VIP / Premium Slots', basic: false, gold: false, onyx: true },
                            { name: 'Cancellation Fees', basic: 'Standard', gold: 'Free Cancel', onyx: 'Free Cancel' },
                            { name: 'Valet Service Allocation', basic: 'Standard Queue', gold: 'Priority Queue', onyx: 'Instant / Priority' },
                            { name: 'EV Charging Discount', basic: false, gold: false, onyx: '20% Off Rate' },
                            { name: 'Free Auto-Wash', basic: false, gold: '1 / Month', onyx: 'Unlimited / Stay' },
                            { name: 'Priority Support', basic: false, gold: true, onyx: true },
                        ].map((row, idx) => {
                            const baseBg = idx % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent';
                            return (
                                <tr key={idx} style={{ 
                                    borderBottom: '1px solid rgba(255,255,255,0.03)', 
                                    background: baseBg,
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                                    cursor: 'default',
                                    position: 'relative',
                                    zIndex: 1
                                }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                                        e.currentTarget.style.transform = 'scale(1.02)';
                                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.4)';
                                        e.currentTarget.style.zIndex = '5';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = baseBg;
                                        e.currentTarget.style.transform = 'scale(1)';
                                        e.currentTarget.style.boxShadow = 'none';
                                        e.currentTarget.style.zIndex = '1';
                                    }}
                                >
                                    <td style={{ padding: '20px', color: '#ccc', fontSize: '1rem', fontWeight: '500' }}>{row.name}</td>
                                    <td style={{ padding: '16px 20px', textAlign: 'center', color: '#888' }}>
                                        {typeof row.basic === 'boolean' ? (row.basic ? <Check size={18} color="#666" style={{ margin: '0 auto' }} /> : <XCircle size={18} color="rgba(255,255,255,0.1)" style={{ margin: '0 auto' }} />) : row.basic}
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'center', color: '#fbbf24' }}>
                                        {typeof row.gold === 'boolean' ? (row.gold ? <Check size={18} color="#fbbf24" style={{ margin: '0 auto' }} /> : <XCircle size={18} color="rgba(255,255,255,0.1)" style={{ margin: '0 auto' }} />) : row.gold}
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'center', color: '#c4b5fd' }}>
                                        {typeof row.onyx === 'boolean' ? (row.onyx ? <Check size={18} color="#c4b5fd" style={{ margin: '0 auto' }} /> : <XCircle size={18} color="rgba(255,255,255,0.1)" style={{ margin: '0 auto' }} />) : row.onyx}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* FAQ Section */}
            <div className="stagger-table" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h3 style={{ textAlign: 'center', color: '#fff', fontSize: '2rem', marginBottom: '2.5rem' }}>Frequently Asked Questions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {faqs.map((faq, i) => (
                        <div key={i} style={{ 
                            background: 'rgba(255,255,255,0.03)', 
                            borderRadius: '16px', 
                            border: '1px solid rgba(255,255,255,0.08)',
                            overflow: 'hidden'
                        }}>
                            <button 
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                style={{ 
                                    width: '100%', padding: '20px', display: 'flex', justifyContent: 'space-between', 
                                    alignItems: 'center', color: '#fff', background: 'transparent', border: 'none', 
                                    cursor: 'pointer', textAlign: 'left', fontWeight: 'bold', fontSize: '1rem'
                                }}
                            >
                                {faq.q}
                                <ChevronDown size={20} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'all 0.3s' }} />
                            </button>
                            {openFaq === i && (
                                <div style={{ padding: '0 20px 20px 20px', color: '#aaa', fontSize: '0.9rem', lineHeight: '1.6' }}>
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ParkPass;
