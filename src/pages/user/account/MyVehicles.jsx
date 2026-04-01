import React, { useEffect, useState } from 'react';
import { CarFront, Plus, Trash2, Edit2, Star, CheckCircle, AlertTriangle, ShieldCheck, FileText, Settings, Zap, X } from 'lucide-react';
import { fetchVehicles } from '../../../Routes/user';

const  MyVehicles = ({ setHasVehicle }) => {
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newVehicle, setNewVehicle] = useState({ plate: '', model: '', type: 'Petrol', color: '#ffffff' });

     
        
    
    // Mock Data
    const [vehicles, setVehicles] = useState([]);

    useEffect(() => {
        fetchVehicles(setVehicles);
    }, [])

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        if (!newVehicle.plate || !newVehicle.model) return;

        const vehicleToAdd = {
            id: Date.now(),
            plate: newVehicle.plate.toUpperCase(),
            model: newVehicle.model,
            type: newVehicle.type,
            color: newVehicle.color,
            size_class: newVehicle.type === 'EV' ? 'Crossover' : 'Sedan', // Auto-classify for demo
            is_primary: vehicles.length === 0, // Make primary if it's the first one
            fastag: { status: 'Pending' },
            anpr: { verified: false },
            valet: { notes: '', speedLimiter: false },
            ...(newVehicle.type === 'EV' ? { evDetails: { connectedApi: false, battery: 100, connector: 'Type 2', speed: '50kW' } } : {})
        };

        //Database Payload
        const new_db_Vehicle_payload = {
            plate: newVehicle.plate.toUpperCase(),
            model: newVehicle.model,
            type: newVehicle.type,
            color: newVehicle.color,
            size_class: vehicleToAdd.size_class, // Auto-classify for demo
            is_primary: vehicleToAdd.is_primary , // Make primary if it's the first one
            fastag: 'Pending', 
            anpr: false 
        };

        // Function to add new vehicle
        addNewVehicle(new_db_Vehicle_payload);
        console.log(vehicleToAdd)
        console.log(new_db_Vehicle_payload)
        
        
        setVehicles([...vehicles, vehicleToAdd]);
        if (setHasVehicle) setHasVehicle(true);
        setShowAddModal(false);
        setNewVehicle({ plate: '', model: '', type: 'Petrol', color: '#ffffff' }); // Reset
    };

    const handleDeleteVehicle = (id) => {
        if (window.confirm("Are you sure you want to remove this vehicle from your garage?")) {
            const remaining = vehicles.filter(v => v.id !== id);
            // If we deleted the primary vehicle and there are others, make the first one primary
            if (remaining.length > 0 && vehicles.find(v => v.id === id)?.isPrimary) {
                remaining[0].isPrimary = true;
            }
            setVehicles(remaining);
            if (remaining.length === 0 && setHasVehicle) {
                setHasVehicle(false);
            }
            setSelectedVehicle(null);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff' }}>My Vehicles</h1>
                <button
                    onClick={() => setShowAddModal(true)}
                    style={{
                        padding: '10px 20px',
                        background: '#00E676',
                        color: '#000',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                    <Plus size={18} /> Add New Vehicle
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {vehicles.map(v => (
                    <div
                        key={v.id}
                        className="glass-card"
                        onClick={() => setSelectedVehicle(v)}
                        style={{ padding: '2rem', position: 'relative', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s', border: v.is_primary ? '1px solid rgba(255, 215, 0, 0.3)' : '1px solid rgba(255,255,255,0.05)' }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        {/* Primary Star Indicator */}
                        {v.is_primary && (
                            <div style={{ position: 'absolute', top: '15px', left: '15px', color: '#FFD700', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                <Star size={16} fill="#FFD700" /> Primary
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem', marginTop: v.is_primary ? '10px' : '0' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                {/* Small Color Dot Instead of huge blur */}
                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: v.color, border: '2px solid rgba(255,255,255,0.2)', boxShadow: `0 0 10px ${v.color}` }}></div>
                                <span style={{
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    background: v.type === 'EV' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255,255,255,0.1)',
                                    color: v.type === 'EV' ? '#00E676' : '#888',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold',
                                }}>
                                    {v.type} ({v.size_class})
                                </span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1rem' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <CarFront size={24} color="#fff" />
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px', fontFamily: 'monospace' }}>{v.plate}</h2>
                                <p style={{ color: '#888', margin: 0 }}>{v.model}</p>
                            </div>
                        </div>

                        {/* Integration Badges / Cyber Layer */}
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                            {v.fastag && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px', borderRadius: '4px', background: v.fastag.status === 'Active' ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 152, 0, 0.1)', color: v.fastag.status === 'Active' ? '#00E676' : '#ff9800', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                    {v.fastag.status === 'Active' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                    FASTag: {v.fastag.status}
                                </div>
                            )}
                            {v.anpr && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px', borderRadius: '4px', background: v.anpr.verified ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.05)', color: v.anpr.verified ? '#60a5fa' : '#888', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                    <ShieldCheck size={12} />
                                    ANPR: {v.anpr.verified ? 'Verified' : 'Pending'}
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                <div
                    onClick={() => setShowAddModal(true)}
                    style={{
                        border: '2px dashed rgba(255,255,255,0.1)',
                        borderRadius: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '250px',
                        cursor: 'pointer',
                        color: '#888',
                        transition: 'all 0.3s'
                    }} className="hover:bg-white/5">
                    <Plus size={40} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <span>Register Another Vehicle</span>
                </div>
            </div>

            {/* Garage Drawer / Details Modal */}
            {selectedVehicle && (
                <>
                    {/* Dark Overlay */}
                    <div
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)', zIndex: 100 }}
                        onClick={() => setSelectedVehicle(null)}
                    ></div>

                    {/* Right-Side Drawer */}
                    <div
                        className="glass-card animate-slide-in-right"
                        style={{
                            position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '500px',
                            zIndex: 101, borderLeft: '1px solid rgba(255,255,255,0.1)', padding: '2rem',
                            overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem'
                        }}
                    >
                        {/* Drawer Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem', fontFamily: 'monospace' }}>{selectedVehicle.plate}</h2>
                                <p style={{ color: '#888', margin: 0, fontSize: '1.2rem' }}>{selectedVehicle.model}</p>
                            </div>
                            <button onClick={() => setSelectedVehicle(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                                <X size={20} />
                            </button>
                        </div>

                        {/* Top Banner (Pseudo 3D Visual) */}
                        <div style={{ padding: '3rem 0', display: 'flex', justifyContent: 'center', background: `radial-gradient(circle at center, ${selectedVehicle.color}40 0%, transparent 70%)`, borderRadius: '16px' }}>
                            <CarFront size={100} color={selectedVehicle.color} style={{ filter: `drop-shadow(0 20px 30px ${selectedVehicle.color}80)` }} />
                        </div>

                        {/* 1. Smart Matching Layer */}
                        <div>
                            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Settings size={18} color="#60a5fa" /> Smart Matching Data
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px' }}>Size Classification</p>
                                    <p style={{ color: '#fff', fontWeight: 'bold' }}>{selectedVehicle.size_class}</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px' }}>Registered Color</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: selectedVehicle.color }}></div>
                                        <span style={{ color: '#fff', fontWeight: 'bold' }}>{selectedVehicle.color}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 2. EV Specific Arsenal */}
                        {selectedVehicle.type === 'EV' && selectedVehicle.evDetails && (
                            <div>
                                <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Zap size={18} color="#00E676" /> EV Arsenal
                                </h3>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(0, 230, 118, 0.2)' }}>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                        <div>
                                            <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px' }}>Connector Type</p>
                                            <p style={{ color: '#fff', fontWeight: 'bold' }}>{selectedVehicle.evDetails.connector}</p>
                                        </div>
                                        <div>
                                            <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px' }}>Max Charge Speed</p>
                                            <p style={{ color: '#fff', fontWeight: 'bold' }}>{selectedVehicle.evDetails.speed}</p>
                                        </div>
                                    </div>

                                    <div style={{ background: 'rgba(0, 230, 118, 0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0, 230, 118, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px' }}>Preferred Charging Network</p>
                                            <p style={{ color: '#888', fontSize: '0.8rem', margin: 0 }}>Tata Power EZ Charge</p>
                                        </div>
                                        <button style={{ padding: '6px 12px', background: 'transparent', border: '1px solid #00E676', color: '#00E676', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                            Change
                                        </button>
                                    </div>
                                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '2px' }}>Smart EV Routing</p>
                                            <p style={{ color: '#888', fontSize: '0.75rem', margin: 0 }}>Prioritize spots with active chargers</p>
                                        </div>
                                        <div style={{ width: '40px', height: '22px', background: '#00E676', borderRadius: '20px', position: 'relative', cursor: 'pointer' }}>
                                            <div style={{ position: 'absolute', top: '2px', left: '20px', width: '18px', height: '18px', background: '#000', borderRadius: '50%' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. Valet Preferences */}
                        <div>
                            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Star size={18} color="#FFD700" /> Valet Preferences
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '8px' }}>Valet Notes</p>
                                    <textarea
                                        defaultValue={selectedVehicle.valet.notes}
                                        placeholder="Add specific instructions for the valet (e.g. 'Push to start')..."
                                        style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', minHeight: '80px', resize: 'vertical' }}
                                    ></textarea>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px' }}>Speed Limiter / Valet Mode</p>
                                        <p style={{ color: '#888', fontSize: '0.8rem', margin: 0 }}>Flag if vehicle is locked via manufacturer app</p>
                                    </div>
                                    <div style={{ width: '48px', height: '26px', background: selectedVehicle.valet.speedLimiter ? '#3b82f6' : 'rgba(255,255,255,0.2)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}>
                                        <div style={{ position: 'absolute', top: '3px', left: selectedVehicle.valet.speedLimiter ? '25px' : '3px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: 'left 0.3s' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 4. Document Vault */}
                        <div>
                            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <FileText size={18} color="#a855f7" /> Document Vault
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'center' }}>
                                    <Plus size={24} color="#888" style={{ marginBottom: '8px' }} />
                                    <p style={{ color: '#ccc', fontWeight: 'bold', fontSize: '0.9rem', margin: '0 0 4px 0' }}>Insurance Policy</p>
                                    <p style={{ color: '#888', fontSize: '0.75rem', margin: 0 }}>Upload valid document</p>
                                </div>
                                <div style={{ border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'center' }}>
                                    <Plus size={24} color="#888" style={{ marginBottom: '8px' }} />
                                    <p style={{ color: '#ccc', fontWeight: 'bold', fontSize: '0.9rem', margin: '0 0 4px 0' }}>PUC Certificate</p>
                                    <p style={{ color: '#888', fontSize: '0.75rem', margin: 0 }}>Pollution Under Control</p>
                                </div>
                            </div>
                            <div style={{ marginTop: '1rem', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', cursor: 'pointer', textAlign: 'center' }}>
                                <Plus size={24} color="#888" style={{ marginBottom: '8px' }} />
                                <p style={{ color: '#ccc', fontWeight: 'bold', fontSize: '0.9rem', margin: '0 0 4px 0' }}>Pre-Registration Damage Log</p>
                                <p style={{ color: '#888', fontSize: '0.75rem', margin: 0 }}>Upload up to 4 photos for Valet Handover proof</p>
                            </div>
                        </div>

                        {/* Remove Vehicle Big Action */}
                        <div style={{ marginTop: '1rem' }}>
                            <button 
                                onClick={() => handleDeleteVehicle(selectedVehicle.id)} 
                                style={{ width: '100%', background: 'rgba(255,61,0,0.1)', border: '1px solid rgba(255,61,0,0.3)', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', color: '#FF3D00', fontWeight: 'bold', fontSize: '1.1rem', transition: 'all 0.2s ease' }} 
                                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,61,0,0.2)'; e.currentTarget.style.transform = 'translateY(-2px)' }} 
                                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,61,0,0.1)'; e.currentTarget.style.transform = 'translateY(0)' }}>
                                <Trash2 size={20} /> Remove Vehicle From Garage
                            </button>
                        </div>

                    </div>
                </>
            )}

            {/* Add Vehicle Modal */}
            {showAddModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '400px', padding: '2rem', borderRadius: '16px', position: 'relative' }}>
                        <button onClick={() => setShowAddModal(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                            <X size={16} />
                        </button>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <CarFront size={24} color="#00E676" /> Add New Vehicle
                        </h2>
                        <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>License Plate</label>
                                <input
                                    type="text"
                                    placeholder="e.g. MH-01-AB-1234"
                                    required
                                    value={newVehicle.plate}
                                    onChange={(e) => setNewVehicle({ ...newVehicle, plate: e.target.value })}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', fontFamily: 'monospace', textTransform: 'uppercase' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>Vehicle Model</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Tata Nexon"
                                    required
                                    value={newVehicle.model}
                                    onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px' }}
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>Type</label>
                                    <select
                                        value={newVehicle.type}
                                        onChange={(e) => setNewVehicle({ ...newVehicle, type: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', outline: 'none' }}
                                    >
                                        <option value="Petrol" style={{ color: '#000' }}>Petrol</option>
                                        <option value="Diesel" style={{ color: '#000' }}>Diesel</option>
                                        <option value="EV" style={{ color: '#000' }}>EV</option>
                                        <option value="Hybrid" style={{ color: '#000' }}>Hybrid</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#888', fontSize: '0.85rem', marginBottom: '4px' }}>Color</label>
                                    <input
                                        type="color"
                                        value={newVehicle.color}
                                        onChange={(e) => setNewVehicle({ ...newVehicle, color: e.target.value })}
                                        style={{ width: '100%', height: '44px', padding: '2px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', cursor: 'pointer' }}
                                    />
                                </div>
                            </div>
                            <button type="submit" style={{ marginTop: '1rem', padding: '14px', background: '#00E676', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#00c853'} onMouseLeave={(e) => e.currentTarget.style.background = '#00E676'}>
                                Register Vehicle
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyVehicles;
