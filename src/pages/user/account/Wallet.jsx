import React, { useEffect, useState } from 'react';
import {
    Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownLeft, Zap,
    CreditCard, Smartphone, Shield, Activity, Download, AlertTriangle,
    ChevronDown, ChevronUp, Gift, Lock, Clock, DollarSign, TrendingUp,
    FileText, Share2, Eye, EyeOff, Edit2
} from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency';
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { useUser } from '../../../context/USER/UserContext';

const Wallet = () => {
    const { 
        user, 
        wallet, 
        security,
        addMoney, 
        toggleAutoDeduct, 
        updateSecuritySettings,
        isLoading 
    } = useUser();

    const { balance, transactions, autoDeduct } = wallet;
    
    const [activeTab, setActiveTab] = useState('transactions');
    const [selectedPayment, setSelectedPayment] = useState('Wallet');
    const [filterType, setFilterType] = useState('All');

    // Dynamic Referral Code
    const [referralCode] = useState(() => {
        const seg1 = Math.random().toString(36).substring(2, 5).toUpperCase();
        const seg2 = Math.random().toString(36).substring(2, 5).toUpperCase();
        return `PRK-${seg1}-${seg2}`;
    });

    const [isPinVisible, setIsPinVisible] = useState(false);

    // Payment Methods State (Dynamic balance sub-label)
    const [paymentMethods, setPaymentMethods] = useState([
        { id: 'Wallet', name: 'Park Wallet', sub: `Balance: ${formatCurrency(balance)}`, icon: WalletIcon, color: '#FFD700', type: 'Primary' },
        { id: 'UPI', name: 'UPI Autopay', sub: 'Next: ₹500 on Low Bal', icon: Smartphone, color: '#FFD700' },
        { id: 'HDFC', name: 'HDFC Regalia', sub: '•••• 4582', icon: CreditCard, color: '#FF9100' }
    ]);

    // Modals & Action State
    const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
    const [addAmount, setAddAmount] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isStatementOpen, setIsStatementOpen] = useState(false);
    const [statementRange, setStatementRange] = useState('last_30_days');
    const [actionFeedback, setActionFeedback] = useState(null);

    // --- LOGIC HANDLERS ---
    const showFeedback = (msg) => {
        setActionFeedback(msg);
        setTimeout(() => setActionFeedback(null), 3000);
    };

    const handleCopyCode = () => {
        navigator.clipboard.writeText(referralCode);
        showFeedback('Referral code copied to clipboard!');
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Park Manager Premium',
                    text: `Hey! Use my code ${referralCode} to get ₹50 wallet credit on Park Manager.`,
                    url: window.location.origin
                });
            } catch (err) {
                console.log('Share failed:', err);
            }
        } else {
            handleCopyCode();
            showFeedback('Share API not supported. Code copied instead!');
        }
    };

    const handleAddPaymentMethod = () => {
        showFeedback('Redirecting to secure gateway...');
        setTimeout(() => {
            const newMethod = {
                id: `CARD_${Date.now()}`,
                name: 'Visa Primary',
                sub: '•••• 1234',
                icon: CreditCard,
                color: '#fff'
            };
            setPaymentMethods([...paymentMethods, newMethod]);
            showFeedback('New payment method added!');
        }, 1500);
    };

    const handleDownload = (name) => {
        showFeedback(`Generating Secure ${name}...`);
        setTimeout(() => {
            showFeedback(`${name} ready for download.`);
        }, 2000);
    };

    const togglePin = () => {
        const newState = !security.pinEnabled;
        updateSecuritySettings('pinEnabled', newState);
        showFeedback(newState ? 'Payment PIN enabled' : 'Payment PIN disabled');
    };

    const editLimit = () => {
        const newLimit = window.prompt('Enter new daily limit (₹):', security.dailyLimit);
        if (newLimit && !isNaN(newLimit)) {
            updateSecuritySettings('dailyLimit', parseInt(newLimit));
            showFeedback(`Daily limit updated`);
        }
    };

    const handleUpdatePin = () => {
        const newPin = window.prompt('Set your 4-digit Payment PIN:', security.paymentPin);
        if (newPin && newPin.length === 4 && !isNaN(newPin)) {
            updateSecuritySettings('paymentPin', newPin);
            showFeedback('Payment PIN updated');
        } else if (newPin) {
            showFeedback('Error: PIN must be 4 digits');
        }
    };

    const cycleFilter = () => {
        const filters = ['All', 'Parking', 'EV', 'Topup', 'Fine'];
        const nextIdx = (filters.indexOf(filterType) + 1) % filters.length;
        setFilterType(filters[nextIdx]);
    };

    const filteredTransactions = transactions.filter(t => 
        filterType === 'All' || t.type === filterType
    );

    // --- MOCK DATA ---
    const spendData = [
        { name: 'Jan', amount: 1200 },
        { name: 'Feb', amount: 1900 },
        { name: 'Mar', amount: 1500 },
        { name: 'Apr', amount: 2100 },
        { name: 'May', amount: 1800 },
        { name: 'Jun', amount: 2400 },
    ];

    const categoryData = [
        { name: 'Parking', value: 60, color: '#2979FF' },
        { name: 'EV Charging', value: 30, color: '#FF9100' },
        { name: 'Services', value: 10, color: '#00E676' },
    ];

    // --- HELPERS ---
    const openAddMoneyModal = (amount = '') => {
        setAddAmount(amount);
        setIsAddMoneyOpen(true);
    };

    const handlePayment = async () => {
        if (!addAmount) return;
        setIsProcessing(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            await addMoney(parseInt(addAmount));

            setIsAddMoneyOpen(false);
            setAddAmount('');
            showFeedback(`Added ${formatCurrency(addAmount)} successfully`);
        } catch(error){
            console.error("Payment failed:", error);
            showFeedback("Gateway Timeout. Try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDownloadStatement = () => {
        setIsStatementOpen(false);
        showFeedback('Preparing statement package...');
        setTimeout(() => {
            alert(`Statement for ${statementRange.replace(/_/g, ' ')} downloaded.`);
        }, 1000);
    };

    if (isLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', flexDirection: 'column', gap: '20px' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255, 215, 0, 0.2)', borderTop: '3px solid #FFD700', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                <h2 style={{ color: '#FFD700', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: 'bold' }}>SYNCING COIN CORE...</h2>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '40px', position: 'relative' }}>
            
            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>Park Wallet</h1>
                    <p style={{ color: '#888' }}>Digital Fintech Hub • Tier: <span style={{ color: '#FFD700', fontWeight: 'bold' }}>{user.tier}</span></p>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Gift size={20} color="#fff" />
                        <div>
                            <div style={{ fontSize: '0.8rem', color: '#aaa' }}>Park Points</div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{user.points}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '25px', marginBottom: '30px' }}>

                {/* 1. CYBER CARD (THE HERO) */}
                <div style={{
                    position: 'relative',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    padding: '30px',
                    background: 'linear-gradient(135deg, #000000, #1a1a1a, #0d0d0d)',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255, 215, 0, 0.15)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    minHeight: '280px'
                }}>
                    {/* Holographic Effect Overlay */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.05) 50%, transparent 60%)', pointerEvents: 'none' }}></div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', position: 'relative', zIndex: 1 }}>
                        <div>
                            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '5px', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.8rem' }}>Total Balance</p>
                            <h2 style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#fff', textShadow: '0 0 20px rgba(255, 215, 0, 0.4)', marginBottom: '4px' }}>
                                {formatCurrency(balance)}
                            </h2>
                            <p style={{ color: '#666', fontSize: '0.8rem' }}>Managed Securely via SSL-256</p>
                        </div>
                        <WalletIcon size={40} color="rgba(255, 215, 0, 0.8)" />
                    </div>

                    {/* Quick Add Pills */}
                    <div style={{ display: 'flex', gap: '10px', marginTop: '20px', position: 'relative', zIndex: 1 }}>
                        {[100, 200, 500].map(amt => (
                            <button
                                key={amt}
                                onClick={() => openAddMoneyModal(amt)}
                                style={{
                                    background: 'rgba(0,0,0,0.6)',
                                    border: '1px solid rgba(255, 215, 0, 0.5)',
                                    color: '#FFD700',
                                    padding: '8px 18px',
                                    borderRadius: '20px',
                                    cursor: 'pointer',
                                    backdropFilter: 'blur(5px)',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                                    transition: '0.2s'
                                }}
                            >
                                <span style={{ fontSize: '1.2em', lineHeight: 1 }}>+</span>
                                ₹{amt}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '15px', marginTop: '30px', position: 'relative', zIndex: 1 }}>
                        <button
                            onClick={() => openAddMoneyModal('')}
                            style={{
                                flex: 1,
                                background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
                                color: '#000',
                                fontWeight: 'bold',
                                justifyContent: 'center',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '14px',
                                borderRadius: '12px',
                                border: 'none',
                                cursor: 'pointer',
                                boxShadow: '0 4px 15px rgba(251, 191, 36, 0.3)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(251, 191, 36, 0.5)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(251, 191, 36, 0.3)';
                            }}
                        >
                            <Plus size={18} /> Add Money
                        </button>
                        <button
                            onClick={() => setIsStatementOpen(true)}
                            style={{
                                flex: 1,
                                background: 'rgba(255,255,255,0.05)',
                                color: '#fbbf24',
                                fontWeight: 'bold',
                                justifyContent: 'center',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '14px',
                                borderRadius: '12px',
                                border: '1px solid rgba(251, 191, 36, 0.3)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(251, 191, 36, 0.1)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <Download size={18} /> Statement
                        </button>
                    </div>

                    {/* Low Balance Warning */}
                    {balance < 50 && (
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(255, 82, 82, 0.9)', padding: '10px', textAlign: 'center', fontSize: '0.9rem', color: '#fff', fontWeight: 'bold' }}>
                            <AlertTriangle size={14} style={{ display: 'inline', marginRight: '5px' }} />
                            Low Balance! Auto-deduct may fail.
                        </div>
                    )}
                </div>

                {/* 2. INTEGRATION HUB */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {/* FASTag Card */}
                    <div className="glass-card" style={{ padding: '20px', background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ background: '#6200EA', padding: '8px', borderRadius: '8px' }}><Zap size={20} color="#fff" /></div>
                                <div>
                                    <h3 style={{ fontWeight: 'bold' }}>NETC FASTag</h3>
                                    <div style={{ fontSize: '0.8rem', color: '#00E676' }}>● Active</div>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>Health</div>
                                <div style={{ color: '#00E676', fontWeight: 'bold' }}>98%</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '10px 15px', borderRadius: '12px' }}>
                            <span style={{ fontSize: '0.9rem', color: '#ccc' }}>Auto-Deduct at Gates</span>
                                <div
                                    onClick={() => toggleAutoDeduct()}
                                    style={{ width: '40px', height: '24px', background: autoDeduct ? '#FFD700' : 'rgba(255,255,255,0.1)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
                                >
                                    <div style={{ position: 'absolute', top: '2px', left: autoDeduct ? '18px' : '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: 'all 0.3s' }}></div>
                                </div>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="glass-card" style={{ padding: '20px', flex: 1 }}>
                        <h3 style={{ marginBottom: '15px', fontSize: '1rem', fontWeight: 'bold', color: '#ccc' }}>Payment Methods</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {paymentMethods.map(method => (
                                <div
                                    key={method.id}
                                    onClick={() => setSelectedPayment(method.id)}
                                    style={{ 
                                        display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', 
                                        background: selectedPayment === method.id ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255,255,255,0.03)', 
                                        borderRadius: '12px', cursor: 'pointer', 
                                        border: selectedPayment === method.id ? '1px solid #FFD700' : '1px solid transparent', 
                                        transition: '0.2s', opacity: selectedPayment === method.id ? 1 : 0.6 
                                    }}
                                >
                                    <method.icon size={20} color={method.color} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '500', color: '#fff' }}>{method.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: selectedPayment === method.id ? '#FFD700' : '#666' }}>{method.sub}</div>
                                    </div>
                                    <div style={{ background: selectedPayment === method.id ? '#FFD700' : 'transparent', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: selectedPayment === method.id ? 'none' : '2px solid #666' }}>
                                        {selectedPayment === method.id && <div style={{ width: '8px', height: '8px', background: '#000', borderRadius: '50%' }}></div>}
                                    </div>
                                </div>
                            ))}

                            <button 
                                onClick={handleAddPaymentMethod}
                                style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '12px',
                                background: 'transparent',
                                border: '1px dashed rgba(255,255,255,0.2)',
                                color: '#aaa',
                                cursor: 'pointer',
                                fontSize: '0.85rem',
                                fontWeight: '500',
                                transition: '0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px'
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFD700'; e.currentTarget.style.color = '#FFD700'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#aaa'; }}>
                                <Plus size={16} /> Add Payment Method
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. SMART HISTORY & ANALYTICS */}
            <div className="glass-card" style={{ padding: '20px', minHeight: '400px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '20px', paddingBottom: '15px' }}>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <button
                            onClick={() => setActiveTab('transactions')}
                            style={{ background: 'none', border: 'none', color: activeTab === 'transactions' ? '#fff' : '#666', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', position: 'relative' }}
                        >
                            Transactions
                            {activeTab === 'transactions' && <div style={{ position: 'absolute', bottom: '-17px', left: 0, right: 0, height: '3px', background: '#FFD700', borderRadius: '2px' }} />}
                        </button>
                        <button
                            onClick={() => setActiveTab('analytics')}
                            style={{ background: 'none', border: 'none', color: activeTab === 'analytics' ? '#fff' : '#666', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', position: 'relative' }}
                        >
                            Expense Analytics
                            {activeTab === 'analytics' && <div style={{ position: 'absolute', bottom: '-17px', left: 0, right: 0, height: '3px', background: '#FFD700', borderRadius: '2px' }} />}
                        </button>
                    </div>
                    {activeTab === 'transactions' && (
                        <button 
                            onClick={cycleFilter}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px',
                                background: filterType !== 'All' ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255,255,255,0.05)', 
                                borderRadius: '8px', border: `1px solid ${filterType !== 'All' ? '#FFD700' : 'rgba(255,255,255,0.1)'}`,
                                color: filterType !== 'All' ? '#FFD700' : '#ccc', fontSize: '0.85rem', cursor: 'pointer',
                                transition: '0.2s'
                            }}>
                            <Activity size={16} /> {filterType === 'All' ? 'Filter by type' : `Filter: ${filterType}`}
                        </button>
                    )}
                </div>

                {activeTab === 'transactions' ? (
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {filteredTransactions.length > 0 ? filteredTransactions.map((t, idx) => (
                            <div key={t.id} style={{
                                padding: '20px 0',
                                borderBottom: idx === filteredTransactions.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{
                                            width: '45px', height: '45px', borderRadius: '12px',
                                            background: t.type === 'Parking' ? 'rgba(41, 121, 255, 0.1)' :
                                                t.type === 'EV' ? 'rgba(255, 145, 0, 0.1)' :
                                                    t.type === 'Fine' ? 'rgba(255, 82, 82, 0.1)' : 'rgba(0, 230, 118, 0.1)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {t.type === 'Parking' && <Clock color="#2979FF" size={20} />}
                                            {t.type === 'EV' && <Zap color="#FF9100" size={20} />}
                                            {t.type === 'Fine' && <AlertTriangle color="#FF5252" size={20} />}
                                            {t.type === 'Topup' && <ArrowDownLeft color="#00E676" size={20} />}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>{t.title}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#666' }}>{t.date} • {t.type}</div>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: t.amount > 0 ? '#00E676' : '#fff' }}>
                                            {t.amount > 0 ? '+' : ''}{formatCurrency(t.amount)}
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: t.status === 'Success' ? '#00E676' : t.status === 'Pending' ? '#FFC107' : '#FF5252' }}>
                                            {t.status}
                                        </div>
                                    </div>
                                </div>
                                {/* Expandable Details */}
                                <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', color: '#888', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                    <div>Base Fare: {formatCurrency(t.breakdown.base)} | GST: {formatCurrency(t.breakdown.gst)}</div>
                                    <div 
                                        onClick={() => handleDownload(`Invoice_${t.id}`)}
                                        style={{ color: '#FFD700', cursor: 'pointer', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}
                                    >
                                        <Download size={14} /> Invoice
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                No transactions found for this category.
                            </div>
                        )}
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            <div style={{ height: '240px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h4 style={{ color: '#888', margin: 0 }}>Spending Trend</h4>
                                    <div style={{ background: 'rgba(0,230,118,0.1)', color: '#00E676', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>+12% vs last month</div>
                                </div>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={spendData}>
                                        <defs>
                                            <linearGradient id="colorSplit" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" stroke="#444" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                        <YAxis stroke="#444" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                        <Tooltip contentStyle={{ background: '#0a0a0a', borderRadius: '8px', border: '1px solid #333', fontSize: '0.8rem' }} />
                                        <Area type="monotone" dataKey="amount" stroke="#FFD700" strokeWidth={3} fillOpacity={1} fill="url(#colorSplit)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                            
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ background: 'rgba(255, 215, 0, 0.1)', padding: '10px', borderRadius: '12px' }}><TrendingUp size={20} color="#FFD700" /></div>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', color: '#666' }}>Most Expensive Category</div>
                                        <div style={{ fontWeight: 'bold', color: '#fff' }}>Parking (60% of total spend)</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <h4 style={{ marginBottom: '20px', color: '#888', alignSelf: 'flex-start' }}>Category Breakdown</h4>
                            <div style={{ width: '100%', height: '200px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={categoryData} innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value" stroke="none">
                                            {categoryData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', marginTop: '30px' }}>
                                {categoryData.map(c => (
                                    <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.color }}></div>
                                            <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{c.name}</span>
                                        </div>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{c.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* 4. REWARDS & SECURITY */}
            <h3 style={{ margin: '30px 0 20px 0', fontSize: '1.5rem', fontWeight: 'bold' }}>Extras</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="glass-card" style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(255,215,0,0.1) 0%, rgba(0,0,0,0) 100%)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Gift size={22} color="#FFD700" />
                            <h3 style={{ fontWeight: 'bold' }}>Rewards & Offers</h3>
                        </div>
                        <span style={{ color: '#FFD700', fontSize: '0.9rem', fontWeight: 'bold' }}>View All</span>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', display: 'flex', gap: '15px', overflowX: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        <div style={{ minWidth: '180px', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ color: '#00E676', fontWeight: '800', fontSize: '1.2rem' }}>50% OFF</div>
                            <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>Car Wash & Detail</div>
                        </div>
                        <div style={{ minWidth: '180px', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ color: '#FFD700', fontWeight: '800', fontSize: '1.2rem' }}>FREE</div>
                            <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>1 Hr Parking Slot</div>
                        </div>
                        <div style={{ minWidth: '180px', background: 'rgba(255,215,0,0.05)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,215,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ color: '#FFD700', fontSize: '0.85rem', fontWeight: 'bold' }}>All Offers <ArrowUpRight size={14} style={{ display: 'inline' }} /></div>
                        </div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        <Shield size={22} color="#ccc" />
                        <h3 style={{ fontWeight: 'bold' }}>Security</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <span style={{ color: '#aaa', fontWeight: 'bold' }}>Payment PIN Control</span>
                                <span style={{ fontSize: '0.7rem', color: '#666' }}>Secure transactions over ₹500</span>
                            </div>
                            <div
                                onClick={togglePin}
                                style={{ width: '40px', height: '22px', background: security.pinEnabled ? '#FFD700' : 'rgba(255,255,255,0.1)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
                            >
                                <div style={{ position: 'absolute', top: '2px', left: security.pinEnabled ? '20px' : '2px', width: '18px', height: '18px', background: '#fff', borderRadius: '50%', transition: 'all 0.3s' }}></div>
                            </div>
                        </div>

                        {security.pinEnabled && (
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div>
                                        <div style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase' }}>Current PIN</div>
                                        <div style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 'bold', letterSpacing: isPinVisible ? '4px' : '2px', fontFamily: 'monospace' }}>
                                            {isPinVisible ? security.paymentPin : '••••'}
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => setIsPinVisible(!isPinVisible)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#FFD700', padding: '5px' }}
                                    >
                                        {isPinVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                                <button 
                                    onClick={handleUpdatePin}
                                    style={{ background: 'rgba(255,215,0,0.1)', color: '#FFD700', border: '1px solid #FFD700', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                                >
                                    <Edit2 size={14} /> Update
                                </button>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#aaa' }}>Daily Wallet Limit: <span style={{ color: '#fff', fontWeight: 'bold' }}>{formatCurrency(security.dailyLimit)}</span></span>
                            <span 
                                onClick={editLimit}
                                style={{ color: '#FFD700', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 'bold', padding: '4px 10px', borderRadius: '6px', background: 'rgba(255, 215, 0, 0.1)' }}
                            >
                                Edit Limit
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* REFER & EARN BANNER */}
            <div className="glass-card" style={{
                marginTop: '30px',
                padding: '30px',
                background: 'linear-gradient(90deg, #111 0%, #1a1a1a 100%)',
                borderRadius: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid rgba(255, 215, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'absolute', right: '-20px', top: '-10px', opacity: 0.1 }}>
                    <Gift size={120} color="#FFD700" />
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px' }}>Refer & Earn</h3>
                    <p style={{ color: '#888', fontSize: '1rem' }}>Invite a friend to Park Manager, get <span style={{ color: '#FFD700', fontWeight: 'bold' }}>₹50</span> wallet credit.</p>
                </div>
                <div style={{ display: 'flex', gap: '15px', position: 'relative', zIndex: 1 }}>
                    <div 
                        onClick={handleCopyCode}
                        style={{ 
                            background: 'rgba(255,255,255,0.03)', 
                            padding: '12px 20px', 
                            borderRadius: '12px', 
                            border: '1px solid rgba(255,215,0,0.3)', 
                            color: '#FFD700', 
                            fontWeight: 'bold', 
                            fontFamily: 'monospace', 
                            letterSpacing: '2px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            transition: '0.2s'
                        }}
                    >
                        {referralCode}
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                            onClick={handleCopyCode}
                            style={{
                                padding: '12px 20px',
                                background: 'rgba(255, 215, 0, 0.1)',
                                color: '#FFD700',
                                fontWeight: 'bold',
                                borderRadius: '12px',
                                border: '1px solid #FFD700',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                        >
                            Copy
                        </button>
                        <button 
                            onClick={handleShare}
                            style={{
                                padding: '12px 24px',
                                background: '#FFD700',
                                color: '#000',
                                fontWeight: 'bold',
                                borderRadius: '12px',
                                border: 'none',
                                cursor: 'pointer',
                                transition: '0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                        >
                            <Share2 size={18} /> Share Code
                        </button>
                    </div>
                </div>
            </div>

            {/* --- ADD MONEY MODAL --- */}
            {isAddMoneyOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setIsAddMoneyOpen(false)}>
                    <div className="glass-card" style={{ width: '400px', padding: '30px', background: '#1a1a1a', border: '1px solid #333' }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Add Money to Wallet</h2>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', color: '#888', marginBottom: '10px' }}>Enter Amount</label>
                            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '2px solid #333', paddingBottom: '5px' }}>
                                <span style={{ fontSize: '2rem', color: '#888' }}>₹</span>
                                <input
                                    type="number"
                                    value={addAmount}
                                    onChange={e => setAddAmount(e.target.value)}
                                    style={{ background: 'transparent', border: 'none', fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', width: '100%', outline: 'none', paddingLeft: '10px' }}
                                    placeholder="0"
                                    autoFocus
                                />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            {[500, 1000, 2000].map(amt => (
                                <button key={amt} onClick={() => setAddAmount(amt)} style={{ padding: '8px 15px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid #333', color: '#ccc', cursor: 'pointer' }}>+₹{amt}</button>
                            ))}
                        </div>
                        <button
                            onClick={handlePayment}
                            disabled={!addAmount || isProcessing}
                            style={{
                                width: '100%', padding: '15px', borderRadius: '12px', border: 'none',
                                background: isProcessing ? '#333' : '#00E676',
                                color: isProcessing ? '#888' : '#000',
                                fontWeight: 'bold', fontSize: '1.1rem', cursor: isProcessing ? 'not-allowed' : 'pointer',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'
                            }}
                        >
                            {isProcessing ? 'Processing...' : <>Pay Securely <Lock size={18} /></>}
                        </button>
                    </div>
                </div>
            )}

            {/* --- STATEMENT MODAL --- */}
            {isStatementOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setIsStatementOpen(false)}>
                    <div className="glass-card" style={{ width: '400px', padding: '30px', background: '#1a1a1a', border: '1px solid #333' }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '20px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}><FileText size={24} color="#2979FF" /> Download Statement</h2>

                        <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div
                                onClick={() => setStatementRange('last_30_days')}
                                style={{ padding: '15px', borderRadius: '12px', background: statementRange === 'last_30_days' ? 'rgba(41, 121, 255, 0.1)' : 'rgba(255,255,255,0.05)', border: `1px solid ${statementRange === 'last_30_days' ? '#2979FF' : '#333'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px' }}
                            >
                                <Clock size={20} color={statementRange === 'last_30_days' ? '#2979FF' : '#666'} />
                                <div>
                                    <div style={{ fontWeight: '500', color: '#fff' }}>Last 30 Days</div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>Jan 15 - Feb 14</div>
                                </div>
                            </div>
                            <div
                                onClick={() => setStatementRange('last_3_months')}
                                style={{ padding: '15px', borderRadius: '12px', background: statementRange === 'last_3_months' ? 'rgba(41, 121, 255, 0.1)' : 'rgba(255,255,255,0.05)', border: `1px solid ${statementRange === 'last_3_months' ? '#2979FF' : '#333'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px' }}
                            >
                                <Clock size={20} color={statementRange === 'last_3_months' ? '#2979FF' : '#666'} />
                                <div>
                                    <div style={{ fontWeight: '500', color: '#fff' }}>Last 3 Months</div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>Nov 01 - Feb 14</div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleDownloadStatement}
                            style={{
                                width: '100%', padding: '15px', borderRadius: '12px', border: 'none',
                                background: '#FFD700', color: '#000',
                                fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'
                            }}
                        >
                            Download Statement <Download size={18} />
                        </button>
                    </div>
                </div>
            )}

            {/* ACTION FEEDBACK TOAST */}
            {actionFeedback && (
                <div 
                    className="animate-slide-in-right"
                    style={{
                        position: 'fixed', 
                        top: '100px', 
                        right: '25px', 
                        background: '#FFD700', 
                        color: '#000',
                        padding: '14px 28px', 
                        borderRadius: '16px', 
                        fontWeight: '800', 
                        zIndex: 100000,
                        boxShadow: '0 15px 40px rgba(0,0,0,0.6)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}
                >
                    <Activity size={20} /> {actionFeedback}
                </div>
            )}

            <style jsx>{`
                .switch input { opacity: 0; width: 100%; height: 100%; position: absolute; z-index: 2; cursor: pointer; top: 0; left: 0; margin: 0; }
                .slider { z-index: 1; pointer-events: none; }
            `}</style>
        </div>
    );
};

export default Wallet;
