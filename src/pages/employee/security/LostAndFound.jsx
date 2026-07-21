import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    Package, Camera, Clock, MapPin, User, Tag, Gem, AlertTriangle, 
    CheckCircle, X, Search, Grid, List as ListIcon, Eye, Edit2, 
    ShieldAlert, Smartphone, Shirt, Briefcase, Key, Box, FileText, 
    Watch, Info, ChevronDown
} from 'lucide-react';

const LostAndFound = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchLostAndFound).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [LostAndFound]:", data);
            }
        });
    }, []);

    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // ────────────────────────────────────────────────────────────────────────
    // MOCK DATA
    // ────────────────────────────────────────────────────────────────────────
    const [items, setItems] = useState([
        { id: 'LNF-8842', name: 'iPhone 14 Pro', category: 'Electronics', desc: 'Black case, cracked screen corner', location: 'Zone B', foundBy: 'Guard Smith', date: Date.now() - 3600000 * 2, status: 'Unclaimed', highValue: true, condition: 'Damaged', timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 2, user: 'Guard Smith' }, { step: 'Stored in Locker A', time: Date.now() - 3600000 * 1.5, user: 'Supervisor JD' }] },
        { id: 'LNF-8841', name: 'Leather Wallet', category: 'Other', desc: 'Brown leather, contains ID', location: 'Main Gate', foundBy: 'Public Drop-off', date: Date.now() - 3600000 * 24 * 8, status: 'Unclaimed', highValue: true, condition: 'Good', timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 24 * 8, user: 'Guard Jones' }] },
        { id: 'LNF-8840', name: 'Toyota Car Keys', category: 'Keys', desc: 'With a blue lanyard', location: 'Parking L2', foundBy: 'Guard Davis', date: Date.now() - 3600000 * 24 * 35, status: 'Unclaimed', highValue: false, condition: 'Good', timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 24 * 35, user: 'Guard Davis' }] },
        { id: 'LNF-8839', name: 'MacBook Air', category: 'Electronics', desc: 'Silver, 13 inch', location: 'VIP Wing', foundBy: 'Guard Smith', date: Date.now() - 3600000 * 5, status: 'Claimed', highValue: true, condition: 'Good', claimedBy: 'Michael T.', claimTime: Date.now() - 3600000 * 1, timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 5, user: 'Guard Smith' }, { step: 'Claimed', time: Date.now() - 3600000 * 1, user: 'Supervisor JD' }] },
        { id: 'LNF-8838', name: 'North Face Jacket', category: 'Clothing', desc: 'Black rain jacket, size L', location: 'Zone A', foundBy: 'Guard Jones', date: Date.now() - 3600000 * 24 * 14, status: 'Handed to Police', highValue: false, condition: 'Good', timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 24 * 14, user: 'Guard Jones' }, { step: 'Handed to Police', time: Date.now() - 3600000 * 24 * 2, user: 'Admin' }] },
        { id: 'LNF-8837', name: 'Sunglasses', category: 'Clothing', desc: 'Ray-Ban aviators', location: 'Zone C', foundBy: 'Public Drop-off', date: Date.now() - 3600000 * 6, status: 'Unclaimed', highValue: false, condition: 'Good', timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 6, user: 'Guard Davis' }] },
        { id: 'LNF-8836', name: 'Passport', category: 'Documents', desc: 'US Passport', location: 'Gate Area', foundBy: 'Guard Smith', date: Date.now() - 3600000 * 24 * 2, status: 'Unclaimed', highValue: true, condition: 'Good', timeline: [{ step: 'Logged', time: Date.now() - 3600000 * 24 * 2, user: 'Guard Smith' }] },
    ]);

    // ────────────────────────────────────────────────────────────────────────
    // STATE
    // ────────────────────────────────────────────────────────────────────────
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterStatusTime, setFilterStatusTime] = useState('All');
    
    // Modals & Drawers
    const [isViewDrawer, setIsViewDrawer] = useState(false);
    const [isLogModal, setIsLogModal] = useState(false);
    const [isClaimModal, setIsClaimModal] = useState(false);
    const [isPoliceModal, setIsPoliceModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    // Form States
    const [quickLogForm, setQuickLogForm] = useState({ name: '', category: 'Electronics', desc: '', location: 'Zone A', highValue: false, photoPreview: null });
    const [claimForm, setClaimForm] = useState({ claimedBy: '', idVerified: false, contact: '', relationship: 'Owner' });
    const [policeForm, setPoliceForm] = useState({ officerName: '', badgeNumber: '', station: '', reference: '' });

    // ────────────────────────────────────────────────────────────────────────
    // HELPERS
    // ────────────────────────────────────────────────────────────────────────
    const formatElapsed = (ms) => {
        const diff = Date.now() - ms;
        const days = Math.floor(diff / 86400000);
        if (days > 0) return `${days}d ago`;
        const hrs = Math.floor(diff / 3600000);
        if (hrs > 0) return `${hrs}h ago`;
        const mins = Math.floor((diff % 3600000) / 60000);
        if (mins < 1) return 'Just now';
        return `${mins}m ago`;
    };

    const getDaysOld = (ms) => Math.floor((Date.now() - ms) / 86400000);

    const getCategoryIcon = (cat) => {
        switch (cat) {
            case 'Electronics': return <Smartphone size={14} />;
            case 'Clothing': return <Shirt size={14} />;
            case 'Bags': return <Briefcase size={14} />;
            case 'Jewellery': return <Watch size={14} />;
            case 'Documents': return <FileText size={14} />;
            case 'Keys': return <Key size={14} />;
            default: return <Box size={14} />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Unclaimed': return '#00BFA5'; // Teal
            case 'Claimed': return '#00E676'; // Green
            case 'Handed to Police': return '#2979FF'; // Blue
            case 'Destroyed': return '#ef4444'; // Red
            default: return '#888';
        }
    };

    const getRowBorder = (item) => {
        if (item.status === 'Unclaimed') {
            const days = getDaysOld(item.date);
            if (days >= 30) return '2px solid #ef4444';
            if (item.highValue) return '2px solid #FFC107';
            return '2px solid #00BFA5';
        }
        if (item.status === 'Claimed') return '2px solid rgba(0, 230, 118, 0.3)';
        if (item.status === 'Handed to Police') return '2px solid rgba(41, 121, 255, 0.3)';
        return '2px solid transparent';
    };

    const getRowClass = (item) => {
        if (item.status === 'Unclaimed' && getDaysOld(item.date) >= 30) return 'pulse-border-red';
        if (item.status === 'Unclaimed' && item.highValue) return 'pulse-border-amber';
        return '';
    };

    // ────────────────────────────────────────────────────────────────────────
    // FILTERING
    // ────────────────────────────────────────────────────────────────────────
    let filteredItems = items;
    if (filterCategory !== 'All') {
        filteredItems = filteredItems.filter(i => i.category === filterCategory);
    }
    if (filterStatusTime !== 'All') {
        if (['Unclaimed', 'Claimed', 'Handed to Police', 'Destroyed'].includes(filterStatusTime)) {
            filteredItems = filteredItems.filter(i => i.status === filterStatusTime);
        } else if (filterStatusTime === 'Today') {
            filteredItems = filteredItems.filter(i => getDaysOld(i.date) === 0);
        } else if (filterStatusTime === 'This Shift') {
            filteredItems = filteredItems.filter(i => (Date.now() - i.date) < 28800000);
        } else if (filterStatusTime === 'This Week') {
            filteredItems = filteredItems.filter(i => getDaysOld(i.date) <= 7);
        } else if (filterStatusTime === '30+ Days') {
            filteredItems = filteredItems.filter(i => getDaysOld(i.date) >= 30);
        }
    }

    // Right panel specific filters
    const agingItems = items.filter(i => i.status === 'Unclaimed' && getDaysOld(i.date) >= 7).sort((a,b) => a.date - b.date);
    const recentClaims = items.filter(i => i.status === 'Claimed').sort((a,b) => b.claimTime - a.claimTime).slice(0, 4);

    // ────────────────────────────────────────────────────────────────────────
    // ACTIONS
    // ────────────────────────────────────────────────────────────────────────
    const handleQuickLog = () => {
        if (!quickLogForm.name) return showToast('Item name required', 'error');
        const newItem = {
            id: `LNF-${Math.floor(Math.random() * 1000) + 8000}`,
            name: quickLogForm.name,
            category: quickLogForm.category,
            desc: quickLogForm.desc || 'No description',
            location: quickLogForm.location,
            foundBy: 'You (Guard)',
            date: Date.now(),
            status: 'Unclaimed',
            highValue: quickLogForm.highValue,
            condition: 'Good',
            photo: quickLogForm.photoPreview,
            timeline: [{ step: 'Logged', time: Date.now(), user: 'You' }]
        };
        setItems([newItem, ...items]);
        setQuickLogForm({ name: '', category: 'Electronics', desc: '', location: 'Zone A', highValue: false, photoPreview: null });
        showToast('Item logged successfully', 'success');
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setQuickLogForm(prev => ({ ...prev, photoPreview: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleClaim = () => {
        if (!claimForm.idVerified) return showToast('ID Verification required', 'error');
        if (!claimForm.claimedBy) return showToast('Claimant name required', 'error');
        setItems(items.map(i => i.id === selectedItem.id ? { ...i, status: 'Claimed', claimedBy: claimForm.claimedBy, claimTime: Date.now() } : i));
        setIsClaimModal(false);
        setIsViewDrawer(false);
        setClaimForm({ claimedBy: '', idVerified: false, contact: '', relationship: 'Owner' });
        showToast('Item marked as claimed', 'success');
    };

    const handlePolice = () => {
        if (!policeForm.officerName || !policeForm.badgeNumber) return showToast('Officer details required', 'error');
        setItems(items.map(i => i.id === selectedItem.id ? { ...i, status: 'Handed to Police' } : i));
        setIsPoliceModal(false);
        setIsViewDrawer(false);
        setPoliceForm({ officerName: '', badgeNumber: '', station: '', reference: '' });
        showToast('Item handed over to Police', 'success');
    };

    return (
        <div className="security-dashboard fade-in" style={{ padding: '24px', color: '#fff', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', background: toast.type === 'error' ? '#ef4444' : '#00E676', color: '#000', padding: '12px 24px', borderRadius: '30px', fontWeight: 'bold', zIndex: 9999, boxShadow: '0 10px 20px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: '8px', animation: 'fadeIn 0.2s ease-out' }}>
                    {toast.type === 'error' ? <AlertTriangle size={16} /> : <CheckCircle size={16} />} {toast.message}
                </div>
            )}

            {/* TOP BAR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px', color: '#fff' }}>
                    <Package size={28} color="#00BFA5" /> LOST & FOUND
                </h1>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase', marginBottom: '4px' }}>Total Items</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ccc' }}>{items.length}</div>
                    </div>
                    <div className="glass-panel pulse-border-teal" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px', border: '1px solid #00BFA5' }}>
                        <div style={{ fontSize: '0.65rem', color: '#00BFA5', textTransform: 'uppercase', marginBottom: '4px' }}>Unclaimed</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{items.filter(i => i.status === 'Unclaimed').length}</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#00E676', textTransform: 'uppercase', marginBottom: '4px' }}>Claimed Today</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>{items.filter(i => i.status === 'Claimed' && getDaysOld(i.claimTime) === 0).length}</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#FFC107', textTransform: 'uppercase', marginBottom: '4px' }}>High Value</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FFC107' }}>{items.filter(i => i.highValue && i.status === 'Unclaimed').length}</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#ef4444', textTransform: 'uppercase', marginBottom: '4px' }}>Overdue (30+)</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ef4444' }}>{items.filter(i => i.status === 'Unclaimed' && getDaysOld(i.date) >= 30).length}</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', textAlign: 'center', minWidth: '90px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#2979FF', textTransform: 'uppercase', marginBottom: '4px' }}>Logged This Shift</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2979FF' }}>{items.filter(i => (Date.now() - i.date) < 28800000).length}</div>
                    </div>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px' }}>
                
                {/* LEFT COLUMN - CATALOG */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {/* Header & Controls */}
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>LOST & FOUND CATALOG</h2>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00BFA5', boxShadow: '0 0 10px #00BFA5' }}></div>
                                </div>
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '2px' }}>
                                        <button onClick={() => setViewMode('table')} style={{ padding: '6px 10px', borderRadius: '6px', border: 'none', background: viewMode === 'table' ? 'rgba(0,191,165,0.2)' : 'transparent', color: viewMode === 'table' ? '#00BFA5' : '#888', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><ListIcon size={16}/></button>
                                        <button onClick={() => setViewMode('grid')} style={{ padding: '6px 10px', borderRadius: '6px', border: 'none', background: viewMode === 'grid' ? 'rgba(0,191,165,0.2)' : 'transparent', color: viewMode === 'grid' ? '#00BFA5' : '#888', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Grid size={16}/></button>
                                    </div>
                                    <button className="btn-cyber" style={{ background: 'rgba(0,191,165,0.1)', color: '#00BFA5', border: '1px solid #00BFA5', padding: '8px 16px', fontWeight: 'bold' }} onClick={() => setIsLogModal(true)}>+ Log New Item</button>
                                </div>
                            </div>

                            {/* Filters */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                                    {['All', 'Electronics', 'Clothing', 'Bags', 'Jewellery', 'Documents', 'Keys', 'Other'].map(f => (
                                        <button key={f} onClick={() => setFilterCategory(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', background: filterCategory === f ? '#00BFA5' : 'transparent', border: `1px solid ${filterCategory === f ? '#00BFA5' : 'rgba(255,255,255,0.1)'}`, color: filterCategory === f ? '#000' : '#888', cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: filterCategory === f ? 'bold' : 'normal' }}>{f}</button>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', alignItems: 'center', paddingBottom: '4px' }} className="custom-scroll">
                                    {['All', 'Unclaimed', 'Claimed', 'Handed to Police', 'Destroyed'].map(f => (
                                        <button key={f} onClick={() => setFilterStatusTime(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', background: filterStatusTime === f ? '#00BFA5' : 'transparent', border: `1px solid ${filterStatusTime === f ? '#00BFA5' : 'rgba(255,255,255,0.1)'}`, color: filterStatusTime === f ? '#000' : '#888', cursor: 'pointer', fontWeight: filterStatusTime === f ? 'bold' : 'normal' }}>{f}</button>
                                    ))}
                                    <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)', margin: '0 8px' }}></div>
                                    {['Today', 'This Shift', 'This Week'].map(f => (
                                        <button key={f} onClick={() => setFilterStatusTime(f)} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', background: filterStatusTime === f ? 'rgba(41,121,255,0.1)' : 'transparent', border: `1px solid ${filterStatusTime === f ? '#2979FF' : 'rgba(255,255,255,0.1)'}`, color: filterStatusTime === f ? '#2979FF' : '#888', cursor: 'pointer' }}>{f}</button>
                                    ))}
                                    <button onClick={() => setFilterStatusTime('30+ Days')} style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.7rem', background: filterStatusTime === '30+ Days' ? 'rgba(239,68,68,0.1)' : 'transparent', border: `1px solid ${filterStatusTime === '30+ Days' ? '#ef4444' : 'rgba(239,68,68,0.3)'}`, color: filterStatusTime === '30+ Days' ? '#ef4444' : '#ef4444', cursor: 'pointer' }}>30+ Days</button>
                                </div>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div style={{ width: '100%', overflowX: 'auto' }}>
                            {filteredItems.length === 0 ? (
                                <div style={{ padding: '60px 40px', textAlign: 'center', color: '#888', border: '1px dashed #00BFA5', margin: '20px', borderRadius: '12px', background: 'rgba(0,191,165,0.02)' }}>
                                    <Package size={48} color="#00BFA5" style={{ opacity: 0.5, marginBottom: '16px' }} />
                                    <div style={{ fontSize: '1.1rem', color: '#00BFA5', marginBottom: '8px' }}>No items found</div>
                                    <div style={{ fontSize: '0.85rem' }}>No items match the current filters.</div>
                                    <div style={{ marginTop: '16px' }}>
                                        <span style={{ color: '#fff', textDecoration: 'underline', cursor: 'pointer' }} onClick={() => { setFilterCategory('All'); setFilterStatusTime('All'); }}>Clear Filters</span>
                                    </div>
                                </div>
                            ) : viewMode === 'table' ? (
                                <table style={{ width: '100%', minWidth: '900px', textAlign: 'left', borderCollapse: 'separate', borderSpacing: 0, tableLayout: 'fixed' }}>
                                    <thead>
                                        <tr style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                            <th style={{ padding: '10px 16px', width: '100px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>ID</th>
                                            <th style={{ padding: '10px', width: '48px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>PIC</th>
                                            <th style={{ padding: '10px', width: '160px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>ITEM</th>
                                            <th style={{ padding: '10px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>DESCRIPTION</th>
                                            <th style={{ padding: '10px', width: '110px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>FOUND AT</th>
                                            <th style={{ padding: '10px', width: '130px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>FOUND BY</th>
                                            <th style={{ padding: '10px', width: '110px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>DATE LOGGED</th>
                                            <th style={{ padding: '10px', width: '120px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>STATUS</th>
                                            <th style={{ padding: '10px 16px', textAlign: 'right', width: '120px', position: 'sticky', top: 0, background: '#111', zIndex: 10, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredItems.map(item => (
                                            <tr key={item.id} className={`table-row-hover ${getRowClass(item)}`} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', borderLeft: getRowBorder(item), opacity: item.status !== 'Unclaimed' ? 0.7 : 1 }}>
                                                <td style={{ padding: '10px 16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00BFA5' }}>{item.id}</td>
                                                <td style={{ padding: '10px' }}>
                                                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', overflow: 'hidden' }}>
                                                        {item.photo ? <img src={item.photo} alt="Item" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Camera size={14} />}
                                                    </div>
                                                </td>
                                                <td style={{ padding: '10px' }}>
                                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        {item.name} {item.highValue && <Gem size={12} color="#FFC107" title="High Value" />}
                                                    </div>
                                                    <div style={{ fontSize: '0.65rem', color: '#888', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        {getCategoryIcon(item.category)} {item.category}
                                                    </div>
                                                </td>
                                                <td style={{ padding: '10px', color: '#aaa', fontSize: '0.8rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={item.desc}>{item.desc}</td>
                                                <td style={{ padding: '10px' }}>
                                                    <span style={{ padding: '2px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', fontSize: '0.7rem', display: 'inline-block', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.location}>{item.location}</span>
                                                </td>
                                                <td style={{ padding: '10px' }}>
                                                    {item.foundBy === 'Public Drop-off' ? (
                                                        <span style={{ fontStyle: 'italic', color: '#888', fontSize: '0.75rem' }}>Public Drop-off</span>
                                                    ) : (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={12} color="#ccc"/></div>
                                                            <span style={{ fontSize: '0.75rem', color: '#ccc' }}>{item.foundBy}</span>
                                                        </div>
                                                    )}
                                                </td>
                                                <td style={{ padding: '10px', color: '#aaa', fontSize: '0.75rem' }}>
                                                    <div style={{ color: '#ccc' }}>{getDaysOld(item.date) === 0 ? 'Today' : new Date(item.date).toLocaleDateString()}</div>
                                                    <div style={{ fontSize: '0.65rem', color: '#666' }}>{new Date(item.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</div>
                                                </td>
                                                <td style={{ padding: '10px' }}>
                                                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: getStatusColor(item.status), background: `${getStatusColor(item.status)}22`, padding: '4px 8px', borderRadius: '4px', whiteSpace: 'nowrap' }}>{item.status === 'Handed to Police' ? '→ Police' : item.status}</span>
                                                </td>
                                                <td style={{ padding: '10px 16px', textAlign: 'right' }}>
                                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                        <button className="icon-btn" title="View Details" style={{ background: 'rgba(255,255,255,0.05)', color: '#00BFA5', padding: '6px', borderRadius: '6px' }} onClick={() => { setSelectedItem(item); setIsViewDrawer(true); }}><Eye size={14}/></button>
                                                        {item.status === 'Unclaimed' && <button className="icon-btn" title="Edit" style={{ background: 'rgba(255,255,255,0.05)', color: '#aaa', padding: '6px', borderRadius: '6px' }} onClick={() => { setSelectedItem(item); setQuickLogForm({name: item.name, category: item.category, desc: item.desc, location: item.location, highValue: item.highValue, photoPreview: item.photo || null}); setIsLogModal(true); }}><Edit2 size={14}/></button>}
                                                        {item.status === 'Unclaimed' && (
                                                            <button className="icon-btn" title="Mark Claimed" style={{ background: 'rgba(0,230,118,0.1)', color: '#00E676', border: '1px solid rgba(0,230,118,0.3)', padding: '6px', borderRadius: '6px' }} onClick={() => { setSelectedItem(item); setIsClaimModal(true); }}><CheckCircle size={14}/></button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', padding: '16px' }}>
                                    {filteredItems.map(item => (
                                        <div key={item.id} className="glass-panel" style={{ border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', borderLeft: getRowBorder(item), opacity: item.status !== 'Unclaimed' ? 0.7 : 1 }}>
                                            <div style={{ height: '120px', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                                                {item.photo ? <img src={item.photo} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} /> : getCategoryIcon(item.category)}
                                                <div style={{ position: 'absolute', top: '8px', left: '8px', background: 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.65rem', color: '#00BFA5', zIndex: 2 }}>{item.id}</div>
                                                {item.highValue && <div style={{ position: 'absolute', top: '8px', right: '8px', zIndex: 2 }}><Gem size={14} color="#FFC107" /></div>}
                                            </div>
                                            <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={item.name}>{item.name}</div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                                    <span style={{ fontSize: '0.65rem', color: '#888', display: 'flex', alignItems: 'center', gap: '4px' }}>{getCategoryIcon(item.category)} {item.category}</span>
                                                    <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: getStatusColor(item.status) }}>{item.status === 'Handed to Police' ? '→ Police' : item.status}</span>
                                                </div>
                                                <div style={{ fontSize: '0.7rem', color: '#aaa', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={10}/> {item.location}</div>
                                                <div style={{ fontSize: '0.7rem', color: '#666', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={10}/> {getDaysOld(item.date) === 0 ? 'Today' : new Date(item.date).toLocaleDateString()}</div>
                                                
                                                <div style={{ marginTop: 'auto' }}>
                                                    <button className="btn-cyber btn-outline" style={{ width: '100%', padding: '8px', fontSize: '0.75rem', borderColor: 'rgba(0,191,165,0.3)', color: '#00BFA5' }} onClick={() => { setSelectedItem(item); setIsViewDrawer(true); }}>View</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minHeight: 0, overflowY: 'auto' }} className="custom-scroll">
                    
                    {/* Card 1 - Log New Item (Quick) */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Package size={16} color="#00BFA5" /> LOG ITEM
                        </h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Item Name</label>
                                <input type="text" className="cyber-input-small" placeholder="e.g. iPhone 14 Pro" value={quickLogForm.name} onChange={e => setQuickLogForm({...quickLogForm, name: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Category</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                    {['Electronics', 'Clothing', 'Bags', 'Jewellery', 'Documents', 'Keys', 'Other'].map(c => (
                                        <div key={c} onClick={() => setQuickLogForm({...quickLogForm, category: c})} style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.65rem', background: quickLogForm.category === c ? '#00BFA5' : 'rgba(255,255,255,0.05)', color: quickLogForm.category === c ? '#000' : '#aaa', cursor: 'pointer', fontWeight: quickLogForm.category === c ? 'bold' : 'normal' }}>{c}</div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Description</label>
                                <input type="text" className="cyber-input-small" placeholder="Short description..." value={quickLogForm.desc} onChange={e => setQuickLogForm({...quickLogForm, desc: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                                <div style={{ marginTop: '8px' }}>
                                    <label style={{ display: 'block', background: 'transparent', border: '1px dashed rgba(255,255,255,0.2)', color: '#888', padding: '6px 0', width: '100%', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                                        <input type="file" hidden accept="image/*" onChange={handlePhotoUpload} />
                                        {quickLogForm.photoPreview ? (
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#00BFA5' }}>
                                                <CheckCircle size={14} /> Photo Added
                                                <img src={quickLogForm.photoPreview} alt="Preview" style={{ width: '24px', height: '24px', objectFit: 'cover', borderRadius: '4px', marginLeft: 'auto', marginRight: '8px' }} />
                                            </div>
                                        ) : (
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                                <Camera size={14} /> Add Photo (optional)
                                            </div>
                                        )}
                                    </label>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Found At</label>
                                    <div style={{ position: 'relative' }}>
                                        <select className="cyber-input-small custom-select" value={quickLogForm.location} onChange={e => setQuickLogForm({...quickLogForm, location: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                            <option>Zone A</option><option>Zone B</option><option>Main Gate</option><option>Parking L2</option>
                                        </select>
                                        <ChevronDown size={12} color="#888" style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Found By</label>
                                    <div style={{ position: 'relative' }}>
                                        <select className="cyber-input-small custom-select" style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                            <option>You (Guard)</option>
                                            <option>Guard Smith</option>
                                            <option>Public Drop-off</option>
                                        </select>
                                        <ChevronDown size={12} color="#888" style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', background: 'rgba(255,193,7,0.05)', border: '1px solid rgba(255,193,7,0.2)', borderRadius: '6px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Gem size={14} color="#FFC107" />
                                    <span style={{ fontSize: '0.75rem', color: '#FFC107' }}>High Value Item</span>
                                </div>
                                <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '20px', borderRadius: '10px', background: quickLogForm.highValue ? '#FFC107' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative', transition: '0.2s' }}>
                                    <input type="checkbox" style={{ display: 'none' }} checked={quickLogForm.highValue} onChange={e => setQuickLogForm({...quickLogForm, highValue: e.target.checked})} />
                                    <div style={{ width: '16px', height: '16px', background: '#000', borderRadius: '50%', position: 'absolute', left: quickLogForm.highValue ? '18px' : '2px', transition: '0.2s' }}></div>
                                </label>
                            </div>
                            <button className="btn-cyber" style={{ background: '#00BFA5', color: '#000', fontWeight: 'bold', width: '100%', padding: '10px', marginTop: '4px' }} onClick={handleQuickLog}>LOG ITEM</button>
                        </div>
                    </div>

                    {/* Card 2 - Aging Items */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>AGING ITEMS</h3>
                            <div style={{ background: 'rgba(255,193,7,0.2)', color: '#FFC107', fontSize: '0.7rem', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>{agingItems.length}</div>
                        </div>
                        
                        {agingItems.length === 0 ? (
                            <div style={{ fontSize: '0.8rem', color: '#00E676', textAlign: 'center', padding: '10px', background: 'rgba(0,230,118,0.05)', borderRadius: '8px' }}>No items aging past 7 days ✓</div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {agingItems.map(item => {
                                    const days = getDaysOld(item.date);
                                    const isRed = days >= 30;
                                    return (
                                        <div key={item.id} style={{ padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', borderLeft: `2px solid ${isRed ? '#ef4444' : '#FFC107'}` }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.7rem', color: '#00BFA5' }}>{item.id}</span>
                                                <span style={{ fontSize: '0.7rem', color: isRed ? '#ef4444' : '#FFC107', fontWeight: 'bold' }}>{days} days unclaimed</span>
                                            </div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{item.name}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>{item.category}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={10}/> {item.location}</span>
                                            </div>
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.7rem', color: '#FFC107', borderColor: 'rgba(255,193,7,0.3)' }} onClick={() => showToast('Flagged for Review', 'success')}>Flag for Review</button>
                                                <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '6px', fontSize: '0.7rem', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)' }} onClick={() => { setSelectedItem(item); setIsPoliceModal(true); }}>Hand to Police</button>
                                            </div>
                                        </div>
                                    )
                                })}
                                <div style={{ fontSize: '0.65rem', color: '#666', textAlign: 'center', marginTop: '4px', fontStyle: 'italic' }}>Items unclaimed 30+ days are eligible for disposal per policy</div>
                            </div>
                        )}
                    </div>

                    {/* Card 3 - Recently Claimed */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 10px #00E676' }}></div>
                            <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>RECENTLY CLAIMED</h3>
                        </div>
                        
                        {recentClaims.length === 0 ? (
                            <div style={{ fontSize: '0.8rem', color: '#888', textAlign: 'center', padding: '10px' }}>No items claimed yet today</div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {recentClaims.map(item => (
                                    <div key={item.id} style={{ padding: '10px 12px', background: 'rgba(0,230,118,0.02)', borderRadius: '8px', borderLeft: '2px solid rgba(0,230,118,0.2)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.7rem', color: '#00BFA5' }}>{item.id}</span>
                                            <span style={{ fontSize: '0.65rem', color: '#888' }}>{formatElapsed(item.claimTime)}</span>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{item.name} {item.highValue && <Gem size={12} color="#FFC107" title="High Value" />}</div>
                                        <div style={{ fontSize: '0.65rem', color: '#888', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>{item.category}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={10}/> {item.location}</span>
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: '#00E676' }}>Claimed by {item.claimedBy || 'Owner'}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>

            {/* ────────────────────────────────────────────────────────────────────────
                MODALS & DRAWERS
                ──────────────────────────────────────────────────────────────────────── */}

            {/* View Detail Drawer */}
            {isViewDrawer && selectedItem && (
                <>
                    <div className="drawer-overlay" onClick={() => setIsViewDrawer(false)}></div>
                    <div className="drawer-content">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', color: '#00BFA5', fontWeight: '900' }}>{selectedItem.id}</div>
                            <button onClick={() => setIsViewDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>

                        {/* Photo Box */}
                        <div style={{ width: '100%', height: '200px', background: 'rgba(0,0,0,0.5)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                            {selectedItem.photo ? <img src={selectedItem.photo} alt="Item" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Camera size={48} color="#444" />}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>{selectedItem.name}</div>
                            {selectedItem.highValue && <Gem size={18} color="#FFC107" />}
                        </div>
                        
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                            <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: '#ccc', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>{getCategoryIcon(selectedItem.category)} {selectedItem.category}</span>
                            <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', color: '#ccc', padding: '4px 8px', borderRadius: '4px' }}>{selectedItem.condition}</span>
                            <span style={{ fontSize: '0.75rem', background: `${getStatusColor(selectedItem.status)}22`, color: getStatusColor(selectedItem.status), padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>{selectedItem.status}</span>
                        </div>

                        <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '24px' }}>
                            <div style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.5' }}>{selectedItem.desc}</div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Found At</div>
                                <div style={{ fontSize: '0.85rem' }}>{selectedItem.location}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Found By</div>
                                <div style={{ fontSize: '0.85rem', fontStyle: selectedItem.foundBy === 'Public Drop-off' ? 'italic' : 'normal', color: selectedItem.foundBy === 'Public Drop-off' ? '#888' : '#fff' }}>{selectedItem.foundBy}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Date Logged</div>
                                <div style={{ fontSize: '0.85rem' }}>{new Date(selectedItem.date).toLocaleDateString()}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#888', marginBottom: '4px' }}>Time</div>
                                <div style={{ fontSize: '0.85rem' }}>{new Date(selectedItem.date).toLocaleTimeString()}</div>
                            </div>
                        </div>

                        <h4 className="detail-label">STATUS TIMELINE</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px', paddingLeft: '8px', borderLeft: '2px solid rgba(255,255,255,0.1)', marginLeft: '8px' }}>
                            {selectedItem.timeline.map((t, idx) => (
                                <div key={idx} style={{ position: 'relative' }}>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: idx === selectedItem.timeline.length - 1 ? getStatusColor(selectedItem.status) : '#444', position: 'absolute', left: '-14px', top: '4px' }}></div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>{t.step}</div>
                                    <div style={{ fontSize: '0.7rem', color: '#888', marginTop: '2px' }}>{new Date(t.time).toLocaleString()} • {t.user}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: 'auto', display: 'flex', gap: '12px' }}>
                            {selectedItem.status === 'Unclaimed' && (
                                <>
                                    <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#ccc' }} onClick={() => { setIsViewDrawer(false); setQuickLogForm({name: selectedItem.name, category: selectedItem.category, desc: selectedItem.desc, location: selectedItem.location, highValue: selectedItem.highValue, photoPreview: selectedItem.photo || null}); setIsLogModal(true); }}>Edit</button>
                                    <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px', color: '#2979FF', borderColor: 'rgba(41,121,255,0.3)' }} onClick={() => setIsPoliceModal(true)}>Hand to Police</button>
                                    <button className="btn-cyber pulse-glow-green" style={{ flex: 2, padding: '12px', background: '#00E676', color: '#000', fontWeight: 'bold' }} onClick={() => setIsClaimModal(true)}>Mark as Claimed</button>
                                </>
                            )}
                            {selectedItem.status === 'Claimed' && (
                                <button className="btn-cyber btn-outline" style={{ width: '100%', padding: '12px', color: '#ccc' }} onClick={() => showToast('Printing receipt...', 'success')}>Print Receipt</button>
                            )}
                            {selectedItem.status === 'Handed to Police' && (
                                <div style={{ width: '100%', padding: '12px', background: 'rgba(41,121,255,0.1)', color: '#2979FF', borderRadius: '8px', textAlign: 'center', fontSize: '0.85rem' }}>Police Reference: <strong>PR-2026-X992</strong></div>
                            )}
                        </div>
                    </div>
                </>
            )}

            {/* Mark as Claimed Modal */}
            {isClaimModal && selectedItem && (
                <div className="modal-backdrop" onClick={() => setIsClaimModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '400px', background: '#111' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#00E676' }}>MARK ITEM AS CLAIMED</h2>
                            <button onClick={() => setIsClaimModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', background: '#000', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                {selectedItem.photo ? <img src={selectedItem.photo} alt="Item" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Camera size={20} color="#444"/>}
                            </div>
                            <div>
                                <div style={{ fontSize: '0.7rem', color: '#00BFA5', fontFamily: '"JetBrains Mono", monospace' }}>{selectedItem.id}</div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{selectedItem.name}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Claimed By (Name)</label>
                                <input type="text" className="cyber-input" value={claimForm.claimedBy} onChange={e => setClaimForm({...claimForm, claimedBy: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Contact Number (Optional)</label>
                                <input type="text" className="cyber-input" value={claimForm.contact} onChange={e => setClaimForm({...claimForm, contact: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Relationship to Item</label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {['Owner', 'Family Member', 'Authorized Rep'].map(r => (
                                        <button key={r} onClick={() => setClaimForm({...claimForm, relationship: r})} style={{ padding: '6px 12px', borderRadius: '12px', fontSize: '0.75rem', background: claimForm.relationship === r ? '#00E676' : 'rgba(255,255,255,0.05)', color: claimForm.relationship === r ? '#000' : '#888', border: 'none', cursor: 'pointer' }}>{r}</button>
                                    ))}
                                </div>
                            </div>
                            
                            <div style={{ padding: '16px', background: 'rgba(0,230,118,0.05)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', borderRadius: '4px', border: `1px solid ${claimForm.idVerified ? '#00E676' : 'rgba(255,255,255,0.3)'}`, background: claimForm.idVerified ? '#00E676' : 'transparent', cursor: 'pointer', flexShrink: 0 }}>
                                    <input type="checkbox" style={{ display: 'none' }} checked={claimForm.idVerified} onChange={e => setClaimForm({...claimForm, idVerified: e.target.checked})} />
                                    {claimForm.idVerified && <CheckCircle size={16} color="#000" />}
                                </label>
                                <div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff' }}>ID Verified by Guard</div>
                                    <div style={{ fontSize: '0.7rem', color: '#888', marginTop: '4px' }}>I confirm I have checked physical ID matching the claimant's name.</div>
                                </div>
                            </div>

                            <div style={{ fontSize: '0.75rem', color: '#666', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                                Handled by: <strong>You (Guard)</strong><br/>
                                Time: {new Date().toLocaleTimeString()}
                            </div>
                        </div>

                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexDirection: 'column' }}>
                            <button className="btn-cyber" style={{ width: '100%', padding: '12px', background: claimForm.idVerified && claimForm.claimedBy ? '#00E676' : 'rgba(255,255,255,0.1)', color: claimForm.idVerified && claimForm.claimedBy ? '#000' : '#666', fontWeight: 'bold', cursor: claimForm.idVerified && claimForm.claimedBy ? 'pointer' : 'not-allowed' }} onClick={handleClaim}>CONFIRM CLAIM</button>
                            <div style={{ fontSize: '0.65rem', color: '#888', textAlign: 'center', fontStyle: 'italic' }}>Claiming is irreversible. Ensure ID has been verified.</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hand to Police Modal */}
            {isPoliceModal && selectedItem && (
                <div className="modal-backdrop" onClick={() => setIsPoliceModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '400px', background: '#111' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#2979FF' }}>HAND ITEM TO POLICE</h2>
                            <button onClick={() => setIsPoliceModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Police Officer Name</label>
                                <input type="text" className="cyber-input" value={policeForm.officerName} onChange={e => setPoliceForm({...policeForm, officerName: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Badge Number</label>
                                <input type="text" className="cyber-input" value={policeForm.badgeNumber} onChange={e => setPoliceForm({...policeForm, badgeNumber: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Station / Department</label>
                                <input type="text" className="cyber-input" value={policeForm.station} onChange={e => setPoliceForm({...policeForm, station: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Reference / Receipt Number</label>
                                <input type="text" className="cyber-input" value={policeForm.reference} onChange={e => setPoliceForm({...policeForm, reference: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                        </div>

                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsPoliceModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: '#2979FF', color: '#fff', fontWeight: 'bold' }} onClick={handlePolice}>CONFIRM HANDOVER</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Log / Edit Item Modal */}
            {isLogModal && (
                <div className="modal-backdrop" onClick={() => setIsLogModal(false)}>
                    <div className="modal-content glass-panel" onClick={e => e.stopPropagation()} style={{ width: '500px', background: '#111' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#00BFA5', display: 'flex', alignItems: 'center', gap: '8px' }}><Tag size={18}/> {selectedItem ? 'EDIT ITEM' : 'LOG FOUND ITEM'}</h2>
                            <button onClick={() => setIsLogModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Item Name</label>
                                <input type="text" className="cyber-input" value={quickLogForm.name} onChange={e => setQuickLogForm({...quickLogForm, name: e.target.value})} style={{ width: '100%', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Category</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                    {['Electronics', 'Clothing', 'Bags', 'Jewellery', 'Documents', 'Keys', 'Other'].map(c => (
                                        <button key={c} onClick={() => setQuickLogForm({...quickLogForm, category: c})} style={{ padding: '6px 12px', borderRadius: '12px', fontSize: '0.75rem', background: quickLogForm.category === c ? '#00BFA5' : 'rgba(255,255,255,0.05)', color: quickLogForm.category === c ? '#000' : '#888', border: 'none', cursor: 'pointer' }}>{c}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Description</label>
                                <textarea className="cyber-input" value={quickLogForm.desc} onChange={e => setQuickLogForm({...quickLogForm, desc: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', height: '60px', resize: 'none' }}></textarea>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Condition</label>
                                    <select className="cyber-input custom-select" style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                        <option>Good</option><option>Damaged</option><option>Poor</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Found At</label>
                                    <select className="cyber-input custom-select" value={quickLogForm.location} onChange={e => setQuickLogForm({...quickLogForm, location: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', appearance: 'none' }}>
                                        <option>Zone A</option><option>Zone B</option><option>Main Gate</option><option>Parking L2</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,193,7,0.05)', border: '1px solid rgba(255,193,7,0.2)', borderRadius: '6px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Gem size={14} color="#FFC107" />
                                    <span style={{ fontSize: '0.75rem', color: '#FFC107' }}>High Value Item</span>
                                </div>
                                <label className="custom-checkbox" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '20px', borderRadius: '10px', background: quickLogForm.highValue ? '#FFC107' : 'rgba(255,255,255,0.1)', cursor: 'pointer', position: 'relative', transition: '0.2s' }}>
                                    <input type="checkbox" style={{ display: 'none' }} checked={quickLogForm.highValue} onChange={e => setQuickLogForm({...quickLogForm, highValue: e.target.checked})} />
                                    <div style={{ width: '16px', height: '16px', background: '#000', borderRadius: '50%', position: 'absolute', left: quickLogForm.highValue ? '18px' : '2px', transition: '0.2s' }}></div>
                                </label>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: '#888', marginBottom: '6px' }}>Photo Upload</label>
                                <label style={{ display: 'block', border: `1px dashed ${quickLogForm.photoPreview ? '#00BFA5' : 'rgba(255,255,255,0.2)'}`, padding: '20px', textAlign: 'center', borderRadius: '8px', color: quickLogForm.photoPreview ? '#00BFA5' : '#666', background: 'rgba(0,0,0,0.2)', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                                    <input type="file" hidden accept="image/*" onChange={handlePhotoUpload} />
                                    {quickLogForm.photoPreview ? (
                                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.8)' }}>
                                            <img src={quickLogForm.photoPreview} alt="Preview" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                                            <div style={{ position: 'absolute', bottom: '8px', background: 'rgba(0,0,0,0.7)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem' }}>Click to change photo</div>
                                        </div>
                                    ) : (
                                        <>
                                            <Camera size={24} style={{ marginBottom: '8px', opacity: 0.5 }} />
                                            <div style={{ fontSize: '0.8rem' }}>Drag and drop or click to browse</div>
                                        </>
                                    )}
                                    {/* Invisible spacer to maintain height if image is absolute */}
                                    {quickLogForm.photoPreview && <div style={{ height: '60px' }}></div>}
                                </label>
                            </div>
                        </div>

                        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsLogModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 2, padding: '12px', background: '#00BFA5', color: '#000', fontWeight: 'bold' }} onClick={() => { handleQuickLog(); setIsLogModal(false); }}>{selectedItem ? 'SAVE CHANGES' : 'LOG ITEM'}</button>
                        </div>
                    </div>
                </div>
            )}

            {/* STYLES */}
            <style dangerouslySetInnerHTML={{__html: `
                .btn-cyber { padding: 10px 20px; border-radius: 8px; border: none; font-family: 'Inter', sans-serif; cursor: pointer; transition: all 0.2s; display: flex; alignItems: center; justifyContent: center; gap: 8px; }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.05); }
                .cyber-input { background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); color: #fff; padding: 12px; border-radius: 8px; font-family: 'Inter', sans-serif; transition: all 0.2s; }
                .cyber-input:focus { border-color: #00BFA5; outline: none; box-shadow: 0 0 10px rgba(0,191,165,0.2); }
                .cyber-input-small { background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); color: #fff; padding: 8px 10px; border-radius: 6px; font-family: 'Inter', sans-serif; font-size: 0.8rem; transition: all 0.2s; }
                .cyber-input-small:focus { border-color: #00BFA5; outline: none; }
                
                .pulse-border-teal { animation: pulseTeal 2s infinite; }
                .pulse-border-amber { animation: pulseAmber 2s infinite; }
                .pulse-border-red { animation: pulseRed 2s infinite; }
                .pulse-glow-green { animation: pulseGlowGreen 2s infinite; }
                
                @keyframes pulseTeal { 0% { box-shadow: 0 0 0 0 rgba(0,191,165,0.4); } 70% { box-shadow: 0 0 0 10px rgba(0,191,165,0); } 100% { box-shadow: 0 0 0 0 rgba(0,191,165,0); } }
                @keyframes pulseAmber { 0% { box-shadow: inset 2px 0 0 #FFC107, 0 0 0 0 rgba(255,193,7,0.4); } 70% { box-shadow: inset 2px 0 0 #FFC107, 0 0 0 10px rgba(255,193,7,0); } 100% { box-shadow: inset 2px 0 0 #FFC107, 0 0 0 0 rgba(255,193,7,0); } }
                @keyframes pulseRed { 0% { box-shadow: inset 2px 0 0 #ef4444, 0 0 0 0 rgba(239,68,68,0.4); } 70% { box-shadow: inset 2px 0 0 #ef4444, 0 0 0 10px rgba(239,68,68,0); } 100% { box-shadow: inset 2px 0 0 #ef4444, 0 0 0 0 rgba(239,68,68,0); } }
                @keyframes pulseGlowGreen { 0% { box-shadow: 0 0 5px rgba(0,230,118,0.5); } 50% { box-shadow: 0 0 20px rgba(0,230,118,0.8); } 100% { box-shadow: 0 0 5px rgba(0,230,118,0.5); } }

                .table-row-hover:hover { background: rgba(255,255,255,0.02); }
                .icon-btn { border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
                .icon-btn:hover { transform: scale(1.1); filter: brightness(1.2); }
                
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 2000; animation: fadeIn 0.3s ease-out; }
                .drawer-content { box-sizing: border-box; position: fixed; top: 0; right: 0; bottom: 0; width: 450px; background: rgba(15,15,20,0.95); border-left: 1px solid rgba(255,255,255,0.1); z-index: 2001; padding: 32px; box-shadow: -10px 0 30px rgba(0,0,0,0.5); animation: slideInRight 0.3s ease-out; display: flex; flex-direction: column; overflow-y: auto; }
                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { box-sizing: border-box; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); animation: scaleUp 0.3s ease-out; }
                
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; text-transform: uppercase; }

                .custom-scroll::-webkit-scrollbar { height: 6px; width: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
                
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
            `}} />
        </div>
    );
};

export default LostAndFound;
