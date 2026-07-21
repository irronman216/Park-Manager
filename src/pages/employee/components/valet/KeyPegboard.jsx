import React, { useState } from 'react';
import { Key, Search, User, Filter, AlertCircle, Plus, MessageCircle, X } from 'lucide-react';
import { useAdmin } from '../../../../context/ADMIN/AdminContext'; // Use context

const KeyPegboard = () => {
    const { data, actions } = useAdmin();

    const hooks = data.keyHooks;

    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all'); // all, present, out, empty

    // Add/Edit Hook Modal State
    const [showAddModal, setShowAddModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false); // Track if we are editing an existing hook
    const [newHookData, setNewHookData] = useState({
        id: '', zone: 'B1', status: 'empty', plate: '', employee: ''
    });

    const handleAddHookSubmit = (e) => {
        e.preventDefault();
        if (!newHookData.id) return alert('Hook ID is required');
        actions.addKeyHook({
            ...newHookData,
            id: Number(newHookData.id)
        });
        setShowAddModal(false);
        setNewHookData({ id: '', zone: 'B1', status: 'empty', plate: '', employee: '' });
        setIsEditing(false);
    };

    const handleOpenAddModal = () => {
        setIsEditing(false);
        setNewHookData({ id: '', zone: 'B1', status: 'empty', plate: '', employee: '' });
        setShowAddModal(true);
    };

    const handleEditHook = (hook) => {
        setIsEditing(true);
        setNewHookData({
            id: hook.id,
            zone: hook.zone,
            status: hook.status,
            plate: hook.plate || '',
            employee: hook.employee || ''
        });
        setShowAddModal(true);
    };

    // Filter Logic
    const filteredHooks = hooks.filter(hook => {
        const matchesSearch = hook.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
            hook.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
            hook.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
            hook.id.toString() === searchTerm;
        const matchesFilter = filter === 'all' || hook.status === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="animate-fade-in" style={{ padding: '20px 30px', height: '100%', display: 'flex', flexDirection: 'column' }}>

            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>Key Locker</h1>
                    <p style={{ color: '#888', fontSize: '1rem', marginTop: '5px' }}>Secure physical key tracking system.</p>
                </div>

                {/* Status Summary */}
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', padding: '10px 20px', borderRadius: '12px', textAlign: 'center' }}>
                        <p style={{ color: '#00E676', fontSize: '1.2rem', fontWeight: 'bold' }}>{hooks.filter(h => h.status === 'present').length}</p>
                        <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>Present</p>
                    </div>
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 193, 7, 0.5)', padding: '10px 20px', borderRadius: '12px', textAlign: 'center' }}>
                        <p style={{ color: '#FFC107', fontSize: '1.2rem', fontWeight: 'bold' }}>{hooks.filter(h => h.status === 'out').length}</p>
                        <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>Out With Valet</p>
                    </div>
                </div>
            </div>

            {/* Controls Bar */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', alignItems: 'center' }}>
                {/* Search */}
                <div style={{ flex: '0 1 400px', position: 'relative' }}>
                    <Search size={20} color="#888" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                        type="text"
                        placeholder="Search by Plate, Valet Name, or Hook ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%', padding: '15px 15px 15px 45px',
                            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px', color: '#fff', fontSize: '1rem', outline: 'none',
                            transition: 'border 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#00E676'}
                        onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                </div>

                {/* Filters & Add Action */}
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '5px', borderRadius: '12px', gap: '5px' }}>
                        {['all', 'present', 'out', 'empty'].map(f => {
                            const count = f === 'all' ? hooks.length : hooks.filter(h => h.status === f).length;
                            return (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    style={{
                                        padding: '10px 15px',
                                        background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent',
                                        color: filter === f ? '#fff' : '#888',
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        fontWeight: filter === f ? 'bold' : 'normal',
                                        textTransform: 'capitalize',
                                        transition: 'all 0.2s',
                                        fontSize: '0.85rem'
                                    }}
                                >
                                    {f} <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>({count})</span>
                                </button>
                            );
                        })}
                    </div>

                    {sessionStorage.getItem('userRole') === 'admin' && (
                        <button
                            onClick={handleOpenAddModal}
                            className="hover-scale"
                            style={{
                                padding: '10px 20px',
                                background: '#00E676',
                                color: '#000',
                                border: 'none',
                                borderRadius: '12px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                boxShadow: '0 4px 15px rgba(0, 230, 118, 0.3)'
                            }}
                        >
                            <Plus size={18} /> Add New Hook
                        </button>
                    )}
                </div>
            </div>

            {/* The Pegboard Grid */}
            <div style={{
                flex: 1,
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '24px',
                padding: '30px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', // Wider slots
                gap: '20px',
                overflowY: 'auto',
                alignContent: 'start'
            }}>
                {filteredHooks.length === 0 ? (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '50px', color: '#888' }}>
                        <AlertCircle size={48} style={{ margin: '0 auto 15px', opacity: 0.5 }} />
                        <p style={{ fontSize: '1.2rem' }}>No keys found matching your search.</p>
                    </div>
                ) : (
                    filteredHooks.map(hook => {
                        // Determine styling based on status
                        let statusColor = '#888';
                        let bgGlow = 'transparent';
                        if (hook.status === 'present') {
                            statusColor = '#00E676';
                            bgGlow = 'rgba(0, 230, 118, 0.05)';
                        } else if (hook.status === 'out') {
                            statusColor = '#FFC107';
                            bgGlow = 'rgba(255, 193, 7, 0.05)';
                        }

                        return (
                            <div
                                key={hook.id}
                                className="hover-scale"
                                onClick={() => handleEditHook(hook)}
                                style={{
                                    minHeight: '150px',
                                    background: 'rgba(255,255,255,0.02)',
                                    border: `1px solid rgba(255,255,255,0.05)`,
                                    borderLeft: `4px solid ${statusColor}`,
                                    borderRadius: '12px',
                                    padding: '15px',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    overflow: 'hidden',
                                    boxShadow: `inset 0 0 20px ${bgGlow}`,
                                    transition: 'all 0.3s'
                                }}>
                                {/* Hook Top Row */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Key size={18} color={statusColor} style={{ filter: hook.status !== 'empty' ? `drop-shadow(0 0 5px ${statusColor})` : 'none' }} />
                                        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                                            <span style={{ fontSize: '1.1rem', fontWeight: '900', color: 'rgba(255,255,255,0.9)' }}>
                                                Hook #{String(hook.id).padStart(2, '0')}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{ 
                                        fontSize: '0.65rem', 
                                        textTransform: 'uppercase', 
                                        color: hook.status === 'empty' ? '#888' : statusColor, 
                                        fontWeight: 'bold', 
                                        letterSpacing: '0.5px', 
                                        background: hook.status === 'empty' ? 'transparent' : `rgba(${statusColor === '#00E676' ? '0,230,118' : '255,193,7'}, 0.1)`, 
                                        border: hook.status === 'empty' ? '1px solid #444' : 'none',
                                        padding: '3px 6px', 
                                        borderRadius: '4px' 
                                    }}>
                                        {hook.status}
                                    </div>
                                </div>

                                {/* Hook Content */}
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    {hook.status === 'empty' ? (
                                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#555', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '8px', padding: '10px' }}>
                                            <Plus size={16} style={{ marginBottom: '5px' }} />
                                            <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>+ Assign</span>
                                        </div>
                                    ) : (
                                        <>
                                            {/* Plate Banner */}
                                            <div style={{
                                                fontSize: '0.9rem',
                                                fontWeight: 'bold',
                                                color: '#fff',
                                                background: 'rgba(0,0,0,0.5)',
                                                padding: '4px 8px',
                                                borderRadius: '6px',
                                                border: '1px dashed rgba(255,255,255,0.2)',
                                                display: 'inline-block',
                                                fontFamily: 'monospace',
                                                letterSpacing: '1px',
                                                marginBottom: '5px'
                                            }}>
                                                {hook.plate}
                                            </div>
                                            <p style={{ color: '#666', fontSize: '0.7rem', marginBottom: '10px' }}>
                                                {hook.status === 'present' ? 'Checked in: 14 mins ago' : 'Taken out: 32 mins ago'}
                                            </p>

                                            {/* Attendant Details & Contact */}
                                            {(hook.status === 'out' || hook.status === 'present') && hook.employee && (
                                                <div style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    marginTop: 'auto',
                                                    background: 'rgba(255,255,255,0.03)',
                                                    padding: '8px',
                                                    borderRadius: '8px',
                                                    border: '1px solid rgba(255,255,255,0.05)'
                                                }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: hook.status === 'out' ? '#FFC107' : '#00E676', fontSize: '0.75rem' }}>
                                                        <User size={14} />
                                                        <span style={{ fontWeight: '600', color: '#ccc' }}>{hook.employee}</span>
                                                    </div>

                                                    {/* Contact Button */}
                                                    <button
                                                        className="hover-scale"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            alert(`Pinging ${hook.employee}...`);
                                                        }}
                                                        style={{
                                                            background: 'rgba(33, 150, 243, 0.1)',
                                                            border: '1px solid #2196f3',
                                                            borderRadius: '50%',
                                                            width: '24px',
                                                            height: '24px',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: '#2196f3',
                                                            cursor: 'pointer'
                                                        }}
                                                        title={`Message ${hook.employee}`}
                                                    >
                                                        <MessageCircle size={12} />
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* ADD FULL SCREEN MODAL */}
            {showAddModal && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)',
                    zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="glass-card animate-fade-in" style={{ width: '400px', background: 'var(--bg-secondary)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{isEditing ? `Edit Hook #${String(newHookData.id).padStart(2, '0')}` : 'Register New Hook'}</h3>
                            <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAddHookSubmit} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ fontSize: '0.8rem', color: '#888', marginBottom: '5px', display: 'block' }}>Hook ID (Number)</label>
                                    <input
                                        type="number" required
                                        readOnly={isEditing}
                                        value={newHookData.id} onChange={e => setNewHookData({ ...newHookData, id: e.target.value })}
                                        style={{ width: '100%', padding: '10px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: isEditing ? '#888' : '#fff', borderRadius: '8px', cursor: isEditing ? 'not-allowed' : 'text' }}
                                        title={isEditing ? "Hook ID cannot be changed during an edit." : ""}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ fontSize: '0.8rem', color: '#888', marginBottom: '5px', display: 'block' }}>Zone / Level</label>
                                    <select
                                        value={newHookData.zone} onChange={e => setNewHookData({ ...newHookData, zone: e.target.value })}
                                        style={{ width: '100%', padding: '10px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: '#fff', borderRadius: '8px' }}
                                    >
                                        <option value="B1">Level B1</option>
                                        <option value="B2">Level B2</option>
                                        <option value="B3">Level B3</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ fontSize: '0.8rem', color: '#888', marginBottom: '5px', display: 'block' }}>Current Status</label>
                                <select
                                    value={newHookData.status} onChange={e => setNewHookData({ ...newHookData, status: e.target.value })}
                                    style={{ width: '100%', padding: '10px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: '#fff', borderRadius: '8px' }}
                                >
                                    <option value="empty">Empty</option>
                                    <option value="present">Present (Key In)</option>
                                    <option value="out">Out (With Valet)</option>
                                </select>
                            </div>

                            {newHookData.status !== 'empty' && (
                                <>
                                    <div>
                                        <label style={{ fontSize: '0.8rem', color: '#888', marginBottom: '5px', display: 'block' }}>Vehicle License Plate</label>
                                        <input
                                            type="text" required={newHookData.status !== 'empty'}
                                            placeholder="e.g. MH-04-AB-1234"
                                            value={newHookData.plate} onChange={e => setNewHookData({ ...newHookData, plate: e.target.value.toUpperCase() })}
                                            style={{ width: '100%', padding: '10px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: '#fff', borderRadius: '8px', textTransform: 'uppercase' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.8rem', color: '#888', marginBottom: '5px', display: 'block' }}>Attendant/Valet Name</label>
                                        <input
                                            type="text" required={newHookData.status !== 'empty'}
                                            placeholder="Who parked or has this key?"
                                            value={newHookData.employee} onChange={e => setNewHookData({ ...newHookData, employee: e.target.value })}
                                            style={{ width: '100%', padding: '10px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: '#fff', borderRadius: '8px' }}
                                        />
                                    </div>
                                </>
                            )}

                            <button type="submit" className="hover-scale hover-glow" style={{ marginTop: '10px', padding: '15px', background: '#00E676', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>
                                Submmit Hook Data
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KeyPegboard;
