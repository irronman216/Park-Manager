import React, { useState } from 'react';
import { 
    Shield, Search, Plus, Filter, AlertTriangle, 
    Crown, UserCheck, History, MoreHorizontal, Edit, 
    Trash2, ExternalLink, Camera, FileText, ChevronRight,
    MapPin, Calendar, Clock, Lock, CheckCircle2, Info, X
} from 'lucide-react';

const WatchlistVIPs = () => {
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState(null);

    const [records, setRecords] = useState([
        { 
            id: 'REF-8307', plate: 'MH-07-LF-8307', vehicle: 'Black BMW X5', 
            category: 'BANNED', level: 'HIGH', reason: 'Aggressive Driver / Barrier Damage',
            flaggedBy: 'Vikram S.', date: '12 Oct 2025', expiry: 'Permanent', 
            user: 'Aryan Malhotra', phone: '+91 98765 43210'
        },
        { 
            id: 'REF-5521', plate: 'DL-8C-AA-5555', vehicle: 'White Fortuner', 
            category: 'VIP', level: 'VIP', reason: 'Mall Management - North Wing',
            flaggedBy: 'Admin', date: '01 Jan 2025', expiry: 'N/A',
            user: 'Sanjay Kapoor', phone: 'Internal'
        },
        { 
            id: 'REF-2219', plate: 'MH-04-BT-2219', vehicle: 'Silver Honda City', 
            category: 'WARNING', level: 'LOW', reason: 'Unpaid Overstay Fee (> 48h)',
            flaggedBy: 'Rohan P.', date: '25 Mar 2026', expiry: '48h remaining',
            user: 'Unknown', phone: 'N/A'
        },
        { 
            id: 'REF-9901', plate: 'MH-02-CP-9901', vehicle: 'Red Thar', 
            category: 'BANNED', level: 'HIGH', reason: 'Known Tailgater / Repeat Offender',
            flaggedBy: 'Vikram S.', date: '15 Feb 2026', expiry: 'Permanent',
            user: 'Rahul Varma', phone: '+91 99887 76655'
        }
    ]);

    const [formData, setFormData] = useState({
        plate: '', vehicle: '', category: 'BANNED', level: 'HIGH', reason: '', expiry: 'Permanent'
    });

    const handleLiftBan = (id) => {
        setRecords(prev => prev.filter(r => r.id !== id));
        setIsDrawerOpen(false);
        setSelectedEntity(null);
    };

    const handleEditFlag = (record) => {
        setFormData({
            plate: record.plate,
            vehicle: record.vehicle,
            category: record.category,
            level: record.level,
            reason: record.reason,
            expiry: record.expiry
        });
        setSelectedEntity(record);
        setIsDrawerOpen(false);
        setIsModalOpen(true);
    };

    const handleSaveFlag = () => {
        if (selectedEntity) {
            // Update
            setRecords(prev => prev.map(r => r.id === selectedEntity.id ? { ...r, ...formData } : r));
        } else {
            // Add New
            const newRecord = {
                ...formData,
                id: `REF-${Math.floor(Math.random() * 9000) + 1000}`,
                flaggedBy: 'Current Guard',
                date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                user: 'Unknown', phone: 'N/A'
            };
            setRecords(prev => [newRecord, ...prev]);
        }
        setIsModalOpen(false);
        setSelectedEntity(null);
        setFormData({ plate: '', vehicle: '', category: 'BANNED', level: 'HIGH', reason: '', expiry: 'Permanent' });
    };

    const stats = [
        { label: 'Active Bans', value: records.filter(r => r.category === 'BANNED').length, icon: <Lock size={18} />, color: '#ef4444' },
        { label: 'Temp Flags', value: records.filter(r => r.category === 'WARNING').length, icon: <AlertTriangle size={18} />, color: '#ffc107' },
        { label: 'VIP Presence', value: records.filter(r => r.category === 'VIP').length, icon: <Crown size={18} />, color: '#9C27B0' },
        { label: 'Intercepts Today', value: 2, icon: <Shield size={18} />, color: '#2979FF' }
    ];

    const filteredRecords = records.filter(r => {
        const matchesSearch = r.plate.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             r.vehicle.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === 'All' || 
                             (filter === 'Banned' && r.category === 'BANNED') ||
                             (filter === 'Warning' && r.category === 'WARNING') ||
                             (filter === 'VIP' && r.category === 'VIP');
        return matchesSearch && matchesFilter;
    });

    const getCategoryStyles = (category) => {
        switch(category) {
            case 'BANNED': return { border: '1px solid #ef4444', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' };
            case 'WARNING': return { border: '1px solid #ffc107', color: '#ffc107', background: 'rgba(255, 193, 7, 0.1)' };
            case 'VIP': return { border: '1px solid #9C27B0', color: '#9C27B0', background: 'rgba(156, 39, 176, 0.1)' };
            default: return { border: '1px solid #2979FF', color: '#2979FF', background: 'rgba(41, 121, 255, 0.1)' };
        }
    };

    return (
        <div style={{ padding: '0.5rem', minHeight: '100%', color: '#fff' }}>
            
            {/* TOP METRICS HUD */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                {stats.map((stat, idx) => (
                    <div key={idx} style={{ 
                        background: 'rgba(255, 255, 255, 0.03)', border: '1px solid #222', 
                        borderTop: `2px solid ${stat.color}`,
                        padding: '1.5rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1.2rem',
                        boxShadow: `0 4px 20px ${stat.color}05`
                    }}>
                        <div style={{ 
                            width: '45px', height: '45px', borderRadius: '12px', background: `${stat.color}15`, 
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color,
                            border: `1px solid ${stat.color}30`,
                            boxShadow: `0 0 15px ${stat.color}20`
                        }}>
                            {stat.icon}
                        </div>
                        <div>
                            <div style={{ color: '#666', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '4px' }}>{stat.label.toUpperCase()}</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ACTION BAR */}
            <div style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                marginBottom: '1.5rem', gap: '1rem' 
            }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1 }}>
                    <div style={{ position: 'relative', flex: 0.8 }}>
                        <Search size={18} style={{ position: 'absolute', left: '14px', top: '13px', color: '#444' }} />
                        <input 
                            type="text" 
                            placeholder="Search plate or vehicle..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ 
                                width: '100%', background: '#0a0a0a', border: '1px solid #222', padding: '12px 12px 12px 42px',
                                borderRadius: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none'
                            }} 
                        />
                    </div>
                    <div style={{ display: 'flex', background: '#0a0a0a', border: '1px solid #222', borderRadius: '12px', padding: '4px' }}>
                        {['All', 'Banned', 'Warning', 'VIP'].map(p => (
                            <button 
                                key={p}
                                onClick={() => setFilter(p)}
                                style={{ 
                                    padding: '8px 20px', borderRadius: '8px', border: 'none',
                                    background: filter === p ? '#222' : 'transparent',
                                    color: filter === p ? '#fff' : '#666',
                                    fontSize: '0.8rem', fontWeight: filter === p ? 'bold' : 'normal',
                                    cursor: 'pointer', transition: 'all 0.2s'
                                }}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ 
                        height: '42px', padding: '0 12px', background: 'rgba(41, 121, 255, 0.05)', 
                        border: '1px solid #222', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px'
                    }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E676' }}></div>
                        <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: 'bold' }}>AUTO-BAN LOGIC [ON]</span>
                    </div>
                    <button 
                        onClick={() => {
                            setFormData({ plate: '', vehicle: '', category: 'BANNED', level: 'HIGH', reason: '', expiry: 'Permanent' });
                            setSelectedEntity(null);
                            setIsModalOpen(true);
                        }}
                        style={{ 
                            background: '#2979FF', color: '#fff', border: 'none', padding: '0 24px', 
                            borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '10px'
                        }}
                    >
                        <Plus size={18} /> FLAG NEW VEHICLE
                    </button>
                </div>
            </div>

            {/* ENFORCEMENT TABLE */}
            <div style={{ 
                background: '#050505', border: '1px solid #111', borderRadius: '16px', 
                overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' 
            }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid #111' }}>
                            <th style={{ padding: '1.2rem', textAlign: 'left', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px' }}>PLATE & VEHICLE</th>
                            <th style={{ padding: '1.2rem', textAlign: 'left', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px' }}>THREAT LEVEL</th>
                            <th style={{ padding: '1.2rem', textAlign: 'left', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px' }}>FLAGGED BY</th>
                            <th style={{ padding: '1.2rem', textAlign: 'left', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px' }}>EXPIRY</th>
                            <th style={{ padding: '1.2rem', textAlign: 'left', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '1px' }}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredRecords.map((record, i) => (
                            <tr 
                                key={i} 
                                onClick={() => { setSelectedEntity(record); setIsDrawerOpen(true); }}
                                style={{ borderBottom: '1px solid #0f0f0f', cursor: 'pointer', transition: 'all 0.2s' }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                <td style={{ padding: '1.2rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#111', border: '1px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Shield size={20} color={getCategoryStyles(record.category).color} />
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                {record.plate}
                                                <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', fontSize: '8px', padding: '1px 6px', borderRadius: '4px', border: '1px solid rgba(0, 230, 118, 0.2)' }}>VAHAN SYNCED</div>
                                            </div>
                                            <div style={{ color: '#555', fontSize: '0.75rem' }}>{record.vehicle}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '1.2rem' }}>
                                    <div style={{ 
                                        display: 'inline-flex', padding: '4px 12px', borderRadius: '6px', 
                                        fontSize: '0.7rem', fontWeight: 'bold', ...getCategoryStyles(record.category)
                                    }}>
                                        {record.category === 'VIP' ? 'ACCESS // ONYX' : `${record.category} // ${record.level}`}
                                    </div>
                                </td>
                                <td style={{ padding: '1.2rem' }}>
                                    <div style={{ color: '#bbb', fontSize: '0.85rem' }}>{record.flaggedBy}</div>
                                    <div style={{ color: '#444', fontSize: '0.7rem' }}>{record.date}</div>
                                </td>
                                <td style={{ padding: '1.2rem' }}>
                                    <div style={{ color: record.expiry === 'Permanent' ? '#ef4444' : '#666', fontSize: '0.85rem' }}>{record.expiry}</div>
                                </td>
                                <td style={{ padding: '1.2rem' }} onClick={(e) => e.stopPropagation()}>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            onClick={() => handleEditFlag(record)}
                                            style={{ background: '#111', border: '1px solid #222', color: '#666', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                                        >
                                            <Edit size={14} />
                                        </button>
                                        <button 
                                            onClick={() => handleLiftBan(record.id)}
                                            style={{ background: '#111', border: '1px solid #222', color: '#666', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* QUICK FLAG MODAL */}
            {isModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                    <div style={{ 
                        width: '100%', maxWidth: '500px', background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px',
                        boxShadow: '0 20px 60px rgba(0,0,0,1)', overflow: 'hidden'
                    }}>
                        <div style={{ padding: '2rem', borderBottom: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{selectedEntity ? 'Edit Flag' : 'Flag New Vehicle'}</h2>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px' }}>PLATE NUMBER</label>
                                    <input 
                                        style={{ width: '100%', background: '#111', border: '1px solid #222', padding: '14px', borderRadius: '12px', color: '#fff', fontSize: '1rem' }} 
                                        placeholder="MH-01-AA-1234" 
                                        value={formData.plate}
                                        onChange={(e) => setFormData({ ...formData, plate: e.target.value.toUpperCase() })}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px' }}>VEHICLE MODEL</label>
                                    <input 
                                        style={{ width: '100%', background: '#111', border: '1px solid #222', padding: '14px', borderRadius: '12px', color: '#fff', fontSize: '1rem' }} 
                                        placeholder="e.g. Black BMW X5" 
                                        value={formData.vehicle}
                                        onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px' }}>CLASSIFICATION</label>
                                    <select 
                                        style={{ width: '100%', background: '#111', border: '1px solid #222', padding: '14px', borderRadius: '12px', color: '#fff' }} 
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    >
                                        <option value="BANNED">Banned</option>
                                        <option value="WARNING">Warning</option>
                                        <option value="VIP">VIP / Priority</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px' }}>THREAT LEVEL</label>
                                    <select 
                                        style={{ width: '100%', background: '#111', border: '1px solid #222', padding: '14px', borderRadius: '12px', color: '#fff' }} 
                                        value={formData.level}
                                        onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                                    >
                                        <option value="HIGH">High</option>
                                        <option value="LOW">Low</option>
                                        <option value="VIP">VIP</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px' }}>REASON / INCIDENT NOTES</label>
                                <textarea 
                                    style={{ width: '100%', background: '#111', border: '1px solid #222', padding: '14px', borderRadius: '12px', color: '#fff', minHeight: '100px' }} 
                                    placeholder="Describe the incident..."
                                    value={formData.reason}
                                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                ></textarea>
                            </div>
                            <button style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid #222', color: '#888', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                <Camera size={18} /> ATTACH EVIDENCE (0)
                            </button>
                            <button 
                                onClick={handleSaveFlag}
                                style={{ width: '100%', background: '#ef4444', color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '1rem', marginTop: '1rem' }}
                            >
                                {selectedEntity ? 'SAVE CHANGES' : 'CONFIRM ENFORCEMENT'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* INVESTIGATION DRAWER */}
            {isDrawerOpen && selectedEntity && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
                    <div onClick={() => setIsDrawerOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }}></div>
                    <div style={{ 
                        width: '450px', background: '#080808', borderLeft: '1px solid #111', 
                        position: 'relative', display: 'flex', flexDirection: 'column',
                        boxShadow: '-20px 0 60px rgba(0,0,0,0.8)'
                    }}>
                        <div style={{ padding: '2.5rem 2rem', borderBottom: '1px solid #111' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                <div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '4px' }}>{selectedEntity.plate}</div>
                                    <div style={{ color: '#555', fontSize: '0.85rem' }}>{selectedEntity.vehicle}</div>
                                </div>
                                <button onClick={() => setIsDrawerOpen(false)} style={{ padding: '8px', background: '#111', border: 'none', borderRadius: '8px', color: '#444', cursor: 'pointer' }}><ChevronRight size={20} /></button>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <div style={{ background: '#ef444420', color: '#ef4444', padding: '4px 12px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid #ef444440' }}>{selectedEntity.category}</div>
                                <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '4px 12px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid rgba(0, 230, 118, 0.2)' }}>VAHAN VERIFIED</div>
                            </div>
                        </div>

                        <div className="custom-scroll" style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                            
                            {/* USER INFO */}
                            <div style={{ marginBottom: '2.5rem' }}>
                                <h3 style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#444', letterSpacing: '1px', marginBottom: '1.2rem' }}>LINKED PROFILE</h3>
                                <div style={{ background: '#0a0a0a', border: '1px solid #111', padding: '1.2rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                                        <UserCheck size={20} />
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{selectedEntity.user}</div>
                                        <div style={{ color: '#444', fontSize: '0.75rem' }}>{selectedEntity.phone}</div>
                                    </div>
                                </div>
                            </div>

                            {/* INCIDENT HISTORY */}
                            <div style={{ marginBottom: '2.5rem' }}>
                                <h3 style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#444', letterSpacing: '1px', marginBottom: '1.2rem' }}>ENFORCEMENT TIMELINE</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {[1, 2].map(i => (
                                        <div key={i} style={{ display: 'flex', gap: '15px' }}>
                                            <div style={{ position: 'relative' }}>
                                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', zIndex: 1, position: 'relative' }}></div>
                                                {i === 1 && <div style={{ position: 'absolute', top: '12px', left: '5.5px', width: '1px', height: '50px', background: '#222' }}></div>}
                                            </div>
                                            <div style={{ marginTop: '-4px' }}>
                                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Blocked Entry Attempt @ Gate A</div>
                                                <div style={{ color: '#444', fontSize: '0.7rem', marginBottom: '8px' }}>Oct 14, 2025 // 09:42 AM</div>
                                                <div style={{ fontSize: '0.8rem', color: '#777', background: '#0a0a0a', padding: '10px', borderRadius: '8px', border: '1px solid #111' }}>
                                                    "Vehicle detected via ANPR. Barrier remained locked. Driver argued with guard before reversing."
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* EVIDENCE GALLERY */}
                            <div>
                                <h3 style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#444', letterSpacing: '1px', marginBottom: '1.2rem' }}>EVIDENCE GALLERY</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    <div style={{ background: '#111', borderRadius: '12px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#222' }}><Camera size={24} /></div>
                                    <div style={{ background: '#111', borderRadius: '12px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#222' }}><FileText size={24} /></div>
                                </div>
                            </div>

                        </div>

                        <div style={{ padding: '2rem', borderTop: '1px solid #111', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <button 
                                onClick={() => handleEditFlag(selectedEntity)}
                                style={{ background: '#111', color: '#fff', border: '1px solid #222', padding: '12px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                EDIT FLAG
                            </button>
                            <button 
                                onClick={() => handleLiftBan(selectedEntity.id)}
                                style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', border: '1px solid rgba(0, 230, 118, 0.2)', padding: '12px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                                LIFT BAN
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #111; border-radius: 4px; }
            `}</style>
        </div>
    );
};

export default WatchlistVIPs;
