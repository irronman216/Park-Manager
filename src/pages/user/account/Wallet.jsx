import React, { useEffect, useState } from 'react';
import {
    Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownLeft, Zap,
    CreditCard, Smartphone, Shield, Activity, Download, AlertTriangle,
    ChevronDown, ChevronUp, Gift, Lock, Clock, DollarSign, TrendingUp
} from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency';
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { fetchUserData , addBalance} from '../../../Routes/user';

const Wallet = () => {
    const [userData, setUserData] = useState(null)
    

    

    const [balance, setBalance] = useState('');
    const [activeTab, setActiveTab] = useState('transactions');
    const [autoDeduct, setAutoDeduct] = useState(true);
    const [selectedPayment, setSelectedPayment] = useState('UPI');

    // Modals & Action State
    const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
    const [addAmount, setAddAmount] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isStatementOpen, setIsStatementOpen] = useState(false);
    const [statementRange, setStatementRange] = useState('last_30_days');

    // --- MOCK DATA ---
    const transactions = [
        { id: 1, type: 'Parking', title: 'City Center Plaza', date: 'Today, 2:30 PM', amount: -85, status: 'Success', breakdown: { base: 70, gst: 15 } },
        { id: 2, type: 'Topup', title: 'UPI Add Money', date: 'Jan 24, 2026', amount: 500, status: 'Success', breakdown: { base: 500, gst: 0 } },
        { id: 3, type: 'EV', title: 'Fast Charging (22kWh)', date: 'Jan 22, 2026', amount: -120, status: 'Success', breakdown: { base: 110, gst: 10 } },
        { id: 4, type: 'Fine', title: 'Overstay Penalty', date: 'Jan 20, 2026', amount: -200, status: 'Pending', breakdown: { base: 200, gst: 0 } },
        { id: 5, type: 'Fine', title: 'Overstay Penalty', date: 'Jan 20, 2026', amount: -200, status: 'Pending', breakdown: { base: 200, gst: 0 } }
    ];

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

    useEffect(()=> {
        fetchUserData(setUserData);
    }, [])

    useEffect(() => {
        if (userData && userData.balance !== undefined){
            setBalance(userData.balance)
        }
    }, [userData])

    console.log(userData)

    console.log(balance)

    // --- HELPERS ---
    // --- HELPERS ---
    const openAddMoneyModal = (amount = '') => {
        setAddAmount(amount);
        setIsAddMoneyOpen(true);
    };

    const handlePayment = async () => {
        if (!addAmount) return;
        setIsProcessing(true);

        const payload = {
                type: "Topup",
                amount: parseInt(addAmount)
            }

        try {
            await addBalance(payload)

            await fetchUserData(setUserData)


            transactions.unshift({
                id: Date.now(),
                type: 'Topup',
                title: 'Wallet Topup',
                date: 'Just Now',
                amount: parseInt(addAmount),
                status: 'Success',
                breakdown: { base: parseInt(addAmount), gst: 0 }
            });

            setIsAddMoneyOpen(false);
            setAddAmount('');


        } catch(error){
            console.error("Detail", error)
        } finally {
            setIsProcessing(false);
        }
        
            // setBalance(prev => prev + parseInt(addAmount));
            
            
            
            
            
            // alert('Payment Successful! Balance Updated.');
        

        // await fetchUserData(setUserData);
        
    };

    const handleDownloadStatement = () => {
        setIsStatementOpen(false);
        alert(`Statement for ${statementRange.replace(/_/g, ' ')} downloaded successfully!`);
    };

    // Below Code is to prevent react death screen while user data is being fetched
    if (!userData) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <h2 style={{ color: '#888' }}>Loading Wallet Data...</h2>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '40px' }}>

            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(90deg, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Park Wallet
                    </h1>
                    <p style={{ color: '#888' }}>Digital Fintech Hub • Tier: <span style={{ color: '#FFD700', fontWeight: 'bold' }}>{userData.type}</span></p>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Gift size={20} color="#FFD700" />
                        <div>
                            <div style={{ fontSize: '0.8rem', color: '#aaa' }}>Park Points</div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{userData.points}</div>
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
                            <h2 style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#fff', textShadow: '0 0 20px rgba(255, 215, 0, 0.4)' }}>
                                {formatCurrency(balance)}
                            </h2>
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
                                onClick={() => setAutoDeduct(!autoDeduct)}
                                style={{ width: '40px', height: '24px', background: autoDeduct ? '#2979FF' : 'rgba(255,255,255,0.1)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
                            >
                                <div style={{ position: 'absolute', top: '2px', left: autoDeduct ? '18px' : '2px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: 'all 0.3s' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="glass-card" style={{ padding: '20px', flex: 1 }}>
                        <h3 style={{ marginBottom: '15px', fontSize: '1rem', fontWeight: 'bold', color: '#ccc' }}>Payment Methods</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div
                                onClick={() => setSelectedPayment('UPI')}
                                style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', background: selectedPayment === 'UPI' ? 'rgba(41, 121, 255, 0.1)' : 'rgba(255,255,255,0.03)', borderRadius: '12px', cursor: 'pointer', border: selectedPayment === 'UPI' ? '1px solid #2979FF' : '1px solid transparent', transition: '0.2s', opacity: selectedPayment === 'UPI' ? 1 : 0.6 }}
                            >
                                <Smartphone size={20} color="#2979FF" />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: '500', color: '#fff' }}>UPI Autopay</div>
                                    <div style={{ fontSize: '0.75rem', color: selectedPayment === 'UPI' ? '#2979FF' : '#666' }}>Next: ₹500 on Low Bal</div>
                                </div>
                                <div style={{ background: selectedPayment === 'UPI' ? '#2979FF' : 'transparent', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: selectedPayment === 'UPI' ? 'none' : '2px solid #666' }}>
                                    {selectedPayment === 'UPI' && <div style={{ width: '8px', height: '8px', background: '#fff', borderRadius: '50%' }}></div>}
                                </div>
                            </div>
                            <div
                                onClick={() => setSelectedPayment('HDFC')}
                                style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px', background: selectedPayment === 'HDFC' ? 'rgba(41, 121, 255, 0.1)' : 'rgba(255,255,255,0.03)', borderRadius: '12px', cursor: 'pointer', border: selectedPayment === 'HDFC' ? '1px solid #2979FF' : '1px solid transparent', transition: '0.2s', opacity: selectedPayment === 'HDFC' ? 1 : 0.6 }}
                            >
                                <CreditCard size={20} color="#FF9100" />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: '500', color: '#fff' }}>HDFC Regalia</div>
                                    <div style={{ fontSize: '0.75rem', color: selectedPayment === 'HDFC' ? '#2979FF' : '#666' }}>•••• 4582</div>
                                </div>
                                <div style={{ background: selectedPayment === 'HDFC' ? '#2979FF' : 'transparent', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: selectedPayment === 'HDFC' ? 'none' : '2px solid #666' }}>
                                    {selectedPayment === 'HDFC' && <div style={{ width: '8px', height: '8px', background: '#fff', borderRadius: '50%' }}></div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. SMART HISTORY & ANALYTICS */}
            <div className="glass-card" style={{ padding: '20px', minHeight: '400px' }}>
                <div style={{ display: 'flex', gap: '30px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '20px', paddingBottom: '15px' }}>
                    <button
                        onClick={() => setActiveTab('transactions')}
                        style={{ background: 'none', border: 'none', color: activeTab === 'transactions' ? '#fff' : '#666', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', position: 'relative' }}
                    >
                        Transactions
                        {activeTab === 'transactions' && <div style={{ position: 'absolute', bottom: '-17px', left: 0, right: 0, height: '3px', background: '#2979FF', borderRadius: '2px' }} />}
                    </button>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        style={{ background: 'none', border: 'none', color: activeTab === 'analytics' ? '#fff' : '#666', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', position: 'relative' }}
                    >
                        Expense Analytics
                        {activeTab === 'analytics' && <div style={{ position: 'absolute', bottom: '-17px', left: 0, right: 0, height: '3px', background: '#2979FF', borderRadius: '2px' }} />}
                    </button>
                </div>

                {activeTab === 'transactions' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {transactions.map(t => (
                            <div key={t.id} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '15px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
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
                                        <div style={{ fontSize: '0.75rem', color: t.status === 'Success' ? '#00E676' : '#FFC107' }}>
                                            {t.status}
                                        </div>
                                    </div>
                                </div>
                                {/* Expandable Details */}
                                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '15px', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#888' }}>
                                    <div>Base Fare: {formatCurrency(t.breakdown.base)} | GST: {formatCurrency(t.breakdown.gst)}</div>
                                    <div style={{ color: '#2979FF', cursor: 'pointer', fontWeight: '500' }}>Download Invoice</div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px' }}>
                        <div style={{ height: '300px' }}>
                            <h4 style={{ marginBottom: '20px', color: '#888' }}>Average Monthly Spend</h4>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={spendData}>
                                    <defs>
                                        <linearGradient id="colorSplit" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2979FF" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#2979FF" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#555" />
                                    <YAxis stroke="#555" />
                                    <Tooltip contentStyle={{ background: '#1a1a1a', borderRadius: '8px', border: '1px solid #333' }} />
                                    <Area type="monotone" dataKey="amount" stroke="#2979FF" fillOpacity={1} fill="url(#colorSplit)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <div style={{ height: '300px' }}>
                            <h4 style={{ marginBottom: '20px', color: '#888' }}>Category Split</h4>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                                {categoryData.map(c => (
                                    <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#ccc' }}>
                                        <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: c.color }}></div>
                                        {c.name}: {c.value}%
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
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', display: 'flex', gap: '15px', overflowX: 'auto' }}>
                        <div style={{ minWidth: '150px', background: '#333', padding: '10px', borderRadius: '8px' }}>
                            <div style={{ color: '#00E676', fontWeight: 'bold' }}>50% OFF</div>
                            <div style={{ fontSize: '0.8rem', color: '#aaa' }}>Car Wash</div>
                        </div>
                        <div style={{ minWidth: '150px', background: '#333', padding: '10px', borderRadius: '8px' }}>
                            <div style={{ color: '#2979FF', fontWeight: 'bold' }}>FREE</div>
                            <div style={{ fontSize: '0.8rem', color: '#aaa' }}>1 Hr Parking</div>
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
                            <span style={{ color: '#aaa' }}>Payment PIN for {'>'} ₹500</span>
                            <label className="switch" style={{ width: '36px', height: '20px', position: 'relative', display: 'inline-block' }}>
                                <input type="checkbox" />
                                <span className="slider round" style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#333', borderRadius: '34px' }}>
                                    <span style={{ position: 'absolute', content: '""', height: '14px', width: '14px', left: '4px', bottom: '3px', backgroundColor: 'gray', borderRadius: '50%' }}></span>
                                </span>
                            </label>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#aaa' }}>Daily Limit: ₹2,000</span>
                            <span style={{ color: '#2979FF', fontSize: '0.9rem', cursor: 'pointer' }}>Edit</span>
                        </div>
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
                                background: '#2979FF', color: '#fff',
                                fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'
                            }}
                        >
                            Download Statement <Download size={18} />
                        </button>
                    </div>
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
