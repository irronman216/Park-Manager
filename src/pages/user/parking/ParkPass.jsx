import React, { useState } from 'react';
import { Crown, Check, X, Shield, Zap, Sparkles, Navigation, Clock, ChevronDown, Plus, Minus, MessageCircle, XCircle, Calendar, Wallet, CheckCircle2, Banknote, Smartphone, CheckCircle, Loader2, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../../context/USER/UserContext';
import { formatCurrency } from '../../../utils/formatCurrency';

const ParkPass = () => {
    const navigate = useNavigate();
    const { user, subscription, purchaseParkPass, cancelSubscription, toggleAutoRenew, immediateDowngrade, wallet } = useUser();
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [openFaq, setOpenFaq] = useState(null);
    const [showManageDropdown, setShowManageDropdown] = useState(false);
    
    // Payment & Success States
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [pendingTier, setPendingTier] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('Wallet');
    const [upiId, setUpiId] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successType, setSuccessType] = useState('activation'); // activation, downgrade

    const handleUpgrade = (tierName) => {
        // If they are on Onyx and click Gold, that's a switch/downgrade
        if (subscription?.tier === 'Onyx' && tierName === 'Gold') {
            if (window.confirm("Switch to Gold? Benefits will change after payment.")) {
                setPendingTier(tierName);
                setShowPaymentModal(true);
            }
            return;
        }
        setPendingTier(tierName);
        setShowPaymentModal(true);
    };

    const confirmPayment = async () => {
        setIsProcessing(true);
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const success = await purchaseParkPass(pendingTier, billingCycle);
        
        setIsProcessing(false);
        if (success) {
            setShowPaymentModal(false);
            setSuccessType('activation');
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }
    };

    const handleImmediateDowngrade = async () => {
        if (window.confirm("Switching to Basic will immediately remove your Gold/Onyx benefits. Proceed?")) {
            const success = await immediateDowngrade();
            if (success) {
                setShowManageDropdown(false);
                setSuccessType('downgrade');
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 2000);
            }
        }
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

    // Calculate days remaining
    const getDaysRemaining = () => {
        if (!subscription?.expiry) return 0;
        const expiry = new Date(subscription.expiry);
        const today = new Date();
        const diff = expiry - today;
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    };
    const daysLeft = getDaysRemaining();
    const progressPercent = Math.min(100, Math.max(0, (daysLeft / 30) * 100));

    return (
        <>
            {/* PAYMENT MODAL - MOVED TO TOP FOR VISIBILITY */}
            {showPaymentModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(15px)', zIndex: 999999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                    <div style={{ background: '#0a0a0a', width: '100%', maxWidth: '450px', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.15)', overflow: 'hidden', animation: 'modalBounce 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', boxShadow: '0 30px 60px rgba(0,0,0,0.8)' }}>
                        <div style={{ padding: '30px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ color: '#fff', fontSize: '1.4rem', margin: 0, fontWeight: '800' }}>Activate {pendingTier} Pass</h2>
                            <button onClick={() => setShowPaymentModal(false)} style={{ background: 'transparent', border: 'none', color: '#666', cursor: 'pointer' }}><X size={24} /></button>
                        </div>
                        <div style={{ padding: '30px' }}>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '20px', marginBottom: '25px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', marginBottom: '8px', fontSize: '0.9rem' }}>
                                    <span>Plan Cost ({billingCycle})</span>
                                    <span>{formatCurrency(pendingTier === 'Gold' ? (billingCycle === 'monthly' ? 299 : 2870) : (billingCycle === 'monthly' ? 999 : 9590))}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                    <span>Total Payable</span>
                                    <span style={{ color: '#00E676' }}>{formatCurrency(pendingTier === 'Gold' ? (billingCycle === 'monthly' ? 299 : 2870) : (billingCycle === 'monthly' ? 999 : 9590))}</span>
                                </div>
                            </div>

                            <h4 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>Pay Via</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
                                {[
                                    { id: 'Wallet', icon: <Wallet size={18} />, label: `ParkWallet (₹${wallet?.balance || 0})` },
                                    { id: 'UPI', icon: <Smartphone size={18} />, label: 'UPI / NetBanking' },
                                    { id: 'Other', icon: <CreditCard size={18} />, label: 'Other (Offline / Card)' }
                                ].map(method => (
                                    <div key={method.id}>
                                        <button 
                                            onClick={() => setPaymentMethod(method.id)}
                                            style={{ 
                                                width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderRadius: '16px', border: paymentMethod === method.id ? '2px solid #00E676' : '1px solid rgba(255,255,255,0.1)',
                                                background: paymentMethod === method.id ? 'rgba(0, 230, 118, 0.05)' : 'transparent', color: paymentMethod === method.id ? '#00E676' : '#888', cursor: 'pointer', transition: '0.2s'
                                            }}
                                        >
                                            {method.icon} <span style={{ fontWeight: '600' }}>{method.label}</span>
                                            {paymentMethod === method.id && <Check size={18} style={{ marginLeft: 'auto' }} />}
                                        </button>
                                        
                                        {/* UPI ID INPUT */}
                                        {paymentMethod === 'UPI' && method.id === 'UPI' && (
                                            <div style={{ marginTop: '10px', animation: 'overlayFade 0.3s ease' }}>
                                                <input 
                                                    type="text" 
                                                    placeholder="Enter UPI ID (e.g. user@okaxis)" 
                                                    value={upiId}
                                                    onChange={(e) => setUpiId(e.target.value)}
                                                    style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <button 
                                onClick={confirmPayment}
                                disabled={isProcessing || (paymentMethod === 'UPI' && !upiId.includes('@'))}
                                style={{ 
                                    width: '100%', padding: '18px', borderRadius: '16px', 
                                    background: (paymentMethod === 'UPI' && !upiId.includes('@')) ? '#222' : '#00E676', 
                                    color: (paymentMethod === 'UPI' && !upiId.includes('@')) ? '#444' : '#000', 
                                    fontWeight: '900', fontSize: '1.1rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: '0.3s' 
                                }}
                            >
                                {isProcessing ? <><Loader2 className="animate-spin" /> Processing...</> : `Pay ${formatCurrency(pendingTier === 'Gold' ? (billingCycle === 'monthly' ? 299 : 2870) : (billingCycle === 'monthly' ? 999 : 9590))}`}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* SUCCESS OVERLAY - MOVED TO TOP FOR VISIBILITY */}
            {showSuccess && (
                <div className="success-overlay" style={{ zIndex: 1000000 }}>
                    {[...Array(15)].map((_, i) => (
                        <div key={i} className="sparkle" style={{ 
                            left: '50%', top: '50%', 
                            animation: `sparkleFloat ${0.8 + Math.random()}s ease-out infinite`,
                            transform: `rotate(${i * 24}deg) translate(${50 + Math.random() * 80}px)`
                        }}></div>
                    ))}
                    <div className="check-circle" style={{ width: '120px', height: '120px' }}>
                        <CheckCircle size={60} color="#000" />
                    </div>
                    <h2 style={{ color: '#fff', fontSize: '2.5rem', marginTop: '30px', fontWeight: '900', letterSpacing: '-1.5px', textAlign: 'center' }}>
                        {successType === 'activation' ? 'Plan Activated!' : 'Reverted to Basic'}
                    </h2>
                    <p style={{ color: '#888', marginTop: '10px', fontSize: '1.1rem' }}>
                        {successType === 'activation' ? 'Your premium benefits are now live.' : 'Your subscription has been cancelled.'}
                    </p>
                </div>
            )}

        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '100px', overflowX: 'hidden' }}>
            <style>
                {`
                @keyframes floatCard { 0% { transform: translateY(0px); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0px); } }
                @keyframes pulseGlowGold { 0% { box-shadow: 0 0 20px rgba(251, 191, 36, 0.1); border-color: rgba(251, 191, 36, 0.3); } 50% { box-shadow: 0 0 40px rgba(251, 191, 36, 0.3); border-color: rgba(251, 191, 36, 0.7); } 100% { box-shadow: 0 0 20px rgba(251, 191, 36, 0.1); border-color: rgba(251, 191, 36, 0.3); } }
                @keyframes pulseGlowPurple { 0% { box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(139, 92, 246, 0.2); border-color: rgba(139, 92, 246, 0.4); } 50% { box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 60px rgba(139, 92, 246, 0.5); border-color: rgba(139, 92, 246, 0.9); } 100% { box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(139, 92, 246, 0.2); border-color: rgba(139, 92, 246, 0.4); } }
                @keyframes slideUpFade { 0% { opacity: 0; transform: translateY(40px); } 100% { opacity: 1; transform: translateY(0); } }
                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
                @keyframes overlayFade { from { opacity: 0; } to { opacity: 1; } }
                @keyframes modalBounce { 0% { transform: scale(0.9) translateY(20px); opacity: 0; } 100% { transform: scale(1) translateY(0); opacity: 1; } }
                @keyframes successCheck { 0% { transform: scale(0); opacity: 0; } 70% { transform: scale(1.2); } 100% { transform: scale(1); opacity: 1; } }
                @keyframes sparkleFloat { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(-100px) rotate(360deg); opacity: 0; } }
                .stagger-1 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards; opacity: 0; }
                .stagger-2 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards; opacity: 0; }
                .stagger-3 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards; opacity: 0; }
                .stagger-4 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards; opacity: 0; }
                .stagger-5 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards; opacity: 0; }
                .stagger-table { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.7s forwards; opacity: 0; }
                .success-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.9); backdrop-filter: blur(15px); z-index: 100000; display: flex; flex-direction: column; align-items: center; justify-content: center; animation: overlayFade 0.3s ease; }
                .check-circle { width: 100px; height: 100px; background: #00E676; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 50px rgba(0, 230, 118, 0.4); animation: successCheck 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
                .sparkle { position: absolute; width: 6px; height: 6px; background: #fbbf24; border-radius: 50%; }
                `}
            </style>

            {/* HEADER SECTION - DYNAMIC BASED ON STATUS */}
            {subscription?.active ? (
                <div className="stagger-1" style={{ marginBottom: '4rem', marginTop: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
                        <div style={{ background: subscription.tier === 'Onyx' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(251, 191, 36, 0.1)', padding: '12px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Crown size={32} color={subscription.tier === 'Onyx' ? '#c4b5fd' : '#fbbf24'} />
                        </div>
                        <div>
                            <h1 style={{ color: '#fff', fontSize: '2.5rem', margin: 0, fontWeight: '900' }}>Your {subscription.tier} ParkPass</h1>
                            <p style={{ color: '#888', margin: 0 }}>Valid until {new Date(subscription.expiry).toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', alignItems: 'stretch' }}>
                        <div className="glass-card" style={{ padding: '30px', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Clock size={18} color="#888" /> Plan Validity
                                </h3>
                                <span style={{ color: progressPercent > 50 ? '#00E676' : progressPercent > 20 ? '#fbbf24' : '#ff5252', fontWeight: 'bold' }}>{daysLeft} Days Remaining</span>
                            </div>
                            <div style={{ height: '12px', width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden', marginBottom: '10px', marginTop: 'auto' }}>
                                <div style={{ 
                                    width: `${progressPercent}%`, 
                                    height: '100%', 
                                    background: progressPercent > 50 ? 'linear-gradient(90deg, #00C853, #69F0AE)' : progressPercent > 20 ? 'linear-gradient(90deg, #fbbf24, #fef08a)' : 'linear-gradient(90deg, #ff5252, #ff8a80)',
                                    boxShadow: `0 0 20px ${progressPercent > 50 ? 'rgba(0,200,83,0.3)' : progressPercent > 20 ? 'rgba(251,191,36,0.3)' : 'rgba(255,82,82,0.3)'}`,
                                    transition: 'width 1s ease-in-out, background 0.5s ease'
                                }}></div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#555', fontSize: '0.8rem', fontWeight: 'bold', marginTop: '10px' }}>
                                <span>ACTIVATED {new Date(new Date(subscription.expiry).getTime() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                                <span>EXPIRES {new Date(subscription.expiry).toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: '30px', borderRadius: '24px', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>Total Savings</div>
                            <div style={{ color: '#00E676', fontSize: '2.5rem', fontWeight: '900' }}>₹{subscription.savingsThisMonth || 0}</div>
                            <div style={{ color: '#555', fontSize: '0.8rem', marginTop: '4px' }}>Across {subscription.savingsThisMonth ? (subscription.savingsThisMonth/40).toFixed(0) : 0} sessions this month</div>
                        </div>
                    </div>
                </div>
            ) : (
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

                    {/* Billing Toggle (Same as before) */}
                    <div className="stagger-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '50px', width: 'fit-content', margin: '0 auto', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <button onClick={() => setBillingCycle('monthly')} style={{ padding: '10px 24px', borderRadius: '40px', border: 'none', background: billingCycle === 'monthly' ? '#fbbf24' : 'transparent', color: billingCycle === 'monthly' ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s ease' }}>Monthly</button>
                        <button onClick={() => setBillingCycle('annually')} style={{ padding: '10px 24px', borderRadius: '40px', border: 'none', background: billingCycle === 'annually' ? '#fbbf24' : 'transparent', color: billingCycle === 'annually' ? '#000' : '#888', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', gap: '8px' }}>Annually <span style={{ background: billingCycle === 'annually' ? '#000' : '#fbbf24', color: billingCycle === 'annually' ? '#fbbf24' : '#000', fontSize: '0.7rem', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>Save 20%</span></button>
                    </div>
                </header>
            )}

            {/* 3-Tier Cards Container */}
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'stretch', justifyContent: 'center', marginBottom: '6rem', flexWrap: 'wrap' }}>

                {/* Tier 1: Basic */}
                <div className="glass-card stagger-3" style={{
                    flex: 1, minWidth: '300px', maxWidth: '350px', padding: '3rem 2.5rem',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                    border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px',
                    transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', position: 'relative'
                }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                    {!subscription?.active && (
                        <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(251, 191, 36, 0.3)' }}>YOUR PLAN</div>
                    )}
                    <h3 style={{ color: '#888', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'normal' }}>Basic</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>₹0<span style={{ fontSize: '1rem', color: '#666', fontWeight: 'normal' }}> / month</span></div>
                    <p style={{ color: '#888', marginBottom: '2rem', fontSize: '0.9rem', minHeight: '40px' }}>Default pay-as-you-go access for all standard users.</p>
                    <button style={{ width: '100%', padding: '14px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#888', borderRadius: '12px', fontWeight: 'bold', marginBottom: '2rem', cursor: 'default' }}>
                        {!subscription?.active ? 'Current Plan' : 'Free Access'}
                    </button>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Pay-as-you-go rates</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Standard slot booking</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccc', fontSize: '0.9rem' }}><Check size={16} color="#666" /> Scan QR at Gate</div>
                    </div>
                </div>

                {/* Tier 2: Gold */}
                <div className="stagger-4" style={{
                    flex: 1, minWidth: '300px', maxWidth: '350px', padding: '3rem 2.5rem',
                    background: 'radial-gradient(120% 120% at 50% 0%, rgba(251, 191, 36, 0.15) 0%, rgba(10,10,10,1) 100%)',
                    borderRadius: '24px', border: subscription?.tier === 'Gold' ? '2px solid #fbbf24' : '1px solid rgba(251, 191, 36, 0.5)',
                    display: 'flex', flexDirection: 'column', position: 'relative', backdropFilter: 'blur(20px)',
                    animation: 'slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards, pulseGlowGold 4s infinite alternate',
                    transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                >
                    {subscription?.tier === 'Gold' && (
                        <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: '#fbbf24', color: '#000', padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(251, 191, 36, 0.3)' }}>CURRENT PLAN</div>
                    )}
                    <h3 style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Gold</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>{billingCycle === 'monthly' ? '₹299' : '₹2,870'}<span style={{ fontSize: '1rem', color: '#888', fontWeight: 'normal' }}> {billingCycle === 'monthly' ? '/ month' : '/ year'}</span></div>
                    <p style={{ color: '#a0a0a0', marginBottom: '2rem', fontSize: '0.9rem', minHeight: '40px' }}>Perfect for frequent shoppers and local office workers.</p>
                    
                    <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                        <button 
                            onClick={() => subscription?.tier !== 'Gold' && handleUpgrade('Gold')}
                            style={{ 
                                width: '100%', padding: '14px', 
                                background: subscription?.tier === 'Gold' ? '#00E676' : '#fbbf24', 
                                border: 'none', 
                                color: subscription?.tier === 'Gold' ? '#fff' : '#000', 
                                borderRadius: '12px', fontWeight: 'bold', cursor: subscription?.tier === 'Gold' ? 'default' : 'pointer',
                                transition: '0.3s',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                            }}>
                            {subscription?.tier === 'Gold' ? <><CheckCircle2 size={18} /> Active Plan</> : subscription?.tier === 'Onyx' ? 'Downgrade' : 'Upgrade to Gold'}
                        </button>
                        
                        {subscription?.tier === 'Gold' && (
                            <div style={{ position: 'relative', marginTop: '12px' }}>
                                <button 
                                    onClick={() => setShowManageDropdown(!showManageDropdown)}
                                    style={{ background: 'transparent', border: 'none', color: '#666', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
                                >
                                    Manage Plan
                                </button>
                                {showManageDropdown && (
                                    <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', width: '220px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '8px', zIndex: 10, marginTop: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                                        <button 
                                            onClick={handleImmediateDowngrade}
                                            style={{ width: '100%', textAlign: 'left', padding: '10px', background: 'transparent', border: 'none', color: '#ccc', fontSize: '0.85rem', cursor: 'pointer', borderRadius: '8px' }} 
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} 
                                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                        >
                                            Switch to Basic Immediately
                                            <div style={{ fontSize: '0.65rem', color: '#ff5252' }}>Revert plan right now</div>
                                        </button>
                                        <button 
                                            onClick={() => { cancelSubscription(); setShowManageDropdown(false); }}
                                            style={{ width: '100%', textAlign: 'left', padding: '10px', background: 'transparent', border: 'none', color: '#ccc', fontSize: '0.85rem', cursor: 'pointer', borderRadius: '8px' }} 
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} 
                                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                        >
                                            Stop Auto-renewal
                                            <div style={{ fontSize: '0.65rem', color: '#666' }}>Active until {new Date(subscription.expiry).toLocaleDateString()}</div>
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span style={{ fontWeight: 'bold' }}>10% Flat Discount</span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Zero Cancellation Fees</b></span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Priority Valet Queue</b></span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>1 Free Quick-Wash</b></span></div>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#fff', fontSize: '0.9rem' }}><Check size={16} color="#fbbf24" style={{ marginTop: '2px' }} /> <span><b>Priority customer support</b></span></div>
                    </div>

                    {subscription?.tier === 'Gold' && (
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 'auto', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.8rem', color: subscription.autoRenew ? '#888' : '#ff5252' }}>Auto-renew: {subscription.autoRenew ? 'ON' : 'OFF'}</span>
                            <div 
                                onClick={toggleAutoRenew}
                                style={{ width: '40px', height: '20px', background: subscription.autoRenew ? '#00E676' : '#333', borderRadius: '20px', cursor: 'pointer', position: 'relative', transition: '0.3s' }}
                            >
                                <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: subscription.autoRenew ? '22px' : '2px', transition: '0.3s' }}></div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Tier 3: Onyx */}
                <div className="stagger-5" style={{
                    flex: 1, minWidth: '320px', maxWidth: '380px', padding: '3rem 2.5rem', 
                    background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)',
                    borderRadius: '24px', border: subscription?.tier === 'Onyx' ? '2px solid #8b5cf6' : '1px solid rgba(139, 92, 246, 0.3)', 
                    display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden',
                    animation: 'slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards, pulseGlowPurple 4s infinite alternate',
                    transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-20px) scale(1.03)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                >
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, transparent 50%)', pointerEvents: 'none' }}></div>
                    {subscription?.tier === 'Onyx' && (
                        <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd', padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(139, 92, 246, 0.5)' }}>CURRENT PLAN</div>
                    )}
                    <h3 style={{ color: '#c4b5fd', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>Onyx <Sparkles size={16} /></h3>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>{billingCycle === 'monthly' ? '₹999' : '₹9,590'}<span style={{ fontSize: '1.1rem', color: '#888', fontWeight: 'normal' }}> {billingCycle === 'monthly' ? '/ month' : '/ year'}</span></div>
                    <p style={{ color: '#a0a0a0', marginBottom: '2.5rem', fontSize: '0.9rem', minHeight: '40px' }}>The ultimate VIP experience for premium EV owners and executives.</p>
                    <button 
                        onClick={() => subscription?.tier !== 'Onyx' && handleUpgrade('Onyx')}
                        style={{ 
                            width: '100%', padding: '16px', 
                            background: subscription?.tier === 'Onyx' ? '#00E676' : 'linear-gradient(90deg, #8b5cf6, #6d28d9, #8b5cf6)', 
                            backgroundSize: '200% auto',
                            animation: subscription?.tier === 'Onyx' ? 'none' : 'shimmer 3s linear infinite',
                            border: 'none', color: '#fff', borderRadius: '12px', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '2.5rem', 
                            cursor: subscription?.tier === 'Onyx' ? 'default' : 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }}>
                        {subscription?.tier === 'Onyx' ? <><CheckCircle2 size={20} /> Active Plan</> : 'Unlock Onyx'}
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
                                        {typeof row.basic === 'boolean' ? (row.basic ? <Check size={18} color="#666" style={{ margin: '0 auto' }} /> : <XCircle size={14} color="rgba(255,255,255,0.05)" style={{ margin: '0 auto' }} />) : row.basic}
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'center', color: '#fbbf24' }}>
                                        {typeof row.gold === 'boolean' ? (row.gold ? <Check size={18} color="#fbbf24" style={{ margin: '0 auto' }} /> : <XCircle size={14} color="rgba(255,255,255,0.05)" style={{ margin: '0 auto' }} />) : row.gold}
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'center', color: '#c4b5fd' }}>
                                        {typeof row.onyx === 'boolean' ? (row.onyx ? <Check size={18} color="#c4b5fd" style={{ margin: '0 auto' }} /> : <XCircle size={14} color="rgba(255,255,255,0.05)" style={{ margin: '0 auto' }} />) : row.onyx}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* FAQ Section */}
            <div className="stagger-table" style={{ maxWidth: '950px', margin: '0 auto' }}>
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
        </>
    );
};

export default ParkPass;
