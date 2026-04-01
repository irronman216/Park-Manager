import React, { useState, useMemo, useRef } from 'react';
import {
    Car,
    Bike,
    Zap,
    Filter,
    Clock,
    CheckCircle,
    X,
    MapPin,
    Shield,
    Crown,
    CreditCard,
    Smartphone,
    Wallet,
    Banknote,
    CarFront,
    ChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FLOORS } from '../../../config/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { generateFloorData } from '../../../utils/mockData';
import { useBookings } from '../../../context/BookingsContext';
import { useFacility } from '../../../context/FacilityContext';
import { useVehicles } from '../../../context/VehiclesContext';
import { Loader2 } from 'lucide-react';

const FindParking = () => {
    const navigate = useNavigate();
    const { selectedFacility, setSelectedFacility, mockFacilities, bookedSlots, bookSlot } = useFacility();
    const { addBooking, isLoading: bookingsLoading } = useBookings();
    const { vehicles, primaryVehicle, isLoading: vehiclesLoading } = useVehicles();
    const [showFacilityMenu, setShowFacilityMenu] = useState(false);
    // State
    const [activeFloor, setActiveFloor] = useState(FLOORS[0].id);
    const [vehicleType, setVehicleType] = useState('Car'); // 'Car' | 'Bike'
    const [filter, setFilter] = useState('All'); // 'All' | 'EV' | 'Disabled' | 'Premium'
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [bookingState, setBookingState] = useState('idle'); // 'idle' | 'processing' | 'success'
    const [arrivalTime, setArrivalTime] = useState('09:00');
    const [bookingDuration, setBookingDuration] = useState(2); // Default 2 hours
    const [leavingTime, setLeavingTime] = useState('11:00');
    const [paymentMethod, setPaymentMethod] = useState('');
    const [zoom, setZoom] = useState(1.0);

    // Sync leavingTime when arrivalTime or bookingDuration changes
    React.useEffect(() => {
        if (arrivalTime) {
            const [h, m] = arrivalTime.split(':').map(Number);
            const totalMins = h * 60 + m + (bookingDuration * 60);
            const endH = Math.floor(totalMins / 60) % 24;
            const endM = totalMins % 60;
            setLeavingTime(`${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`);
        }
    }, [arrivalTime, bookingDuration]);

    const getDurationAndCost = () => {
        if (!arrivalTime || !leavingTime) return { hours: 0, cost: 0, displayDuration: '0h 0m', totalMins: 0 };
        const [arrH, arrM] = arrivalTime.split(':').map(Number);
        const [levH, levM] = leavingTime.split(':').map(Number);

        let durationMins = (levH * 60 + levM) - (arrH * 60 + arrM);
        if (durationMins <= 0) {
            durationMins += 24 * 60;
        }

        const hours = Math.max(1, Math.ceil(durationMins / 60)); // minimum 1 hr
        const cost = hours * 40;

        const displayDuration = `${Math.floor(durationMins / 60)}h ${durationMins % 60}m`;

        return { hours, cost, displayDuration, totalMins: durationMins };
    };

    // --- REFS FOR AUTO-SCROLLING ---
    const carZoneRef = useRef(null);
    const bikeZoneRef = useRef(null);
    const evZoneRef = useRef(null);
    const premiumZoneRef = useRef(null);
    const disabledZoneRef = useRef(null);

    const scrollToRef = (ref) => {
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
    };

    const handleConfirmBooking = (method) => {
        setPaymentMethod(method);
        setBookingState('processing');
        setTimeout(() => {
            const { displayDuration } = getDurationAndCost();
            // Mock adding the booking to the store
            const newBooking = {
                id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
                date: new Date(),
                time: arrivalTime,
                duration: displayDuration,
                location: selectedFacility?.name || 'Main Facility',
                vehicle: primaryVehicle ? `${primaryVehicle.year} ${primaryVehicle.model}` : vehicleType,
                plate: primaryVehicle?.plate || 'MH-04-XX-0000',
                slotType: selectedSlot.type,
                status: 'Confirmed'
            };

            // Register in context state
            addBooking(newBooking);

            // Register slot as visually occupied in FacilityContext
            if (selectedFacility?.id && selectedSlot?.id) {
                bookSlot(selectedFacility.id, selectedSlot.id);
            }

            setBookingState('success');
        }, 2000); // Simulate network request
    };

    const closeBookingOverlay = () => {
        setBookingState('idle');
        setSelectedSlot(null);
    };

    // --- DATA GENERATION (Synced with Admin & Dashboard) ---
    const facilityBookedSlots = bookedSlots[selectedFacility?.id] || [];
    const floorData = useMemo(() => {
        return generateFloorData(FLOORS, selectedFacility?.id, facilityBookedSlots);
    }, [selectedFacility, facilityBookedSlots]);

    // --- VISUAL STYLES (Admin + User Logic) ---
    const getStatusStyle = (slot, isRecommended = false) => {
        let opacity = 1;

        // 1. Vehicle Logic (User Specific)
        if (vehicleType === 'Bike' && slot.type !== 'Bike') opacity = 0.2;
        else if (vehicleType === 'Car' && slot.type === 'Bike') opacity = 0.2;

        // 2. Chip Logic (User Specific)
        if (filter !== 'All') {
            const isMatch = (filter === 'EV' && slot.type === 'EV') ||
                (filter === 'Premium' && slot.isPremium) ||
                (filter === 'Disabled' && slot.isDisabled);
            if (!isMatch && opacity > 0.1) opacity = 0.2;
        }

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
                light: '#ff1744',
                opacity,
                statusColor: '#e53935'
            };
        }

        if (slot.status === 'maintenance') {
            return { border: '#8e24aa', bg: '#ab47bc33', icon: '🚧', light: '#ab47bc', opacity, statusColor: '#8e24aa' };
        }

        if (slot.status === 'reserved') {
            return { border: '#fb8c00', bg: '#ffa72633', icon: '👑', light: '#ffa726', opacity, statusColor: '#fb8c00' };
        }

        // Available slot
        return {
            border: isRecommended ? config.border : '#4caf50',
            bg: isRecommended ? config.glow : 'rgba(76, 175, 80, 0.1)',
            icon: slot.type === 'EV' ? '⚡' : null,
            light: isRecommended ? config.border : '#4caf50',
            opacity,
            isRecommended,
            statusColor: isRecommended ? config.border : '#4caf50'
        };
    };

    const Slot = ({ slot, rotation = 0, flipIcon = false }) => {
        // Simple recommendation logic: Recommend if it matches current filter OR is a Sedan (as default)
        const isRecommended = slot.status === 'empty' && (
            (filter === 'EV' && slot.type === 'EV') ||
            (filter === 'Premium' && slot.isPremium) ||
            (filter === 'Disabled' && slot.isDisabled) ||
            (filter === 'All' && slot.sizeClass === 'Sedan')
        );

        const style = getStatusStyle(slot, isRecommended);
        const isClickable = slot.status === 'empty' && style.opacity > 0.2;

        const dimensions = {
            'Small': { w: '45px', h: '70px' },
            'Sedan': { w: '55px', h: '85px' },
            'SUV': { w: '65px', h: '100px' },
            'Bike': { w: '35px', h: '50px' }
        };

        const dim = dimensions[slot.sizeClass] || dimensions['Sedan'];

        return (
            <div
                onClick={() => isClickable && setSelectedSlot(slot)}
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
                    cursor: isClickable ? 'pointer' : 'default',
                    position: 'relative',
                    transform: `rotate(${rotation}deg)`,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    flexShrink: 0,
                    opacity: style.opacity,
                    pointerEvents: style.opacity < 0.2 ? 'none' : 'auto',
                    boxShadow: style.isRecommended ? `0 0 15px ${style.border}` : 'none'
                }}
                onMouseEnter={(e) => {
                    if (style.opacity > 0.2) {
                        e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1.1)`;
                        e.currentTarget.style.zIndex = 10;
                    }
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1)`;
                    e.currentTarget.style.zIndex = 1;
                }}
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

                {style.isRecommended && (
                    <div style={{ position: 'absolute', bottom: '2px', fontSize: '0.5rem', color: style.border, fontWeight: 'bold', letterSpacing: '0.5px' }}>
                        MATCH
                    </div>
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
                        width: '35px', height: '35px', borderRadius: '6px',
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff', fontSize: '1.1rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >+</button>
                <div style={{
                    textAlign: 'center', fontSize: '0.65rem', color: '#888', fontWeight: 'bold'
                }}>
                    {Math.round(zoom * 100)}%
                </div>
                <button
                    onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))}
                    style={{
                        width: '35px', height: '35px', borderRadius: '6px',
                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff', fontSize: '1.1rem', cursor: 'pointer',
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
                    width: '45px', height: '45px', borderRadius: '10px',
                    background: 'rgba(33, 150, 243, 0.2)', border: '1px solid #2196f3',
                    color: '#2196f3', fontSize: '1rem', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s',
                    boxShadow: '0 0 15px rgba(33, 150, 243, 0.3)'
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

    if (vehiclesLoading || bookingsLoading) {
        return (
            <div style={{ height: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                <Loader2 size={44} className="animate-spin" color="#3b82f6" />
                <p style={{ fontWeight: 'bold', letterSpacing: '2px' }}>INITIALIZING PRECISION MAP...</p>
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: '80px', position: 'relative', minHeight: '80vh' }}>
            {/* NO FACILITY MODAL */}
            {!selectedFacility && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: 200,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(0,0,0,0.5)',
                }}>
                    <div className="glass-card animate-slide-up" style={{
                        padding: '3rem',
                        maxWidth: '450px',
                        width: '100%',
                        textAlign: 'center',
                        borderRadius: '20px',
                        border: '1px solid rgba(59, 130, 246, 0.4)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(59, 130, 246, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1.5rem'
                    }}>
                        <div style={{
                            width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '1px dashed rgba(59, 130, 246, 0.5)'
                        }}>
                            <MapPin size={40} color="#60a5fa" />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff', margin: '0 0 10px 0' }}>Location Required</h2>
                            <p style={{ color: '#888', margin: 0, fontSize: '1rem', lineHeight: '1.5' }}>Please select a facility to view live sensor map availability and book a slot.</p>
                        </div>

                        <div style={{ width: '100%', position: 'relative' }}>
                            <button
                                onClick={() => setShowFacilityMenu(!showFacilityMenu)}
                                className="animate-pulse"
                                style={{
                                    width: '100%', padding: '16px', borderRadius: '12px',
                                    background: 'rgba(59, 130, 246, 0.15)', border: '1px solid #3b82f6',
                                    color: '#fff', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer',
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                }}
                            >
                                <span>Select a Facility...</span>
                                <ChevronDown size={20} color="#60a5fa" />
                            </button>

                            {/* Inner Dropdown */}
                            {showFacilityMenu && (
                                <div className="animate-fade-in" style={{
                                    position: 'absolute', top: '100%', left: 0, width: '100%', marginTop: '8px',
                                    background: '#121212', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', overflow: 'hidden'
                                }}>
                                    {mockFacilities.map(fac => (
                                        <div
                                            key={fac.id}
                                            onClick={() => setSelectedFacility(fac)}
                                            style={{
                                                padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', textAlign: 'left',
                                                transition: 'background 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <div>
                                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>{fac.name}</div>
                                                <div style={{ color: '#888', fontSize: '0.85rem' }}>{fac.distance}</div>
                                            </div>
                                            <div style={{ background: 'rgba(0, 230, 118, 0.1)', color: '#00E676', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                {fac.availableSlots} free
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <div style={{
                transition: 'all 0.4s ease',
                filter: !selectedFacility ? 'blur(10px) grayscale(50%)' : 'none',
                opacity: !selectedFacility ? 0.3 : 1,
                pointerEvents: !selectedFacility ? 'none' : 'auto'
            }}>
                {/* 1. Smart Filter Bar */}
                <header className="glass-card" style={{ padding: '1rem', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                            <button
                                onClick={() => {
                                    setVehicleType('Car');
                                    scrollToRef(carZoneRef);
                                }}
                                onMouseEnter={(e) => { if (vehicleType !== 'Car') e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                                onMouseLeave={(e) => { if (vehicleType !== 'Car') e.currentTarget.style.background = 'transparent' }}
                                style={{
                                    padding: '8px 16px', borderRadius: '6px',
                                    background: vehicleType === 'Car' ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                                    border: vehicleType === 'Car' ? '1px solid #3b82f6' : '1px solid transparent',
                                    boxShadow: vehicleType === 'Car' ? '0 0 15px rgba(59, 130, 246, 0.4)' : 'none',
                                    color: vehicleType === 'Car' ? '#fff' : '#888',
                                    fontWeight: 'bold', display: 'flex', gap: '6px', alignItems: 'center',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    transform: vehicleType === 'Car' ? 'scale(1.05)' : 'scale(1)',
                                    cursor: 'pointer',
                                    zIndex: vehicleType === 'Car' ? 10 : 1
                                }}
                            >
                                <Car size={16} color={vehicleType === 'Car' ? '#60a5fa' : '#888'} /> Car
                            </button>
                            <button
                                onClick={() => {
                                    setVehicleType('Bike');
                                    scrollToRef(bikeZoneRef);
                                }}
                                onMouseEnter={(e) => { if (vehicleType !== 'Bike') e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                                onMouseLeave={(e) => { if (vehicleType !== 'Bike') e.currentTarget.style.background = 'transparent' }}
                                style={{
                                    padding: '8px 16px', borderRadius: '6px',
                                    background: vehicleType === 'Bike' ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                                    border: vehicleType === 'Bike' ? '1px solid #3b82f6' : '1px solid transparent',
                                    boxShadow: vehicleType === 'Bike' ? '0 0 15px rgba(59, 130, 246, 0.4)' : 'none',
                                    color: vehicleType === 'Bike' ? '#fff' : '#888',
                                    fontWeight: 'bold', display: 'flex', gap: '6px', alignItems: 'center',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    transform: vehicleType === 'Bike' ? 'scale(1.05)' : 'scale(1)',
                                    cursor: 'pointer',
                                    zIndex: vehicleType === 'Bike' ? 10 : 1
                                }}
                            >
                                <Bike size={16} color={vehicleType === 'Bike' ? '#60a5fa' : '#888'} /> Bike
                            </button>
                        </div>
                        <span style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', color: '#a0a0a0', fontSize: '0.75rem', height: 'fit-content' }}>
                            {formatCurrency(40)}/hr
                        </span>
                        <button style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255,255,255,0.1)' }}><Clock size={16} color="#60a5fa" /> Arriving: Now</button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflowX: 'auto' }}>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {[
                                { id: 'All', label: 'All Slots', color: '#fff' },
                                { id: 'EV', label: '⚡ EV Only', color: '#f59e0b' },
                                { id: 'Disabled', label: '♿ Disabled', color: '#60a5fa' },
                                { id: 'Premium', label: '👑 Premium', color: '#FFD700' }
                            ].map(chip => {
                                // Extract rgb from hex for rgba (assuming #RRGGBB format and #fff)
                                const hex = chip.color === '#fff' ? '#ffffff' : chip.color;
                                const r = parseInt(hex.slice(1, 3), 16);
                                const g = parseInt(hex.slice(3, 5), 16);
                                const b = parseInt(hex.slice(5, 7), 16);

                                return (
                                    <button
                                        key={chip.id}
                                        onClick={() => {
                                            setFilter(chip.id);
                                            if (chip.id === 'EV') scrollToRef(evZoneRef);
                                            else if (chip.id === 'Premium') scrollToRef(premiumZoneRef);
                                            else if (chip.id === 'Disabled') scrollToRef(disabledZoneRef);
                                            else if (chip.id === 'All') scrollToRef(carZoneRef);
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
                                            if (filter !== chip.id) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = (filter === chip.id) ? 'translateY(-2px) scale(1.05)' : 'translateY(0) scale(1)';
                                            if (filter !== chip.id) e.currentTarget.style.background = 'transparent';
                                        }}
                                        style={{
                                            padding: '6px 14px',
                                            borderRadius: '20px',
                                            border: `1px solid ${filter === chip.id ? chip.color : 'rgba(255,255,255,0.1)'}`,
                                            background: filter === chip.id ? `rgba(${r}, ${g}, ${b}, 0.15)` : 'transparent',
                                            color: filter === chip.id ? chip.color : '#888',
                                            fontSize: '0.85rem',
                                            fontWeight: filter === chip.id ? 'bold' : 'normal',
                                            whiteSpace: 'nowrap',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                            transform: filter === chip.id ? 'translateY(-2px) scale(1.05)' : 'translateY(0) scale(1)',
                                            boxShadow: filter === chip.id ? `0 6px 15px rgba(${r}, ${g}, ${b}, 0.25)` : 'none'
                                        }}
                                    >
                                        {chip.label}
                                    </button>
                                );
                            })}
                        </div>
                        <div style={{ display: 'flex', gap: '4px', marginLeft: '10px' }}>
                            {FLOORS.map(f => (
                                <button key={f.id} onClick={() => setActiveFloor(f.id)} style={{ width: '30px', height: '30px', borderRadius: '50%', background: activeFloor === f.id ? '#fff' : 'rgba(255,255,255,0.1)', color: activeFloor === f.id ? '#000' : '#888', fontWeight: 'bold', fontSize: '0.8rem' }}>{f.short}</button>
                            ))}
                        </div>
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

                {/* MAP CONTAINER (Synced with Admin) */}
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
                            <div ref={evZoneRef} style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
                                {/* EV TOWER */}
                                <div style={{ border: '2px solid #00aaaa', borderRadius: '12px', background: 'rgba(0, 255, 255, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px', height: 'fit-content' }}>
                                    <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>⚡<br />EV ZONE</div>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evZone.slice(0, 10).map(slot => <Slot key={slot.id} slot={slot} rotation={90} flipIcon={true} />)}</div>
                                        <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evZone.slice(10, 20).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}</div>
                                    </div>
                                </div>

                                {/* EV BIKE ZONE (LEFT) */}
                                <div style={{ border: '2px dashed #00aaaa', borderRadius: '12px', background: 'rgba(0, 255, 255, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px', height: 'fit-content' }}>
                                    <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>⚡🏍️<br />EV BIKES</div>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evBikeZone.slice(0, 10).map(slot => <Slot key={slot.id} slot={slot} rotation={90} />)}</div>
                                        <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evBikeZone.slice(10, 20).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}</div>
                                    </div>
                                </div>
                            </div>

                            {/* CENTER: WRAPPER FOR VERTICAL ROADS + BLOCKS */}
                            <div style={{ display: 'flex', flex: 1, minWidth: '800px', gap: '10px' }}>
                                {/* LEFT VERTICAL ROAD */}
                                <VerticalRoad />

                                {/* MIDDLE: STACK OF BLOCKS & LANES */}
                                <div ref={carZoneRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '60px' }}>
                                    {/* BLOCK A */}
                                    <div ref={disabledZoneRef} style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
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
                                    <div ref={bikeZoneRef} style={{ marginTop: '40px', paddingTop: '40px', borderTop: '2px dashed #333' }}>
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
                            </div>

                            {/* RIGHT column */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', minWidth: '160px' }}>
                                {/* Wash Bay */}
                                <div style={{ height: '300px', border: '2px dashed #448aff', background: 'rgba(68, 138, 255, 0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🚿</div>
                                    <h3 style={{ color: '#448aff', fontWeight: 'bold' }}>WASH BAY</h3>
                                </div>
                                {/* VIP */}
                                <div ref={premiumZoneRef} style={{ border: '1px solid #fb8c00', borderRadius: '12px', padding: '15px', background: 'rgba(251, 140, 0, 0.05)' }}>
                                    <div style={{ color: '#fb8c00', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>VIP</div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', justifyItems: 'center' }}>{floorData[activeFloor].vipZone.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}</div>
                                </div>
                                {/* EV BIKE ZONE (RIGHT) */}
                                <div style={{ border: '2px dashed #00aaaa', borderRadius: '12px', background: 'rgba(0, 255, 255, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px', height: 'fit-content' }}>
                                    <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem', textAlign: 'center' }}>⚡🏍️<br />EV BIKES</div>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evBikeZoneRight.slice(0, 10).map(slot => <Slot key={slot.id} slot={slot} rotation={90} />)}</div>
                                        <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{floorData[activeFloor].evBikeZoneRight.slice(10, 20).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)}</div>
                                    </div>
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
                            padding: '1.25rem 2rem', // Reduced top/bottom padding
                            zIndex: 100,
                            animation: 'slideUp 0.3s ease-out',
                            boxShadow: '0 -10px 50px rgba(0,0,0,0.8)',
                            maxHeight: '85vh', // Prevent overflow
                            overflowY: 'auto' // Allow scrolling if content tall
                        }}
                    >
                        <button
                            onClick={() => setSelectedSlot(null)}
                            style={{ position: 'absolute', top: '15px', right: '20px', background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer' }}
                        >
                            <X size={24} />
                        </button>

                        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1rem' }}>
                                <div style={{
                                    width: '60px', height: '60px', // Reduced size
                                    background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.2), rgba(0, 230, 118, 0.05))',
                                    borderRadius: '12px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    border: '2px solid rgba(0, 230, 118, 0.5)',
                                    boxShadow: '0 0 20px rgba(0, 230, 118, 0.2)'
                                }}>
                                    <span style={{ fontSize: '1.5rem', fontWeight: '900', color: '#00E676', textShadow: '0 0 10px rgba(0,230,118,0.5)' }}>
                                        {selectedSlot.id.substring(selectedSlot.id.indexOf('-') + 1)}
                                    </span>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', margin: 0, letterSpacing: '1px' }}>Selected Slot</h3>
                                    <p style={{ color: '#aaa', margin: '2px 0 0 0', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem' }}>
                                        <MapPin size={12} color="#60a5fa" />
                                        {activeFloor === 'FL1' ? 'Floor L1' : activeFloor === 'FL2' ? 'Floor L2' : 'Floor L3'} • {selectedSlot.type} Zone
                                    </p>
                                </div>
                            </div>

                            {/* TIME & DURATION SELECTOR */}
                            <div style={{ marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    {/* Arrival Time */}
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '6px', fontWeight: 'bold' }}>Arrival Time</label>
                                        <div style={{ position: 'relative' }}>
                                            <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }}>
                                                <Clock size={16} color="#00E676" />
                                            </div>
                                            <input
                                                type="time"
                                                value={arrivalTime}
                                                onChange={(e) => setArrivalTime(e.target.value)}
                                                style={{ width: '100%', padding: '12px 12px 12px 38px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#fff', fontSize: '1rem', outline: 'none', cursor: 'pointer', fontFamily: 'monospace' }}
                                            />
                                        </div>
                                    </div>

                                    {/* Stay Duration */}
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '6px', fontWeight: 'bold' }}>Stay Duration</label>
                                        <div style={{ height: '46px', background: 'rgba(255,255,255,0.03)', border: bookingDuration >= 24 ? '1px solid rgba(251, 191, 36, 0.5)' : '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', padding: '0 4px', transition: 'all 0.3s' }}>
                                            <button
                                                onClick={() => setBookingDuration(Math.max(1, bookingDuration - 1))}
                                                style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
                                            >-</button>
                                            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <input
                                                    type="number"
                                                    value={bookingDuration}
                                                    onChange={(e) => {
                                                        const val = parseInt(e.target.value) || 1;
                                                        setBookingDuration(Math.min(24, Math.max(1, val)));
                                                    }}
                                                    style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'center', color: bookingDuration >= 24 ? '#fbbf24' : '#00E676', fontSize: '1.1rem', fontWeight: '900', outline: 'none' }}
                                                />
                                                <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: 'bold' }}>hrs</span>
                                            </div>
                                            <button
                                                onClick={() => setBookingDuration(Math.min(24, bookingDuration + 1))}
                                                style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
                                            >+</button>
                                        </div>
                                    </div>

                                    {/* Exit Time */}
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', color: '#888', fontSize: '0.8rem', marginBottom: '6px', fontWeight: 'bold' }}>Exit Time</label>
                                        <div style={{ position: 'relative' }}>
                                            <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }}>
                                                <Clock size={16} color="#f44336" />
                                            </div>
                                            <input
                                                type="time"
                                                value={leavingTime}
                                                onChange={(e) => {
                                                    const newVal = e.target.value;
                                                    const [arrH, arrM] = arrivalTime.split(':').map(Number);
                                                    const [levH, levM] = newVal.split(':').map(Number);
                                                    let durationMins = (levH * 60 + levM) - (arrH * 60 + arrM);
                                                    if (durationMins <= 0) durationMins += 24 * 60;

                                                    const durationHrs = Math.round(durationMins / 60);
                                                    if (durationHrs <= 24) {
                                                        setLeavingTime(newVal);
                                                        setBookingDuration(durationHrs);
                                                    } else {
                                                        setBookingDuration(24);
                                                        // Auto-set to max 24h from arrival if they try to exceed
                                                        // (arrivalTime + 24h is the same time next day)
                                                        setLeavingTime(arrivalTime);
                                                    }
                                                }}
                                                style={{ width: '100%', padding: '12px 12px 12px 38px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#fff', fontSize: '1rem', outline: 'none', cursor: 'pointer', fontFamily: 'monospace' }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* WARNING MESSAGE FOR 24H REACHED */}
                                {bookingDuration >= 24 && (
                                    <div style={{
                                        padding: '8px 12px', background: 'rgba(251, 191, 36, 0.1)',
                                        border: '1px solid rgba(251, 191, 36, 0.3)', borderRadius: '8px',
                                        display: 'flex', alignItems: 'center', gap: '8px',
                                        animation: 'fadeIn 0.3s ease-out'
                                    }}>
                                        <Shield size={14} color="#fbbf24" />
                                        <p style={{ color: '#fbbf24', fontSize: '0.75rem', margin: 0, fontWeight: '500' }}>
                                            After 24 hours you have to rebook slot or talk with the admin / staff for more stay
                                        </p>
                                    </div>
                                )}

                                {/* Quick Presets */}
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {[1, 2, 4, 8].map(h => (
                                        <button
                                            key={h}
                                            onClick={() => setBookingDuration(h)}
                                            style={{
                                                padding: '6px 12px', borderRadius: '20px',
                                                background: bookingDuration === h ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255,255,255,0.03)',
                                                border: `1px solid ${bookingDuration === h ? '#00E676' : 'rgba(255,255,255,0.08)'}`,
                                                color: bookingDuration === h ? '#00E676' : '#888',
                                                fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            {h} Hour{h > 1 ? 's' : ''}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '15px', marginBottom: '1.25rem' }}>
                                <div style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                    <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '2px' }}>Hourly Rate</div>
                                    <div style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 'bold' }}>{formatCurrency(40)}/hr</div>
                                </div>
                                <div style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(0, 230, 118, 0.2)' }}>
                                    <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '2px' }}>Est. Total ({getDurationAndCost().displayDuration})</div>
                                    <div style={{ color: '#00E676', fontSize: '1.2rem', fontWeight: '900' }}>{formatCurrency(getDurationAndCost().cost)}</div>
                                </div>
                            </div>

                            {/* Amenities - Reduced vertical space */}
                            <div style={{ display: 'flex', gap: '15px', marginBottom: '1.25rem', background: 'rgba(0,0,0,0.3)', padding: '10px 15px', borderRadius: '8px', border: '1px solid #222' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ccc', fontSize: '0.85rem' }}>
                                    <MapPin size={16} color="#4caf50" /> Near Elevator
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ccc', fontSize: '0.85rem' }}>
                                    <Shield size={16} color="#60a5fa" /> 24/7 CCTV
                                </span>
                                {selectedSlot.type === 'EV' && (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ccc', fontSize: '0.85rem' }}>
                                        <Zap size={16} color="#00ffff" /> Fast Charging
                                    </span>
                                )}
                            </div>

                            {/* ParkPass Upsell Banner - More Compact */}
                            <div style={{
                                width: '100%',
                                background: 'radial-gradient(120% 120% at 50% 0%, rgba(251, 191, 36, 0.1) 0%, rgba(0,0,0,0) 100%)',
                                border: '1px solid rgba(251, 191, 36, 0.3)',
                                borderRadius: '12px',
                                padding: '10px 15px',
                                marginBottom: '1.25rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '10px',
                                boxShadow: '0 0 20px rgba(251, 191, 36, 0.05)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ background: 'rgba(251, 191, 36, 0.2)', padding: '6px', borderRadius: '50%' }}>
                                        <Crown size={16} color="#fbbf24" />
                                    </div>
                                    <p style={{ color: '#fff', fontSize: '0.85rem', margin: 0, lineHeight: '1.3' }}>
                                        ParkPass Black members pay <b>₹0</b> for this session.
                                    </p>
                                </div>
                                <button
                                    onClick={() => navigate('/user/parkpass')}
                                    style={{
                                        background: '#fbbf24',
                                        color: '#000',
                                        border: 'none',
                                        padding: '6px 12px',
                                        borderRadius: '6px',
                                        fontWeight: 'bold',
                                        fontSize: '0.8rem',
                                        cursor: 'pointer',
                                        boxShadow: '0 2px 10px rgba(251, 191, 36, 0.3)',
                                        transition: 'transform 0.2s ease',
                                        flexShrink: 0
                                    }}
                                >
                                    Upgrade
                                </button>
                            </div>

                            <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '8px', fontWeight: 'bold' }}>Select Payment Method</div>
                            <div style={{ display: 'grid', gap: '8px', gridTemplateColumns: '1fr 1fr 1fr' }}> {/* 3 columns for better fit */}
                                {/* UPI Primary */}
                                <button
                                    onClick={() => handleConfirmBooking('UPI')}
                                    disabled={bookingState !== 'idle'}
                                    style={{
                                        gridColumn: '1 / -1',
                                        padding: '12px',
                                        background: bookingState === 'processing' && paymentMethod === 'UPI' ? '#333' : 'linear-gradient(90deg, #00E676, #00C853)',
                                        color: bookingState === 'processing' && paymentMethod === 'UPI' ? '#888' : '#000',
                                        border: 'none', borderRadius: '10px', fontWeight: '900', fontSize: '1.1rem', cursor: bookingState === 'processing' ? 'not-allowed' : 'pointer',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
                                        transition: 'all 0.2s', textTransform: 'uppercase', letterSpacing: '1.5px',
                                        marginBottom: '4px'
                                    }}>
                                    {bookingState === 'processing' && paymentMethod === 'UPI' ? <>Processing...</> : <>Pay via UPI <Smartphone size={18} /></>}
                                </button>

                                {/* FASTag */}
                                <button
                                    onClick={() => handleConfirmBooking('FASTag')}
                                    disabled={bookingState !== 'idle'}
                                    style={{
                                        padding: '10px', background: 'rgba(255, 152, 0, 0.1)', color: '#ff9800', border: '1px solid #ff9800',
                                        borderRadius: '8px', fontWeight: 'bold', fontSize: '0.85rem', cursor: bookingState === 'processing' ? 'not-allowed' : 'pointer',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', transition: 'all 0.2s'
                                    }}
                                >
                                    FASTag <CarFront size={14} />
                                </button>

                                {/* Wallet */}
                                <button
                                    onClick={() => handleConfirmBooking('Wallet')}
                                    disabled={bookingState !== 'idle'}
                                    style={{
                                        padding: '10px', background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', border: '1px solid #3b82f6',
                                        borderRadius: '8px', fontWeight: 'bold', fontSize: '0.85rem', cursor: bookingState === 'processing' ? 'not-allowed' : 'pointer',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', transition: 'all 0.2s'
                                    }}
                                >
                                    Wallet <Wallet size={14} />
                                </button>

                                {/* Card */}
                                <button
                                    onClick={() => handleConfirmBooking('Card')}
                                    disabled={bookingState !== 'idle'}
                                    style={{
                                        padding: '10px', background: '#1a1a1a', color: '#fff', border: '1px solid #444',
                                        borderRadius: '8px', fontWeight: 'bold', fontSize: '0.85rem', cursor: bookingState === 'processing' ? 'not-allowed' : 'pointer',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', transition: 'all 0.2s'
                                    }}
                                >
                                    Card <CreditCard size={14} />
                                </button>

                                {/* Cash */}
                                <button
                                    onClick={() => handleConfirmBooking('Cash')}
                                    disabled={bookingState !== 'idle'}
                                    style={{
                                        gridColumn: '1 / -1', // Special wide for last option to balance
                                        padding: '10px', background: '#1a1a1a', color: '#fff', border: '1px solid #444',
                                        borderRadius: '8px', fontWeight: 'bold', fontSize: '0.85rem', cursor: bookingState === 'processing' ? 'not-allowed' : 'pointer',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', transition: 'all 0.2s'
                                    }}
                                >
                                    Pay at Exit (Cash/Card) <Banknote size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div> {/* Close the blur wrapper */}
            {/* Success Overlay Modal */}
            {
                bookingState === 'success' && (
                    <div style={{
                        position: 'fixed', inset: 0, zIndex: 1000,
                        background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        animation: 'fadeIn 0.3s ease-out'
                    }}>
                        <div className="glass-card" style={{
                            background: '#0a0a0a', border: '1px solid #333',
                            padding: '3rem', borderRadius: '24px', textAlign: 'center',
                            maxWidth: '450px', width: '90%',
                            boxShadow: '0 25px 50px -12px rgba(0, 230, 118, 0.25)',
                            animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}>
                            <div style={{
                                width: '80px', height: '80px', background: 'rgba(0, 230, 118, 0.1)',
                                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 20px auto', border: '2px solid #00E676',
                                boxShadow: '0 0 30px rgba(0, 230, 118, 0.3)'
                            }}>
                                <CheckCircle size={40} color="#00E676" />
                            </div>
                            <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '10px', fontWeight: 'bold' }}>Booking Confirmed!</h2>
                            <p style={{ color: '#888', fontSize: '1.1rem', marginBottom: '20px', lineHeight: '1.5' }}>
                                Your slot <b style={{ color: '#00E676' }}>{selectedSlot.id.substring(selectedSlot.id.indexOf('-') + 1)}</b> is secured. Arrival: <b style={{ color: '#fff' }}>{arrivalTime}</b> to <b style={{ color: '#fff' }}>{leavingTime}</b>.
                            </p>

                            <div style={{ background: '#111', padding: '15px', borderRadius: '12px', border: '1px solid #222', marginBottom: '30px', textAlign: 'left' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <span style={{ color: '#666' }}>{paymentMethod === 'Cash' || paymentMethod === 'FASTag' ? 'Amount Due' : 'Amount Paid'}</span>
                                    <span style={{ color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>{formatCurrency(getDurationAndCost().cost)} <span style={{ fontSize: '0.8rem', color: '#666', fontWeight: 'normal' }}>via {paymentMethod}</span></span>
                                </div>
                                {paymentMethod === 'Wallet' && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', background: 'rgba(59, 130, 246, 0.1)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
                                        <span style={{ color: '#60a5fa', fontSize: '0.9rem' }}>Wallet Balance</span>
                                        <span style={{ color: '#60a5fa', fontWeight: 'bold' }}>{formatCurrency(Math.max(0, 1500 - getDurationAndCost().cost))} <span style={{ fontSize: '0.8rem', color: '#888', textDecoration: 'line-through' }}>{formatCurrency(1500)}</span></span>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <span style={{ color: '#666' }}>Entry Code</span>
                                    <span style={{ color: '#60a5fa', fontWeight: 'bold', letterSpacing: '2px' }}>{Math.floor(100 + Math.random() * 900)}-XYZ</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#666' }}>Vehicle</span>
                                    <span style={{ color: '#fff' }}>{selectedSlot.type}</span>
                                </div>
                            </div>

                            <button
                                onClick={closeBookingOverlay}
                                style={{
                                    width: '100%', padding: '16px',
                                    background: '#1a1a1a', color: '#fff', border: '1px solid #444',
                                    borderRadius: '12px', fontWeight: 'bold', fontSize: '1.1rem',
                                    cursor: 'pointer', transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = '#2a2a2a'}
                                onMouseLeave={(e) => e.currentTarget.style.background = '#1a1a1a'}
                            >
                                View Active Ticket
                            </button>
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default FindParking;
