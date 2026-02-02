import React, { useState, useMemo } from 'react';
import {
    Car,
    Bike,
    Zap,
    Filter,
    Clock,
    CheckCircle,
    X,
    ArrowRight,
    MapPin,
    ArrowUp,
    Info,
    Shield
} from 'lucide-react';
import { FLOORS } from '../../config/constants';

const FindParking = () => {
    // State
    const [activeFloor, setActiveFloor] = useState(FLOORS[0].id);
    const [vehicleType, setVehicleType] = useState('Car'); // 'Car' | 'Bike'
    const [filter, setFilter] = useState('All'); // 'All' | 'EV' | 'Disabled' | 'Premium'
    const [selectedSlot, setSelectedSlot] = useState(null);

    // --- DATA GENERATION (Synced with Admin) ---
    const generateZone = (floor, zonePrefix, count, startId = 1, type = 'Standard') => {
        return Array.from({ length: count }, (_, i) => ({
            id: `${floor}-${zonePrefix}${startId + i}`,
            status: ((i + startId) % 5 === 0) ? 'occupied' : ((i + startId) % 17 === 0) ? 'reserved' : ((i + startId) % 23 === 0) ? 'maintenance' : 'empty',
            type: type,
            isPremium: (i % 7 === 0),
            isDisabled: (i % 13 === 0)
        }));
    };

    const floorData = useMemo(() => {
        const data = {};
        FLOORS.forEach(f => {
            data[f.id] = {
                evZone: generateZone(f.short, 'EV', 20, 1, 'EV'),
                zoneA: generateZone(f.short, 'A', 24, 1),
                zoneB: generateZone(f.short, 'B', 24, 1),
                zoneC: generateZone(f.short, 'C', 24, 1),
                zoneD: generateZone(f.short, 'D', 24, 1),
                zoneE: generateZone(f.short, 'E', 24, 1),
                vipZone: generateZone(f.short, 'VIP', 6, 1, 'Standard'),
                bikeZoneA: generateZone(f.short, 'BK1-', 100, 1, 'Bike'),
                bikeZoneB: generateZone(f.short, 'BK2-', 100, 1, 'Bike'),
            };
        });
        return data;
    }, []);

    // --- VISUAL STYLES (Admin + User Logic) ---
    const getStatusStyle = (slot) => {
        let opacity = 1;

        // 1. Vehicle Logic
        if (vehicleType === 'Bike' && slot.type !== 'Bike') opacity = 0.1;
        else if (vehicleType === 'Car' && slot.type === 'Bike') opacity = 0.1;

        // 2. Chip Logic
        if (filter !== 'All') {
            const isMatch = (filter === 'EV' && slot.type === 'EV') ||
                (filter === 'Premium' && slot.isPremium) ||
                (filter === 'Disabled' && slot.isDisabled);
            if (!isMatch && opacity > 0.1) opacity = 0.3;
        }

        // Admin Color Logic
        if (slot.type === 'EV') {
            if (slot.status === 'occupied') return { border: '#ff4444', bg: 'rgba(255, 68, 68, 0.2)', icon: '⚡🚗', opacity };
            return { border: '#00ffff', bg: 'rgba(0, 255, 255, 0.1)', icon: '⚡', opacity };
        }

        switch (slot.status) {
            case 'occupied':
                return { border: '#e53935', bg: '#ef535033', icon: '🚗', opacity, statusColor: '#e53935' };
            case 'reserved':
                return { border: '#fb8c00', bg: '#ffa72633', icon: '👑', opacity, statusColor: '#fb8c00' };
            case 'maintenance':
                return { border: '#8e24aa', bg: '#ab47bc33', icon: '🚧', opacity, statusColor: '#8e24aa' };
            default:
                if (slot.type === 'Bike') {
                    if (slot.status === 'occupied') return { border: '#ff9800', bg: 'rgba(255, 152, 0, 0.2)', icon: '🛵', opacity };
                    return { border: '#ff9800', bg: 'rgba(255, 152, 0, 0.05)', icon: '🏍️', opacity };
                }
                // Available Car
                return { border: '#43a047', bg: '#66bb6a1a', icon: null, opacity, statusColor: '#43a047' };
        }
    };

    const Slot = ({ slot, rotation = 0 }) => {
        const style = getStatusStyle(slot);
        const isBike = slot.type === 'Bike';
        const isClickable = slot.status === 'empty' && style.opacity > 0.2;

        return (
            <div
                onClick={() => isClickable && setSelectedSlot(slot)}
                style={{
                    width: isBike ? '40px' : '50px', // Admin Sizes
                    height: isBike ? '50px' : '80px',
                    border: `2px solid ${style.border}`,
                    borderTop: 'none',
                    borderRadius: '0 0 6px 6px',
                    background: style.bg,
                    margin: '0 3px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: isClickable ? 'pointer' : 'default',
                    position: 'relative',
                    transform: `rotate(${rotation}deg)`,
                    transition: 'transform 0.2s',
                    flexShrink: 0,
                    opacity: style.opacity,
                    pointerEvents: style.opacity < 0.2 ? 'none' : 'auto'
                }}
                onMouseEnter={(e) => {
                    if (style.opacity > 0.2) {
                        e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1.15)`;
                        e.currentTarget.style.zIndex = 10;
                    }
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1)`;
                    e.currentTarget.style.zIndex = 1;
                }}
            >
                <span style={{ fontSize: '0.6rem', color: '#ccc', position: 'absolute', top: '2px' }}>
                    {slot.id.split('-')[1]}
                </span>
                {style.icon && <span style={{ fontSize: '1.5rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>{style.icon}</span>}
                {/* Overlay Flash for suggested slot if needed */}
                {slot.status === 'empty' && style.opacity === 1 && filter !== 'All' && (
                    <div style={{ position: 'absolute', inset: 0, border: '2px solid #FFD700', borderRadius: '6px', animation: 'pulse 1.5s infinite' }}></div>
                )}
            </div>
        );
    };

    const Driveway = ({ label = "DRIVEWAY", direction = "➔", isEntry = false, isExit = false }) => (
        <div style={{
            width: '100%',
            height: '60px',
            borderTop: '2px dashed #444',
            borderBottom: '2px dashed #444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '20px 0',
            background: 'rgba(0,0,0,0.2)',
            position: 'relative'
        }}>
            {isEntry && (
                <div style={{
                    position: 'absolute', left: '-20px', background: '#4caf50', color: '#fff',
                    padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold',
                    boxShadow: '0 0 10px #4caf50'
                }}>ENTRY</div>
            )}
            <span style={{ color: '#444', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '4px' }}>
                {direction} {label} {direction}
            </span>
            {isExit && (
                <div style={{
                    position: 'absolute', right: '-20px', background: '#ff4444', color: '#fff',
                    padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold',
                    boxShadow: '0 0 10px #ff4444'
                }}>EXIT</div>
            )}
        </div>
    );

    return (
        <div style={{ paddingBottom: '80px', position: 'relative' }}>

            {/* 1. Smart Filter Bar */}
            <header className="glass-card" style={{ padding: '1rem', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                        <button onClick={() => setVehicleType('Car')} style={{ padding: '8px 16px', borderRadius: '6px', background: vehicleType === 'Car' ? '#2563eb' : 'transparent', color: vehicleType === 'Car' ? '#fff' : '#888', fontWeight: 'bold', display: 'flex', gap: '6px', alignItems: 'center' }}><Car size={16} /> Car</button>
                        <button onClick={() => setVehicleType('Bike')} style={{ padding: '8px 16px', borderRadius: '6px', background: vehicleType === 'Bike' ? '#2563eb' : 'transparent', color: vehicleType === 'Bike' ? '#fff' : '#888', fontWeight: 'bold', display: 'flex', gap: '6px', alignItems: 'center' }}><Bike size={16} /> Bike</button>
                    </div>
                    <button style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255,255,255,0.1)' }}><Clock size={16} color="#60a5fa" /> Arriving: Now</button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflowX: 'auto' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {[
                            { id: 'All', label: 'All Slots', color: '#fff' },
                            { id: 'EV', label: '⚡ EV Only', color: '#f59e0b' },
                            { id: 'Disabled', label: '♿ Disabled', color: '#60a5fa' },
                            { id: 'Premium', label: '👑 Premium', color: '#FFD700' }
                        ].map(chip => (
                            <button key={chip.id} onClick={() => setFilter(chip.id)} style={{ padding: '6px 12px', borderRadius: '20px', border: `1px solid ${filter === chip.id ? chip.color : 'rgba(255,255,255,0.1)'}`, background: filter === chip.id ? `rgba(${parseInt(chip.color.slice(1, 3), 16)}, ${parseInt(chip.color.slice(3, 5), 16)}, ${parseInt(chip.color.slice(5, 7), 16)}, 0.1)` : 'transparent', color: filter === chip.id ? chip.color : '#888', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{chip.label}</button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: '4px', marginLeft: '10px' }}>
                        {FLOORS.map(f => (
                            <button key={f.id} onClick={() => setActiveFloor(f.id)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: activeFloor === f.id ? '#fff' : 'rgba(255,255,255,0.1)', color: activeFloor === f.id ? '#000' : '#888', fontWeight: 'bold', fontSize: '0.8rem' }}>{f.short}</button>
                        ))}
                    </div>
                </div>
            </header>

            {/* STATUS LEGEND (Admin Copy) */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '15px', padding: '10px 20px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '12px', height: '12px', background: '#43a047', borderRadius: '50%', border: '1px solid #66bb6a' }}></div><span style={{ color: '#ccc', fontSize: '0.9rem' }}>Available</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '12px', height: '12px', background: '#e53935', borderRadius: '50%', border: '1px solid #ef5350' }}></div><span style={{ color: '#ccc', fontSize: '0.9rem' }}>Occupied</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '12px', height: '12px', background: '#fb8c00', borderRadius: '50%', border: '1px solid #ffa726' }}></div><span style={{ color: '#ccc', fontSize: '0.9rem' }}>Reserved</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '12px', height: '12px', background: '#8e24aa', borderRadius: '50%', border: '1px solid #ab47bc' }}></div><span style={{ color: '#ccc', fontSize: '0.9rem' }}>Maintenance</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '12px', height: '12px', background: 'transparent', border: '1px solid #00ffff', borderRadius: '50%', boxShadow: '0 0 5px #00ffff' }}></div><span style={{ color: '#ccc', fontSize: '0.9rem' }}>EV Station</span></div>
            </div>

            {/* MAP CONTAINER (Exact Admin Style) */}
            <div className="glass-card" style={{
                flex: 1,
                overflow: 'auto',
                background: '#1a1a1a',
                border: '4px solid #333',
                padding: '2rem',
                position: 'relative',
                minHeight: '80vh'
            }}>
                <div style={{ display: 'flex', gap: '50px', minWidth: 'fit-content' }}>

                    {/* LEFT: EV & BIKE */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {/* EV Tower */}
                        <div style={{ border: '2px solid #00aaaa', borderRadius: '12px', background: 'rgba(0, 255, 255, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px', height: 'fit-content' }}>
                            <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>⚡<br />EV ZONE</div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evZone.slice(0, 10).map(slot => <Slot key={slot.id} slot={slot} rotation={90} />)}</div>
                                <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evZone.slice(10, 20).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}</div>
                            </div>
                        </div>
                        {/* Bike Zone A */}
                        <div style={{ border: '2px dashed #ff9800', borderRadius: '12px', background: 'rgba(255, 152, 0, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px', height: 'fit-content' }}>
                            <div style={{ color: '#ff9800', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>🏍️<br />BIKE ZONE A<br /><span style={{ fontSize: '0.8rem' }}>(100 Spots)</span></div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].bikeZoneA.slice(0, 50).map(slot => <Slot key={slot.id} slot={slot} rotation={90} />)}</div>
                                <div style={{ width: '2px', background: 'dashed #ff9800', opacity: 0.3 }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].bikeZoneA.slice(50, 100).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}</div>
                            </div>
                        </div>
                    </div>

                    {/* CENTER: PRIMARY BLOCKS */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '30px', minWidth: '800px' }}>
                        {/* Block A */}
                        <div style={{ width: '100%', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                            <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK A</div>
                            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>{floorData[activeFloor].zoneA.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}</div>
                        </div>
                        <Driveway label="MAIN LANE 1" direction="➔" isEntry={true} />
                        {/* Block B */}
                        <div style={{ width: '100%', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                            <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK B</div>
                            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>{floorData[activeFloor].zoneB.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}</div>
                        </div>
                        {/* Block C */}
                        <div style={{ width: '100%', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                            <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK C</div>
                            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>{floorData[activeFloor].zoneC.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}</div>
                        </div>
                        <Driveway label="MAIN LANE 2" direction="🠔" isExit={true} />
                        {/* Block D */}
                        <div style={{ width: '100%', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                            <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK D</div>
                            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>{floorData[activeFloor].zoneD.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}</div>
                        </div>
                        {/* Block E */}
                        <div style={{ width: '100%', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                            <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK E</div>
                            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>{floorData[activeFloor].zoneE.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}</div>
                        </div>
                    </div>

                    {/* RIGHT: WASH & VIP */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: '160px' }}>
                        {/* Wash Bay */}
                        <div style={{ height: '300px', border: '2px dashed #448aff', background: 'rgba(68, 138, 255, 0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px', position: 'sticky', top: '20px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🚿</div>
                            <h3 style={{ color: '#448aff', fontWeight: 'bold' }}>WASH BAY</h3>
                        </div>
                        {/* VIP */}
                        <div style={{ border: '1px solid #fb8c00', borderRadius: '12px', padding: '15px', background: 'rgba(251, 140, 0, 0.05)' }}>
                            <div style={{ color: '#fb8c00', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>VIP</div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', justifyItems: 'center' }}>{floorData[activeFloor].vipZone.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}</div>
                        </div>
                        {/* Bike Zone B */}
                        <div style={{ border: '1px solid #ff9800', borderRadius: '12px', padding: '15px', background: 'rgba(255, 152, 0, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ color: '#ff9800', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>🏍️ BIKE ZONE B<br /><span style={{ fontSize: '0.7rem' }}>(100 Spots)</span></div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].bikeZoneB.slice(0, 50).map(slot => <Slot key={slot.id} slot={slot} rotation={90} />)}</div>
                                <div style={{ width: '1px', background: '#ff9800', opacity: 0.3 }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].bikeZoneB.slice(50, 100).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* 3. Booking Drawer */}
            {selectedSlot && (
                <div
                    className="glass-card"
                    style={{
                        position: 'fixed', bottom: 0, left: 0, right: 0,
                        borderBottomLeftRadius: 0, borderBottomRightRadius: 0,
                        borderTop: '1px solid rgba(0, 230, 118, 0.5)',
                        background: '#0a0a0a',
                        padding: '2rem',
                        zIndex: 100,
                        animation: 'slideUp 0.3s ease-out',
                        boxShadow: '0 -10px 50px rgba(0,0,0,0.8)'
                    }}
                >
                    <button
                        onClick={() => setSelectedSlot(null)}
                        style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', color: '#fff' }}
                    >
                        <X size={24} />
                    </button>

                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                            <div style={{
                                width: '60px', height: '60px',
                                background: 'rgba(0, 230, 118, 0.1)',
                                borderRadius: '12px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '1px solid #00E676'
                            }}>
                                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00E676' }}>
                                    {selectedSlot.id.split('-')[1]}
                                </span>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>Selected Slot</h3>
                                <p style={{ color: '#888' }}>{activeFloor === 'FL1' ? 'Floor L1' : activeFloor === 'FL2' ? 'Floor L2' : 'Floor L3'} • Top Zone</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                            <div style={{ flex: 1, padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                <div style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>Hourly Rate</div>
                                <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>₹40/hr</div>
                            </div>
                            <div style={{ flex: 1, padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                <div style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>Est. Total (2h)</div>
                                <div style={{ color: '#60a5fa', fontSize: '1.2rem', fontWeight: 'bold' }}>₹80.00</div>
                            </div>
                        </div>

                        {/* Amenities */}
                        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#a0a0a0', fontSize: '0.9rem' }}>
                                <MapPin size={16} /> Near Elevator
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#a0a0a0', fontSize: '0.9rem' }}>
                                <Shield size={16} /> CCTV Covered
                            </span>
                        </div>

                        <button style={{
                            width: '100%',
                            padding: '16px',
                            background: '#00E676',
                            color: '#000',
                            border: 'none',
                            borderRadius: '12px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'
                        }}>
                            Confirm & Book Slot <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
};
export default FindParking;
