import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    AlertTriangle, CheckCircle, Navigation, Search, Download, AlertOctagon,
    MapPin, Eye, Edit2, Plus, Star, Car, User, Clock, FileText, CheckSquare, X, Info, Server, Paperclip, Link, ShieldAlert
} from 'lucide-react';

const WatchlistVIP = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchWatchlist).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [WatchlistVIP]:", data);
            }
        });
    }, []);

    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: true }));
    const [systemPulse, setSystemPulse] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: true }));
            setSystemPulse(p => !p);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Tabs State
    const [activeTab, setActiveTab] = useState('Watchlist');

    // MOCK DATA
    const currentUser = "K. Ramesh";
    const [watchlist, setWatchlist] = useState([
        { id: 'WCH-0004', type: 'Vehicle', plate: 'MH-12-AB-1234', make: 'Honda Civic - Black', risk: 'High Risk', reason: 'Theft suspect', addedBy: 'Control Room', initials: 'CR', lastSeen: 'GT-02 · 1h ago', status: 'Active' },
        { id: 'WCH-0003', type: 'Person', name: 'Unknown Male', desc: 'Red jacket, cap', risk: 'Elevated', reason: 'Prior incident', addedBy: 'K. Ramesh', initials: 'KR', lastSeen: 'GT-01 · 3h ago', status: 'Active' },
        { id: 'WCH-0002', type: 'Vehicle', plate: 'KA-05-XY-9876', make: 'Toyota Innova - White', risk: 'Monitor', reason: 'Unpaid dues', addedBy: 'Admin', initials: 'AD', lastSeen: 'GT-03 · Yesterday', status: 'Active' },
        { id: 'WCH-0001', type: 'Person', name: 'Jane Doe', desc: 'Banned vendor', risk: 'High Risk', reason: 'Banned from premises due to multiple violations', addedBy: 'Manager', initials: 'MG', lastSeen: 'GT-01 · 2 days ago', status: 'Cleared' },
    ]);

    const [vips, setVips] = useState([
        { id: 'VIP-0003', name: 'Arthur Pendelton', title: 'CEO & Founder', category: 'Owner', plate: 'MH-01-XX-0001', make: 'Mercedes S-Class - Black', access: 'All Areas', lastVisit: 'Yesterday · GT-VIP', status: 'Inside', time: '02:30 PM', instructions: 'Escort to Level P1 reserved bay. Do not stop for routine checks.' },
        { id: 'VIP-0002', name: 'Sarah Jenkins', title: 'VP Operations', category: 'Executive', plate: 'MH-14-AA-9999', make: 'BMW X5 - White', access: 'All Areas', lastVisit: '3 days ago · GT-VIP', status: 'Expected Today', time: '04:00 PM', instructions: 'Standard protocol.' },
        { id: 'VIP-0001', name: 'Mayor Thomas', title: 'City Mayor', category: 'Government', plate: 'Gov-01', make: 'Audi A8 - Black', access: 'Restricted', lastVisit: '1 month ago · GT-01', status: 'Not Expected', time: '', instructions: 'Requires armed escort from perimeter.' },
    ]);

    const statChips = [
        { icon: <Eye size={18} />, label: 'Total Watchlist', value: watchlist.length, color: '#fff' },
        { icon: <AlertOctagon size={18} />, label: 'Active Alerts', value: '5', color: '#ef4444' },
        { icon: <Star size={18} />, label: 'VIP Profiles', value: vips.length, color: '#FFD700' },
        { icon: <Car size={18} />, label: 'Flagged Plates', value: watchlist.filter(w => w.type === 'Vehicle' && w.status === 'Active').length, color: '#2979FF' },
        { icon: <User size={18} />, label: 'Flagged Persons', value: watchlist.filter(w => w.type === 'Person' && w.status === 'Active').length, color: '#9C27B0' },
        { icon: <CheckCircle size={18} />, label: 'Cleared Today', value: '7', color: '#00E676' },
    ];

    // WATCHLIST STATES
    const [wSearch, setWSearch] = useState('');
    const [wFilter, setWFilter] = useState('All');
    const wFilters = ['All', 'Vehicles', 'Persons', 'Active', 'Cleared', 'High Risk', 'This Shift'];

    const filteredWatchlist = watchlist.filter(w => {
        let matchesF = true;
        if (wFilter === 'Vehicles') matchesF = w.type === 'Vehicle';
        else if (wFilter === 'Persons') matchesF = w.type === 'Person';
        else if (wFilter === 'Active' || wFilter === 'Cleared') matchesF = w.status === wFilter;
        else if (wFilter === 'High Risk') matchesF = w.risk === 'High Risk';

        const searchL = wSearch.toLowerCase();
        const matchesS = w.id.toLowerCase().includes(searchL) || w.reason.toLowerCase().includes(searchL) || 
            (w.plate && w.plate.toLowerCase().includes(searchL)) || (w.name && w.name.toLowerCase().includes(searchL));

        return matchesF && matchesS;
    });

    const getRiskBadge = (risk, isCleared = false) => {
        let color = '#FFC107'; let bg = 'rgba(255,193,7,0.1)';
        if (risk === 'High Risk') { color = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; }
        if (risk === 'Elevated') { color = '#FF9100'; bg = 'rgba(255,145,0,0.1)'; }
        if (isCleared) {
            return <span style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '900', background: 'rgba(255,255,255,0.05)', color: '#888', display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content', border: `1px solid ${color}44` }}>{risk.toUpperCase()} (CLEARED)</span>;
        }
        return <span style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '900', background: bg, color, display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}>
            {risk === 'High Risk' && <div className="pulse-icon" style={{ width: '8px', height: '8px', borderRadius: '50%', background: color }}></div>}
            {risk.toUpperCase()}
        </span>;
    };

    // VIP STATES
    const [vSearch, setVSearch] = useState('');
    const [vFilter, setVFilter] = useState('All');
    const vFilters = ['All', 'Owner', 'Executive', 'Celebrity', 'Government', 'Expected Today'];

    const filteredVips = vips.filter(v => {
        let matchesF = true;
        if (['Owner', 'Executive', 'Celebrity', 'Government'].includes(vFilter)) matchesF = v.category === vFilter;
        else if (vFilter === 'Expected Today') matchesF = v.status === 'Expected Today';
        
        const searchL = vSearch.toLowerCase();
        const matchesS = v.id.toLowerCase().includes(searchL) || v.name.toLowerCase().includes(searchL);
        return matchesF && matchesS;
    });

    const getVipCatBadge = (cat) => {
        let icon = <Star size={12}/>; let bg = 'rgba(255,215,0,0.1)'; let color = '#FFD700';
        if (cat === 'Owner') icon = <span style={{ fontSize:'0.8rem' }}>👑</span>;
        if (cat === 'Executive') icon = <span style={{ fontSize:'0.8rem' }}>💼</span>;
        if (cat === 'Government') icon = <span style={{ fontSize:'0.8rem' }}>🏛</span>;
        return <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content', background: bg, color }}>{icon} {cat}</span>;
    };

    const getAccessBadge = (acc) => {
        let color = '#FFD700'; let bg = 'rgba(255,215,0,0.1)'; let icon = '🔓';
        if (acc === 'Restricted') { color = '#2979FF'; bg = 'rgba(41,121,255,0.1)'; icon = '🔐'; }
        if (acc === 'Escorted Only') { color = '#FF9100'; bg = 'rgba(255,145,0,0.1)'; icon = '⛔'; }
        return <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content', background: bg, color }}>{icon} {acc}</span>;
    };

    // MODAL STATES
    const [isAddWatchModal, setIsAddWatchModal] = useState(false);
    const [isViewWatchDrawer, setIsViewWatchDrawer] = useState(false);
    const [isEditWatchModal, setIsEditWatchModal] = useState(false);
    const [isClearWatchModal, setIsClearWatchModal] = useState(false);
    const [isRespondAlertModal, setIsRespondAlertModal] = useState(false);
    const [isConfirmQuickAddModal, setIsConfirmQuickAddModal] = useState(false);
    const [isAddVipModal, setIsAddVipModal] = useState(false);
    const [isBriefModal, setIsBriefModal] = useState(false);
    const [isViewVipDrawer, setIsViewVipDrawer] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [briefedVips, setBriefedVips] = useState({});

    // Watchlist Form states
    const [quickWatch, setQuickWatch] = useState({ identity: '', risk: 'Monitor', reason: 'Suspicious Behavior' });
    const [addWatchType, setAddWatchType] = useState('Vehicle');
    const [addWatchRisk, setAddWatchRisk] = useState('Critical');
    const [addVipAccess, setAddVipAccess] = useState('All Areas');
    const [alertResponse, setAlertResponse] = useState('Deny Entry');

    const handleClearWatchlist = () => {
        setWatchlist(watchlist.map(w => w.id === selectedItem.id ? { ...w, status: 'Cleared' } : w));
        showToast(`Watchlist Entry ${selectedItem.id} Cleared`, 'success');
        setIsClearWatchModal(false);
        if (isViewWatchDrawer) setIsViewWatchDrawer(false);
    };

    const triggerQuickAdd = () => {
        if (!quickWatch.identity) {
            showToast('Please enter a plate or name', 'error');
            return;
        }
        setIsConfirmQuickAddModal(true);
    };

    const confirmQuickAdd = () => {
        const newW = {
            id: `WCH-000${watchlist.length + 1}`,
            type: quickWatch.identity.includes('-') ? 'Vehicle' : 'Person',
            plate: quickWatch.identity.includes('-') ? quickWatch.identity : null,
            name: !quickWatch.identity.includes('-') ? quickWatch.identity : null,
            make: quickWatch.identity.includes('-') ? 'Unknown Vehicle' : null,
            desc: !quickWatch.identity.includes('-') ? 'Quick added' : null,
            risk: quickWatch.risk,
            reason: quickWatch.reason,
            addedBy: currentUser,
            initials: 'KR',
            lastSeen: 'Just now',
            status: 'Active'
        };
        setWatchlist([newW, ...watchlist]);
        showToast('Added to Watchlist', 'success');
        setIsConfirmQuickAddModal(false);
        setQuickWatch({ identity: '', risk: 'Monitor', reason: 'Suspicious Behavior' });
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' }}>
            
            {/* TOP BAR */}
            <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderRadius: '16px', flexShrink: 0, borderTop: '2px solid rgba(41,121,255,0.5)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00E676', boxShadow: systemPulse ? '0 0 15px #00E676' : '0 0 5px #00E676', transition: 'all 0.5s ease' }}></div>
                        <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM STATUS</div><div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>ALL CLEAR / SECURE</div></div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ACTIVE PATROLS</div><div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}><Navigation size={16}/> 3 Guards Active</div></div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div><div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ZONE B1 CAP</div><div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#FF3D00', textShadow: '0 0 10px rgba(255,61,0,0.5)' }}>B1: 98% (Diverting)</div></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>ON DUTY: SECURITY</div>
                    <div style={{ fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', color: '#2979FF', textShadow: '0 0 20px rgba(41,121,255,0.4)', letterSpacing: '2px' }}>{currentTime}</div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className="glass-panel" style={{ padding: '10px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px', border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`, flexShrink: 0, minWidth: '150px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${chip.color}22`, color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{chip.icon}</div>
                        <div><div style={{ fontSize: '0.65rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div><div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div></div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {activeTab === 'Watchlist' ? <AlertTriangle size={28} color="#ef4444" /> : <Star size={28} color="#FFD700" />} WATCHLIST & VIPS
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => showToast('Exporting Data...', 'success')} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: 'transparent', color: '#888', border: '1px dashed rgba(255,255,255,0.2)' }}><Download size={18} /> EXPORT</button>
                    <button onClick={() => setIsAddVipModal(true)} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: '#2979FF', color: '#fff' }}><Plus size={18} /> Add VIP Profile</button>
                    <button onClick={() => setIsAddWatchModal(true)} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: '#ef4444', color: '#fff' }}><Plus size={18} /> Add to Watchlist</button>
                </div>
            </div>

            {/* TAB BAR */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', flexShrink: 0 }}>
                <button onClick={() => setActiveTab('Watchlist')} style={{ flex: 1, padding: '16px', background: 'transparent', border: 'none', borderBottom: activeTab === 'Watchlist' ? '3px solid #ef4444' : '3px solid transparent', color: activeTab === 'Watchlist' ? '#ef4444' : '#888', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <AlertOctagon size={18} /> WATCHLIST
                </button>
                <button onClick={() => setActiveTab('VIP')} style={{ flex: 1, padding: '16px', background: 'transparent', border: 'none', borderBottom: activeTab === 'VIP' ? '3px solid #FFD700' : '3px solid transparent', color: activeTab === 'VIP' ? '#FFD700' : '#888', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Star size={18} /> VIP PROFILES
                </button>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '24px', flex: 1, minHeight: 0 }}>
                
                {/* LEFT SECTION - TABLE */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    
                    {/* Filters & Search */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '10px 16px', borderRadius: '12px', width: '350px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Search size={18} color="#888" />
                            <input placeholder={activeTab === 'Watchlist' ? "Search plate, name, reason..." : "Search VIP name, ID..."} value={activeTab === 'Watchlist' ? wSearch : vSearch} onChange={(e) => activeTab === 'Watchlist' ? setWSearch(e.target.value) : setVSearch(e.target.value)} style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontSize: '0.9rem' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            {(activeTab === 'Watchlist' ? wFilters : vFilters).map(f => {
                                const isActive = (activeTab === 'Watchlist' ? wFilter : vFilter) === f;
                                const setF = activeTab === 'Watchlist' ? setWFilter : setVFilter;
                                const accent = activeTab === 'Watchlist' ? '#ef4444' : '#FFD700';
                                return (
                                    <button key={f} onClick={() => setF(f)} style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', border: isActive ? `1px solid ${accent}` : '1px solid rgba(255,255,255,0.1)', background: isActive ? `${accent}33` : 'transparent', color: isActive ? '#fff' : '#888', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'uppercase' }}>{f}</button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="glass-panel" style={{ borderRadius: '16px', flex: 1, border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'auto' }}>
                            <table style={{ width: '100%', minWidth: '950px', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <thead style={{ position: 'sticky', top: 0, background: 'rgba(15,15,20,0.95)', zIndex: 10, backdropFilter: 'blur(10px)' }}>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        {activeTab === 'Watchlist' ? (
                                            <>
                                                <th style={{ padding: '16px 24px', whiteSpace: 'nowrap' }}>WATCH ID</th>
                                                <th style={{ padding: '16px' }}>TYPE</th>
                                                <th style={{ padding: '16px' }}>IDENTITY</th>
                                                <th style={{ padding: '16px' }}>RISK LEVEL</th>
                                                <th style={{ padding: '16px' }}>REASON</th>
                                                <th style={{ padding: '16px' }}>ADDED BY</th>
                                                <th style={{ padding: '16px' }}>LAST SEEN</th>
                                                <th style={{ padding: '16px' }}>STATUS</th>
                                                <th style={{ padding: '16px 24px 16px 16px', textAlign: 'right' }}>ACTIONS</th>
                                            </>
                                        ) : (
                                            <>
                                                <th style={{ padding: '16px 24px', whiteSpace: 'nowrap' }}>VIP ID</th>
                                                <th style={{ padding: '16px' }}>NAME</th>
                                                <th style={{ padding: '16px' }}>CATEGORY</th>
                                                <th style={{ padding: '16px' }}>VEHICLE</th>
                                                <th style={{ padding: '16px' }}>ACCESS LEVEL</th>
                                                <th style={{ padding: '16px' }}>LAST VISIT</th>
                                                <th style={{ padding: '16px' }}>STATUS</th>
                                                <th style={{ padding: '16px 24px 16px 16px', textAlign: 'right' }}>ACTIONS</th>
                                            </>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {activeTab === 'Watchlist' && filteredWatchlist.map((w) => {
                                        let bColor = 'transparent'; let rowBg = 'transparent'; let cls = 'list-row';
                                        if (w.status === 'Cleared') { rowBg = 'rgba(0,0,0,0.3)'; }
                                        else if (w.risk === 'High Risk') { bColor = '#ef4444'; rowBg = 'rgba(239,68,68,0.05)'; cls += ' pulse-border-red'; }
                                        else if (w.risk === 'Elevated') bColor = '#FF9100';
                                        else if (w.risk === 'Monitor') bColor = '#FFC107';

                                        return (
                                            <tr key={w.id} className={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: w.status === 'Cleared' ? '#888' : '#fff', fontSize: '0.9rem', borderLeft: `4px solid ${bColor}`, background: rowBg }}>
                                                <td style={{ padding: '16px 24px', fontFamily: '"JetBrains Mono", monospace', color: w.status === 'Cleared' ? '#008b8b' : '#00E5FF', fontWeight: 'bold' }}>{w.id}</td>
                                                <td style={{ padding: '16px' }}>
                                                    <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', background: w.status === 'Cleared' ? 'rgba(255,255,255,0.05)' : (w.type === 'Vehicle' ? 'rgba(41,121,255,0.1)' : 'rgba(156,39,176,0.1)'), color: w.status === 'Cleared' ? '#888' : (w.type === 'Vehicle' ? '#2979FF' : '#9C27B0'), display: 'flex', alignItems: 'center', gap: '6px', width: 'fit-content' }}>
                                                        {w.type === 'Vehicle' ? <Car size={12}/> : <User size={12}/>} {w.type}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '16px' }}>
                                                    {w.type === 'Vehicle' ? (
                                                        <>
                                                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 'bold', color: w.status === 'Cleared' ? '#888' : '#fff' }}>{w.plate}</div>
                                                            <div style={{ fontSize: '0.75rem', color: '#aaa' }}>{w.make}</div>
                                                        </>
                                                    ) : (
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#ccc' }}>U</div>
                                                            <div>
                                                                <div style={{ fontWeight: 'bold', color: w.status === 'Cleared' ? '#888' : '#fff' }}>{w.name}</div>
                                                                <div style={{ fontSize: '0.75rem', color: '#aaa' }}>{w.desc}</div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </td>
                                                <td style={{ padding: '16px' }}>{getRiskBadge(w.risk, w.status === 'Cleared')}</td>
                                                <td style={{ padding: '16px', maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={w.reason}>{w.reason}</td>
                                                <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold', color: '#ccc' }}>
                                                        {w.initials === 'CR' ? <Server size={12}/> : w.initials}
                                                    </div>
                                                    <span style={{ fontSize: '0.85rem' }}>{w.addedBy}</span>
                                                </td>
                                                <td style={{ padding: '16px', fontSize: '0.85rem', color: '#aaa' }}>{w.lastSeen}</td>
                                                <td style={{ padding: '16px' }}>
                                                    {w.status === 'Active' ? <span style={{ color: '#ef4444', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width:'6px',height:'6px',borderRadius:'50%',background:'#ef4444' }}></div> Active</span> : <span style={{ color: '#00E676', fontWeight: 'bold' }}>Cleared</span>}
                                                </td>
                                                <td style={{ padding: '16px 24px 16px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                    <button className="btn-action" title="View" onClick={() => { setSelectedItem(w); setIsViewWatchDrawer(true); }}><Eye size={16}/></button>
                                                    {w.status === 'Active' && (
                                                        <>
                                                            <button className="btn-action" title="Edit" onClick={() => { setSelectedItem(w); setIsEditWatchModal(true); }}><Edit2 size={16}/></button>
                                                            <button className="btn-action success" title="Clear" onClick={() => { setSelectedItem(w); setIsClearWatchModal(true); }}><CheckSquare size={16}/></button>
                                                            <button className="btn-action" title="Link Incident" onClick={() => showToast('Link Incident Modal', 'success')}><Link size={16}/></button>
                                                        </>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    
                                    {activeTab === 'VIP' && filteredVips.map((v) => {
                                        let bColor = 'transparent'; let rowBg = 'transparent'; let cls = 'list-row';
                                        if (v.status === 'Expected Today') { bColor = '#FFD700'; }
                                        else if (v.status === 'Inside') { bColor = '#2979FF'; cls += ' pulse-border-blue'; }
                                        if (v.category === 'Owner') rowBg = 'rgba(255,215,0,0.03)';

                                        return (
                                            <tr key={v.id} className={cls} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', color: '#fff', fontSize: '0.9rem', borderLeft: `4px solid ${bColor}`, background: rowBg }}>
                                                <td style={{ padding: '16px 24px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold' }}>{v.id}</td>
                                                <td style={{ padding: '16px' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: v.category === 'Owner' ? '#FFD700' : 'rgba(255,255,255,0.1)', color: v.category === 'Owner' ? '#000' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>{v.name.split(' ').map(n=>n[0]).join('')}</div>
                                                        <div>
                                                            <div style={{ fontWeight: 'bold' }}>{v.name}</div>
                                                            <div style={{ fontSize: '0.75rem', color: '#aaa' }}>{v.title}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style={{ padding: '16px' }}>{getVipCatBadge(v.category)}</td>
                                                <td style={{ padding: '16px' }}>
                                                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 'bold' }}>{v.plate}</div>
                                                    <div style={{ fontSize: '0.75rem', color: '#aaa' }}>{v.make}</div>
                                                </td>
                                                <td style={{ padding: '16px' }}>{getAccessBadge(v.access)}</td>
                                                <td style={{ padding: '16px', fontSize: '0.85rem', color: '#aaa' }}>{v.lastVisit}</td>
                                                <td style={{ padding: '16px' }}>
                                                    {v.status === 'Expected Today' && <span style={{ color: '#FFD700', fontWeight: 'bold' }}>Expected Today</span>}
                                                    {v.status === 'Inside' && <span style={{ color: '#2979FF', fontWeight: 'bold' }}>Inside</span>}
                                                    {v.status === 'Not Expected' && <span style={{ color: '#888' }}>Not Expected</span>}
                                                </td>
                                                <td style={{ padding: '16px 24px 16px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                    <button className="btn-action" title="View" onClick={() => { setSelectedItem(v); setIsViewVipDrawer(true); }}><Eye size={16}/></button>
                                                    <button className="btn-action" title="Edit"><Edit2 size={16}/></button>
                                                    <button className={`btn-action ${briefedVips[v.id] ? 'success' : ''}`} style={briefedVips[v.id] ? {background: '#00E676', color: '#000', borderColor: '#00E676'} : {}} title="Brief Guard" onClick={() => { setSelectedItem(v); setIsBriefModal(true); }}>
                                                        {briefedVips[v.id] ? <CheckSquare size={16}/> : <Info size={16}/>}
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    
                                    {((activeTab === 'Watchlist' && filteredWatchlist.length === 0) || (activeTab === 'VIP' && filteredVips.length === 0)) && (
                                        <tr><td colSpan="9" style={{ textAlign: 'center', padding: '40px', color: '#888' }}>No records found.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                {activeTab === 'Watchlist' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        
                        {/* Recent Alerts Card */}
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(239,68,68,0.3)', padding: '20px' }}>
                            <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#ef4444', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <AlertOctagon size={16} /> RECENT ALERTS
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ padding: '12px', background: 'rgba(239,68,68,0.1)', borderRadius: '8px', borderLeft: '3px solid #ef4444', animation: 'pulseBorderRed 2s infinite' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>WCH-0004</span>
                                        <span style={{ fontSize: '0.7rem', color: '#888' }}>Just now</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>MH-12-AB-1234</div>
                                    <div style={{ fontSize: '0.75rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}><MapPin size={12}/> Gate 02 (Main)</div>
                                    <button className="btn-cyber" style={{ background: '#ef4444', color: '#fff', fontSize: '0.75rem', padding: '6px', width: '100%' }} onClick={() => setIsRespondAlertModal(true)}>🚨 Respond</button>
                                </div>
                                <div style={{ padding: '12px', background: 'rgba(255,145,0,0.05)', borderRadius: '8px', borderLeft: '3px solid #FF9100' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>WCH-0003</span>
                                        <span style={{ fontSize: '0.7rem', color: '#888' }}>3 hrs ago</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>Unknown Male</div>
                                    <div style={{ fontSize: '0.75rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> Gate 01 (Pedestrian)</div>
                                </div>
                                <div style={{ padding: '12px', background: 'rgba(255,193,7,0.05)', borderRadius: '8px', borderLeft: '3px solid #FFC107' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#00E5FF' }}>WCH-0002</span>
                                        <span style={{ fontSize: '0.7rem', color: '#888' }}>Yesterday</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>KA-05-XY-9876</div>
                                    <div style={{ fontSize: '0.75rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> Gate 03 (Delivery)</div>
                                </div>
                            </div>
                        </div>

                        {/* Risk Breakdown Card */}
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                            <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>RISK BREAKDOWN</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ef4444' }}><span>High Risk</span><span style={{ fontWeight: 'bold' }}>8</span></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FF9100' }}><span>Elevated</span><span style={{ fontWeight: 'bold' }}>14</span></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFC107' }}><span>Monitor</span><span style={{ fontWeight: 'bold' }}>12</span></div>
                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.2)', margin: '4px 0' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff' }}><span>Total Active</span><span style={{ fontWeight: 'bold' }}>34</span></div>
                            </div>
                        </div>

                        {/* Quick Add Watchlist */}
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                            <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Plus size={16} color="#ef4444" /> QUICK ADD
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <input className="cyber-input-small" style={{ background: '#111', padding: '8px 12px', fontSize: '0.85rem' }} placeholder="Plate No. or Name" value={quickWatch.identity} onChange={e => setQuickWatch({...quickWatch, identity: e.target.value})} />
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <select className="cyber-input-small" style={{ background: '#111', padding: '8px 12px', fontSize: '0.85rem' }} value={quickWatch.risk} onChange={e => setQuickWatch({...quickWatch, risk: e.target.value})}>
                                        <option>High Risk</option><option>Elevated</option><option>Monitor</option>
                                    </select>
                                    <select className="cyber-input-small" style={{ background: '#111', padding: '8px 12px', fontSize: '0.85rem' }} value={quickWatch.reason} onChange={e => setQuickWatch({...quickWatch, reason: e.target.value})}>
                                        <option>Suspicious</option><option>Banned</option><option>Theft</option><option>Dues</option>
                                    </select>
                                </div>
                                <button className="btn-cyber" style={{ background: '#ef4444', color: '#fff', padding: '10px', fontSize: '0.9rem', marginTop: '4px' }} onClick={triggerQuickAdd}>+ Add Now</button>
                            </div>
                        </div>

                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        
                        {/* Expected VIPs Today */}
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,215,0,0.3)', padding: '20px' }}>
                            <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#FFD700', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Clock size={16} /> EXPECTED TODAY
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {vips.filter(v => v.status === 'Expected Today').map(v => (
                                    <div key={v.id} style={{ padding: '12px', background: 'rgba(255,215,0,0.05)', borderRadius: '8px', borderLeft: '3px solid #FFD700' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#FFD700', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>{v.name.split(' ').map(n=>n[0]).join('')}</div>
                                            <div>
                                                <div style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{v.name}</div>
                                                <div style={{ fontSize: '0.7rem', color: '#FFD700' }}>Expected: {v.time}</div>
                                            </div>
                                        </div>
                                        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#aaa', marginBottom: '12px' }}>{v.plate}</div>
                                        <button className="btn-cyber" style={{ background: 'rgba(41,121,255,0.2)', color: '#2979FF', fontSize: '0.75rem', padding: '6px', width: '100%' }} onClick={() => showToast('Gate Alerted!', 'success')}>Alert Gate</button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Active Inside */}
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(41,121,255,0.3)', padding: '20px' }}>
                            <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#2979FF', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={16} /> ACTIVE INSIDE
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {vips.filter(v => v.status === 'Inside').map(v => (
                                    <div key={v.id} style={{ padding: '12px', background: 'rgba(41,121,255,0.05)', borderRadius: '8px', borderLeft: '3px solid #2979FF' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{v.name}</span>
                                            {getVipCatBadge(v.category)}
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: '#aaa', marginTop: '8px' }}>Inside since: {v.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Access Log */}
                        <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                            <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>RECENT VIP LOGS</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                                    <span style={{ color: '#aaa' }}>VIP-0003 entry</span><span style={{ color: '#fff' }}>02:30 PM</span>
                                </div>
                                <div style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                                    <span style={{ color: '#aaa' }}>VIP-0007 exit</span><span style={{ color: '#fff' }}>12:15 PM</span>
                                </div>
                                <button className="btn-cyber" style={{ background: 'transparent', color: '#888', fontSize: '0.8rem', width: '100%', marginTop: '8px' }}>View All <ArrowRight size={14}/></button>
                            </div>
                        </div>

                    </div>
                )}
            </div>

            {/* MODALS */}
            
            {/* View Watchlist Entry Drawer */}
            {isViewWatchDrawer && selectedItem && (
                <>
                    <div className="drawer-overlay" onClick={() => setIsViewWatchDrawer(false)}></div>
                    <div className="drawer-content custom-scroll">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: '#00E5FF', fontWeight: '900' }}>{selectedItem.id}</div>
                            <button onClick={() => setIsViewWatchDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <div style={{ width: '100%', height: '150px', background: 'rgba(0,0,0,0.5)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', marginBottom: '24px', border: '1px dashed rgba(255,255,255,0.2)' }}>
                            {selectedItem.type === 'Vehicle' ? <Car size={40}/> : <User size={40}/>}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedItem.type === 'Vehicle' ? selectedItem.plate : selectedItem.name}</div>
                            {getRiskBadge(selectedItem.risk)}
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '24px' }}>{selectedItem.type === 'Vehicle' ? selectedItem.make : selectedItem.desc}</div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '32px' }}>
                            <div><div className="detail-label">REASON</div><div style={{ color: '#fff' }}>{selectedItem.reason}</div></div>
                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                                <div><div className="detail-label">ADDED BY</div><div style={{ color: '#fff' }}>{selectedItem.addedBy}</div></div>
                                <div><div className="detail-label">LAST SEEN</div><div style={{ color: '#fff' }}>{selectedItem.lastSeen}</div></div>
                            </div>
                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div>
                                <div className="detail-label">ADDED ON</div><div style={{ color: '#aaa' }}>May 23, 2026 · 02:02 PM</div>
                            </div>
                            <div>
                                <div className="detail-label">EXPIRY</div><div style={{ color: '#aaa' }}>Permanent</div>
                            </div>
                        </div>

                        <h4 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#888', letterSpacing: '1px' }}>MATCH HISTORY</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', paddingLeft: '16px', borderLeft: '2px solid rgba(255,255,255,0.1)', marginBottom: '32px' }}>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>GT-02</span>
                                    <span style={{ fontSize: '0.75rem', color: '#888' }}>May 25 03:04 PM</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.4' }}>Alert triggered</div>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#555', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>GT-01</span>
                                    <span style={{ fontSize: '0.75rem', color: '#888' }}>May 24 11:30 AM</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.4' }}>Flagged, passed through</div>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-21px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', background: '#555', border: '2px solid #111' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>GT-03</span>
                                    <span style={{ fontSize: '0.75rem', color: '#888' }}>May 23 09:15 AM</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.4' }}>First detection</div>
                            </div>
                        </div>

                        <h4 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#888', letterSpacing: '1px' }}>LINKED INCIDENTS</h4>
                        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '3px solid #2979FF', marginBottom: '32px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#00E5FF' }}>INC-0045</div>
                            <div style={{ fontSize: '0.85rem' }}>Suspicious Vehicle Loitering</div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                            {selectedItem.status === 'Active' && <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000' }} onClick={() => setIsClearWatchModal(true)}><CheckSquare size={16}/> Clear Entry</button>}
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: 'rgba(41,121,255,0.2)', color: '#2979FF' }} onClick={() => { setIsViewWatchDrawer(false); setIsEditWatchModal(true); }}><Edit2 size={16}/> Edit</button>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => showToast('Linking incident...', 'success')}><Link size={16}/> Link</button>
                        </div>
                    </div>
                </>
            )}

            {/* View VIP Drawer */}
            {isViewVipDrawer && selectedItem && (
                <>
                    <div className="drawer-overlay" onClick={() => setIsViewVipDrawer(false)}></div>
                    <div className="drawer-content custom-scroll">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: '#00E5FF', fontWeight: '900' }}>{selectedItem.id}</div>
                            <button onClick={() => setIsViewVipDrawer(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: selectedItem.category === 'Owner' ? '#FFD700' : 'rgba(255,255,255,0.1)', color: selectedItem.category === 'Owner' ? '#000' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>{selectedItem.name.split(' ').map(n=>n[0]).join('')}</div>
                            <div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{selectedItem.name}</div>
                                <div style={{ fontSize: '1rem', color: '#aaa' }}>{selectedItem.title}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                            {getVipCatBadge(selectedItem.category)}
                            {getAccessBadge(selectedItem.access)}
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '32px' }}>
                            <div>
                                <div className="detail-label">VEHICLE DETAILS</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>{selectedItem.plate}</div>
                                <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{selectedItem.make}</div>
                            </div>
                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                                <div><div className="detail-label">STATUS</div><div style={{ color: '#fff' }}>{selectedItem.status}</div></div>
                                <div><div className="detail-label">LAST VISIT</div><div style={{ color: '#fff' }}>{selectedItem.lastVisit}</div></div>
                            </div>
                        </div>

                        <h4 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#888', letterSpacing: '1px' }}>SPECIAL INSTRUCTIONS</h4>
                        <div style={{ color: '#fff', fontSize: '0.9rem', lineHeight: '1.5', background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.2)', padding: '16px', borderRadius: '8px', marginBottom: '32px' }}>
                            {selectedItem.instructions}
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: 'rgba(41,121,255,0.2)', color: '#2979FF' }} onClick={() => { showToast('Edit VIP mode', 'success'); }}><Edit2 size={16}/> Edit VIP</button>
                        </div>
                    </div>
                </>
            )}

            {/* Clear Watchlist Modal */}
            {isClearWatchModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}>Clear Entry</h3>
                            <button onClick={() => setIsClearWatchModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <p style={{ color: '#ccc', marginBottom: '24px', fontSize: '0.95rem', lineHeight: '1.5' }}>
                            Are you sure you want to clear <br/>
                            <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold' }}>{selectedItem.id}</span> ({selectedItem.type === 'Vehicle' ? selectedItem.plate : selectedItem.name}) <br/>
                            from the active watchlist?
                        </p>

                        <div style={{ marginBottom: '16px' }}>
                            <label className="detail-label">CLEARED BY</label>
                            <input className="cyber-input-small" value={currentUser} readOnly style={{ background: 'rgba(0,0,0,0.8)', color: '#aaa' }} />
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <label className="detail-label">REASON FOR CLEARING</label>
                            <select className="cyber-input-small" style={{ background: '#111', marginBottom: '8px' }}>
                                <option>Threat neutralized</option>
                                <option>False positive</option>
                                <option>Expired / No longer relevant</option>
                                <option>Other</option>
                            </select>
                            <input className="cyber-input-small" placeholder="Additional details..." />
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsClearWatchModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000' }} onClick={handleClearWatchlist}>✅ Confirm Clear</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Quick Add Confirm Modal */}
            {isConfirmQuickAddModal && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}>Confirm Watchlist Addition</h3>
                            <button onClick={() => setIsConfirmQuickAddModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
                            <div style={{ marginBottom: '12px' }}><span className="detail-label">ADDING:</span> <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{quickWatch.identity}</span></div>
                            <div style={{ marginBottom: '12px' }}><span className="detail-label">RISK LEVEL:</span> {getRiskBadge(quickWatch.risk)}</div>
                            <div><span className="detail-label">REASON:</span> <span style={{ color: '#fff' }}>{quickWatch.reason}</span></div>
                        </div>

                        <p style={{ color: '#ef4444', marginBottom: '32px', fontSize: '0.9rem', fontWeight: 'bold', textAlign: 'center' }}>
                            "This entry will be immediately active across all gates."
                        </p>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsConfirmQuickAddModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#ef4444', color: '#fff' }} onClick={confirmQuickAdd}>+ Confirm Add</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Respond Alert Modal */}
            {isRespondAlertModal && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '500px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}>🚨 Watchlist Match — Respond</h3>
                            <button onClick={() => setIsRespondAlertModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div className="detail-label">MATCH DETAILS</div>
                        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontWeight: 'bold' }}>WCH-0004</span>
                                <span style={{ fontWeight: 'bold' }}>MH-12-AB-1234</span>
                            </div>
                            <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '4px' }}>Detected at: GT-02 (Main Gate)</div>
                            <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '12px' }}>Time: Just now · 03:04:51 PM</div>
                            {getRiskBadge('High Risk')}
                        </div>

                        <div className="detail-label">RESPONSE ACTION</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                            {[
                                { label: 'Deny Entry', color: '#ef4444' },
                                { label: 'Allow with Escort', color: '#FF9100' },
                                { label: 'Detain for Questioning', color: '#FFC107' },
                                { label: 'Alert Operations Manager', color: '#2979FF' },
                                { label: 'False Positive — Ignore', color: '#888' }
                            ].map(opt => {
                                const isActive = alertResponse === opt.label;
                                return (
                                    <button 
                                        key={opt.label}
                                        className="btn-cyber" 
                                        style={{ 
                                            padding: '10px', 
                                            background: isActive ? `${opt.color}33` : 'transparent', 
                                            border: `1px solid ${isActive ? opt.color : 'rgba(255,255,255,0.2)'}`, 
                                            color: isActive ? opt.color : '#fff',
                                            transition: 'all 0.2s'
                                        }}
                                        onClick={() => setAlertResponse(opt.label)}
                                    >
                                        {opt.label}
                                    </button>
                                );
                            })}
                        </div>

                        <textarea className="cyber-input-small custom-scroll" placeholder="Notes (optional)" style={{ height: '80px', marginBottom: '24px', resize: 'none' }}></textarea>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsRespondAlertModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#ef4444', color: '#fff' }} onClick={() => { showToast('Response Logged', 'success'); setIsRespondAlertModal(false); }}>⚡ Submit Response</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Watchlist Full Modal & Edit Watchlist Modal */}
            {(isAddWatchModal || isEditWatchModal) && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '600px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <AlertTriangle size={20} /> {isEditWatchModal ? 'Edit Watchlist Entry' : 'Add to Watchlist'}
                            </h3>
                            <button onClick={() => { setIsAddWatchModal(false); setIsEditWatchModal(false); }} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            {!isEditWatchModal && (
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label className="detail-label">TYPE</label>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <button className="btn-cyber" style={{ flex: 1, padding: '10px', background: addWatchType === 'Vehicle' ? 'rgba(41,121,255,0.2)' : 'transparent', border: addWatchType === 'Vehicle' ? '1px solid #2979FF' : '1px solid rgba(255,255,255,0.2)', color: addWatchType === 'Vehicle' ? '#2979FF' : '#888' }} onClick={() => setAddWatchType('Vehicle')}><Car size={16}/> Vehicle</button>
                                        <button className="btn-cyber" style={{ flex: 1, padding: '10px', background: addWatchType === 'Person' ? 'rgba(156,39,176,0.2)' : 'transparent', border: addWatchType === 'Person' ? '1px solid #9C27B0' : '1px solid rgba(255,255,255,0.2)', color: addWatchType === 'Person' ? '#9C27B0' : '#888' }} onClick={() => setAddWatchType('Person')}><User size={16}/> Person</button>
                                    </div>
                                </div>
                            )}

                            {(addWatchType === 'Vehicle' || (isEditWatchModal && selectedItem?.type === 'Vehicle')) ? (
                                <>
                                    <div><label className="detail-label">PLATE NUMBER</label><input className="cyber-input-small" defaultValue={isEditWatchModal ? selectedItem?.plate : ''} /></div>
                                    <div><label className="detail-label">MAKE / MODEL</label><input className="cyber-input-small" defaultValue={isEditWatchModal ? selectedItem?.make?.split(' - ')[0] : ''} /></div>
                                    <div><label className="detail-label">COLOR</label><input className="cyber-input-small" defaultValue={isEditWatchModal ? selectedItem?.make?.split(' - ')[1] : ''} /></div>
                                </>
                            ) : (
                                <>
                                    <div style={{ gridColumn: 'span 2' }}><label className="detail-label">FULL NAME</label><input className="cyber-input-small" defaultValue={isEditWatchModal ? selectedItem?.name : ''} /></div>
                                    <div style={{ gridColumn: 'span 2' }}><label className="detail-label">DESCRIPTION</label><textarea className="cyber-input-small" style={{ height: '60px' }} defaultValue={isEditWatchModal ? selectedItem?.desc : ''}></textarea></div>
                                    <div style={{ gridColumn: 'span 2' }}><div style={{ height: '60px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', gap: '8px', cursor: 'pointer' }} onClick={() => showToast('Photo uploaded successfully!', 'success')}><Paperclip size={16} /> Photo Upload</div></div>
                                </>
                            )}

                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">RISK LEVEL</label>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    {[
                                        { label: 'Critical', color: '#ef4444' },
                                        { label: 'Elevated', color: '#FF9100' },
                                        { label: 'Monitor', color: '#FFC107' }
                                    ].map(r => {
                                        const isActive = addWatchRisk === r.label;
                                        return (
                                            <button 
                                                key={r.label} 
                                                className="btn-cyber" 
                                                style={{ 
                                                    flex: 1, padding: '8px', fontSize: '0.8rem', 
                                                    background: isActive ? `${r.color}33` : 'transparent', 
                                                    border: `1px solid ${isActive ? r.color : 'rgba(255,255,255,0.2)'}`,
                                                    color: isActive ? r.color : '#fff',
                                                    transition: 'all 0.2s'
                                                }}
                                                onClick={() => setAddWatchRisk(r.label)}
                                            >
                                                {r.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div>
                                <label className="detail-label">REASON</label>
                                <select className="cyber-input-small" style={{ background: '#111' }}><option>Suspicious</option><option>Banned</option><option>Theft</option><option>Dues</option></select>
                            </div>
                            <div>
                                <label className="detail-label">EXPIRY</label>
                                <select className="cyber-input-small" style={{ background: '#111' }}><option>Permanent</option><option>30 days</option><option>7 days</option><option>24 hrs</option></select>
                            </div>
                            
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">LINKED INCIDENT (Optional)</label>
                                <input className="cyber-input-small" placeholder="INC ID Search..." />
                            </div>

                            {!isEditWatchModal && (
                                <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                    <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', accentColor: '#ef4444' }} />
                                    <span style={{ fontSize: '0.85rem' }}>Notify all active guards</span>
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => { setIsAddWatchModal(false); setIsEditWatchModal(false); }}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: isEditWatchModal ? '#2979FF' : '#ef4444', color: '#fff' }} onClick={() => { showToast(isEditWatchModal ? 'Saved changes' : 'Added to Watchlist', 'success'); setIsAddWatchModal(false); setIsEditWatchModal(false); }}>{isEditWatchModal ? '💾 Save Changes' : '+ Add to Watchlist'}</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add VIP Profile Modal */}
            {isAddVipModal && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '600px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Star size={20} /> Add VIP Profile
                            </h3>
                            <button onClick={() => setIsAddVipModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ gridColumn: 'span 2' }}><label className="detail-label">FULL NAME</label><input className="cyber-input-small" /></div>
                            <div><label className="detail-label">TITLE / DESIGNATION</label><input className="cyber-input-small" /></div>
                            <div>
                                <label className="detail-label">CATEGORY</label>
                                <select className="cyber-input-small" style={{ background: '#111' }}><option>Owner</option><option>Executive</option><option>Celebrity</option><option>Government</option><option>Partner</option></select>
                            </div>
                            <div><label className="detail-label">COMPANY / ORG</label><input className="cyber-input-small" /></div>
                            <div><label className="detail-label">PHONE</label><input className="cyber-input-small" /></div>
                            
                            <div style={{ gridColumn: 'span 2' }}><div className="detail-label">VEHICLE DETAILS</div></div>
                            <div><label className="detail-label">PLATE NUMBER</label><input className="cyber-input-small" /></div>
                            <div><label className="detail-label">MAKE / MODEL</label><input className="cyber-input-small" /></div>

                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">ACCESS LEVEL</label>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    {[
                                        { label: 'All Areas', color: '#FFD700' },
                                        { label: 'Restricted', color: '#2979FF' },
                                        { label: 'Escorted Only', color: '#FF9100' }
                                    ].map(r => {
                                        const isActive = addVipAccess === r.label;
                                        return (
                                            <button 
                                                key={r.label} 
                                                className="btn-cyber" 
                                                style={{ 
                                                    flex: 1, padding: '8px', fontSize: '0.8rem', 
                                                    background: isActive ? `${r.color}33` : 'transparent', 
                                                    border: `1px solid ${isActive ? r.color : 'rgba(255,255,255,0.2)'}`,
                                                    color: isActive ? r.color : '#fff',
                                                    transition: 'all 0.2s'
                                                }}
                                                onClick={() => setAddVipAccess(r.label)}
                                            >
                                                {r.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label className="detail-label">SPECIAL INSTRUCTIONS</label>
                                <textarea className="cyber-input-small custom-scroll" style={{ height: '60px', resize: 'none' }}></textarea>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <div style={{ height: '60px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', gap: '8px', cursor: 'pointer' }} onClick={() => showToast('Profile Photo uploaded successfully!', 'success')}><Paperclip size={16} /> Profile Photo Upload</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" style={{ flex: 1, padding: '12px' }} onClick={() => setIsAddVipModal(false)}>Cancel</button>
                            <button className="btn-cyber" style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff' }} onClick={() => { showToast('Saved VIP Profile', 'success'); setIsAddVipModal(false); }}>💾 Save VIP Profile</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Brief Guard Modal (VIP) */}
            {isBriefModal && selectedItem && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '450px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}>VIP Briefing — {selectedItem.name}</h3>
                            <button onClick={() => setIsBriefModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={20}/></button>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: selectedItem.category === 'Owner' ? '#FFD700' : 'rgba(255,255,255,0.1)', color: selectedItem.category === 'Owner' ? '#000' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>{selectedItem.name.split(' ').map(n=>n[0]).join('')}</div>
                            <div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedItem.name}</div>
                                <div style={{ fontSize: '0.85rem', color: '#aaa' }}>{selectedItem.title}</div>
                            </div>
                        </div>

                        <div style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.3)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                {getVipCatBadge(selectedItem.category)}
                                {getAccessBadge(selectedItem.access)}
                            </div>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>{selectedItem.plate}</div>
                            <div style={{ fontSize: '0.8rem', color: '#aaa' }}>{selectedItem.make}</div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label className="detail-label">SPECIAL INSTRUCTIONS</label>
                            <div style={{ color: '#fff', fontSize: '0.9rem', lineHeight: '1.5', background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                                {selectedItem.instructions}
                            </div>
                        </div>

                        <button className="btn-cyber" style={{ width: '100%', padding: '12px', background: briefedVips[selectedItem.id] ? '#00E676' : 'transparent', color: briefedVips[selectedItem.id] ? '#000' : '#fff', border: briefedVips[selectedItem.id] ? 'none' : '1px solid rgba(255,255,255,0.5)' }} onClick={() => { 
                            setBriefedVips({...briefedVips, [selectedItem.id]: true});
                            showToast('Guard Briefed', 'success');
                            setTimeout(() => setIsBriefModal(false), 800);
                        }}>
                            {briefedVips[selectedItem.id] ? '✅ Briefed' : '✅ Acknowledged — I\'m Briefed'}
                        </button>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
                    background: toast.type === 'success' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    border: `1px solid ${toast.type === 'success' ? '#00E676' : '#ef4444'}`,
                    backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px',
                    color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', animation: 'slideInRight 0.3s ease-out'
                }}>
                    {toast.type === 'success' ? <CheckCircle size={20} color="#00E676" /> : <ShieldAlert size={20} color="#ef4444" />}
                    {toast.message}
                </div>
            )}

            <style>{`
                .glass-panel { background: rgba(15, 15, 20, 0.7); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
                .custom-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
                .fade-in { animation: fadeIn 0.4s ease-out; }

                .pulse-border-red { animation: pulseBorderRed 2s infinite; }
                @keyframes pulseBorderRed {
                    0% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                    50% { border-left-color: #ef4444; background: rgba(239, 68, 68, 0.08); box-shadow: 0 0 20px rgba(239,68,68,0.2); }
                    100% { border-left-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); box-shadow: 0 0 10px rgba(239,68,68,0); }
                }

                .pulse-border-blue { animation: pulseBorderBlue 2s infinite; }
                @keyframes pulseBorderBlue {
                    0% { border-left-color: rgba(41, 121, 255, 0.2); background: rgba(41, 121, 255, 0.02); box-shadow: 0 0 10px rgba(41,121,255,0); }
                    50% { border-left-color: #2979FF; background: rgba(41, 121, 255, 0.08); box-shadow: 0 0 20px rgba(41,121,255,0.2); }
                    100% { border-left-color: rgba(41, 121, 255, 0.2); background: rgba(41, 121, 255, 0.02); box-shadow: 0 0 10px rgba(41,121,255,0); }
                }

                .pulse-icon { animation: pulseIcon 2s infinite; }
                @keyframes pulseIcon {
                    0% { opacity: 0.5; transform: scale(0.9); }
                    50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px currentColor; }
                    100% { opacity: 0.5; transform: scale(0.9); }
                }

                @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

                .list-row:hover { background: rgba(255,255,255,0.05) !important; }

                .btn-action { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
                .btn-action:hover { background: rgba(255,255,255,0.15); transform: scale(1.05); }
                .btn-action.success:hover { background: #00E676; border-color: #00E676; color: #000; }

                .btn-cyber { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; font-family: "JetBrains Mono", monospace; font-weight: bold; border-radius: 8px; transition: all 0.2s; border: none; color: #fff; }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1); }

                .cyber-input-small { width: 100%; border: 1px solid rgba(255,255,255,0.15); padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem; font-family: "Inter", sans-serif; transition: all 0.3s; background: rgba(0,0,0,0.5); outline: none; }
                .cyber-input-small:focus { border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }

                .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; z-index: 2000; animation: fadeIn 0.2s ease-out; }
                .modal-content { width: 500px; max-width: 90vw; max-height: 90vh; overflow-y: auto; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
                .modal-content::-webkit-scrollbar { width: 6px; }
                .modal-content::-webkit-scrollbar-track { background: transparent; }
                .modal-content::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
                .detail-label { font-size: 0.7rem; color: #888; font-weight: bold; letter-spacing: 1px; margin-bottom: 6px; display: block; }
                
                .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(5px); z-index: 2000; animation: fadeIn 0.3s ease-out; }
                .drawer-content { position: fixed; top: 0; right: 0; bottom: 0; width: 450px; background: rgba(15,15,20,0.95); border-left: 1px solid rgba(255,255,255,0.1); z-index: 2001; padding: 32px; box-shadow: -10px 0 30px rgba(0,0,0,0.5); animation: slideInRight 0.3s ease-out; display: flex; flex-direction: column; }
            `}</style>
        </div>
    );
};

export default WatchlistVIP;
