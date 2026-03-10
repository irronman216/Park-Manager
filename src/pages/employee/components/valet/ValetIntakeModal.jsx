import React, { useState } from 'react';
import { Camera, Car, Check } from 'lucide-react';

const ValetIntakeModal = ({ isOpen, onClose, onSubmit }) => {
    const [plate, setPlate] = useState('');
    const [model, setModel] = useState('');
    const [hookId, setHookId] = useState('');

    // Damage Control Photos Array
    const [photos, setPhotos] = useState({ front: false, back: false, left: false, right: false });

    if (!isOpen) return null;

    const allPhotosTaken = photos.front && photos.back && photos.left && photos.right;

    const handlePhotoClick = (side) => {
        // Simulate taking a photo by toggling the state
        setPhotos(prev => ({ ...prev, [side]: !prev[side] }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ plate, model, hookId, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });

        // Reset
        setPlate(''); setModel(''); setHookId(''); setPhotos({ front: false, back: false, left: false, right: false });
    };

    return (
        <div style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '20px'
        }}>
            <div className="glass-card animate-fade-in" style={{
                width: '100%', maxWidth: '500px',
                background: 'rgba(10, 10, 10, 0.95)',
                border: '1px solid rgba(0, 230, 118, 0.3)',
                borderRadius: '20px',
                padding: '30px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00E676', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Car size={24} /> New Vehicle Intake
                </h2>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '25px' }}>Scan booking QR or manually enter vehicle details.</p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <input type="text" placeholder="License Plate" value={plate} onChange={e => setPlate(e.target.value.toUpperCase())} required style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                        <input type="text" placeholder="Car Model (e.g. Tesla 3)" value={model} onChange={e => setModel(e.target.value)} required style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', outline: 'none' }} />
                    </div>

                    {/* DAMAGE CONTROL */}
                    <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: '#888', marginBottom: '8px', marginTop: '10px' }}>Damage Control Logging (Required)</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {['front', 'back', 'left', 'right'].map((side) => (
                                <button
                                    key={side}
                                    type="button"
                                    className="hover-scale"
                                    onClick={() => handlePhotoClick(side)}
                                    style={{
                                        padding: '15px',
                                        background: photos[side] ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255,255,255,0.05)',
                                        border: photos[side] ? '1px solid #00E676' : '1px dashed rgba(255,255,255,0.2)',
                                        borderRadius: '8px',
                                        color: photos[side] ? '#00E676' : '#fff',
                                        cursor: 'pointer',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                                        transition: 'all 0.2s',
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {photos[side] ? <Check size={20} /> : <Camera size={20} />}
                                    {side}
                                </button>
                            ))}
                        </div>
                        {!allPhotosTaken && <p style={{ color: '#FF5252', fontSize: '0.8rem', marginTop: '8px' }}>* All 4 photos must be captured before taking the key.</p>}
                    </div>

                    <input type="number" placeholder="Assign Pegboard Key Hook ID" value={hookId} onChange={e => setHookId(e.target.value)} required style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(144, 202, 249, 0.3)', borderRadius: '8px', color: '#90CAF9', outline: 'none', marginTop: '10px' }} />

                    <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
                        <button type="button" onClick={onClose} className="hover-scale" style={{ flex: 1, padding: '14px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', cursor: 'pointer', transition: 'all 0.3s' }}>Cancel</button>
                        <button type="submit" disabled={!allPhotosTaken || !plate || !model || !hookId} className={allPhotosTaken ? 'hover-scale hover-glow' : ''} style={{ flex: 1, padding: '14px', background: allPhotosTaken ? '#00E676' : '#333', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', cursor: allPhotosTaken ? 'pointer' : 'not-allowed', transition: 'all 0.3s' }}>
                            Park Vehicle
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ValetIntakeModal;
