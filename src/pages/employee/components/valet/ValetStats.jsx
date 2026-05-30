import React from 'react';
import { HardHat, Activity, Star } from 'lucide-react';
import { useAdmin } from '../../../../context/ADMIN/AdminContext'; // Import centralized store

const ValetStats = () => {
    const { data } = useAdmin();

    const valetQueue = data.valetQueue;
    const parkedCount = valetQueue.filter(r => r.type === 'incoming').length + 40; // Base baseline + live incoming
    const returnedCount = valetQueue.filter(r => r.type === 'retrieval').length + 15; // Base baseline + live retrievals

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: '100%', overflowY: 'auto', paddingRight: '5px' }}>

            {/* Quick Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="hover-scale" style={{ background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.2), rgba(0, 230, 118, 0.05))', padding: '15px', borderRadius: '12px', border: '1px solid rgba(0, 230, 118, 0.4)' }}>
                    <p style={{ color: '#00E676', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '5px' }}>Parked</p>
                    <h3 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold' }}>{parkedCount}</h3>
                </div>
                <div className="hover-scale" style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <p style={{ color: '#fff', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '5px' }}>Returned</p>
                    <h3 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold' }}>{returnedCount}</h3>
                </div>
                <div className="hover-scale" style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', gridColumn: 'span 2' }}>
                    <p style={{ color: '#888', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={14} /> Avg Return Time
                    </p>
                    <h3 style={{ color: '#00E676', fontSize: '1.5rem', fontWeight: 'bold' }}>04m 12s</h3>
                </div>
            </div>

            {/* VIP Alerts Widget */}
            <div className="glass-card hover-lift" style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '20px', borderRadius: '15px', marginTop: '10px', border: '1px solid rgba(255,255,255,0.05)', borderLeft: '4px solid #FFD700' }}>
                <h4 style={{ color: '#FFD700', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', fontWeight: 'bold' }}>
                    <Star size={18} color="#FFD700" /> VIP Arrivals
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <div>
                            <p style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}>Mr. Oberoi</p>
                            <p style={{ color: '#888', fontSize: '0.75rem' }}>Porsche 911</p>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: '#00E676' }}>5 mins away</span>
                    </div>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255, 171, 0, 0.1)', color: '#FFAB00', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', marginTop: '15px' }}>
                    <span>⚠️ Reserve Level A Lobby slots</span>
                </div>
            </div>

            {/* Zone Capacity Widget */}
            <div className="glass-card hover-lift" style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05), transparent)', padding: '20px', borderRadius: '15px', marginTop: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <h4 style={{ color: '#fff', marginBottom: '15px', fontWeight: 'bold' }}>Zone Capacity</h4>

                <div style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.85rem' }}>
                        <span style={{ color: '#fff' }}>Level B1 (Premium)</span>
                        <span style={{ color: '#FF5252' }}>95% Full</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: '95%', height: '100%', background: '#FF5252' }}></div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#FF5252', marginTop: '5px' }}>Only 3 slots left</p>
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.85rem' }}>
                        <span style={{ color: '#fff' }}>Level B2 (General)</span>
                        <span style={{ color: '#FFC107' }}>60% Full</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: '60%', height: '100%', background: '#FFC107' }}></div>
                    </div>
                </div>

                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.85rem' }}>
                        <span style={{ color: '#fff' }}>Level B3 (General)</span>
                        <span style={{ color: '#00E676' }}>12% Full</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: '12%', height: '100%', background: '#00E676' }}></div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ValetStats;
