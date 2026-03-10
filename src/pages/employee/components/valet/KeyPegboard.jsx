import React, { useState } from 'react';
import { Key, Search, User, Filter, AlertCircle } from 'lucide-react';

const KeyPegboard = () => {
    // Generate 30 fake hooks (5 rows of 6)
    const initialHooks = Array.from({ length: 30 }, (_, i) => ({
        id: i + 1,
        status: 'empty', // empty, present, out
        plate: '',
        employee: '',
        zone: i < 10 ? 'B1' : i < 20 ? 'B2' : 'B3'
    }));

    // Populate mock data
    initialHooks[0].status = 'present'; initialHooks[0].plate = 'MH-12-AB-9876';
    initialHooks[4].status = 'out'; initialHooks[4].plate = 'MH-04-AB-1234'; initialHooks[4].employee = 'Karan';
    initialHooks[7].status = 'present'; initialHooks[7].plate = 'DL-8C-AA-5555';
    initialHooks[13].status = 'present'; initialHooks[13].plate = 'GJ-01-AB-1234';
    initialHooks[18].status = 'out'; initialHooks[18].plate = 'UP-16-CD-4567'; initialHooks[18].employee = 'Rahul (Lead)';
    initialHooks[25].status = 'present'; initialHooks[25].plate = 'KA-01-EE-9999';

    const [hooks, setHooks] = useState(initialHooks);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all'); // all, present, out, empty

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
                    <div style={{ background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.3)', padding: '10px 20px', borderRadius: '12px', textAlign: 'center' }}>
                        <p style={{ color: '#FFC107', fontSize: '1.2rem', fontWeight: 'bold' }}>{hooks.filter(h => h.status === 'out').length}</p>
                        <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase' }}>Out With Valet</p>
                    </div>
                </div>
            </div>

            {/* Controls Bar */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', alignItems: 'center' }}>
                {/* Search */}
                <div style={{ flex: 1, position: 'relative' }}>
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

                {/* Filters */}
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '5px', borderRadius: '12px', gap: '5px' }}>
                    {['all', 'present', 'out', 'empty'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '10px 20px',
                                background: filter === f ? 'rgba(255,255,255,0.1)' : 'transparent',
                                color: filter === f ? '#fff' : '#888',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: filter === f ? 'bold' : 'normal',
                                textTransform: 'capitalize',
                                transition: 'all 0.2s'
                            }}
                        >
                            {f}
                        </button>
                    ))}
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
                        let statusColor = '#333';
                        let bgGlow = 'transparent';
                        if (hook.status === 'present') {
                            statusColor = '#00E676';
                            bgGlow = 'rgba(0, 230, 118, 0.05)';
                        } else if (hook.status === 'out') {
                            statusColor = '#FFC107';
                            bgGlow = 'rgba(255, 193, 7, 0.05)';
                        }

                        return (
                            <div key={hook.id} className="hover-scale" style={{
                                minHeight: '130px',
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
                                            <span style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold' }}>
                                                Level {hook.zone}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: statusColor, fontWeight: 'bold', letterSpacing: '0.5px', background: `rgba(${statusColor === '#00E676' ? '0,230,118' : statusColor === '#FFC107' ? '255,193,7' : '255,255,255'}, 0.1)`, padding: '3px 6px', borderRadius: '4px' }}>
                                        {hook.status}
                                    </div>
                                </div>

                                {/* Hook Content */}
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    {hook.status === 'empty' ? (
                                        <div style={{ color: '#555', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                            Select to assign...
                                        </div>
                                    ) : (
                                        <>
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
                                                letterSpacing: '1px'
                                            }}>
                                                {hook.plate}
                                            </div>

                                            {hook.status === 'out' && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px', color: '#FFC107', fontSize: '0.8rem' }}>
                                                    <User size={14} /> {hook.employee}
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
        </div>
    );
};

export default KeyPegboard;
