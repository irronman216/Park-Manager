import React, { useState } from 'react';
import {
    AlertTriangle, TrendingDown, CreditCard, FileText,
    Package, Droplets, Wrench, Shield, Sparkles,
    ChevronDown, ChevronUp, Check, X, ShoppingCart,
    BarChart3, Zap, Search, Filter
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const C = { 
    magenta: '#E91E63', 
    red: '#ef4444', 
    green: '#22c55e', 
    yellow: '#facc15', 
    orange: '#f97316', 
    blue: '#3b82f6', 
    bg: '#050505', 
    card: '#0a0a0a', 
    border: '#1a1a1a',
    track: '#111'
};

const STOCK_CATEGORIES = [
    {
        name: 'Consumables', icon: '🎫', items: [
            { id: 1, name: 'Thermal Parking Tickets (Roll x500)', stock: 82, max: 100, unit: 'rolls', price: 450, aiForecast: 'Will deplete in 6 days at current print rate.', daysLeft: 6 },
            { id: 2, name: 'Receipt Paper (80mm x 50m)', stock: 15, max: 100, unit: 'rolls', price: 220, aiForecast: 'Current stock will deplete in 4 days based on predicted weekend volume.', daysLeft: 4 },
            { id: 3, name: 'Boom Barrier RFID Tags (Pack x100)', stock: 8, max: 50, unit: 'packs', price: 1800, aiForecast: null, daysLeft: null },
        ]
    },
    {
        name: 'Wash Chemicals', icon: '💧', items: [
            { id: 4, name: 'Premium Carnauba Wash Foam (50L Drum)', stock: 12, max: 100, unit: 'litres', price: 3200, aiForecast: 'Heavy rain forecast this week — usage may drop 30%.', daysLeft: 12 },
            { id: 5, name: 'Tyre Shine Solution (20L)', stock: 45, max: 100, unit: 'litres', price: 1100, aiForecast: null, daysLeft: null },
            { id: 6, name: 'Interior Fragrance Spray (5L)', stock: 5, max: 50, unit: 'litres', price: 650, aiForecast: 'Critically low. Auto-reorder triggered.', daysLeft: 1 },
        ]
    },
    {
        name: 'Hardware Spares', icon: '🔧', items: [
            { id: 7, name: '24V Barrier Motor Relay', stock: 3, max: 20, unit: 'units', price: 1600, aiForecast: null, daysLeft: null },
            { id: 8, name: 'Ultrasonic Sensor Module (HC-SR04)', stock: 18, max: 30, unit: 'units', price: 280, aiForecast: null, daysLeft: null },
            { id: 9, name: 'LED Guidance Arrow Panel', stock: 6, max: 15, unit: 'units', price: 4500, aiForecast: null, daysLeft: null },
        ]
    },
    {
        name: 'PPE & Uniforms', icon: '🦺', items: [
            { id: 10, name: 'High-Vis Safety Vest (Reflective)', stock: 22, max: 30, unit: 'units', price: 350, aiForecast: null, daysLeft: null },
            { id: 11, name: 'Nitrile Gloves (Box x100)', stock: 4, max: 25, unit: 'boxes', price: 480, aiForecast: 'PPE audit this Friday — ensure minimum 10 boxes.', daysLeft: 5 },
            { id: 12, name: 'Steel-Toe Safety Boots (Assorted)', stock: 7, max: 15, unit: 'pairs', price: 2200, aiForecast: null, daysLeft: null },
        ]
    }
];

const INITIAL_POS = [
    { id: 'PO-301', by: 'Rohan K.', dept: 'Service', item: '2x 24V Barrier Motor Relays', cost: 3200, time: '2h ago', fullDate: 'Apr 11, 09:15 PM', status: 'pending' },
    { id: 'PO-302', by: 'Priya M.', dept: 'Valet', item: '5x Boom Barrier RFID Tag Packs', cost: 9000, time: '4h ago', fullDate: 'Apr 11, 07:15 PM', status: 'pending' },
    { id: 'PO-303', by: 'Vikram S.', dept: 'Security', item: '10x Nitrile Gloves (Box)', cost: 4800, time: '6h ago', fullDate: 'Apr 11, 05:15 PM', status: 'pending' },
    { id: 'PO-304', by: 'Anita D.', dept: 'Service', item: '1x Premium Carnauba Wash Foam (50L)', cost: 3200, time: '1d ago', fullDate: 'Apr 10, 09:15 AM', status: 'pending' },
];

const InventoryOrders = () => {
    const [expandedCat, setExpandedCat] = useState('Consumables');
    const [orders, setOrders] = useState(INITIAL_POS);
    const [monthlySpend, setMonthlySpend] = useState(42500);
    const [toast, setToast] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [showCriticalOnly, setShowCriticalOnly] = useState(false);
    const [reorderConfirm, setReorderConfirm] = useState(null);
    const [denyPO, setDenyPO] = useState(null);
    const [denyReason, setDenyReason] = useState('');
    
    const budget = 50000;

    const criticalCount = STOCK_CATEGORIES.reduce((acc, cat) => acc + cat.items.filter(i => (i.stock / i.max) * 100 < 20).length, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending');
    const pendingCount = pendingOrders.length;
    const pendingTotal = pendingOrders.reduce((sum, po) => sum + po.cost, 0);

    const stockColor = (pct) => pct < 20 ? C.red : pct < 50 ? C.yellow : C.green;

    const handleApprove = (id) => {
        const po = orders.find(o => o.id === id);
        if (!po) return;
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'approved' } : o));
        setMonthlySpend(prev => prev + po.cost);
        setToast(`✅ ${po.id} approved — ₹${po.cost.toLocaleString()} deducted`);
        setTimeout(() => setToast(null), 3000);
    };

    const handleDeny = () => {
        if (!denyPO || !denyReason) return;
        setOrders(prev => prev.map(o => o.id === denyPO ? { ...o, status: 'denied', reason: denyReason } : o));
        setToast(`❌ ${denyPO} denied: ${denyReason}`);
        setDenyPO(null);
        setDenyReason('');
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
                    <div style={{ height: '8px', background: '#111', borderRadius: '10px', position: 'relative' }}>
                        <div style={{ width: `${spendPct}%`, height: '100%', background: spendPct > 90 ? C.red : spendPct > 70 ? C.orange : C.magenta, borderRadius: '10px', transition: 'width 0.5s ease' }} />
                        {/* 75% Threshold Marker */}
                        <div style={{ position: 'absolute', left: '75%', top: '-4px', bottom: '-4px', width: '2px', background: '#333', zIndex: 1 }}>
                            <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', fontSize: '9px', color: '#444', fontWeight: 'bold' }}>75%</div>
                        </div>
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
                    <div style={{ padding: '1.5rem 2rem', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>Predictive Stock Matrix</div>
                            <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '4px' }}>Real-time inventory health</div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <div style={{ position: 'relative' }}>
                                <Search size={14} color="#444" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                                <input 
                                    type="text" placeholder="Search items..." 
                                    value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                                    style={{ background: '#0a0a0a', border: `1px solid ${C.border}`, borderRadius: '10px', padding: '8px 12px 8px 32px', fontSize: '0.8rem', color: '#fff', outline: 'none', width: '180px' }}
                                />
                            </div>
                            <button onClick={() => setShowCriticalOnly(!showCriticalOnly)}
                                style={{ padding: '8px 14px', borderRadius: '10px', background: showCriticalOnly ? `${C.red}15` : 'transparent', border: `1px solid ${showCriticalOnly ? C.red : C.border}`, color: showCriticalOnly ? C.red : '#555', fontSize: '0.7rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s' }}>
                                <AlertTriangle size={12} />
                                CRITICAL ONLY
                            </button>
                        </div>
                    </div>

                    {STOCK_CATEGORIES.map(cat => {
                        const isOpen = expandedCat === cat.name;
                        const critItemsInCat = cat.items.filter(i => (i.stock / i.max) * 100 < 20);
                        const critInCat = critItemsInCat.length;
                        
                        // Filtering logic
                        const filteredItems = cat.items.filter(item => {
                            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
                            const matchesCritical = showCriticalOnly ? (item.stock / item.max) * 100 < 20 : true;
                            return matchesSearch && matchesCritical;
                        });

                        if (filteredItems.length === 0 && (searchTerm || showCriticalOnly)) return null;

                        return (
                            <div key={cat.name}>
                                <button onClick={() => setExpandedCat(isOpen ? null : cat.name)}
                                    style={{ width: '100%', padding: '1.2rem 2rem', background: isOpen ? 'rgba(255,255,255,0.02)' : 'transparent', border: 'none', borderBottom: `1px solid ${C.border}`, color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                        <span style={{ fontSize: '1.3rem' }}>{cat.icon}</span>
                                        <div>
                                            <div style={{ fontSize: '0.95rem', fontWeight: '700' }}>{cat.name}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#555' }}>
                                                {cat.items.length} items 
                                                {critInCat > 0 && (
                                                    <span style={{ color: C.red, fontWeight: '800' }}>
                                                        • {critInCat} critical
                                                        {!isOpen && <span style={{ opacity: 0.8, marginLeft: '12px', color: '#888', fontSize: '0.75rem', fontWeight: '500' }}>⚠ {critItemsInCat.slice(0, 2).map(i => i.name.split(' (')[0]).join(', ')}{critInCat > 2 ? '...' : ''}</span>}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {isOpen ? <ChevronUp size={18} color="#555" /> : <ChevronDown size={18} color="#555" />}
                                </button>

                                {isOpen && (
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        {filteredItems.map(item => {
                                            const pct = Math.round((item.stock / item.max) * 100);
                                            const color = stockColor(pct);
                                            const forecastUrgency = item.daysLeft <= 4 ? C.orange : (item.daysLeft >= 6 ? C.green : C.blue);
                                            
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
                                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '10px 12px', background: `${forecastUrgency}08`, borderRadius: '10px', border: `1px solid ${forecastUrgency}22`, transition: 'all 0.3s' }}>
                                                            <Sparkles size={14} color={forecastUrgency} style={{ marginTop: '2px', flexShrink: 0 }} />
                                                            <span style={{ fontSize: '0.75rem', color: forecastUrgency, lineHeight: '1.4', fontWeight: '600' }}>AI Forecast: {item.aiForecast}</span>
                                                        </div>
                                                    )}

                                                    {pct < 30 && (
                                                        <div style={{ marginTop: '12px' }}>
                                                            {reorderConfirm === item.id ? (
                                                                <div style={{ padding: '12px', background: `${C.magenta}11`, borderRadius: '12px', border: `1px solid ${C.magenta}33`, animation: 'slideIn 0.2s' }}>
                                                                    <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: '700', marginBottom: '10px' }}>
                                                                        Reorder 50 {item.unit} · ₹{item.price}/unit = ₹{(item.price * 50).toLocaleString()}
                                                                    </div>
                                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                                        <button onClick={() => setReorderConfirm(null)} style={{ padding: '8px 16px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '8px', color: '#888', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
                                                                        <button onClick={() => { setReorderConfirm(null); setToast(`🛒 Order placed for ${item.name}`); setTimeout(() => setToast(null), 3000); }} style={{ padding: '8px 16px', background: C.magenta, border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.75rem', fontWeight: '900', cursor: 'pointer' }}>Confirm Order</button>
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <button onClick={() => setReorderConfirm(item.id)} style={{ padding: '10px 20px', background: 'transparent', border: `1px solid ${C.magenta}44`, borderRadius: '12px', color: C.magenta, fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}>
                                                                    <ShoppingCart size={15} /> Quick Reorder
                                                                </button>
                                                            )}
                                                        </div>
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
                    <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>Approval Pipeline</div>
                            <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>Stock purchase requests</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: '900', letterSpacing: '1px' }}>{pendingCount} PENDING</div>
                            <div style={{ fontSize: '0.9rem', fontWeight: '900', color: C.magenta }}>₹{pendingTotal.toLocaleString()} total</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {orders.map(po => (
                            <div key={po.id} style={{ padding: '1.2rem 1.5rem', borderBottom: `1px solid ${C.border}`, opacity: (po.status !== 'pending' || (denyPO && denyPO !== po.id)) ? 0.5 : 1, transition: 'opacity 0.3s' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <span style={{ fontSize: '0.65rem', color: C.magenta, fontWeight: '800' }}>{po.id}</span>
                                    <span title={po.fullDate} style={{ fontSize: '0.65rem', color: '#444', fontWeight: '600', cursor: 'help', borderBottom: '1px dotted #333' }}>{po.time}</span>
                                </div>
                                <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#ddd', marginBottom: '4px' }}>{po.item}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: po.status === 'pending' ? '12px' : '2px' }}>
                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>By: {po.by} ({po.dept})</span>
                                    <span style={{ fontSize: '0.95rem', fontWeight: '900', color: '#fff' }}>₹{po.cost.toLocaleString()}</span>
                                </div>

                                {po.status === 'pending' && (
                                    <>
                                                {denyPO === po.id ? (
                                                    <div style={{ marginTop: '12px', padding: '12px', background: `${C.red}08`, borderRadius: '12px', border: `1px solid ${C.red}22`, animation: 'fadeIn 0.2s' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                                            <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: '700' }}>Reason:</span>
                                                            <select value={denyReason} onChange={e => setDenyReason(e.target.value)}
                                                                style={{ flex: 1, padding: '6px 10px', background: '#111', border: `1px solid ${C.border}`, borderRadius: '8px', color: '#fff', fontSize: '0.8rem', outline: 'none' }}>
                                                                <option value="">Select...</option>
                                                                <option value="Over budget">Over budget</option>
                                                                <option value="Duplicate request">Duplicate request</option>
                                                                <option value="Not authorized">Not authorized</option>
                                                                <option value="Other">Other</option>
                                                            </select>
                                                        </div>
                                                        <div style={{ display: 'flex', gap: '8px' }}>
                                                            <button onClick={() => { setDenyPO(null); setDenyReason(''); }}
                                                                style={{ flex: 1, padding: '8px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '8px', color: '#555', fontSize: '0.75rem', fontWeight: 'bold' }}>Cancel</button>
                                                            <button onClick={handleDeny} disabled={!denyReason}
                                                                style={{ flex: 2, padding: '8px', background: C.red, borderRadius: '8px', color: '#fff', border: 'none', fontSize: '0.75rem', fontWeight: '900', cursor: denyReason ? 'pointer' : 'not-allowed', opacity: denyReason ? 1 : 0.5 }}>Confirm Deny</button>
                                                        </div>
                                                    </div>
                                                ) : (
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <button onClick={() => setDenyPO(po.id)}
                                                    style={{ flex: 1, padding: '10px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#888', fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                    <X size={14} /> Deny
                                                </button>
                                                <button onClick={() => handleApprove(po.id)}
                                                    style={{ flex: 2, padding: '10px', background: C.magenta, border: 'none', borderRadius: '12px', color: '#fff', fontSize: '0.78rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', boxShadow: `0 6px 20px ${C.magenta}33` }}>
                                                    <Check size={14} /> Approve PO
                                                </button>
                                            </div>
                                        )}
                                    </>
                                )}
                                
                                {po.status !== 'pending' && (
                                    <div style={{ marginTop: '10px', textAlign: 'center', padding: '10px', borderRadius: '12px', background: po.status === 'approved' ? `${C.green}08` : `${C.red}08`, border: `1px solid ${po.status === 'approved' ? `${C.green}15` : `${C.red}15`}` }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: po.status === 'approved' ? C.green : C.red, letterSpacing: '0.5px' }}>
                                            {po.status === 'approved' ? '✅ PO APPROVED & LOGGED' : `❌ DENIED: ${po.reason}`}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* TOASTS & SCROLL STYLES */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.card, border: `1px solid ${C.border}`, padding: '16px 28px', borderRadius: '16px', fontWeight: '700', fontSize: '0.85rem', color: '#fff', boxShadow: '0 10px 40px rgba(0,0,0,0.8)', zIndex: 999 }}>
                    {toast}
                </div>
            )}

            <style>{`
                @keyframes slideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            `}</style>
        </div>
    );
};

export default InventoryOrders;
