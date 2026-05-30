import React, { useState } from 'react';
import { CarFront, Plus, Trash2, Edit2, Star, CheckCircle, AlertTriangle, ShieldCheck, FileText, Settings, Zap, X, Loader2, ArrowRight } from 'lucide-react';
import { useVehicles } from '../../../context/USER/VehiclesContext';

const MyVehicles = () => {
    const { vehicles, addVehicle, removeVehicle, setPrimaryVehicle, isLoading } = useVehicles();
    const [selectedVehicleId, setSelectedVehicleId] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newVehicle, setNewVehicle] = useState({ plate: '', model: '', type: 'Petrol', color: '#ffffff' });

    // Derive selectedVehicle from context
    const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        if (!newVehicle.plate || !newVehicle.model) return;

        const vehicleToAdd = {
            plate: newVehicle.plate.toUpperCase(),
            model: newVehicle.model,
            type: newVehicle.type,
            color: newVehicle.color,
            sizeClass: newVehicle.type === 'EV' ? 'Crossover' : 'Sedan',
            isPrimary: vehicles.length === 0,
            fastag: { status: 'Pending' },
            anpr: { verified: false },
            valet: { notes: '', speedLimiter: false },
            ...(newVehicle.type === 'EV' ? { evDetails: { connectedApi: false, battery: 100, connector: 'Type 2', speed: '50kW' } } : {})
        };

        addVehicle(vehicleToAdd);
        setShowAddModal(false);
        setNewVehicle({ plate: '', model: '', type: 'Petrol', color: '#ffffff' });
    };

    const handleDeleteVehicle = (id) => {
        if (window.confirm("Are you sure you want to remove this vehicle from your garage?")) {
            removeVehicle(id);
            setSelectedVehicleId(null);
        }
    };

    if (isLoading) {
        return (
            <div style={{ height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                <Loader2 size={40} className="animate-spin" />
                <p style={{ fontWeight: 'bold', letterSpacing: '1px' }}>SYNCING GARAGE TELEMETRY...</p>
            </div>
        );
    }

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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '2.5rem', width: '100%', maxWidth: '1200px' }}>
                {vehicles.map(v => (
                    <div
                        key={v.id}
                        className="glass-card"
                        onClick={() => setSelectedVehicleId(v.id)}
                        style={{ 
                            padding: '1.75rem', 
                            position: 'relative', 
                            overflow: 'hidden', 
                            cursor: 'pointer', 
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                            border: v.isPrimary ? '1px solid rgba(0, 230, 118, 0.4)' : '1px solid rgba(255,255,255,0.05)',
                            display: 'flex',
                            flexDirection: 'column',
                            minHeight: '320px',
                            justifyContent: 'space-between',
                            background: v.isPrimary ? 'rgba(0, 230, 118, 0.02)' : 'rgba(255,255,255,0.02)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-6px)';
                            e.currentTarget.style.borderColor = v.isPrimary ? '#00E676' : 'rgba(255,255,255,0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = v.isPrimary ? 'rgba(0, 230, 118, 0.4)' : 'rgba(255,255,255,0.05)';
                        }}
                    >
                        {/* Status Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ 
                                        width: '8px', 
                                        height: '8px', 
                                        borderRadius: '50%', 
                                        background: v.color, 
                                        boxShadow: `0 0 8px ${v.color}` 
                                    }}></div>
                                    <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: '500', opacity: 0.6 }}>
                                        {v.plate === 'GJ-01-AB-1234' ? 'Currently Parked' : 'Inactive'}
                                    </span>
                                </div>
                                <div style={{ width: '1px', height: '10px', background: 'rgba(255,255,255,0.1)' }}></div>
                                <span style={{
                                    color: v.type === 'EV' ? '#00E676' : '#888',
                                    fontSize: '0.65rem',
                                    fontWeight: '700',
                                    letterSpacing: '0.5px',
                                    textTransform: 'uppercase'
                                }}>
                                    {v.type} · {v.sizeClass}
                                </span>
                            </div>
                        </div>

                        {/* Identity Section */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            <div style={{ 
                                width: '54px', 
                                height: '54px', 
                                borderRadius: '14px', 
                                background: 'rgba(255,255,255,0.03)', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                {v.type === 'EV' ? <Zap size={24} color="#00E676" /> : <CarFront size={24} color="#fff" style={{ opacity: 0.5 }} />}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ 
                                    color: '#fff', 
                                    fontWeight: '800',
                                    fontFamily: 'monospace',
                                    fontSize: '1.75rem',
                                    letterSpacing: '1.5px',
                                    lineHeight: 1
                                }}>
                                    {v.plate}
                                </div>
                                <p style={{ color: '#666', margin: '4px 0 0 0', fontSize: '0.9rem', fontWeight: '500' }}>{v.model}</p>
                            </div>
                        </div>

                        {/* Mid-Card Metadata (New History Rows) */}
                        <div style={{ 
                            background: 'rgba(255,255,255,0.01)', 
                            borderRadius: '12px', 
                            padding: '1rem', 
                            marginBottom: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                                <span style={{ color: '#666' }}>Last Parked</span>
                                <span style={{ color: '#999', fontWeight: 'bold' }}>{v.lastParked || 'N/A'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                                <span style={{ color: '#666' }}>Total Sessions</span>
                                <span style={{ color: '#999', fontWeight: 'bold' }}>{v.historyCount || 0}</span>
                            </div>
                        </div>

                        {/* Actions Row */}
                        <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            marginTop: 'auto'
                        }}>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {v.fastag && (
                                    <div className={v.fastag.status === 'Low Balance' ? 'pulse-badge' : ''} style={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: '6px', 
                                        padding: '4px 10px', 
                                        borderRadius: '8px', 
                                        background: v.fastag.status === 'Active' ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255, 82, 82, 0.1)', 
                                        color: v.fastag.status === 'Active' ? '#00E676' : '#ff5252', 
                                        fontSize: '0.7rem', 
                                        fontWeight: '700',
                                        border: v.fastag.status === 'Active' ? '1px solid rgba(0, 230, 118, 0.1)' : '1px solid rgba(255, 82, 82, 0.2)'
                                    }}>
                                        FASTag: {v.fastag.status}
                                    </div>
                                )}
                            </div>
                            
                            <button style={{
                                background: v.plate === 'GJ-01-AB-1234' ? 'rgba(0, 230, 118, 0.1)' : 'transparent',
                                border: v.plate === 'GJ-01-AB-1234' ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.1)',
                                color: v.plate === 'GJ-01-AB-1234' ? '#00E676' : '#888',
                                padding: '8px 16px',
                                borderRadius: '10px',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                            onMouseEnter={(e) => { 
                                e.currentTarget.style.background = v.plate === 'GJ-01-AB-1234' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.05)';
                                if(v.plate !== 'GJ-01-AB-1234') e.currentTarget.style.color = '#fff';
                            }}
                            onMouseLeave={(e) => { 
                                e.currentTarget.style.background = v.plate === 'GJ-01-AB-1234' ? 'rgba(0, 230, 118, 0.1)' : 'transparent';
                                if(v.plate !== 'GJ-01-AB-1234') e.currentTarget.style.color = '#888';
                            }}
                            >
                                {v.plate === 'GJ-01-AB-1234' ? 'View Session' : 'Manage'} <ArrowRight size={14} />
                            </button>
                        </div>

                        {/* Outlined Primary Badge */}
                        {v.isPrimary && (
                            <div style={{ 
                                position: 'absolute', 
                                top: '40px', 
                                right: '-30px', 
                                background: 'transparent', 
                                border: '1px solid rgba(0, 230, 118, 0.4)',
                                color: '#00E676', 
                                padding: '4px 35px', 
                                transform: 'rotate(45deg)',
                                fontSize: '0.6rem', 
                                fontWeight: '900', 
                                letterSpacing: '1px' 
                            }}>
                                PRIMARY
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Garage Drawer / Details Modal */}
            {selectedVehicleId && selectedVehicle && (
                <>
                    {/* Dark Overlay */}
                    <div
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)', zIndex: 100 }}
                        onClick={() => setSelectedVehicleId(null)}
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
                            <button onClick={() => setSelectedVehicleId(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                                <X size={20} />
                            </button>
                        </div>

                        {/* Top Banner (Pseudo 3D Visual) */}
                        <div style={{ padding: '3rem 0', display: 'flex', justifyContent: 'center', background: `radial-gradient(circle at center, ${selectedVehicle.color}40 0%, transparent 70%)`, borderRadius: '16px' }}>
                            <CarFront size={100} color={selectedVehicle.color} style={{ filter: `drop-shadow(0 20px 30px ${selectedVehicle.color}80)` }} />
                        </div>

                        {/* 0. Lifecycle Actions (Primary Toggle) */}
                        <div style={{ background: 'rgba(0, 230, 118, 0.05)', padding: '1.25rem', borderRadius: '16px', border: '1px solid rgba(0, 230, 118, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>Primary Vehicle</div>
                                <div style={{ color: '#888', fontSize: '0.8rem' }}>Set as default for new bookings</div>
                            </div>
                            <div 
                                onClick={() => setPrimaryVehicle(selectedVehicle.id)}
                                style={{ width: '48px', height: '26px', background: selectedVehicle.isPrimary ? '#00E676' : 'rgba(255,255,255,0.1)', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                                <div style={{ position: 'absolute', top: '3px', left: selectedVehicle.isPrimary ? '25px' : '3px', width: '20px', height: '20px', background: '#fff', borderRadius: '50%', transition: '0.3s' }}></div>
                            </div>
                        </div>

                        {/* 1. Smart Matching Layer */}
                        <div>
                            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Settings size={18} color="#60a5fa" /> Smart Matching Data
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px' }}>Size Classification</p>
                                    <p style={{ color: '#fff', fontWeight: 'bold' }}>{selectedVehicle.sizeClass}</p>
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
                                        onBlur={() => console.log('SQL: Updated valet notes for', selectedVehicle.id)}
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
            <style>{`
                @keyframes pulse-red {
                    0% { box-shadow: 0 0 0 0 rgba(255, 82, 82, 0.7); }
                    70% { box-shadow: 0 0 0 10px rgba(255, 82, 82, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(255, 82, 82, 0); }
                }
                .pulse-badge {
                    animation: pulse-red 2s infinite;
                }
            `}</style>
        </div>
    );
};

export default MyVehicles;
