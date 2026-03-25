import React, { useState } from 'react';
import { Camera, Search, Filter, Calendar, ChevronRight, ShieldCheck, AlertCircle, Maximize2 } from 'lucide-react';

const MOCK_INSPECTIONS = [
    {
        id: 'INS-001',
        plate: 'MH-01-AB-1234',
        model: 'BMW 3 Series',
        time: '10:45 AM',
        date: 'Today',
        status: 'Clear',
        valet: 'Ramesh P.',
        images: [
            { pos: 'Front', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=300', note: 'No damage' },
            { pos: 'Back', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Left', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Right', src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=300', note: 'Clear' }
        ]
    },
    {
        id: 'INS-002',
        plate: 'KA-05-XX-9999',
        model: 'Tesla Model 3',
        time: '10:30 AM',
        date: 'Today',
        status: 'Pre-existing Scratch',
        valet: 'Vikram S.',
        images: [
            { pos: 'Front', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Back', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Left', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=300', note: 'Small scratch on door' },
            { pos: 'Right', src: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=300', note: 'Clear' }
        ]
    },
    {
        id: 'INS-003',
        plate: 'DL-04-AB-5555',
        model: 'Mercedes C-Class',
        time: '10:15 AM',
        date: 'Today',
        status: 'Clear',
        valet: 'Suresh K.',
        images: [
            { pos: 'Front', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Back', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Left', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=300', note: 'Clear' },
            { pos: 'Right', src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=300', note: 'Clear' }
        ]
    }
];

const ValetInspections = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIns, setSelectedIns] = useState(null);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '2rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>Vehicle Inspections</h1>
                    <p style={{ color: '#888' }}>Liability protection logs and intake photo gallery.</p>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} size={18} />
                        <input 
                            type="text" 
                            placeholder="License Plate..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ 
                                padding: '10px 15px 10px 40px', 
                                background: 'rgba(255,255,255,0.05)', 
                                border: '1px solid rgba(255,255,255,0.1)', 
                                borderRadius: '10px', 
                                color: '#fff',
                                outline: 'none'
                            }} 
                        />
                    </div>
                </div>
            </header>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
                gap: '2rem' 
            }}>
                {MOCK_INSPECTIONS.map(ins => (
                    <div key={ins.id} className="glass-card hover-glow" style={{ 
                        padding: '1.5rem', 
                        border: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', fontFamily: 'monospace' }}>{ins.plate}</h2>
                                <p style={{ color: '#888', fontSize: '0.9rem' }}>{ins.model}</p>
                            </div>
                            <div style={{ 
                                padding: '4px 10px', 
                                background: ins.status === 'Clear' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 193, 7, 0.1)', 
                                color: ins.status === 'Clear' ? '#00E676' : '#FFC107',
                                borderRadius: '20px',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                border: `1px solid ${ins.status === 'Clear' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 193, 7, 0.2)'}`
                            }}>
                                {ins.status}
                            </div>
                        </div>

                        {/* Photo Grid */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: '1fr 1fr', 
                            gap: '8px',
                            background: 'rgba(0,0,0,0.3)',
                            padding: '8px',
                            borderRadius: '12px'
                        }}>
                            {ins.images.map((img, i) => (
                                <div key={i} style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', height: '100px', cursor: 'pointer' }}>
                                    <img src={img.src} alt={img.pos} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
                                    <div style={{ 
                                        position: 'absolute', 
                                        bottom: 0, 
                                        left: 0, 
                                        right: 0, 
                                        background: 'rgba(0,0,0,0.6)', 
                                        color: '#fff', 
                                        fontSize: '0.65rem', 
                                        padding: '4px',
                                        textAlign: 'center'
                                    }}>
                                        {img.pos}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '5px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', fontSize: '0.8rem' }}>
                                <Calendar size={14} /> {ins.time} • {ins.valet}
                            </div>
                            <button 
                                onClick={() => setSelectedIns(ins)}
                                style={{ background: 'transparent', border: 'none', color: '#00E676', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.85rem' }}>
                                View Full Log <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal for full log (Optional improvement) */}
            {selectedIns && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                    <div className="glass-card" style={{ maxWidth: '900px', width: '100%', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '2rem', color: '#00E676' }}>Liability Log: {selectedIns.plate}</h2>
                            <button onClick={() => setSelectedIns(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer' }}>Close</button>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                            {selectedIns.images.map((img, i) => (
                                <div key={i} style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '15px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ height: '250px', background: '#000' }}>
                                        <img src={img.src} alt={img.pos} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                    </div>
                                    <div style={{ padding: '15px' }}>
                                        <div style={{ fontWeight: 'bold', color: '#00E676', marginBottom: '5px' }}>{img.pos} VIEW</div>
                                        <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}>{img.note}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ValetInspections;
