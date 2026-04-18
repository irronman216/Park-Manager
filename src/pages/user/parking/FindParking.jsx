import React, { useState, useMemo, useRef, useEffect } from 'react';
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
    ChevronDown,
    Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FLOORS } from '../../../config/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { generateFloorData } from '../../../utils/mockData';
import { useBookings } from '../../../context/BookingsContext';
import { useFacility } from '../../../context/FacilityContext';
import { useVehicles } from '../../../context/VehiclesContext';

const FindParking = () => {
    const navigate = useNavigate();
    const { selectedFacility, setSelectedFacility, mockFacilities, bookedSlots, bookSlot } = useFacility();
    const { addBooking, isLoading: bookingsLoading } = useBookings();
    const { vehicles, primaryVehicle, isLoading: vehiclesLoading } = useVehicles();

    // UI State
    const [showFacilityMenu, setShowFacilityMenu] = useState(false);
    const [activeFloor, setActiveFloor] = useState(FLOORS[0].id);
    const [vehicleType, setVehicleType] = useState('Car');
    const [filter, setFilter] = useState('All');
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [bookingState, setBookingState] = useState('idle');
    const [arrivalTime, setArrivalTime] = useState('09:00');
    const [bookingDuration, setBookingDuration] = useState(2);
    const [leavingTime, setLeavingTime] = useState('11:00');
    const [paymentMethod, setPaymentMethod] = useState('');
    const [zoom, setZoom] = useState(1.0);
    const [slotPopup, setSlotPopup] = useState(null);
    const [selectedServices, setSelectedServices] = useState([]);

    // Refs for Auto-scrolling
    const carZoneRef = useRef(null);
    const bikeZoneRef = useRef(null);
    const evZoneRef = useRef(null);
    const premiumZoneRef = useRef(null);
    const disabledZoneRef = useRef(null);

    // Sync leavingTime when arrivalTime or bookingDuration changes
    useEffect(() => {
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
        if (durationMins <= 0) durationMins += 24 * 60;

        const hours = Math.max(1, Math.ceil(durationMins / 60));
        const cost = hours * 40;
        const displayDuration = `${Math.floor(durationMins / 60)}h ${durationMins % 60}m`;

        return { hours, cost, displayDuration, totalMins: durationMins };
    };

    const scrollToRef = (ref) => {
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
    };

    const handleConfirmBooking = (method) => {
        setPaymentMethod(method);
        setBookingState('processing');
        setTimeout(() => {
            const { cost: baseCost, displayDuration } = getDurationAndCost();
            const servicesMap = { valet: 99, wash: 149, ev: 80 };
            const servicesList = selectedServices.map(id => ({
                id,
                name: { valet: 'Valet', wash: 'Car Wash', ev: 'EV Prep' }[id],
                price: servicesMap[id]
            }));
            const totalCost = baseCost + selectedServices.reduce((sum, id) => sum + servicesMap[id], 0);

            const newBooking = {
                id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
                date: new Date(),
                time: arrivalTime,
                duration: displayDuration,
                location: selectedFacility?.name || 'Main Facility',
                vehicle: primaryVehicle ? `${primaryVehicle.year} ${primaryVehicle.model}` : vehicleType,
                plate: primaryVehicle?.plate || 'MH-04-XX-0000',
                slotType: selectedSlot.type,
                status: 'Confirmed',
                services: servicesList,
                totalCost: totalCost
            };

            addBooking(newBooking);
            if (selectedFacility?.id && selectedSlot?.id) {
                bookSlot(selectedFacility.id, selectedSlot.id);
            }
            setBookingState('success');
        }, 2000);
    };

    const closeBookingOverlay = () => {
        setBookingState('idle');
        setSelectedSlot(null);
    };

    const facilityBookedSlots = bookedSlots[selectedFacility?.id] || [];
    const floorData = useMemo(() => {
        return generateFloorData(FLOORS, selectedFacility?.id, facilityBookedSlots);
    }, [selectedFacility, facilityBookedSlots]);

    const getStatusStyle = (slot, isRecommended = false) => {
        let opacity = 1;
        if (vehicleType === 'Bike' && slot.type !== 'Bike') opacity = 0.2;
        else if (vehicleType === 'Car' && slot.type === 'Bike') opacity = 0.2;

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
            return { border: '#e53935', bg: 'rgba(229, 57, 53, 0.15)', icon: slot.type === 'Bike' ? '🛵' : '🚗', light: '#ff1744', opacity, statusColor: '#e53935' };
        }
        if (slot.status === 'maintenance') {
            return { border: '#8e24aa', bg: '#ab47bc33', icon: '🚧', light: '#ab47bc', opacity, statusColor: '#8e24aa' };
        }
        if (slot.status === 'reserved') {
            return { border: '#fb8c00', bg: '#ffa72633', icon: '👑', light: '#ffa726', opacity, statusColor: '#fb8c00' };
        }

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

    // --- SUB-COMPONENTS ---
    const Slot = ({ slot, rotation = 0, flipIcon = false }) => {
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
                onClick={(e) => {
                    if (isClickable) {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const containerRect = e.currentTarget.closest('.map-scrollbar').getBoundingClientRect();
                        const yCoord = (rect.top - containerRect.top);

                        setSlotPopup({
                            slot,
                            x: (rect.left - containerRect.left + (rect.width / 2)) / zoom,
                            y: yCoord / zoom,
                            shouldFlip: (yCoord < 180) // Flip if too close to the top
                        });
                    }
                }}
                style={{
                    width: dim.w, height: dim.h,
                    border: `2px solid ${style.border}`, borderTop: 'none', borderRadius: '0 0 6px 6px',
                    background: style.bg, margin: '0 3px', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', cursor: isClickable ? 'pointer' : 'default',
                    position: 'relative', transform: `rotate(${rotation}deg)`, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    opacity: style.opacity, pointerEvents: style.opacity < 0.2 ? 'none' : 'auto',
                    boxShadow: style.isRecommended ? `0 0 15px ${style.border}` : 'none',
                    zIndex: isRecommended ? 10 : 1,
                    flexShrink: 0
                }}
                onMouseEnter={(e) => { if (isClickable) e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1.1)`; }}
                onMouseLeave={(e) => { if (isClickable) e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1)`; }}
            >
                <div style={{ position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%)', width: '30%', height: '3px', background: style.light, borderRadius: '2px', boxShadow: `0 0 10px ${style.light}` }} />
                <span style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', position: 'absolute', top: '4px', fontWeight: 'bold' }}>
                    {slot.id.split('-').pop()}
                </span>
                {style.icon && (
                    <span style={{
                        fontSize: slot.sizeClass === 'SUV' ? '1.8rem' : '1.4rem',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
                        transform: `rotate(${-rotation}deg) ${flipIcon ? 'scaleX(-1)' : ''}`
                    }}>
                        {style.icon}
                    </span>
                )}
                {style.isRecommended && <div style={{ position: 'absolute', bottom: '2px', fontSize: '0.45rem', color: style.border, fontWeight: '900', letterSpacing: '0.5px' }}>RECOMMENDED</div>}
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
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '0px', borderTop: '2px dashed rgba(255, 255, 255, 0.1)', transform: 'translateY(-50%)' }}></div>

            {/* LEFT FLARE */}
            <div style={{ position: 'absolute', top: '-22px', left: '-22px', width: '22px', height: '22px', borderBottom: '2px dashed #444', borderRight: '2px dashed #444', borderBottomRightRadius: '20px' }}></div>
            <div style={{ position: 'absolute', bottom: '-22px', left: '-22px', width: '22px', height: '22px', borderTop: '2px dashed #444', borderRight: '2px dashed #444', borderTopRightRadius: '20px' }}></div>

            {/* RIGHT FLARE */}
            <div style={{ position: 'absolute', top: '-22px', right: '-22px', width: '22px', height: '22px', borderBottom: '2px dashed #444', borderLeft: '2px dashed #444', borderBottomLeftRadius: '20px' }}></div>
            <div style={{ position: 'absolute', bottom: '-22px', right: '-22px', width: '22px', height: '22px', borderTop: '2px dashed #444', borderLeft: '2px dashed #444', borderBottomLeftRadius: '20px' }}></div>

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
                    boxShadow: '0 0 10px rgba(76, 175, 80, 0.5)',
                    zIndex: 10
                }}>
                    ENTRY ➔
                </div>
            )}
            <span style={{ color: '#444', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '4px', zIndex: 1, background: 'var(--bg-color)', padding: '0 10px' }}>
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
                    boxShadow: '0 0 10px rgba(255, 68, 68, 0.5)',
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

    const BuildingCore = ({ name }) => (
        <div style={{
            width: '100%',
            background: 'var(--bg-secondary)',
            border: '3px solid #333',
            borderLeft: '6px solid #4caf50',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '15px',
            position: 'relative',
            boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8), 0 15px 30px rgba(0,0,0,0.4)',
            margin: '15px 0',
            zIndex: 10
        }}>
            <div style={{ position: 'absolute', top: '-8px', left: '-8px', right: '-8px', bottom: '-8px', border: '2px dashed #4caf50', background: 'rgba(76, 175, 80, 0.04)', borderRadius: '14px', zIndex: -1 }}></div>
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', width: '100%', justifyContent: 'space-between', maxWidth: '550px' }}>
                <div style={{ width: '60px', height: '60px', background: '#111', border: '2px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#34d399', borderRadius: '6px' }}>
                    <span style={{ fontSize: '1.4rem' }}>🪜</span>
                    <span style={{ fontSize: '0.5rem', fontWeight: 'bold' }}>EXIT A</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, background: '#0a0a0a', padding: '10px', borderRadius: '8px', border: '1px solid #333' }}>
                    <div style={{ fontSize: '0.75rem', color: '#aaa', letterSpacing: '3px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>{name}</div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {[1, 2, 3, 4].map(num => (
                            <div key={num} style={{ position: 'relative', width: '30px', height: '40px', background: '#111', border: '2px solid #555', borderBottom: '4px solid #60a5fa', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px 4px 0 0' }}>
                                <span style={{ fontSize: '0.9rem' }}>🛗</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ width: '60px', height: '60px', background: '#111', border: '2px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#34d399', borderRadius: '6px' }}>
                    <span style={{ fontSize: '1.4rem' }}>🪜</span>
                    <span style={{ fontSize: '0.5rem', fontWeight: 'bold' }}>EXIT B</span>
                </div>
            </div>
        </div>
    );

    const ZoomControls = () => (
        <div style={{ position: 'absolute', bottom: '30px', right: '30px', display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 100 }}>
            <div className="glass-card" style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(0,0,0,0.6)', borderRadius: '12px' }}>
                <button onClick={() => setZoom(prev => Math.min(prev + 0.1, 2.0))} style={{ width: '35px', height: '35px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid #444', cursor: 'pointer' }}>+</button>
                <div style={{ textAlign: 'center', fontSize: '0.65rem', color: '#888' }}>{Math.round(zoom * 100)}%</div>
                <button onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))} style={{ width: '35px', height: '35px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid #444', cursor: 'pointer' }}>-</button>
            </div>
            <button onClick={() => setZoom(1.0)} style={{ width: '45px', height: '45px', borderRadius: '10px', background: 'rgba(255, 215, 0, 0.2)', border: '1px solid #FFD700', color: '#FFD700', cursor: 'pointer' }}>1:1</button>
        </div>
    );

    if (vehiclesLoading || bookingsLoading) {
        return (
            <div style={{ height: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                <Loader2 size={44} className="animate-spin" color="#3b82f6" />
                <p>INITIALIZING PRECISION MAP...</p>
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: '80px', position: 'relative', minHeight: '80vh' }}>
            {/* NO FACILITY MODAL */}
            {!selectedFacility && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)' }}>
                    <div className="glass-card animate-slide-up" style={{ padding: '2rem', maxWidth: '450px', width: '90%', textAlign: 'center', borderRadius: '20px', border: '0.5px solid rgba(255, 215, 0, 0.3)', background: '#0a0a0a' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255, 215, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #FFD700', margin: '0 auto 20px' }}>
                            <MapPin size={40} color="#FFD700" />
                        </div>
                        <h2 style={{ color: '#fff' }}>Location Required</h2>
                        <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '20px' }}>Please select a facility to view live sensor map availability.</p>
                        <div style={{ position: 'relative' }}>
                            <button onClick={() => setShowFacilityMenu(!showFacilityMenu)} style={{ width: '100%', padding: '16px', borderRadius: '12px', background: 'rgba(255, 215, 0, 0.15)', border: '1px solid #FFD700', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Select a Facility...</span>
                                <ChevronDown size={20} color="#FFD700" />
                            </button>
                            {showFacilityMenu && (
                                <div style={{ position: 'absolute', top: '100%', left: 0, width: '100%', marginTop: '8px', background: '#121212', borderRadius: '12px', border: '1px solid #333', zIndex: 250, overflow: 'hidden' }}>
                                    {mockFacilities.map(fac => (
                                        <div key={fac.id} onClick={() => { setSelectedFacility(fac); setShowFacilityMenu(false); }} style={{ padding: '16px', borderBottom: '1px solid #222', cursor: 'pointer', textAlign: 'left', color: '#fff' }}>
                                            <div style={{ fontWeight: 'bold' }}>{fac.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#888' }}>{fac.distance}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MAIN CONTENT WRAPPER */}
            <div style={{
                transition: 'all 0.4s ease',
                filter: !selectedFacility ? 'blur(10px) grayscale(50%)' : 'none',
                opacity: !selectedFacility ? 0.3 : 1,
                pointerEvents: !selectedFacility ? 'none' : 'auto'
            }}>
                {/* 1. Filter Bar */}
                <header className="glass-card" style={{ padding: '1rem', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                            <button onClick={() => { setVehicleType('Car'); scrollToRef(carZoneRef); }} style={{ padding: '8px 16px', background: vehicleType === 'Car' ? 'rgba(255, 215, 0, 0.2)' : 'transparent', color: vehicleType === 'Car' ? '#fff' : '#888', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Car</button>
                            <button onClick={() => { setVehicleType('Bike'); scrollToRef(bikeZoneRef); }} style={{ padding: '8px 16px', background: vehicleType === 'Bike' ? 'rgba(59, 130, 246, 0.2)' : 'transparent', color: vehicleType === 'Bike' ? '#fff' : '#888', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Bike</button>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {['All', 'EV', 'Disabled', 'Premium'].map(type => (
                                <button key={type} onClick={() => setFilter(type)} style={{ padding: '6px 14px', borderRadius: '20px', border: filter === type ? '1px solid #FFD700' : '1px solid #444', background: filter === type ? 'rgba(255,215,0,0.1)' : 'transparent', color: filter === type ? '#FFD700' : '#888', fontSize: '0.8rem', cursor: 'pointer' }}>{type}</button>
                            ))}
                        </div>
                    </div>
                </header>

                {/* 2. Map Container */}
                <div className="glass-card" style={{
                    position: 'relative',
                    background: 'var(--bg-color)',
                    border: '4px solid #333',
                    padding: '1rem',
                    overflow: 'hidden',
                    height: '75vh'
                }}>
                    <ZoomControls />
                    <div className="map-scrollbar" style={{
                        width: '100%',
                        height: '100%',
                        overflow: 'auto',
                        padding: '40px',
                        background: 'rgba(0,0,0,0.2)'
                    }}>
                        {/* SCROLLABLE WRAPPER THAT RESPECTS SCALE */}
                        <div style={{
                            width: 'fit-content',
                            height: 'fit-content',
                            transform: `scale(${zoom})`,
                            transformOrigin: 'top left',
                            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            display: 'flex',
                            gap: '80px',
                            paddingRight: '100px', // Extra buffer for the right side
                            paddingBottom: '100px'
                        }}>

                            {/* LEFT COLUMN: EV & EV BIKES (LEFT) */}
                            <div ref={evZoneRef} style={{ display: 'flex', flexDirection: 'column', gap: '60px', flexShrink: 0, minWidth: 'min-content' }}>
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
                                    height: 'fit-content'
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
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {/* LEFT VERTICAL ROAD */}
                                <VerticalRoad />

                                {/* MIDDLE: STACK OF BLOCKS & LANES */}
                                <div ref={carZoneRef} style={{ display: 'flex', flexDirection: 'column', gap: '60px', minWidth: '850px', flexShrink: 0 }}>

                                    {/* BLOCK A */}
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK A</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}>
                                            {floorData[activeFloor].zoneA.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                        </div>
                                    </div>

                                    <Driveway label="MAIN LANE 1" direction="➔" isEntry={true} />

                                    {/* BLOCK B */}
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK B</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}>
                                            {floorData[activeFloor].zoneB.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                        </div>
                                    </div>

                                    <BuildingCore name="TOWER A - NORTH LIFT LOBBY" />

                                    {/* BLOCK C */}
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK C</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}>
                                            {floorData[activeFloor].zoneC.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                        </div>
                                    </div>

                                    <Driveway label="MAIN LANE 2" direction="🠔" isExit={true} />

                                    {/* BLOCK D */}
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK D</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}>
                                            {floorData[activeFloor].zoneD.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                        </div>
                                    </div>

                                    <BuildingCore name="TOWER B - CENTRAL LIFT LOBBY" />

                                    {/* BLOCK E */}
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK E</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}>
                                            {floorData[activeFloor].zoneE.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)}
                                        </div>
                                    </div>

                                    <Driveway label="MAIN LANE 3" direction="➔" />

                                    {/* BLOCK F */}
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK F</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}>
                                            {floorData[activeFloor].zoneF.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                        </div>
                                    </div>


                                    {/* --- MAIN BIKE SECTION --- */}
                                    <div ref={bikeZoneRef} style={{ marginTop: '40px', paddingTop: '40px', borderTop: '2px dashed #333' }}>
                                        <h2 style={{ color: '#ff9800', textAlign: 'center', marginBottom: '30px', letterSpacing: '2px', fontWeight: '900' }}>
                                            🏍️ TWO WHEELER PARKING ZONE
                                        </h2>

                                        <Driveway label="BIKE LANE 1" direction="➔" />

                                        {/* BIKE BLOCKS */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: 'rgba(255, 152, 0, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #ff9800' }}>
                                                <div style={{ color: '#ff9800', marginBottom: '10px', fontWeight: 'bold' }}>BIKE BLOCK A</div>
                                                <div style={{ display: 'flex', gap: '4px' }}>
                                                    {floorData[activeFloor].bikeBlockA.map(slot => <Slot key={slot.id} slot={slot} />)}
                                                </div>
                                            </div>
                                            <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: 'rgba(255, 152, 0, 0.05)', padding: '15px', borderRadius: '12px', border: '1px solid #ff9800' }}>
                                                <div style={{ color: '#ff9800', marginBottom: '10px', fontWeight: 'bold' }}>BIKE BLOCK B</div>
                                                <div style={{ display: 'flex', gap: '4px' }}>
                                                    {floorData[activeFloor].bikeBlockB.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)}
                                                </div>
                                            </div>
                                        </div>

                                        <Driveway label="BIKE LANE 2" direction="🠔" />
                                    </div>
                                </div>

                                {/* RIGHT VERTICAL ROAD */}
                                <VerticalRoad />
                            </div>


                            {/* RIGHT: WASH & VIP & EV BIKES (RIGHT) */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', minWidth: '220px', flexShrink: 0 }}>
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
                                    padding: '20px'
                                }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🚿</div>
                                    <h3 style={{ color: '#448aff', fontWeight: 'bold' }}>WASH BAY</h3>
                                </div>

                                <div ref={premiumZoneRef} style={{
                                    border: '1px solid #fb8c00',
                                    borderRadius: '12px',
                                    padding: '15px',
                                    background: 'rgba(251, 140, 0, 0.05)'
                                }}>
                                    <div style={{ color: '#fb8c00', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>VIP Zone</div>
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

                    {/* SLOT POPUP OVERLAY */}
                    {slotPopup && (
                        <div style={{
                            position: 'absolute',
                            left: slotPopup.x * zoom,
                            top: slotPopup.y * zoom,
                            transform: slotPopup.shouldFlip ? 'translate(-50%, 20%)' : 'translate(-50%, -110%)',
                            zIndex: 1000,
                            background: 'rgba(0,0,0,0.95)',
                            border: '1px solid #FFD700',
                            padding: '12px',
                            borderRadius: '12px',
                            width: '200px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(10px)',
                            transition: 'transform 0.2s ease'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>Slot {slotPopup.slot.id.split('-').pop()}</div>
                                <button onClick={() => setSlotPopup(null)} style={{ background: 'transparent', color: '#888', border: 'none', cursor: 'pointer' }}>✕</button>
                            </div>
                            <div style={{ color: '#666', fontSize: '0.75rem', marginBottom: '10px' }}>
                                {slotPopup.slot.type} • {slotPopup.slot.sizeClass}
                            </div>
                            <button
                                onClick={() => { setSelectedSlot(slotPopup.slot); setSlotPopup(null); }}
                                style={{ width: '100%', background: '#FFD700', color: '#000', border: 'none', padding: '10px', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer', transition: '0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'}
                                onMouseLeave={e => e.currentTarget.style.filter = 'none'}
                            >
                                Book This Slot
                            </button>
                            {/* Pointer Arrow */}
                            <div style={{
                                position: 'absolute',
                                [slotPopup.shouldFlip ? 'top' : 'bottom']: '-8px',
                                left: '50%',
                                transform: `translateX(-50%) ${slotPopup.shouldFlip ? 'rotate(180deg)' : ''}`,
                                borderTop: '8px solid #FFD700',
                                borderLeft: '8px solid transparent',
                                borderRight: '8px solid transparent'
                            }}></div>
                        </div>
                    )}
                </div>
            </div>

            {/* OVERLAYS (Outside blur wrapper) */}
            {selectedSlot && (
                    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0a0a0a', borderTop: '2px solid #00E676', padding: '20px', zIndex: 300, boxShadow: '0 -10px 40px rgba(0,0,0,0.8)' }}>
                        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ color: '#fff', margin: 0 }}>Slot {selectedSlot.id.split('-').pop()}</h3>
                                <p style={{ color: '#888', margin: 0 }}>{selectedSlot.type} Zone • Floor {activeFloor}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                    <input type="time" value={arrivalTime} onChange={e => setArrivalTime(e.target.value)} style={{ background: '#1a1a1a', color: '#fff', border: '1px solid #333', padding: '10px', borderRadius: '8px' }} />

                                    {/* SERVICES TOGGLE */}
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {[
                                            { id: 'valet', icon: '👤', price: 99, label: 'Valet' },
                                            { id: 'wash', icon: '🧹', price: 149, label: 'Wash' },
                                            { id: 'ev', icon: '⚡', price: 80, label: 'EV' }
                                        ].map(svc => (
                                            <button
                                                key={svc.id}
                                                onClick={() => {
                                                    setSelectedServices(prev =>
                                                        prev.includes(svc.id) ? prev.filter(x => x !== svc.id) : [...prev, svc.id]
                                                    );
                                                }}
                                                style={{
                                                    padding: '8px 12px',
                                                    background: selectedServices.includes(svc.id) ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.05)',
                                                    border: `1px solid ${selectedServices.includes(svc.id) ? '#00E676' : '#333'}`,
                                                    borderRadius: '8px',
                                                    color: selectedServices.includes(svc.id) ? '#00E676' : '#888',
                                                    fontSize: '0.75rem',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '5px',
                                                    transition: '0.2s'
                                                }}
                                            >
                                                <span>{svc.icon}</span> {svc.label} (+₹{svc.price})
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => handleConfirmBooking('UPI')}
                                        style={{
                                            background: '#00E676',
                                            color: '#000',
                                            fontWeight: 'bold',
                                            border: 'none',
                                            padding: '12px 24px',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            boxShadow: '0 4px 15px rgba(0, 230, 118, 0.3)'
                                        }}
                                    >
                                        Confirm (₹{getDurationAndCost().cost + selectedServices.reduce((sum, id) => sum + ({ valet: 99, wash: 149, ev: 80 }[id]), 0)})
                                    </button>
                                </div>
                                <button onClick={() => setSelectedSlot(null)} style={{ background: '#333', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}

                {bookingState === 'success' && (
                    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                        <div className="glass-card" style={{ padding: '3rem', maxWidth: '400px', background: '#0a0a0a', border: '1px solid #00E676' }}>
                            <CheckCircle size={60} color="#00E676" style={{ marginBottom: '20px' }} />
                            <h2 style={{ color: '#fff' }}>Booking Success!</h2>
                            <p style={{ color: '#888' }}>Your slot is ready. Arrive by {arrivalTime}.</p>
                            <button onClick={closeBookingOverlay} style={{ width: '100%', padding: '15px', background: '#00E676', border: 'none', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer' }}>View Ticket</button>
                        </div>
                    </div>
                )}
            </div>
            );
};

            export default FindParking;