import React, { useState } from 'react';
import {
    AlertTriangle, TrendingDown, CreditCard, FileText,
    Package, Droplets, Wrench, Shield, Sparkles,
    ChevronDown, ChevronUp, Check, X, ShoppingCart,
    BarChart3, Zap
} from 'lucide-react';

const C = { magenta: '#E91E63', red: '#ef4444', green: '#22c55e', yellow: '#facc15', orange: '#f97316', blue: '#3b82f6', bg: '#050505', card: '#0a0a0a', border: '#1a1a1a' };

const STOCK_CATEGORIES = [
    {
        name: 'Consumables', icon: '🎫', items: [
            { id: 1, name: 'Thermal Parking Tickets (Roll x500)', stock: 82, max: 100, unit: 'rolls', price: 450, aiForecast: 'Will deplete in 6 days at current print rate.' },
            { id: 2, name: 'Receipt Paper (80mm x 50m)', stock: 15, max: 100, unit: 'rolls', price: 220, aiForecast: 'Current stock will deplete in 4 days based on predicted weekend volume.' },
            { id: 3, name: 'Boom Barrier RFID Tags (Pack x100)', stock: 8, max: 50, unit: 'packs', price: 1800, aiForecast: null },
        ]
    },
    {
        name: 'Wash Chemicals', icon: '💧', items: [
            { id: 4, name: 'Premium Carnauba Wash Foam (50L Drum)', stock: 12, max: 100, unit: 'litres', price: 3200, aiForecast: 'Heavy rain forecast this week — usage may drop 30%.' },
            { id: 5, name: 'Tyre Shine Solution (20L)', stock: 45, max: 100, unit: 'litres', price: 1100, aiForecast: null },
            { id: 6, name: 'Interior Fragrance Spray (5L)', stock: 5, max: 50, unit: 'litres', price: 650, aiForecast: 'Critically low. Auto-reorder triggered.' },
        ]
    },
    {
        name: 'Hardware Spares', icon: '🔧', items: [
            { id: 7, name: '24V Barrier Motor Relay', stock: 3, max: 20, unit: 'units', price: 1600, aiForecast: null },
            { id: 8, name: 'Ultrasonic Sensor Module (HC-SR04)', stock: 18, max: 30, unit: 'units', price: 280, aiForecast: null },
            { id: 9, name: 'LED Guidance Arrow Panel', stock: 6, max: 15, unit: 'units', price: 4500, aiForecast: null },
        ]
    },
    {
        name: 'PPE & Uniforms', icon: '🦺', items: [
            { id: 10, name: 'High-Vis Safety Vest (Reflective)', stock: 22, max: 30, unit: 'units', price: 350, aiForecast: null },
            { id: 11, name: 'Nitrile Gloves (Box x100)', stock: 4, max: 25, unit: 'boxes', price: 480, aiForecast: 'PPE audit this Friday — ensure minimum 10 boxes.' },
            { id: 12, name: 'Steel-Toe Safety Boots (Assorted)', stock: 7, max: 15, unit: 'pairs', price: 2200, aiForecast: null },
        ]
    }
];

const INITIAL_POS = [
    { id: 'PO-301', by: 'Rohan K.', dept: 'Service', item: '2x 24V Barrier Motor Relays', cost: 3200, time: '2h ago', status: 'pending' },
    { id: 'PO-302', by: 'Priya M.', dept: 'Valet', item: '5x Boom Barrier RFID Tag Packs', cost: 9000, time: '4h ago', status: 'pending' },
    { id: 'PO-303', by: 'Vikram S.', dept: 'Security', item: '10x Nitrile Gloves (Box)', cost: 4800, time: '6h ago', status: 'pending' },
    { id: 'PO-304', by: 'Anita D.', dept: 'Service', item: '1x Premium Carnauba Wash Foam (50L)', cost: 3200, time: '1d ago', status: 'pending' },
];

const InventoryOrders = () => {
    const [expandedCat, setExpandedCat] = useState('Consumables');
    const [orders, setOrders] = useState(INITIAL_POS);
    const [monthlySpend, setMonthlySpend] = useState(42500);
    const [toast, setToast] = useState(null);
    const budget = 50000;

    const criticalCount = STOCK_CATEGORIES.reduce((acc, cat) => acc + cat.items.filter(i => (i.stock / i.max) * 100 < 20).length, 0);
    const pendingCount = orders.filter(o => o.status === 'pending').length;

    const stockColor = (pct) => pct < 20 ? C.red : pct < 50 ? C.yellow : C.green;

    const handleApprove = (id) => {
        const po = orders.find(o => o.id === id);
        if (!po) return;
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'approved' } : o));
        setMonthlySpend(prev => prev + po.cost);
        setToast(`✅ ${po.id} approved — ₹${po.cost.toLocaleString()} deducted from budget`);
        setTimeout(() => setToast(null), 3000);
    };

    const handleDeny = (id) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'denied' } : o));
        setToast(`❌ ${orders.find(o => o.id === id)?.id} denied`);
        setTimeout(() => setToast(null), 3000);
    };

    const spendPct = Math.min((monthlySpend / budget) * 100, 100);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* 1. BURN RATE VITALS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: '1rem' }}>
                {/* Critical Low */}
                <div style={{ background: `${C.red}08`, border: `1px solid ${C.red}22`, borderRadius: '20px', padding: '1.8rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${C.red}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TrendingDown size={28} color={C.red} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>CRITICAL LOW</div>
                        <div style={{ fontSize: '2.2rem', fontWeight: '900', color: C.red, lineHeight: '1.1' }}>{criticalCount} <span style={{ fontSize: '0.9rem', color: '#666' }}>Items</span></div>
                        <div style={{ fontSize: '0.7rem', color: C.red, fontWeight: '600', marginTop: '2px' }}>Needs immediate attention</div>
                    </div>
                </div>

                {/* Monthly Spend */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '20px', padding: '1.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <CreditCard size={20} color={C.magenta} />
                            <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>MONTHLY SPEND</span>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: spendPct > 90 ? C.red : '#888', fontWeight: '700' }}>{spendPct.toFixed(0)}% used</span>
                    </div>
                    <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', marginBottom: '12px' }}>
                        ₹{monthlySpend.toLocaleString()} <span style={{ fontSize: '0.9rem', color: '#555', fontWeight: '600' }}>/ ₹{budget.toLocaleString()}</span>
                    </div>
                    <div style={{ height: '8px', background: '#111', borderRadius: '10px', overflow: 'hidden' }}>
                        <div style={{ width: `${spendPct}%`, height: '100%', background: spendPct > 90 ? C.red : spendPct > 70 ? C.orange : C.magenta, borderRadius: '10px', transition: 'width 0.5s ease' }} />
                    </div>
                </div>

                {/* Pending POs */}
                <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '20px', padding: '1.8rem', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: `${C.magenta}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <FileText size={28} color={C.magenta} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#666', fontWeight: '800', letterSpacing: '1px' }}>PENDING POs</div>
                        <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', lineHeight: '1.1' }}>{pendingCount} <span style={{ fontSize: '0.9rem', color: '#666' }}>Requests</span></div>
                        <div style={{ fontSize: '0.7rem', color: C.magenta, fontWeight: '600', marginTop: '2px' }}>Awaiting your approval</div>
                    </div>
                </div>
            </div>

            {/* MAIN 2-COLUMN GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '1.5rem', alignItems: 'start' }}>

                {/* 2. PREDICTIVE STOCK MATRIX (LEFT) */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Predictive Stock Matrix</div>
                        <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '4px' }}>Real-time inventory health across all categories</div>
                    </div>

                    {STOCK_CATEGORIES.map(cat => {
                        const isOpen = expandedCat === cat.name;
                        const critInCat = cat.items.filter(i => (i.stock / i.max) * 100 < 20).length;
                        return (
                            <div key={cat.name}>
                                <button onClick={() => setExpandedCat(isOpen ? null : cat.name)}
                                    style={{ width: '100%', padding: '1.2rem 2rem', background: isOpen ? 'rgba(255,255,255,0.02)' : 'transparent', border: 'none', borderBottom: `1px solid ${C.border}`, color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                        <span style={{ fontSize: '1.3rem' }}>{cat.icon}</span>
                                        <div>
                                            <div style={{ fontSize: '0.95rem', fontWeight: '700' }}>{cat.name}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#555' }}>{cat.items.length} items {critInCat > 0 && <span style={{ color: C.red, fontWeight: '800' }}>• {critInCat} critical</span>}</div>
                                        </div>
                                    </div>
                                    {isOpen ? <ChevronUp size={18} color="#555" /> : <ChevronDown size={18} color="#555" />}
                                </button>

                                {isOpen && (
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        {cat.items.map(item => {
                                            const pct = Math.round((item.stock / item.max) * 100);
                                            const color = stockColor(pct);
                                            return (
                                                <div key={item.id} style={{ padding: '1.2rem 2rem', borderBottom: `1px solid ${C.border}`, background: pct < 20 ? `${C.red}05` : 'transparent' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                                                        <div style={{ flex: 1 }}>
                                                            <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#ddd' }}>{item.name}</div>
                                                            <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '3px' }}>{item.stock} / {item.max} {item.unit} • ₹{item.price.toLocaleString()}/unit</div>
                                                        </div>
                                                        <div style={{ textAlign: 'right' }}>
                                                            <span style={{ fontSize: '1.1rem', fontWeight: '900', color }}>{pct}%</span>
                                                        </div>
                                                    </div>

                                                    <div style={{ height: '6px', background: '#111', borderRadius: '10px', overflow: 'hidden', marginBottom: item.aiForecast ? '10px' : '0' }}>
                                                        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '10px', transition: 'width 0.4s ease' }} />
                                                    </div>

                                                    {item.aiForecast && (
                                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '10px 12px', background: `${C.blue}08`, borderRadius: '10px', border: `1px solid ${C.blue}15` }}>
                                                            <Sparkles size={14} color={C.blue} style={{ marginTop: '2px', flexShrink: 0 }} />
                                                            <span style={{ fontSize: '0.75rem', color: '#8ab4f8', lineHeight: '1.4' }}>AI Forecast: {item.aiForecast}</span>
                                                        </div>
                                                    )}

                                                    {pct < 30 && (
                                                        <button style={{ marginTop: '10px', padding: '8px 16px', background: 'transparent', border: `1px solid ${C.magenta}44`, borderRadius: '10px', color: C.magenta, fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <ShoppingCart size={14} /> Quick Reorder
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* 3. APPROVAL PIPELINE (RIGHT) */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                        <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>Approval Pipeline</div>
                        <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>Purchase requests awaiting sign-off</div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {orders.map(po => (
                            <div key={po.id} style={{ padding: '1.2rem 1.5rem', borderBottom: `1px solid ${C.border}`, opacity: po.status !== 'pending' ? 0.5 : 1, transition: 'opacity 0.3s' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <span style={{ fontSize: '0.65rem', color: C.magenta, fontWeight: '800' }}>{po.id}</span>
                                    <span style={{ fontSize: '0.65rem', color: '#444' }}>{po.time}</span>
                                </div>
                                <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#ddd', marginBottom: '4px' }}>{po.item}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>By: {po.by} ({po.dept})</span>
                                    <span style={{ fontSize: '0.95rem', fontWeight: '900', color: '#fff' }}>₹{po.cost.toLocaleString()}</span>
                                </div>

                                {po.status === 'pending' ? (
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button onClick={() => handleDeny(po.id)}
                                            style={{ flex: 1, padding: '10px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#888', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                            <X size={14} /> Deny
                                        </button>
                                        <button onClick={() => handleApprove(po.id)}
                                            style={{ flex: 2, padding: '10px', background: C.magenta, border: 'none', borderRadius: '12px', color: '#fff', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', boxShadow: `0 6px 20px ${C.magenta}33` }}>
                                            <Check size={14} /> Approve PO
                                        </button>
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '8px', borderRadius: '10px', background: po.status === 'approved' ? `${C.green}11` : `${C.red}11`, border: `1px solid ${po.status === 'approved' ? `${C.green}22` : `${C.red}22`}` }}>
                                        <span style={{ fontSize: '0.78rem', fontWeight: '800', color: po.status === 'approved' ? C.green : C.red }}>
                                            {po.status === 'approved' ? '✅ APPROVED' : '❌ DENIED'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.card, border: `1px solid ${C.border}`, padding: '16px 28px', borderRadius: '16px', fontWeight: '700', fontSize: '0.85rem', color: '#fff', boxShadow: '0 10px 40px rgba(0,0,0,0.8)', zIndex: 999 }}>
                    {toast}
                </div>
            )}
        </div>
    );
};

export default InventoryOrders;
