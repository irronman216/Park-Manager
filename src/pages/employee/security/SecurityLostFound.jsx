import React, { useState } from 'react';
import { 
    Search, Plus, Package, MapPin, Clock, User, 
    CheckCircle2, X, Camera, ShieldCheck, FileText,
    ChevronRight, Filter, Archive, Globe, Tag
} from 'lucide-react';

const SecurityLostFound = () => {
    // STATE: Items & Filters
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('Vault'); // Vault or Claimed
    const [isIntakeOpen, setIsIntakeOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    
    // MOCK DATA: Lost & Found Items
    const [items, setItems] = useState([
        { 
            id: 'LF-8022', 
            name: 'iPhone 12', 
            category: 'Electronics',
            location: 'Level B1 • EV Zone', 
            time: 'Today, 14:30 PM', 
            founder: 'Ramesh P. (Valet)',
            status: 'Vault',
            image: 'https://images.unsplash.com/photo-1621939703744-9b75e3f7ff0e?fm=jpg&q=60&w=640&auto=format&fit=crop'
        },
        { 
            id: 'LF-8015', 
            name: 'Black Leather Wallet', 
            category: 'Personal Items',
            location: 'Level B2 • Sector C', 
            time: 'Yesterday, 09:15 AM', 
            founder: 'Vikram S. (Guard)',
            status: 'Vault',
            image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=400&auto=format&fit=crop'
        },
        { 
            id: 'LF-7988', 
            name: 'Car Keys (BMW Remote)', 
            category: 'Keys',
            location: 'Entrance Gate A', 
            time: '26 Mar, 18:45 PM', 
            founder: 'Priya V. (Guard)',
            status: 'Claimed',
            claimant: 'Suresh Raina',
            claimantId: 'BKG-9921',
            image: 'https://images.unsplash.com/photo-1549495503-625841441b21?q=80&w=400&auto=format&fit=crop'
        },
        { 
            id: 'LF-8001', 
            name: 'Gym Bag (Nike)', 
            category: 'Bags',
            location: 'Ramp B1 - B2 Junction', 
            time: 'Today, 10:20 AM', 
            founder: 'Anil K. (Valet)',
            status: 'Vault',
            image: null // Test "Image Unavailable"
        }
    ]);

    // FILTER LOGIC
    const filteredItems = items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    // HANDLERS
    const handleAddFound = (e) => {
        e.preventDefault();
        setIsIntakeOpen(false);
        alert('LOG SUCCESS: Found Item LF-8023 Registered in Vault.');
    };

    const handleHandover = (e) => {
        e.preventDefault();
        setItems(items.map(item => item.id === selectedItem.id ? { ...item, status: 'Claimed' } : item));
        setSelectedItem(null);
        alert('HANDOVER COMPLETE: Item released to claimant. Protocol Logged.');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflow: 'hidden', padding: '0 1rem 1rem 1rem' }}>
            
            {/* COMMAND BAR */}
            <div style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '1.25rem 1.5rem', background: 'rgba(255,255,255,0.02)', 
                borderRadius: '16px', border: '1px solid #1a1a1a', backdropFilter: 'blur(10px)'
            }}>
                <div style={{ display: 'flex', gap: '1.5rem', flex: 1, alignItems: 'center' }}>
                    <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '15px', top: '13px', color: '#444' }} />
                        <input 
                            placeholder="Omni-Search items, locations..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ 
                                width: '100%', background: '#050505', border: '1px solid #222', 
                                padding: '12px 12px 12px 45px', borderRadius: '10px', color: '#fff', 
                                fontSize: '0.9rem', outline: 'none' 
                            }} 
                        />
                    </div>
                    
                    <div style={{ display: 'flex', background: '#050505', padding: '4px', borderRadius: '10px', border: '1px solid #111' }}>
                        {['Vault', 'Claimed'].map(s => (
                            <button 
                                key={s}
                                onClick={() => setStatusFilter(s)}
                                style={{ 
                                    padding: '8px 20px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 'bold',
                                    background: statusFilter === s ? '#222' : 'transparent',
                                    color: statusFilter === s ? '#fff' : '#555',
                                    border: 'none', cursor: 'pointer', transition: 'all 0.2s'
                                }}
                            >
                                {s === 'Vault' ? 'Vault (Active)' : 'Claimed (Archive)'}
                            </button>
                        ))}
                    </div>
                </div>

                <button 
                    onClick={() => setIsIntakeOpen(true)}
                    style={{ 
                        background: '#2979FF', color: '#fff', border: 'none', 
                        padding: '12px 24px', borderRadius: '12px', fontWeight: 'bold', 
                        display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
                        boxShadow: '0 0 20px rgba(41,121,255,0.2)'
                    }}
                >
                    <Plus size={18} /> Log Found Item
                </button>
            </div>

            {/* EVIDENCE GRID */}
            <div 
                className="custom-scroll"
                style={{ 
                    flex: 1, overflowY: 'auto', display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
                    gap: '1.5rem', paddingRight: '0.5rem'
                }}
            >
                {filteredItems.map(item => (
                    <div 
                        key={item.id}
                        style={{ 
                            background: '#0a0a0a', border: '1px solid #111', 
                            borderRadius: '16px', overflow: 'hidden', display: 'flex', 
                            flexDirection: 'column', transition: 'transform 0.2s',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                        }}
                        className="evidence-card-hover"
                    >
                        {/* VISUAL AREA */}
                        <div style={{ height: '200px', width: '100%', background: '#050505', position: 'relative', overflow: 'hidden' }}>
                            {item.image ? (
                                <img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} alt={item.name} />
                            ) : (
                                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#222', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '2px' }}>
                                    [ IMAGE UNAVAILABLE ]
                                </div>
                            )}
                            <div style={{ 
                                position: 'absolute', top: '15px', right: '15px', 
                                padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold',
                                background: item.status === 'Vault' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255,255,255,0.05)',
                                color: item.status === 'Vault' ? '#00E676' : '#555',
                                border: `1px solid ${item.status === 'Vault' ? 'rgba(0, 230, 118, 0.3)' : '#222'}`
                            }}>
                                {item.status === 'Vault' ? '🟢 IN VAULT' : '⚪ CLAIMED'}
                            </div>
                        </div>

                        {/* CONTENT AREA */}
                        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ marginBottom: '1.25rem' }}>
                                <div style={{ fontSize: '0.7rem', color: '#2979FF', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '4px' }}>{item.id}</div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{item.name}</h3>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', color: '#666' }}>
                                    <MapPin size={14} /> {item.location}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', color: '#666' }}>
                                    <Clock size={14} /> {item.time}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', color: '#666' }}>
                                    <User size={14} /> Found by {item.founder}
                                </div>
                            </div>

                            <button 
                                onClick={() => setSelectedItem(item)}
                                disabled={item.status === 'Claimed'}
                                style={{ 
                                    width: '100%', padding: '12px', borderRadius: '8px', 
                                    background: item.status === 'Vault' ? '#222' : 'rgba(255,255,255,0.02)',
                                    border: '1px solid #333', color: item.status === 'Vault' ? '#fff' : '#444', 
                                    fontWeight: 'bold', cursor: item.status === 'Vault' ? 'pointer' : 'default',
                                    marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                }}
                            >
                                {item.status === 'Vault' ? 'Review & Handover' : 'Claim History Recorded'} 
                                {item.status === 'Vault' && <ChevronRight size={16} />}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* INTAKE MODAL */}
            {isIntakeOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <form 
                        onSubmit={handleAddFound}
                        style={{ width: '450px', background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px', padding: '2.5rem' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>Register Found Item</h3>
                            <button onClick={() => setIsIntakeOpen(false)} type="button" style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X /></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>ITEM NAME</label>
                                <input placeholder="e.g. Wallet, iPhone, Backpack" style={{ background: '#050505', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#fff' }} required />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>CATEGORY</label>
                                <select style={{ background: '#050505', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#888' }}>
                                    <option>Electronics</option>
                                    <option>Keys</option>
                                    <option>Bags</option>
                                    <option>Personal Items</option>
                                    <option>Misc</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>FOUND AT (LOCATION)</label>
                                <input placeholder="e.g. Level B2, Sector C" style={{ background: '#050505', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#fff' }} required />
                            </div>

                            <div style={{ height: '120px', border: '2px dashed #1a1a1a', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', color: '#333', cursor: 'pointer' }}>
                                <Camera size={24} />
                                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Upload Evidence Photo</span>
                            </div>

                            <button type="submit" style={{ width: '100%', padding: '15px', background: '#2979FF', border: 'none', color: '#fff', borderRadius: '12px', fontWeight: 'bold', marginTop: '1rem' }}>
                                Register to Vault
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* HANDOVER PROTOCOL MODAL */}
            {selectedItem && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <form 
                        onSubmit={handleHandover}
                        style={{ width: '500px', background: '#0a0a0a', border: '1px solid #222', borderRadius: '24px', padding: '2.5rem' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>Handover Protocol</h3>
                                <div style={{ fontSize: '0.8rem', color: '#2979FF', fontWeight: 'bold' }}>Verifying Release for {selectedItem.id}</div>
                            </div>
                            <button onClick={() => setSelectedItem(null)} type="button" style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X /></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ background: 'rgba(41,121,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(41,121,255,0.1)' }}>
                                <div style={{ fontSize: '0.7rem', color: '#555', marginBottom: '4px' }}>ITEM BEING RELEASED</div>
                                <div style={{ fontWeight: 'bold', color: '#fff' }}>{selectedItem.name}</div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>CLAIMANT NAME</label>
                                    <input placeholder="Legal Name" style={{ background: '#050505', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#fff' }} required />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>BOOKING / TICKET ID</label>
                                    <input placeholder="BKG-0000" style={{ background: '#050505', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#fff' }} required />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold' }}>PROOF OF ID PROVIDED</label>
                                <select style={{ background: '#050505', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#888' }}>
                                    <option>Driver's License</option>
                                    <option>National ID / Aadhar</option>
                                    <option>Passport</option>
                                    <option>Digital Boarding Pass</option>
                                </select>
                            </div>

                            <div style={{ background: 'rgba(0, 230, 118, 0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(0, 230, 118, 0.1)', display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <ShieldCheck size={20} color="#00E676" />
                                <div style={{ fontSize: '0.8rem', color: '#888', lineHeight: '1.4' }}>
                                    Guard affirms that physical identification was verified against the claimant's legal name.
                                </div>
                            </div>

                            <button type="submit" style={{ width: '100%', padding: '15px', background: '#00E676', border: 'none', color: '#000', borderRadius: '12px', fontWeight: 'bold', marginTop: '1rem' }}>
                                Verify Identity & Release Item
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
                
                .evidence-card-hover:hover {
                    transform: translateY(-5px);
                    border-color: #2979FF50 !important;
                    box-shadow: 0 15px 40px rgba(41,121,255,0.1) !important;
                }
                
                .evidence-card-hover:hover img {
                    opacity: 1 !important;
                    transform: scale(1.05);
                    transition: all 0.5s ease;
                }
            `}</style>
        </div>
    );
};

export default SecurityLostFound;
