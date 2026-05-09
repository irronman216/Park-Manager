import React, { useState, useEffect } from 'react';
import { Camera, Search, Filter, Calendar, ChevronRight, ShieldCheck, AlertCircle, Maximize2, X, Plus, Share2, Eye, User, Clock, CheckCircle, XCircle, MoreHorizontal, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency';

const MOCK_INSPECTIONS = [
    {
        id: 'INS-8001',
        plate: 'MH-01-AB-1234',
        model: 'BMW 3 Series',
        time: '10:45 AM',
        date: 'Today',
        condition: 'Clean',
        valetId: 'Ramesh P.',
        evidence: '4/4 Uploaded',
        images: [
            { pos: 'Front', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'No damage' },
            { pos: 'Rear', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
            { pos: 'Left', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
            { pos: 'Right', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600', note: 'Clear' }
        ]
    },
    {
        id: 'INS-8002',
        plate: 'KA-05-XX-9999',
        model: 'Tesla Model 3',
        time: '10:30 AM',
        date: 'Today',
        condition: 'Minor Wear',
        valetId: 'Vikram S.',
        evidence: '4/4 Uploaded',
        images: [
            { pos: 'Front', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
            { pos: 'Rear', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
            { pos: 'Left', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Small scratch on door' },
            { pos: 'Right', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=600', note: 'Clear' }
        ]
    },
    {
        id: 'INS-8003',
        plate: 'DL-04-AB-5555',
        model: 'Mercedes C-Class',
        time: '10:15 AM',
        date: 'Today',
        condition: 'Damaged',
        valetId: 'Suresh K.',
        evidence: '⚠️ Missing Photos',
        images: [
            { pos: 'Front', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
            { pos: 'Rear', src: '', note: 'MISSING' },
            { pos: 'Left', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', note: 'Clear' },
            { pos: 'Right', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', note: 'Clear' }
        ]
    },
    { id: 'INS-8004', plate: 'KA-01-MJ-5001', model: 'Audi A4', time: '09:50 AM', date: 'Today', condition: 'Clean', valetId: 'Ramesh P.', evidence: '4/4 Uploaded', images: [] },
    { id: 'INS-8005', plate: 'MH-12-RS-2022', model: 'Hyundai Creta', time: '09:30 AM', date: 'Apr 28', condition: 'Pre-existing Damage', valetId: 'Vikram S.', evidence: '2/4 Uploaded', images: [] },
    { id: 'INS-8006', plate: 'DL-01-CP-1111', model: 'Honda City', time: '09:15 AM', date: 'Apr 27', condition: 'Clean', valetId: 'Suresh K.', evidence: '4/4 Uploaded', images: [] },
    { id: 'INS-8007', plate: 'GA-03-XX-7777', model: 'Mahindra Thar', time: '08:45 AM', date: 'Apr 25', condition: 'Damaged', valetId: 'Ramesh P.', evidence: '⚠️ Missing Photos', images: [] },
    { id: 'INS-8008', plate: 'MH-02-GT-8888', model: 'Toyota Fortuner', time: '08:20 AM', date: 'Today', condition: 'Clean', valetId: 'Vikram S.', evidence: '4/4 Uploaded', images: [] },
    { id: 'INS-8009', plate: 'UP-16-BZ-4321', model: 'Kia Seltos', time: '07:55 AM', date: 'Today', condition: 'Minor Wear', valetId: 'Suresh K.', evidence: '4/4 Uploaded', images: [] },
    { id: 'INS-8010', plate: 'HR-26-DQ-0001', model: 'MG Hector', time: '07:30 AM', date: 'Today', condition: 'Clean', valetId: 'Ramesh P.', evidence: '4/4 Uploaded', images: [] }
];

const ValetInspections = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIns, setSelectedIns] = useState(null);
    const [isIntakeModalOpen, setIsIntakeModalOpen] = useState(false);
    const [damageDetected, setDamageDetected] = useState(false);
    const [damageNote, setDamageNote] = useState('');

    const filteredInspections = MOCK_INSPECTIONS.filter(ins => 
        ins.plate.toLowerCase().includes(searchQuery.toLowerCase()) || 
        ins.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getConditionStyle = (condition) => {
        switch (condition) {
            case 'Clean': return { bg: 'rgba(0, 230, 118, 0.1)', color: '#00E676', border: 'rgba(0, 230, 118, 0.2)' };
            case 'Minor Wear': return { bg: 'rgba(255, 193, 7, 0.1)', color: '#FFC107', border: 'rgba(255, 193, 7, 0.2)' };
            case 'Damaged': return { bg: 'rgba(255, 82, 82, 0.1)', color: '#FF5252', border: 'rgba(255, 82, 82, 0.2)' };
            case 'Pre-existing Damage': return { bg: 'rgba(170, 0, 255, 0.1)', color: '#AA00FF', border: 'rgba(170, 0, 255, 0.2)' };
            default: return { bg: 'rgba(255,255,255,0.05)', color: '#888', border: 'rgba(255,255,255,0.1)' };
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%', gap: '1.5rem', color: '#fff', position: 'relative', paddingBottom: '2rem' }}>
            
            {/* 1. ACTIVE INTAKE ACTION ZONE */}
            <div className="glass-card animate-fade-in" style={{ padding: '1.5rem', border: '1px solid rgba(0, 230, 118, 0.3)', background: 'rgba(255,255,255,0.02)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', flexShrink: 0, boxShadow: '0 0 15px rgba(0, 230, 118, 0.15)' }}>
                <div className="animate-pulse" style={{ padding: '15px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '50%', color: '#00E676' }}>
                    <Camera size={32} />
                </div>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Active Intake Zone</h2>
                    <p style={{ color: '#888', maxWidth: '400px', margin: '0 auto' }}>Liability protection starts here. Capture 4-point visual proof for every incoming vehicle.</p>
                </div>
                <button 
                    onClick={() => setIsIntakeModalOpen(true)}
                    className="hover-glow"
                    style={{ 
                        marginTop: '0.5rem',
                        padding: '20px 40px', 
                        background: 'linear-gradient(45deg, #00E676, #00C853)', 
                        border: 'none', 
                        borderRadius: '15px', 
                        color: '#000', 
                        fontWeight: 'bold', 
                        fontSize: '1.1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        boxShadow: '0 10px 20px rgba(0, 230, 118, 0.2)'
                    }}
                >
                    <Plus size={24} strokeWidth={3} /> Start New Vehicle Inspection
                </button>
            </div>

            {/* HEADER & SEARCH BAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Inspection Log</h1>
                    <p style={{ color: '#888', fontSize: '0.9rem' }}>Comprehensive liability proof and status tracking.</p>
                </div>
            </div>

            {/* Toolbar Row */}
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} size={18} />
                    <input 
                        type="text" 
                        placeholder="Search plate or ID..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ 
                            padding: '10px 15px 10px 40px', 
                            background: 'rgba(255,255,255,0.05)', 
                            border: '1px solid rgba(255,255,255,0.1)', 
                            borderRadius: '10px', 
                            color: '#fff',
                            width: '100%',
                            outline: 'none'
                        }} 
                    />
                </div>
            </div>

            {/* 2. INSPECTION LOG TABLE */}
            <div className="glass-card" style={{ 
                height: '600px', 
                display: 'flex', 
                flexDirection: 'column', 
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.01)',
                width: '100%'
            }}>
                <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', position: 'relative' }} className="custom-scroll">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', tableLayout: 'fixed' }}>
                        <thead style={{ position: 'sticky', top: 0, zIndex: 100 }}>
                            <tr style={{ background: '#0a0a0a' }}>
                                <th style={{ padding: '18px 20px', color: '#888', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0a0a0a', width: '25%' }}>TICKET ID & PLATE</th>
                                <th style={{ padding: '18px 20px', color: '#888', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0a0a0a', width: '15%' }}>CONDITION</th>
                                <th style={{ padding: '18px 20px', color: '#888', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0a0a0a', width: '20%' }}>VALET ID</th>
                                <th style={{ padding: '18px 20px', color: '#888', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0a0a0a', width: '15%' }}>TIME LOGGED</th>
                                <th style={{ padding: '18px 20px', color: '#888', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0a0a0a', width: '15%' }}>EVIDENCE</th>
                                <th style={{ padding: '18px 20px', color: '#888', fontWeight: '600', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0a0a0a', width: '10%', textAlign: 'right' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInspections.map((ins) => {
                                const style = getConditionStyle(ins.condition);
                                return (
                                    <tr 
                                        key={ins.id} 
                                        onClick={() => setSelectedIns(ins)}
                                        className="table-row-hover"
                                        style={{ 
                                            borderBottom: '1px solid rgba(255,255,255,0.03)', 
                                            cursor: 'pointer', 
                                            transition: 'background 0.2s',
                                            background: ins.condition === 'Damaged' ? 'rgba(255, 82, 82, 0.05)' : 'transparent'
                                        }}
                                    >
                                        <td style={{ padding: '15px 20px' }}>
                                            <div style={{ fontWeight: 'bold', fontSize: '1rem', color: '#fff' }}>{ins.plate}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#666', fontFamily: 'monospace', marginTop: '2px', opacity: 0.6 }}>{ins.id}</div>
                                        </td>
                                        <td style={{ padding: '15px 20px' }}>
                                            <span style={{ 
                                                padding: '4px 10px', 
                                                borderRadius: '20px', 
                                                fontSize: '0.7rem', 
                                                fontWeight: 'bold', 
                                                background: style.bg, 
                                                color: style.color,
                                                border: `1px solid ${style.border}`
                                            }}>
                                                {ins.condition}
                                            </span>
                                        </td>
                                        <td style={{ padding: '15px 20px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#ccc' }}>
                                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: '#fff' }}>
                                                    {ins.valetId.charAt(0)}
                                                </div>
                                                {ins.valetId}
                                            </div>
                                        </td>
                                        <td style={{ padding: '15px 20px' }}>
                                            <div style={{ fontSize: '0.9rem', color: '#ccc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Clock size={14} color="#666" />
                                                <div>
                                                    <div>{ins.time}</div>
                                                    <div style={{ fontSize: '0.7rem', color: '#666' }}>{ins.date}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '15px 20px' }}>
                                            <div style={{ 
                                                fontSize: '0.85rem', 
                                                color: ins.evidence === '4/4 Uploaded' ? '#00E676' : ins.evidence === '⚠️ Missing Photos' ? '#FF5252' : '#FFC107', 
                                                display: 'flex', 
                                                flexDirection: 'column',
                                                alignItems: 'flex-start', 
                                                gap: '6px',
                                                fontWeight: '500'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    {ins.evidence === '4/4 Uploaded' ? <CheckCircle size={14} /> : ins.evidence === '⚠️ Missing Photos' ? <AlertCircle size={14} /> : <Clock size={14} />}
                                                    {ins.evidence}
                                                </div>
                                                {ins.evidence === '⚠️ Missing Photos' && (
                                                    <button style={{ 
                                                        marginTop: '5px',
                                                        padding: '4px 8px', 
                                                        background: '#FF5252', 
                                                        border: 'none', 
                                                        borderRadius: '4px', 
                                                        color: '#fff', 
                                                        fontSize: '0.75rem', 
                                                        fontWeight: 'bold',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '4px'
                                                    }}>
                                                        Complete Now <ChevronRight size={12} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                        <td style={{ padding: '15px 20px', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', color: '#888' }}>
                                                <button title="View Evidence" className="icon-btn-hover" style={{ padding: '8px', background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', transition: 'all 0.2s' }}><Eye size={18} /></button>
                                                <button title="Share Report" className="icon-btn-hover" style={{ padding: '8px', background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', transition: 'all 0.2s' }}><Share2 size={18} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3. 4-POINT CHECK MODAL */}
            {isIntakeModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(15px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
                    <div className="glass-card animate-scale-in" style={{ width: '100%', maxWidth: '650px', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(15,15,15,0.95)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>Vehicle 4-Point Check</h2>
                                <p style={{ color: '#888', fontSize: '0.9rem' }}>Verify exterior condition before intake.</p>
                            </div>
                            <button onClick={() => setIsIntakeModalOpen(false)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><X size={20} /></button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {['FRONT', 'REAR', 'LEFT', 'RIGHT'].map(pos => (
                                <div key={pos} style={{ 
                                    aspectRatio: '16/9', 
                                    background: 'rgba(255,255,255,0.02)', 
                                    borderRadius: '15px', 
                                    border: '2px dashed rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    color: '#666',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.border = '2px dashed #00E676'; e.currentTarget.style.color = '#00E676'; e.currentTarget.style.background = 'rgba(0, 230, 118, 0.05)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.border = '2px dashed rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#666'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                                >
                                    <Camera size={32} />
                                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px' }}>CAPTURE {pos}</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: damageDetected ? 'rgba(255, 82, 82, 0.15)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: damageDetected ? '#FF5252' : '#666', transition: 'all 0.3s' }}>
                                    <AlertTriangle size={20} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>Pre-existing Damage?</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>Logged as existing liability for safety.</div>
                                </div>
                            </div>
                            <label className="switch">
                                <input type="checkbox" checked={damageDetected} onChange={(e) => setDamageDetected(e.target.checked)} />
                                <span className="slider round"></span>
                            </label>
                        </div>

                        {damageDetected && (
                            <div className="animate-fade-in">
                                <textarea 
                                    placeholder="Quick intake notes (e.g. Deep scratch on passenger door)..."
                                    value={damageNote}
                                    onChange={(e) => setDamageNote(e.target.value)}
                                    style={{ 
                                        width: '100%', 
                                        height: '90px', 
                                        background: 'rgba(0,0,0,0.3)', 
                                        border: '1px solid rgba(255, 82, 82, 0.3)', 
                                        borderRadius: '12px', 
                                        padding: '15px', 
                                        color: '#fff', 
                                        outline: 'none',
                                        fontSize: '0.95rem',
                                        resize: 'none'
                                    }}
                                />
                            </div>
                        )}

                        <button 
                            onClick={() => setIsIntakeModalOpen(false)}
                            style={{ 
                                padding: '18px', 
                                background: 'linear-gradient(45deg, #00E676, #00C853)', 
                                border: 'none', 
                                borderRadius: '12px', 
                                color: '#000', 
                                fontWeight: 'bold', 
                                fontSize: '1.1rem', 
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                boxShadow: '0 10px 30px rgba(0, 230, 118, 0.2)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            SUBMIT LOG & SECURE LIABILITY
                        </button>
                    </div>
                </div>
            )}

            {/* 4. GALLERY DRAWER (Right-side slide out) */}
            <div 
                className={`side-drawer ${selectedIns ? 'open' : ''}`}
                style={{ 
                    position: 'fixed', 
                    top: 0, 
                    right: selectedIns ? 0 : '-500px', 
                    width: '480px', 
                    height: '100%', 
                    background: 'rgba(10, 12, 15, 0.98)', 
                    backdropFilter: 'blur(30px)', 
                    borderLeft: '1px solid rgba(255,255,255,0.1)', 
                    zIndex: 2500, 
                    transition: 'right 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '2.5rem',
                    boxShadow: '-30px 0 60px rgba(0,0,0,0.6)'
                }}
            >
                {selectedIns && (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '10px', borderRadius: '12px', border: '1px solid rgba(0, 230, 118, 0.2)' }}>
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>Evidence Vault</h3>
                                    <p style={{ color: '#666', fontSize: '0.8rem' }}>Intake Proof for {selectedIns.id}</p>
                                </div>
                            </div>
                            <button onClick={() => setSelectedIns(null)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><X size={20} /></button>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', paddingRight: '12px' }} className="custom-scroll">
                            
                            {/* License Plate High-Res Verification */}
                            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '15px', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px', fontWeight: 'bold' }}>License Plate Verification</div>
                                <div style={{ 
                                    background: '#fff', 
                                    color: '#000', 
                                    padding: '12px 30px', 
                                    borderRadius: '8px', 
                                    fontSize: '2rem', 
                                    fontWeight: '900', 
                                    display: 'inline-block',
                                    border: '4px solid #000',
                                    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                                    transform: 'rotate(-1deg)'
                                }}>
                                    {selectedIns.plate}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#00E676', marginTop: '15px', fontWeight: '500' }}>[ AI VALIDATED ACCURACY: 99.8% ]</div>
                            </div>

                            {/* 4-Point High-Res Grid */}
                            <div>
                                <h4 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Camera size={18} color="#00E676" /> Exterior Integrity Check
                                </h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    {selectedIns.images.map((img, i) => (
                                        <div key={i} className="gallery-item-hover" style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', background: '#000', cursor: 'zoom-in' }}>
                                            <div style={{ height: '150px' }}>
                                                {img.src ? (
                                                    <img src={img.src} alt={img.pos} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                                                ) : (
                                                    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#FF5252', fontSize: '0.75rem', padding: '1rem', textAlign: 'center' }}>
                                                        <AlertCircle size={24} style={{ marginBottom: '10px' }} />
                                                        {img.pos} VIEW MISSING
                                                    </div>
                                                )}
                                            </div>
                                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '6px 12px', background: 'rgba(0,0,0,0.8)', fontSize: '0.75rem', fontWeight: 'bold', color: '#00E676', display: 'flex', justifyContent: 'space-between' }}>
                                                <span>{img.pos}</span>
                                                <Maximize2 size={12} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Damage Log Area */}
                            <div>
                                <h4 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <AlertTriangle size={18} color={selectedIns.condition === 'Damaged' ? '#FF5252' : '#FFC107'} /> 
                                    Liability Assessment
                                </h4>
                                <div style={{ 
                                    background: selectedIns.condition === 'Damaged' ? 'rgba(255, 82, 82, 0.05)' : 'rgba(255,255,255,0.02)', 
                                    borderRadius: '15px', 
                                    padding: '1.2rem', 
                                    border: `1px solid ${selectedIns.condition === 'Damaged' ? 'rgba(255, 82, 82, 0.2)' : 'rgba(255,255,255,0.05)'}`,
                                    color: '#ccc',
                                    fontSize: '0.95rem',
                                    lineHeight: '1.6'
                                }}>
                                    <div style={{ color: selectedIns.condition === 'Damaged' ? '#FF5252' : '#00E676', fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '1px' }}>
                                        Intake Report Note:
                                    </div>
                                    {selectedIns.images.find(img => img.note !== 'No damage' && img.note !== 'Clear' && img.note !== 'MISSING' && img.note !== '')?.note || "Vehicle exterior confirmed clear. No pre-existing vulnerabilities reported by valet Ramesh P. at intake time."}
                                </div>
                            </div>

                            {/* Metadata Section */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                    <div style={{ fontSize: '0.7rem', color: '#666', marginBottom: '6px', textTransform: 'uppercase', fontWeight: '600' }}>Logged By</div>
                                    <div style={{ fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <User size={16} /> {selectedIns.valetId}
                                    </div>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                    <div style={{ fontSize: '0.7rem', color: '#666', marginBottom: '6px', textTransform: 'uppercase', fontWeight: '600' }}>Timestamp</div>
                                    <div style={{ fontSize: '1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Clock size={16} /> {selectedIns.time}
                                    </div>
                                </div>
                            </div>

                            <button style={{ 
                                width: '100%', 
                                padding: '18px', 
                                background: '#fff', 
                                border: 'none', 
                                borderRadius: '12px', 
                                color: '#000', 
                                fontWeight: 'bold', 
                                fontSize: '1rem',
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                gap: '12px', 
                                cursor: 'pointer', 
                                marginTop: '1rem',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#e0e0e0'}
                            onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}
                            >
                                <Share2 size={20} /> SHARE PROOF WITH CUSTOMER
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Injected Styles */}
            <style>{`
                .switch { position: relative; display: inline-block; width: 44px; height: 24px; }
                .switch input { opacity: 0; width: 0; height: 0; }
                .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(255,255,255,0.1); transition: .4s; }
                .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; }
                input:checked + .slider { background-color: #FF5252; }
                input:checked + .slider:before { transform: translateX(20px); }
                .slider.round { borderRadius: 34px; }
                .slider.round:before { borderRadius: 50%; }

                .table-row-hover:hover { background: rgba(255,255,255,0.04) !important; }
                .icon-btn-hover:hover { color: #fff !important; transform: translateY(-2px); }
                
                .animate-fade-in { animation: fadeIn 0.4s ease-out; }
                .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.19, 1, 0.22, 1); }
                
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
                
                .custom-scroll::-webkit-scrollbar { width: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); borderRadius: 10px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
                
                .gallery-item-hover:hover { transform: scale(1.02); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); border-color: #00E676 !important; }
                .gallery-item-hover:hover img { opacity: 1 !important; }
            `}</style>
        </div>
    );
};

export default ValetInspections;
