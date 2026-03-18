import React, { useState, useMemo } from 'react';
import { FLOORS } from '../../config/constants';
import { generateFloorData } from '../../utils/mockData';
import { useFacility } from '../../context/FacilityContext';

const FloorMap = () => {
    const { selectedFacility, bookedSlots } = useFacility();
    const [activeFloor, setActiveFloor] = useState(FLOORS[0].id);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [zoom, setZoom] = useState(1.0);

    const floorData = useMemo(() => {
        const facilityBookedSlots = bookedSlots?.[selectedFacility?.id] || [];
        return generateFloorData(FLOORS, selectedFacility?.id, facilityBookedSlots);
    }, [selectedFacility, bookedSlots]);

    const getStatusStyle = (slot) => {
        const sizeColors = {
            'Small': { border: '#00ffff', glow: 'rgba(0, 255, 255, 0.3)' },
            'Sedan': { border: '#00E676', glow: 'rgba(0, 230, 118, 0.3)' },
            'SUV': { border: '#a855f7', glow: 'rgba(168, 85, 247, 0.3)' },
            'Bike': { border: '#ff9800', glow: 'rgba(255, 152, 0, 0.3)' }
        };

        const config = sizeColors[slot.sizeClass] || sizeColors['Sedan'];

        if (slot.status === 'occupied') {
            return { 
                border: '#e53935', 
                bg: 'rgba(229, 57, 53, 0.15)', 
                icon: slot.type === 'Bike' ? '🛵' : '🚗',
                light: '#ff1744'
            };
        }

        if (slot.status === 'maintenance') {
            return { border: '#8e24aa', bg: '#ab47bc33', icon: '🚧', light: '#ab47bc' };
        }

        if (slot.status === 'reserved') {
            return { border: '#fb8c00', bg: '#ffa72633', icon: '👑', light: '#ffa726' };
        }

        // Available slot
        return {
            border: '#4caf50',
            bg: 'rgba(76, 175, 80, 0.1)',
            icon: slot.type === 'EV' ? '⚡' : null,
            light: '#4caf50'
        };
    };

    const Slot = ({ slot, rotation = 0, flipIcon = false }) => {
        const style = getStatusStyle(slot);
        
        const dimensions = {
            'Small': { w: '45px', h: '70px' },
            'Sedan': { w: '55px', h: '85px' },
            'SUV': { w: '65px', h: '100px' },
            'Bike': { w: '35px', h: '50px' }
        };

        const dim = dimensions[slot.sizeClass] || dimensions['Sedan'];

        return (
            <div
                onClick={() => {
                    if (slot.status === 'occupied' || (slot.type === 'EV' && slot.status === 'occupied')) {
                        setSelectedSlot(slot);
                    }
                }}
                style={{
                    width: dim.w,
                    height: dim.h,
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
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    flexShrink: 0
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1.1)`; e.currentTarget.style.zIndex = 10; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1)`; e.currentTarget.style.zIndex = 1; }}
            >
                {/* Status Light */}
                <div style={{
                    position: 'absolute',
                    top: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '30%',
                    height: '3px',
                    background: style.light,
                    borderRadius: '2px',
                    boxShadow: `0 0 10px ${style.light}`
                }} />

                <span style={{ fontSize: '0.55rem', color: '#666', position: 'absolute', top: '4px', fontWeight: 'bold' }}>
                    {slot.id.substring(slot.id.indexOf('-') + 1)}
                </span>
                
                {style.icon && (
                    <span style={{ 
                        fontSize: slot.sizeClass === 'SUV' ? '1.8rem' : '1.4rem', 
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))', 
                        transform: `rotate(${-rotation}deg) ${flipIcon ? 'scaleX(-1)' : ''}`, 
                        display: 'inline-block' 
                    }}>
                        {style.icon}
                    </span>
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
            position: 'relative',
            zIndex: 5
        }}>
            {/* CENTRAL DIVIDER */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '0px',
                borderTop: '2px dashed rgba(255, 255, 255, 0.2)',
                transform: 'translateY(-50%)'
            }}></div>

            {/* LEFT FLARE (Top & Bottom) */}
            <div style={{ position: 'absolute', top: '-22px', left: '-22px', width: '22px', height: '22px', borderBottom: '2px dashed #444', borderRight: '2px dashed #444', borderBottomRightRadius: '20px' }}></div>
            <div style={{ position: 'absolute', bottom: '-22px', left: '-22px', width: '22px', height: '22px', borderTop: '2px dashed #444', borderRight: '2px dashed #444', borderTopRightRadius: '20px' }}></div>

            {/* RIGHT FLARE (Top & Bottom) - For symmetry/connection to right road */}
            <div style={{ position: 'absolute', top: '-22px', right: '-22px', width: '22px', height: '22px', borderBottom: '2px dashed #444', borderLeft: '2px dashed #444', borderBottomLeftRadius: '20px' }}></div>
            <div style={{ position: 'absolute', bottom: '-22px', right: '-22px', width: '22px', height: '22px', borderTop: '2px dashed #444', borderLeft: '2px dashed #444', borderTopLeftRadius: '20px' }}></div>

            {isEntry && (
                <div style={{
                    position: 'absolute',
                    left: '-20px',
                    background: '#4caf50',
                    color: '#fff',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    boxShadow: '0 0 10px #4caf50',
                    zIndex: 10
                }}>
                    ENTRY
                </div>
            )}
            <span style={{ color: '#444', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '4px', zIndex: 1, background: '#1a1a1a', padding: '0 10px' }}>
                {direction} {label} {direction}
            </span>
            {isExit && (
                <div style={{
                    position: 'absolute',
                    right: '-20px',
                    background: '#ff4444',
                    color: '#fff',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    boxShadow: '0 0 10px #ff4444',
                    zIndex: 10
                }}>
                    EXIT
                </div>
            )}
        </div>
    );

    const VerticalRoad = () => (
        <div style={{
            width: '60px',
            background: 'rgba(0,0,0,0.2)',
            borderLeft: '2px dashed #444',
            borderRight: '2px dashed #444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: 'auto',
            alignSelf: 'stretch',
            position: 'relative'
        }}>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(90deg)',
                color: '#333',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                letterSpacing: '10px',
                whiteSpace: 'nowrap'
            }}>
                ➔ ➔ ➔
            </div>
        </div>
    );

    const ZoomControls = () => (
        <div style={{
            position: 'absolute',
            bottom: '30px',
            right: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            zIndex: 100
        }}>
            <div className="glass-card" style={{
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
                <button
                    onClick={() => setZoom(prev => Math.min(prev + 0.1, 2.0))}
                    style={{
                        width: '40px', height: '40px', borderRadius: '8px',
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff', fontSize: '1.2rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >+</button>
                <div style={{ 
                    textAlign: 'center', fontSize: '0.7rem', color: '#888', fontWeight: 'bold' 
                }}>
                    {Math.round(zoom * 100)}%
                </div>
                <button
                    onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))}
                    style={{
                        width: '40px', height: '40px', borderRadius: '8px',
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff', fontSize: '1.2rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >-</button>
            </div>
            
            <button
                onClick={() => setZoom(1.0)}
                title="Reset Zoom"
                style={{
                    width: '56px', height: '56px', borderRadius: '12px',
                    background: 'rgba(33, 150, 243, 0.2)', border: '1px solid #2196f3',
                    color: '#2196f3', fontSize: '1.2rem', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s',
                    boxShadow: '0 0 20px rgba(33, 150, 243, 0.3)'
                }}
                onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.background = 'rgba(33, 150, 243, 0.3)';
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.background = 'rgba(33, 150, 243, 0.2)';
                }}
            >
                1:1
            </button>
        </div>
    );

    const BuildingCore = ({ name }) => (
        <div style={{
            width: '100%', background: '#1a1a1a', border: '3px solid #333', borderLeft: '6px solid #4caf50', borderRadius: '12px',
            display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px',
            position: 'relative', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8), 0 15px 30px rgba(0,0,0,0.4)',
            margin: '15px 0', zIndex: 10
        }}>
            {/* Safe Walking Perimeter (green paint) */}
            <div style={{ position: 'absolute', top: '-8px', left: '-8px', right: '-8px', bottom: '-8px', border: '2px dashed #4caf50', background: 'rgba(76, 175, 80, 0.04)', borderRadius: '14px', zIndex: -1 }}></div>

            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', width: '100%', justifyContent: 'space-between', maxWidth: '550px' }}>
                {/* Stairs Left */}
                <div style={{ width: '60px', height: '60px', background: '#111', border: '2px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#34d399', borderRadius: '6px' }}>
                    <span style={{ fontSize: '1.4rem', filter: 'drop-shadow(0 0 5px rgba(52, 211, 153, 0.4))' }}>🪜</span>
                    <span style={{ fontSize: '0.5rem', marginTop: '4px', fontWeight: 'bold', letterSpacing: '1px' }}>EXIT A</span>
                </div>

                {/* Main Lift Bank */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, border: '1px solid #333', background: '#0a0a0a', padding: '10px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#aaa', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '10px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{name}</div>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                        {[1, 2, 3, 4].map(num => (
                            <div key={num} style={{ position: 'relative', width: '35px', height: '50px', background: '#111', border: '2px solid #555', borderBottom: '4px solid #60a5fa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', borderRadius: '4px 4px 0 0', boxShadow: 'inset 0 0 10px rgba(96, 165, 250, 0.1)' }}>
                                <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '1px', background: '#333' }}></div>
                                <span style={{ fontSize: '1rem', zIndex: 2 }}>🛗</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ width: '100%', height: '2px', background: 'linear-gradient(90deg, transparent, #444, transparent)', marginTop: '10px' }}></div>
                    <div style={{ color: '#666', fontSize: '0.6rem', marginTop: '6px', letterSpacing: '3px' }}>ELEVATOR LOBBY</div>
                </div>

                {/* Stairs Right */}
                <div style={{ width: '60px', height: '60px', background: '#111', border: '2px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#34d399', borderRadius: '6px' }}>
                    <span style={{ fontSize: '1.4rem', filter: 'drop-shadow(0 0 5px rgba(52, 211, 153, 0.4))' }}>🪜</span>
                    <span style={{ fontSize: '0.5rem', marginTop: '4px', fontWeight: 'bold', letterSpacing: '1px' }}>EXIT B</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in" style={{ position: 'relative' }}>
            {/* Modal Overlay */}
            {selectedSlot && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.7)',
                    zIndex: 9999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(5px)'
                }} onClick={() => setSelectedSlot(null)}>
                    <div className="glass-card" style={{ width: '400px', padding: '25px', position: 'relative', border: '1px solid #444', background: '#222', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }} onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedSlot(null)}
                            style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
                        >
                            ✕
                        </button>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '5px' }}>Slot {selectedSlot.id.split('-')[1]}</h2>
                        <span style={{
                            background: selectedSlot.status === 'occupied' ? '#e53935' : '#00ffff',
                            color: selectedSlot.status === 'occupied' ? '#fff' : '#000',
                            padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold'
                        }}>
                            {selectedSlot.type === 'EV' ? 'EV CHARGING' : 'OCCUPIED'}
                        </span>

                        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
                                <span style={{ color: '#888' }}>Ticket ID:</span>
                                <span style={{ fontFamily: 'monospace' }}>TKT-{Math.floor(Math.random() * 10000)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
                                <span style={{ color: '#888' }}>License Plate:</span>
                                <span style={{ fontWeight: 'bold' }}>MH-0{Math.floor(Math.random() * 9)}-AB-{Math.floor(Math.random() * 1000)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
                                <span style={{ color: '#888' }}>Duration:</span>
                                <span>2h 15m</span>
                            </div>
                            {selectedSlot.type === 'EV' && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
                                    <span style={{ color: '#00ffff' }}>Charge Status:</span>
                                    <span>Active (82%)</span>
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
                            <button style={{ flex: 1, padding: '12px', background: '#fff', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                                View Ticket
                            </button>
                            <button style={{ flex: 1, padding: '12px', background: 'rgba(255, 68, 68, 0.2)', color: '#ff4444', border: '1px solid #ff4444', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                                Vacate Slot
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <header style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>Basement Layout</h1>
                    <p style={{ color: '#888' }}>{floorData[activeFloor].evZone.length} EV Stations | Blocks A-F | Bike Zones</p>
                </div>
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '10px' }}>
                    {FLOORS.map(floor => (
                        <button
                            key={floor.id}
                            onClick={() => setActiveFloor(floor.id)}
                            style={{
                                padding: '8px 20px',
                                borderRadius: '8px',
                                background: activeFloor === floor.id ? '#fff' : 'transparent',
                                color: activeFloor === floor.id ? '#000' : '#888',
                                fontWeight: '700',
                            }}
                        >
                            {floor.name}
                        </button>
                    ))}
                </div>
            </header>

            {/* STATUS LEGEND & VEHICLE TYPES */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '20px', padding: '15px 25px', background: 'rgba(0,0,0,0.4)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#43a047', borderRadius: '50%', border: '1px solid #66bb6a' }}></div>
                        <span style={{ color: '#ccc', fontSize: '0.85rem' }}>Available</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#e53935', borderRadius: '50%', boxShadow: '0 0 10px #e53935' }}></div>
                        <span style={{ color: '#ccc', fontSize: '0.85rem', fontWeight: 'bold' }}>Occupied</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#fb8c00', borderRadius: '50%', boxShadow: '0 0 10px #fb8c00' }}></div>
                        <span style={{ color: '#ccc', fontSize: '0.85rem' }}>Reserved</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#8e24aa', borderRadius: '50%', border: '1px solid #ab47bc' }}></div>
                        <span style={{ color: '#ccc', fontSize: '0.85rem' }}>Maintenance</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '12px', height: '12px', background: 'transparent', border: '1px solid #00ffff', borderRadius: '50%', boxShadow: '0 0 5px #00ffff' }}></div>
                        <span style={{ color: '#ccc', fontSize: '0.85rem' }}>EV Station</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: '20px', borderLeft: '1px solid #333', paddingLeft: '20px' }}>
                        <span style={{ fontSize: '0.75rem', color: '#555', fontWeight: 'bold', letterSpacing: '1px' }}>SLOT LIGHTS:</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '20px', height: '3px', background: '#00ffff', borderRadius: '2px', boxShadow: '0 0 8px #00ffff' }}></div>
                            <span style={{ color: '#666', fontSize: '0.8rem' }}>Small</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '20px', height: '3px', background: '#00E676', borderRadius: '2px', boxShadow: '0 0 8px #00E676' }}></div>
                            <span style={{ color: '#666', fontSize: '0.8rem' }}>Sedan</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '20px', height: '3px', background: '#a855f7', borderRadius: '2px', boxShadow: '0 0 8px #a855f7' }}></div>
                            <span style={{ color: '#666', fontSize: '0.8rem' }}>SUV</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* SINGLE SCROLLABLE CONTAINER */}
            <div className="glass-card" style={{
                position: 'relative',
                background: '#1a1a1a',
                border: '4px solid #333',
                padding: '2rem',
                overflow: 'hidden', // Contain the zoom transformation
                height: '80vh'
            }}>
                <ZoomControls />

                <div style={{
                    width: '100%',
                    height: '100%',
                    overflow: 'auto',
                    padding: '20px'
                }}>
                    {/* CONTENT WRAPPER WITH SCALING */}
                    <div style={{ 
                        display: 'flex', 
                        gap: '50px', 
                        minWidth: 'fit-content',
                        transform: `scale(${zoom})`,
                        transformOrigin: 'top left',
                        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}>

                    {/* LEFT COLUMN: EV & EV BIKES (LEFT) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
                        {/* EV TOWER */}
                        <div style={{
                            border: '2px solid #00aaaa',
                            borderRadius: '12px',
                            background: 'rgba(0, 255, 255, 0.02)',
                            padding: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            minWidth: '220px',
                            height: 'fit-content',
                            position: 'sticky',
                            top: '20px'
                        }}>
                            <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>
                                ⚡<br />EV ZONE
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evZone.slice(0, 10).map(slot => (
                                        <Slot key={slot.id} slot={slot} rotation={90} flipIcon={true} />
                                    ))}
                                </div>
                                <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evZone.slice(10, 20).map(slot => (
                                        <Slot key={slot.id} slot={slot} rotation={-90} />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* EV BIKE ZONE (LEFT) */}
                        <div style={{
                            border: '2px dashed #00aaaa',
                            borderRadius: '12px',
                            background: 'rgba(0, 255, 255, 0.02)',
                            padding: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            minWidth: '220px',
                            height: 'fit-content'
                        }}>
                            <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>
                                ⚡🏍️<br />EV BIKES
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evBikeZone.slice(0, 10).map(slot => (
                                        <Slot key={slot.id} slot={slot} rotation={90} />
                                    ))}
                                </div>
                                <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evBikeZone.slice(10, 20).map(slot => (
                                        <Slot key={slot.id} slot={slot} rotation={-90} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* CENTER: WRAPPER FOR VERTICAL ROADS + BLOCKS */}
                    <div style={{ display: 'flex', flex: 1, minWidth: '800px', gap: '10px' }}>
                        {/* Pedestrian core side panel (LEFT) removed - cores are now centrally spaced between parking blocks natively */}

                        {/* LEFT VERTICAL ROAD */}
                        <VerticalRoad />

                        {/* MIDDLE: STACK OF BLOCKS & LANES */}
                        {/* Increased gap from 30px to 60px for spacing */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '60px' }}>

                            {/* --- CAR SECTION --- */}

                            {/* BLOCK A */}
                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK A</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {floorData[activeFloor].zoneA.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                </div>
                            </div>

                            {/* ENTRY LANE */}
                            <Driveway label="MAIN LANE 1" direction="➔" isEntry={true} />

                            {/* BLOCK B */}
                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK B</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {floorData[activeFloor].zoneB.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                </div>
                            </div>

                            <BuildingCore name="TOWER A - NORTH LIFT LOBBY" />

                            {/* BLOCK C */}
                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK C</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {floorData[activeFloor].zoneC.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                </div>
                            </div>

                            {/* EXIT LANE */}
                            <Driveway label="MAIN LANE 2" direction="🠔" isExit={true} />

                            {/* BLOCK D */}
                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK D</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {floorData[activeFloor].zoneD.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                </div>
                            </div>

                            <BuildingCore name="TOWER B - CENTRAL LIFT LOBBY" />

                            {/* BLOCK E */}
                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK E</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {floorData[activeFloor].zoneE.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                </div>
                            </div>

                            {/* LANE 3 */}
                            <Driveway label="MAIN LANE 3" direction="➔" />

                            {/* BLOCK F */}
                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK F</div>
                                <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {floorData[activeFloor].zoneF.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                </div>
                            </div>


                            {/* --- MAIN BIKE SECTION --- */}
                            <div style={{ marginTop: '40px', paddingTop: '40px', borderTop: '2px dashed #333' }}>
                                <h2 style={{ color: '#ff9800', textAlign: 'center', marginBottom: '30px', letterSpacing: '2px' }}>
                                    🏍️ TWO WHEELER PARKING ZONE
                                </h2>

                                <Driveway label="BIKE LANE 1" direction="➔" />

                                {/* BIKE BLOCK A */}
                                <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: 'rgba(255, 152, 0, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #ff9800', marginBottom: '30px' }}>
                                    <div style={{ color: '#ff9800', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BIKE BLOCK A</div>
                                    <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                        {floorData[activeFloor].bikeBlockA.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                    </div>
                                </div>

                                {/* BIKE BLOCK B */}
                                <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: 'rgba(255, 152, 0, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #ff9800' }}>
                                    <div style={{ color: '#ff9800', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BIKE BLOCK B</div>
                                    <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                        {floorData[activeFloor].bikeBlockB.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                    </div>
                                </div>

                                <Driveway label="BIKE LANE 2" direction="🠔" />

                                {/* BIKE BLOCK C */}
                                <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: 'rgba(255, 152, 0, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #ff9800', marginBottom: '30px' }}>
                                    <div style={{ color: '#ff9800', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BIKE BLOCK C</div>
                                    <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                        {floorData[activeFloor].bikeBlockC.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                    </div>
                                </div>

                                {/* BIKE BLOCK D */}
                                <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: 'rgba(255, 152, 0, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #ff9800' }}>
                                    <div style={{ color: '#ff9800', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BIKE BLOCK D</div>
                                    <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px', overflowX: 'auto', paddingBottom: '10px' }}>
                                        {floorData[activeFloor].bikeBlockD.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT VERTICAL ROAD */}
                        <VerticalRoad />

                        {/* Pedestrian core side panel (RIGHT) removed - cores are now centrally spaced between parking blocks natively */}
                    </div>


                    {/* RIGHT: WASH & VIP & EV BIKES (RIGHT) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', minWidth: '160px' }}>
                        <div style={{
                            height: '300px',
                            border: '2px dashed #448aff',
                            background: 'rgba(68, 138, 255, 0.05)',
                            borderRadius: '12px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            padding: '20px',
                            position: 'sticky',
                            top: '20px'
                        }}>
                            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🚿</div>
                            <h3 style={{ color: '#448aff', fontWeight: 'bold' }}>WASH BAY</h3>
                        </div>

                        <div style={{
                            border: '1px solid #fb8c00',
                            borderRadius: '12px',
                            padding: '15px',
                            background: 'rgba(251, 140, 0, 0.05)'
                        }}>
                            <div style={{ color: '#fb8c00', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>VIP</div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', justifyItems: 'center' }}>
                                {floorData[activeFloor].vipZone.map(slot => (
                                    <Slot key={slot.id} slot={slot} rotation={0} />
                                ))}
                            </div>
                        </div>

                        {/* EV BIKE ZONE (RIGHT) */}
                        <div style={{
                            border: '2px dashed #00aaaa',
                            borderRadius: '12px',
                            background: 'rgba(0, 255, 255, 0.02)',
                            padding: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            minWidth: '220px',
                            height: 'fit-content'
                        }}>
                            <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>
                                ⚡🏍️<br />EV BIKES
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evBikeZoneRight.slice(0, 10).map(slot => (
                                        <Slot key={slot.id} slot={slot} rotation={90} />
                                    ))}
                                </div>
                                <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {floorData[activeFloor].evBikeZoneRight.slice(10, 20).map(slot => (
                                        <Slot key={slot.id} slot={slot} rotation={-90} />
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    </div>
);
};

export default FloorMap;
