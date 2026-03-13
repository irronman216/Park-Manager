import React, { useState, useMemo, useEffect } from 'react';
import { FLOORS } from '../../../../config/constants';
import { generateFloorData } from '../../../../utils/mockData';
import { useFacility } from '../../../../context/FacilityContext';
import { adminStore } from '../../../../data/adminData';
import { AlertTriangle, Zap, Shield, User, Camera, Eye } from 'lucide-react';

const SentryFloorMap = () => {
    const { selectedFacility, bookedSlots } = useFacility();
    const [activeFloor, setActiveFloor] = useState(FLOORS[0].id);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [storeState, setStoreState] = useState(adminStore.state);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { incidents = [] } = storeState;

    const floorData = useMemo(() => {
        const facilityBookedSlots = bookedSlots?.[selectedFacility?.id] || [];
        return generateFloorData(FLOORS, selectedFacility?.id, facilityBookedSlots);
    }, [selectedFacility, bookedSlots]);

    const getStatusStyle = (slot) => {
        const activeIncident = incidents.find(inc => inc.location.includes(slot.id.split('-')[1]) && inc.status !== 'resolved');
        
        if (activeIncident) {
            return { border: '#FF3D57', bg: 'rgba(255, 61, 87, 0.2)', icon: '⚠️', glow: '0 0 15px #FF3D57' };
        }

        if (slot.type === 'EV') {
            if (slot.status === 'occupied') return { border: '#2979FF', bg: 'rgba(41, 121, 255, 0.2)', icon: '⚡🚗' };
            return { border: '#00E676', bg: 'rgba(0, 230, 118, 0.1)', icon: '⚡' };
        }

        if (slot.type === 'Bike') {
            if (slot.status === 'occupied') return { border: '#888', bg: 'rgba(136, 136, 136, 0.2)', icon: '🛵' };
            return { border: '#444', bg: 'rgba(255, 255, 255, 0.05)', icon: '🏍️' };
        }

        switch (slot.status) {
            case 'occupied':
                return { border: '#222', bg: 'rgba(255, 255, 255, 0.1)', icon: '🚗' };
            case 'reserved':
                return { border: '#2979FF', bg: 'rgba(41, 121, 255, 0.1)', icon: '👑' };
            case 'maintenance':
                return { border: '#FFC107', bg: 'rgba(255, 193, 7, 0.1)', icon: '🚧' };
            default:
                return { border: '#111', bg: 'rgba(255, 255, 255, 0.02)', icon: null };
        }
    };

    const Slot = ({ slot, rotation = 0, flipIcon = false }) => {
        const style = getStatusStyle(slot);
        const isBike = slot.type === 'Bike';
        const hasIncident = incidents.some(inc => inc.location.includes(slot.id.split('-')[1]) && inc.status !== 'resolved');

        return (
            <div
                onClick={() => setSelectedSlot(slot)}
                style={{
                    width: isBike ? '40px' : '50px',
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
                    cursor: 'pointer',
                    position: 'relative',
                    transform: `rotate(${rotation}deg)`,
                    transition: 'all 0.3s ease',
                    flexShrink: 0,
                    boxShadow: style.glow || 'none',
                    zIndex: hasIncident ? 10 : 1
                }}
            >
                {hasIncident && <div className="pulse-red-sentry" style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '6px', background: 'rgba(255, 61, 87, 0.2)', zIndex: -1 }} />}
                
                <span style={{ fontSize: '0.6rem', color: hasIncident ? '#FF3D57' : '#555', position: 'absolute', top: '2px', fontWeight: 'bold' }}>
                    {slot.id.substring(slot.id.indexOf('-') + 1)}
                </span>
                {style.icon && <span style={{ fontSize: '1.2rem', filter: hasIncident ? 'drop-shadow(0 0 5px #FF3D57)' : 'grayscale(1)', transform: `rotate(${-rotation}deg) ${flipIcon ? 'scaleX(-1)' : ''}`, display: 'inline-block' }}>{style.icon}</span>}
            </div>
        );
    };

    const Driveway = ({ label = "SENTRY LANE", direction = "➔", isEntry = false, isExit = false }) => (
        <div style={{
            width: '100%', height: '60px', borderTop: '2px dashed rgba(41, 121, 255, 0.1)', borderBottom: '2px dashed rgba(41, 121, 255, 0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '20px 0', background: 'rgba(0,0,0,0.4)', position: 'relative', zIndex: 1
        }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '0px', borderTop: '1px dashed rgba(41, 121, 255, 0.05)', transform: 'translateY(-50%)' }} />
            <span style={{ color: '#2979FF', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '4px', zIndex: 1, background: '#0a0a0a', padding: '4px 15px', border: '1px solid rgba(41, 121, 255, 0.2)', borderRadius: '20px' }}>
                {direction} {label} {direction}
            </span>
            {isEntry && <div style={{ position: 'absolute', left: '-20px', background: '#00E676', color: '#000', padding: '4px 12px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', boxShadow: '0 0 10px #00E676' }}>ENTRY SECURE</div>}
            {isExit && <div style={{ position: 'absolute', right: '-20px', background: '#FF3D57', color: '#fff', padding: '4px 12px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', boxShadow: '0 0 10px #FF3D57' }}>EXIT MONITOR</div>}
        </div>
    );

    const VerticalRoad = () => (
        <div style={{ width: '60px', background: 'rgba(0,0,0,0.3)', borderLeft: '1px dashed rgba(41, 121, 255, 0.1)', borderRight: '1px dashed rgba(41, 121, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ transform: 'rotate(90deg)', color: 'rgba(41, 121, 255, 0.15)', fontSize: '1rem', fontWeight: 'bold', letterSpacing: '10px', whiteSpace: 'nowrap' }}>➔ ➔ ➔</div>
        </div>
    );

    const BuildingCore = ({ name }) => (
        <div style={{ width: '100%', background: '#0f0f0f', border: '2px solid #222', borderLeft: '4px solid #2979FF', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px', position: 'relative', margin: '15px 0', zIndex: 10 }}>
            <div style={{ position: 'absolute', top: '-6px', left: '-6px', right: '-6px', bottom: '-6px', border: '1px dashed rgba(41, 121, 255, 0.1)', borderRadius: '14px', zIndex: -1 }} />
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', width: '100%', justifyContent: 'space-between', maxWidth: '550px' }}>
                <div style={{ width: '50px', height: '50px', background: '#050505', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2979FF', borderRadius: '6px' }}>
                    <Eye size={20} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#444', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '5px' }}>{name}</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {[1, 2, 3].map(num => (
                            <div key={num} style={{ width: '30px', height: '40px', background: '#050505', border: '1px solid #2979FF33', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2979FF' }}>
                                <Zap size={14} />
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ width: '50px', height: '50px', background: '#050505', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2979FF', borderRadius: '6px' }}>
                    <Shield size={20} />
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: '1rem', color: '#2979FF', textTransform: 'uppercase', letterSpacing: '2px' }}>High-Fidelity Floor Scan</h3>
                    <p style={{ margin: '5px 0 0', color: '#555', fontSize: '0.75rem' }}>ACTIVE SECTOR: {floorData[activeFloor].evZone.length} EV NODES • BIKE GRIDS A-D</p>
                </div>
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.03)', padding: '4px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    {FLOORS.map(floor => (
                        <button
                            key={floor.id}
                            onClick={() => setActiveFloor(floor.id)}
                            style={{
                                padding: '6px 15px', borderRadius: '6px', border: 'none',
                                background: activeFloor === floor.id ? '#2979FF' : 'transparent',
                                color: activeFloor === floor.id ? '#fff' : '#666',
                                fontWeight: 'bold', fontSize: '0.75rem', cursor: 'pointer'
                            }}
                        >
                            {floor.name}
                        </button>
                    ))}
                </div>
            </header>

            <div style={{ flex: 1, position: 'relative', background: '#050505', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'auto', padding: '40px' }}>
                 {/* Visual Background grid */}
                 <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 50% 50%, rgba(41, 121, 255, 0.03) 0%, transparent 80%)', pointerEvents: 'none' }} />
                 
                 <div style={{ display: 'flex', gap: '50px', minWidth: 'fit-content', position: 'relative', zIndex: 2 }}>
                    {/* LEFT COLUMN: EV & EV BIKES */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
                        <div style={{ border: '2px solid rgba(0, 230, 118, 0.2)', borderRadius: '12px', background: 'rgba(0, 230, 118, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px' }}>
                            <div style={{ color: '#00E676', fontWeight: 'bold', marginBottom: '20px', fontSize: '0.8rem', letterSpacing: '2px' }}>EV CHARGE HUB</div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evZone.slice(0, 10).map(slot => <Slot key={slot.id} slot={slot} rotation={90} flipIcon={true} />)}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evZone.slice(10, 20).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CENTER: WRAPPER FOR VERTICAL ROADS + BLOCKS */}
                    <div style={{ display: 'flex', flex: 1, minWidth: '800px', gap: '10px' }}>
                        <VerticalRoad />
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '60px' }}>
                            <div style={{ width: '100%', background: 'rgba(255,255,255,0.01)', padding: '15px', borderRadius: '12px', border: '1px solid #222' }}>
                                <div style={{ color: '#444', marginBottom: '10px', fontWeight: 'bold', fontSize: '0.7rem' }}>SEC-BLOCK A</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto' }}>
                                    {floorData[activeFloor].zoneA.map(slot => <Slot key={slot.id} slot={slot} />)}
                                </div>
                            </div>
                            <Driveway label="VECTOR LANE 1" direction="➔" isEntry={true} />
                            <div style={{ width: '100%', background: 'rgba(255,255,255,0.01)', padding: '15px', borderRadius: '12px', border: '1px solid #222' }}>
                                <div style={{ color: '#444', marginBottom: '10px', fontWeight: 'bold', fontSize: '0.7rem' }}>SEC-BLOCK B</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto' }}>
                                    {floorData[activeFloor].zoneB.map(slot => <Slot key={slot.id} slot={slot} />)}
                                </div>
                            </div>
                            <BuildingCore name="PRIMARY SURVEILLANCE NODE" />
                            <Driveway label="VECTOR LANE 2" direction="🠔" isExit={true} />
                        </div>
                        <VerticalRoad />
                    </div>
                 </div>
            </div>

            {/* PULSE STYLING */}
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes sentry-pulse {
                    0% { box-shadow: 0 0 0px #FF3D57; opacity: 1; }
                    50% { box-shadow: 0 0 20px #FF3D57; opacity: 0.5; }
                    100% { box-shadow: 0 0 0px #FF3D57; opacity: 1; }
                }
                .pulse-red-sentry {
                    animation: sentry-pulse 1.5s infinite ease-in-out;
                    border: 2px solid #FF3D57;
                }
            `}} />
        </div>
    );
};

export default SentryFloorMap;
