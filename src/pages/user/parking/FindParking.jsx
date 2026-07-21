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
    Loader2,
    Footprints,
    Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FLOORS } from '../../../config/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { generateFloorData } from '../../../utils/mockData';
import { useBookings } from '../../../context/USER/BookingsContext';
import { useFacility } from '../../../context/FacilityContext';
import { useVehicles } from '../../../context/USER/VehiclesContext';
import { useUser } from '../../../context/USER/UserContext';

const FindParking = () => {
    const navigate = useNavigate();
    const { selectedFacility, setSelectedFacility, mockFacilities, bookedSlots, bookSlot } = useFacility();
    const { addBooking, isLoading: bookingsLoading } = useBookings();
    const { vehicles, primaryVehicle, isLoading: vehiclesLoading } = useVehicles();
    const { wallet, subscription, deductMoney } = useUser();

    // Helper for current time
    const getNextSlotTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() + 15); // Default to 15 mins from now
        return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    };

    // UI State
    const [showFacilityMenu, setShowFacilityMenu] = useState(false);
    const [activeFloor, setActiveFloor] = useState(FLOORS[0].id);
    const [vehicleType, setVehicleType] = useState('Car');
    const [filter, setFilter] = useState('All');
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [bookingState, setBookingState] = useState('idle');
    const [arrivalTime, setArrivalTime] = useState(getNextSlotTime());
    const [bookingDuration, setBookingDuration] = useState(2);
    const [leavingTime, setLeavingTime] = useState('');
    const [slotPopup, setSlotPopup] = useState(null);
    const [selectedServices, setSelectedServices] = useState([]);
    const [bookingDate, setBookingDate] = useState('Today');
    const [paymentMethod, setPaymentMethod] = useState('FASTag');
    const [zoom, setZoom] = useState(1.0);
    const [timeError, setTimeError] = useState('');

    // Refs for Auto-scrolling
    const carZoneRef = useRef(null);
    const bikeZoneRef = useRef(null);
    const evZoneRef = useRef(null);
    const premiumZoneRef = useRef(null);
    const disabledZoneRef = useRef(null);

    // Sync leavingTime and validate arrivalTime
    useEffect(() => {
        if (arrivalTime) {
            // Validation for "Today"
            if (bookingDate === 'Today') {
                const [h, m] = arrivalTime.split(':').map(Number);
                const now = new Date();
                const selectedTime = h * 60 + m;
                const currentTime = now.getHours() * 60 + now.getMinutes();

                if (selectedTime < currentTime) {
                    setTimeError('Please select a future time');
                } else {
                    setTimeError('');
                }
            } else {
                setTimeError('');
            }

            const [h, m] = arrivalTime.split(':').map(Number);
            const totalMins = h * 60 + m + (bookingDuration * 60);
            const endH = Math.floor(totalMins / 60) % 24;
            const endM = totalMins % 60;
            const ampm = endH >= 12 ? 'PM' : 'AM';
            const displayH = endH % 12 || 12;
            setLeavingTime(`${String(displayH).padStart(2, '0')}:${String(endM).padStart(2, '0')} ${ampm}`);
        }
    }, [arrivalTime, bookingDuration, bookingDate]);

    const getDurationAndCost = () => {
        if (!arrivalTime || !leavingTime) return { hours: 0, cost: 0, displayDuration: '0h 0m', totalMins: 0 };
        const [arrH, arrM] = arrivalTime.split(':').map(Number);
        const [levH, levM] = [parseInt(leavingTime.split(':')[0]), parseInt(leavingTime.split(':')[1].split(' ')[0])];

        let durationMins = bookingDuration * 60;
        const hours = durationMins / 60;
        const rate = vehicleType === 'Bike' ? 20 : 50; 
        const cost = hours * rate;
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
                (filter === 'Disabled' && slot.isDisabled) ||
                (filter === 'Near Exit' && slot.isNearExit);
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
        const isSelected = selectedSlot && selectedSlot.id === slot.id;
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
                            shouldFlip: (yCoord < 180) 
                        });
                    }
                }}
                className={isSelected ? 'selected-slot-pulse' : ''}
                style={{
                    width: dim.w, height: dim.h,
                    border: isSelected ? '3px solid #00E676' : `2px solid ${style.border}`,
                    borderTop: 'none', borderRadius: '0 0 6px 6px',
                    background: isSelected ? 'rgba(0, 230, 118, 0.2)' : style.bg,
                    margin: '0 3px', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', cursor: isClickable ? 'pointer' : 'default',
                    position: 'relative', transform: `rotate(${rotation}deg)`, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    opacity: style.opacity, pointerEvents: style.opacity < 0.2 ? 'none' : 'auto',
                    boxShadow: isSelected ? '0 0 25px #00E676' : (style.isRecommended ? `0 0 15px ${style.border}` : 'none'),
                    zIndex: (isSelected || isRecommended) ? 100 : 1,
                    flexShrink: 0
                }}
                onMouseEnter={(e) => { if (isClickable) e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1.1)`; }}
                onMouseLeave={(e) => { if (isClickable) e.currentTarget.style.transform = `rotate(${rotation}deg) scale(1)`; }}
            >
                {isSelected && (
                    <div style={{ position: 'absolute', top: '-25px', background: '#00E676', color: '#000', padding: '2px 8px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 'bold', whiteSpace: 'nowrap', zIndex: 101 }}>
                        SELECTED
                    </div>
                )}
                <div style={{ position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%)', width: '30%', height: '3px', background: isSelected ? '#00E676' : style.light, borderRadius: '2px', boxShadow: `0 0 10px ${isSelected ? '#00E676' : style.light}` }} />
                <span style={{ fontSize: '0.55rem', color: isSelected ? '#fff' : 'var(--text-secondary)', position: 'absolute', top: '4px', fontWeight: 'bold' }}>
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
                {style.isRecommended && !isSelected && <div style={{ position: 'absolute', bottom: '2px', fontSize: '0.45rem', color: style.border, fontWeight: '900', letterSpacing: '0.5px' }}>RECOMMENDED</div>}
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
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '0px', borderTop: '2px dashed rgba(255, 255, 255, 0.1)', transform: 'translateY(-50%)' }}></div>
            <div style={{ position: 'absolute', top: '-22px', left: '-22px', width: '22px', height: '22px', borderBottom: '2px dashed #444', borderRight: '2px dashed #444', borderBottomRightRadius: '20px' }}></div>
            <div style={{ position: 'absolute', bottom: '-22px', left: '-22px', width: '22px', height: '22px', borderTop: '2px dashed #444', borderRight: '2px dashed #444', borderTopRightRadius: '20px' }}></div>
            <div style={{ position: 'absolute', top: '-22px', right: '-22px', width: '22px', height: '22px', borderBottom: '2px dashed #444', borderLeft: '2px dashed #444', borderBottomLeftRadius: '20px' }}></div>
            <div style={{ position: 'absolute', bottom: '-22px', right: '-22px', width: '22px', height: '22px', borderTop: '2px dashed #444', borderLeft: '2px dashed #444', borderTopLeftRadius: '20px' }}></div>

            {isEntry && (
                <div style={{ position: 'absolute', left: '-20px', background: '#4caf50', color: '#fff', padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 0 10px rgba(76, 175, 80, 0.5)', zIndex: 10 }}>ENTRY ➔</div>
            )}
            {isExit && (
                <div style={{ position: 'absolute', right: '-20px', background: '#ff4444', color: '#fff', padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 0 10px rgba(255, 68, 68, 0.5)', zIndex: 10 }}>EXIT</div>
            )}
            <span style={{ color: '#444', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '4px', zIndex: 1, background: 'var(--bg-color)', padding: '0 10px' }}>
                {direction} {label} {direction}
            </span>
        </div>
    );

    const VerticalRoad = () => (
        <div style={{ width: '60px', background: 'rgba(0,0,0,0.2)', borderLeft: '2px dashed #444', borderRight: '2px dashed #444', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'auto', alignSelf: 'stretch', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(90deg)', color: '#333', fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '10px', whiteSpace: 'nowrap' }}>➔ ➔ ➔</div>
        </div>
    );

    const BuildingCore = ({ name }) => (
        <div style={{ width: '100%', background: 'var(--bg-secondary)', border: '3px solid #333', borderLeft: '6px solid #4caf50', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '15px', position: 'relative', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8), 0 15px 30px rgba(0,0,0,0.4)', margin: '15px 0', zIndex: 10 }}>
            <div style={{ position: 'absolute', top: '-8px', left: '-8px', right: '-8px', bottom: '-8px', border: '2px dashed #4caf50', background: 'rgba(76, 175, 80, 0.04)', borderRadius: '14px', zIndex: -1 }}></div>
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', width: '100%', justifyContent: 'space-between', maxWidth: '550px' }}>
                <div style={{ width: '60px', height: '60px', background: '#111', border: '2px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#34d399', borderRadius: '6px' }}>
                    <span style={{ fontSize: '1.4rem' }}>🪜</span> <span style={{ fontSize: '0.5rem', fontWeight: 'bold' }}>EXIT A</span>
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
                    <span style={{ fontSize: '1.4rem' }}>🪜</span> <span style={{ fontSize: '0.5rem', fontWeight: 'bold' }}>EXIT B</span>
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

            <div style={{ transition: 'all 0.4s ease', filter: !selectedFacility ? 'blur(10px) grayscale(50%)' : 'none', opacity: !selectedFacility ? 0.3 : 1, pointerEvents: !selectedFacility ? 'none' : 'auto' }}>
                <header className="glass-card" style={{ padding: '1rem', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                            <button onClick={() => { setVehicleType('Car'); scrollToRef(carZoneRef); }} style={{ padding: '8px 16px', background: vehicleType === 'Car' ? 'rgba(255, 215, 0, 0.2)' : 'transparent', color: vehicleType === 'Car' ? '#fff' : '#888', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Car</button>
                            <button onClick={() => { setVehicleType('Bike'); scrollToRef(bikeZoneRef); }} style={{ padding: '8px 16px', background: vehicleType === 'Bike' ? 'rgba(59, 130, 246, 0.2)' : 'transparent', color: vehicleType === 'Bike' ? '#fff' : '#888', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Bike</button>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {['All', 'EV', 'Disabled', 'Premium', 'Near Exit'].map(type => (
                                <button key={type} onClick={() => setFilter(type)} style={{ padding: '6px 14px', borderRadius: '20px', border: filter === type ? '1px solid #FFD700' : '1px solid #444', background: filter === type ? 'rgba(255,215,0,0.1)' : 'transparent', color: filter === type ? '#FFD700' : '#888', fontSize: '0.8rem', cursor: 'pointer' }}>{type}</button>
                            ))}
                        </div>
                    </div>
                </header>

                <div className="glass-card" style={{ position: 'relative', background: 'var(--bg-color)', border: '4px solid #333', padding: '1rem', overflow: 'hidden', height: '75vh' }}>
                    <ZoomControls />
                    <div className="glass-card" style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 100, padding: '16px', background: 'rgba(10,10,10,0.9)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '10px', backdropFilter: 'blur(20px)', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                        {[ { color: '#4caf50', label: 'Available' }, { color: '#e53935', label: 'Occupied' }, { color: '#8e24aa', label: 'Blocked' }, { color: '#fb8c00', label: 'Premium' }, { color: '#2196f3', label: 'Disabled' } ].map(item => (
                            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '20%', border: `1.5px solid ${item.color}`, background: `${item.color}33` }} /> <span style={{ fontSize: '0.65rem', color: '#aaa', fontWeight: '500' }}>{item.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="map-scrollbar" style={{ width: '100%', height: '100%', overflow: 'auto', padding: '40px', background: 'rgba(0,0,0,0.2)' }}>
                        <div style={{ width: 'fit-content', height: 'fit-content', transform: `scale(${zoom})`, transformOrigin: 'top left', transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)', display: 'flex', gap: '80px', paddingRight: '100px', paddingBottom: '100px' }}>
                            {/* Zones Content */}
                            <div ref={evZoneRef} style={{ display: 'flex', flexDirection: 'column', gap: '60px', flexShrink: 0, minWidth: 'min-content' }}>
                                <div style={{ border: '2px solid #00aaaa', borderRadius: '12px', background: 'rgba(0, 255, 255, 0.02)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '220px' }}>
                                    <div style={{ color: '#00aaaa', fontWeight: 'bold', marginBottom: '4px', fontSize: '1.2rem', textAlign: 'center' }}>⚡<br />EV ZONE</div>
                                    <div style={{ color: 'rgba(0, 170, 170, 0.5)', fontSize: '0.65rem', marginBottom: '20px', fontWeight: 'bold' }}>CHARGING AVAILABLE</div>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}> {floorData[activeFloor].evZone.slice(0, 10).map(slot => <Slot key={slot.id} slot={slot} rotation={90} flipIcon={true} />)} </div>
                                        <div style={{ width: '2px', background: 'dashed #00aaaa', opacity: 0.3 }}></div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}> {floorData[activeFloor].evZone.slice(10, 20).map(slot => <Slot key={slot.id} slot={slot} rotation={-90} />)} </div>
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <VerticalRoad />
                                <div ref={carZoneRef} style={{ display: 'flex', flexDirection: 'column', gap: '60px', minWidth: '850px', flexShrink: 0 }}>
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK A</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}> {floorData[activeFloor].zoneA.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)} </div>
                                    </div>
                                    <Driveway label="MAIN LANE 1" direction="➔" isEntry={true} />
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK B</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}> {floorData[activeFloor].zoneB.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)} </div>
                                    </div>
                                    <BuildingCore name="TOWER A - NORTH LIFT LOBBY" />
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK C</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}> {floorData[activeFloor].zoneC.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)} </div>
                                    </div>
                                    <Driveway label="MAIN LANE 2" direction="🠔" isExit={true} />
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK D</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}> {floorData[activeFloor].zoneD.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)} </div>
                                    </div>
                                    <BuildingCore name="TOWER B - CENTRAL LIFT LOBBY" />
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK E</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}> {floorData[activeFloor].zoneE.map(slot => <Slot key={slot.id} slot={slot} rotation={0} />)} </div>
                                    </div>
                                    <Driveway label="MAIN LANE 3" direction="➔" />
                                    <div style={{ alignSelf: 'flex-start', width: 'fit-content', background: '#222', padding: '15px', borderRadius: '12px', border: '1px solid #444' }}>
                                        <div style={{ color: '#888', marginBottom: '10px', fontWeight: 'bold', paddingLeft: '10px' }}>BLOCK F</div>
                                        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '4px' }}> {floorData[activeFloor].zoneF.map(slot => <Slot key={slot.id} slot={slot} rotation={180} />)} </div>
                                    </div>
                                </div>
                                <VerticalRoad />
                            </div>
                        </div>
                    </div>

                    {slotPopup && (
                        <div style={{ position: 'absolute', left: slotPopup.x * zoom, top: slotPopup.y * zoom, transform: slotPopup.shouldFlip ? 'translate(-50%, 20%)' : 'translate(-50%, -110%)', zIndex: 1000, background: 'rgba(0,0,0,0.95)', border: '1px solid #FFD700', padding: '12px', borderRadius: '12px', width: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', transition: 'transform 0.2s ease' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1rem' }}>Slot {slotPopup.slot.id.split('-').pop()}</div>
                                <button onClick={() => setSlotPopup(null)} style={{ background: 'transparent', color: '#888', border: 'none', cursor: 'pointer' }}>✕</button>
                            </div>
                            <div style={{ color: '#666', fontSize: '0.75rem', marginBottom: '10px' }}>{slotPopup.slot.type} • {slotPopup.slot.sizeClass}</div>
                            <button onClick={() => { setSelectedSlot(slotPopup.slot); setSlotPopup(null); }} style={{ width: '100%', background: '#FFD700', color: '#000', border: 'none', padding: '10px', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer' }}>Book This Slot</button>
                            <div style={{ position: 'absolute', [slotPopup.shouldFlip ? 'top' : 'bottom']: '-8px', left: '50%', transform: `translateX(-50%) ${slotPopup.shouldFlip ? 'rotate(180deg)' : ''}`, borderTop: '8px solid #FFD700', borderLeft: '8px solid transparent', borderRight: '8px solid transparent' }}></div>
                        </div>
                    )}
                </div>
            </div>

            {selectedSlot && (
                <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0a0a0a', borderTop: '1px solid rgba(0, 230, 118, 0.3)', padding: '25px', zIndex: 2000, boxShadow: '0 -20px 50px rgba(0,0,0,0.95)', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', maxHeight: '85vh', overflowY: 'auto', animation: 'sheetSlideUp 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)', backdropFilter: 'blur(30px)' }}>
                    <style>{` @keyframes sheetSlideUp { from { transform: translateY(100%); } to { transform: translateY(0); } } @keyframes pulseGlow { 0% { box-shadow: 0 0 5px #00E676; } 50% { box-shadow: 0 0 25px #00E676; } 100% { box-shadow: 0 0 5px #00E676; } } .selected-slot-pulse { animation: pulseGlow 2s infinite ease-in-out; } .pill-btn { transition: all 0.2s ease; } .pill-btn:hover { transform: translateY(-2px); } `}</style>
                    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                        <div style={{ width: '40px', height: '4px', background: '#333', borderRadius: '2px', margin: '0 auto 20px' }}></div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'start' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                    <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(0, 230, 118, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #00E676' }}> <CarFront color="#00E676" size={32} /> </div>
                                    <div>
                                        <h2 style={{ color: '#fff', margin: 0, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}> Slot {selectedSlot.id.split('-').pop()} <span style={{ fontSize: '0.8rem', color: '#00E676', background: 'rgba(0, 230, 118, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>SELECTED</span> </h2>
                                        <div style={{ display: 'flex', gap: '15px', marginTop: '5px' }}>
                                            <span style={{ color: '#888', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> Floor {activeFloor}</span>
                                            <span style={{ color: '#888', fontSize: '0.85rem', borderLeft: '1px solid #333', paddingLeft: '15px', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={16} color="#00E676" /> {selectedSlot.dimensions}</span>
                                            <span style={{ color: '#888', fontSize: '0.85rem', borderLeft: '1px solid #333', paddingLeft: '15px', display: 'flex', alignItems: 'center', gap: '6px' }}><Footprints size={20} color="#00E676" /> {selectedSlot.distanceFromExit}m from Exit</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="glass-card" style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <h3 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '15px', letterSpacing: '1px' }}>Pick Your Schedule</h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}> {['Today', 'Tomorrow', 'Apr 20'].map(date => ( <button key={date} onClick={() => setBookingDate(date)} className="pill-btn" style={{ padding: '10px 20px', borderRadius: '12px', background: bookingDate === date ? '#00E676' : 'rgba(255,255,255,0.05)', color: bookingDate === date ? '#000' : '#888', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }}>{date}</button> ))} </div>
                                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                        <div style={{ flex: 1 }}>
                                            <label style={{ color: timeError ? '#ff4444' : '#666', fontSize: '0.7rem', display: 'block', marginBottom: '5px' }}>
                                                {timeError || 'ENTRY TIME'}
                                            </label>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#111', padding: '12px', borderRadius: '12px', border: timeError ? '1px solid #ff4444' : '1px solid #222' }}>
                                                <Clock size={16} color={timeError ? '#ff4444' : '#00E676'} />
                                                <input 
                                                    type="time" 
                                                    value={arrivalTime} 
                                                    onChange={e => setArrivalTime(e.target.value)} 
                                                    style={{ background: 'transparent', border: 'none', color: '#fff', width: '100%', outline: 'none' }} 
                                                />
                                            </div>
                                        </div>
                                        <div style={{ color: '#333' }}>➜</div>
                                        <div style={{ flex: 1 }}>
                                            <label style={{ color: '#666', fontSize: '0.7rem', display: 'block', marginBottom: '5px' }}>EXIT TIME</label>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#111', padding: '12px', borderRadius: '12px', border: '1px solid #222' }}> <CheckCircle size={16} color="#888" /><span style={{ color: '#fff' }}>{leavingTime}</span> </div>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '15px' }}> <input type="range" min="0.5" max="24" step="0.5" value={bookingDuration} onChange={e => setBookingDuration(parseFloat(e.target.value))} style={{ width: '100%', accentColor: '#00E676' }} /> <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '0.7rem', marginTop: '5px' }}><span>Duration: {bookingDuration} Hours</span><span>Max 24h</span></div> </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <h3 style={{ color: '#fff', fontSize: '0.9rem', letterSpacing: '1px' }}>Add-on Services</h3>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        {[ { id: 'valet', icon: <Smartphone size={16} />, price: 99, label: 'Valet' }, { id: 'wash', icon: <Car size={16} />, price: 149, label: 'Car Wash' }, { id: 'ev', icon: <Zap size={16} />, price: 80, label: 'EV Prep' } ].map(svc => {
                                            const isActive = selectedServices.includes(svc.id);
                                            return (
                                                <button key={svc.id} onClick={() => setSelectedServices(prev => isActive ? prev.filter(x => x !== svc.id) : [...prev, svc.id])} className="pill-btn" style={{ flex: 1, padding: '12px', background: isActive ? '#00E676' : 'transparent', border: isActive ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: isActive ? '#000' : '#888', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', transition: '0.2s' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}> {svc.icon} {isActive ? <CheckCircle size={14} /> : <Plus size={14} style={{ opacity: 0.5 }} />} </div> <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>{svc.label} (₹{svc.price})</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: 'rgba(255,255,255,0.03)', padding: '25px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div>
                                    <h3 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '20px', letterSpacing: '1px' }}>Payment Summary</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa', fontSize: '0.9rem' }}><span>Base Parking ({bookingDuration}h)</span><span>{formatCurrency(getDurationAndCost().cost)}</span></div>
                                        {selectedServices.map(sid => {
                                            const svc = [{ id: 'valet', p: 99, l: 'Valet' }, { id: 'wash', p: 149, l: 'Wash' }, { id: 'ev', p: 80, l: 'EV Prep' }].find(x => x.id === sid);
                                            return (<div key={sid} style={{ display: 'flex', justifyContent: 'space-between', color: '#00E676', fontSize: '0.9rem' }}><span>{svc.l} Service</span><span>+ {formatCurrency(svc.p)}</span></div>);
                                        })}
                                        
                                        {subscription?.active && (
                                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ff4444', fontSize: '0.9rem', padding: '8px', background: 'rgba(255,68,68,0.05)', borderRadius: '8px', border: '1px dashed rgba(255,68,68,0.2)' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Crown size={14} /> ParkPass Discount ({subscription.tier})</span>
                                                <span>- {formatCurrency(subscription.tier === 'Gold' ? Math.round(getDurationAndCost().cost * 0.1) : Math.round(getDurationAndCost().cost * 0.25))}</span>
                                            </div>
                                        )}
                                        
                                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '15px 0' }}></div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff' }}>
                                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Total</span>
                                            <span style={{ fontWeight: 'bold', fontSize: '1.8rem', color: '#00E676' }}>
                                                {formatCurrency(
                                                    getDurationAndCost().cost + 
                                                    selectedServices.reduce((a, b) => a + (b === 'valet' ? 99 : b === 'wash' ? 149 : 80), 0) - 
                                                    (subscription?.active ? (subscription.tier === 'Gold' ? Math.round(getDurationAndCost().cost * 0.1) : Math.round(getDurationAndCost().cost * 0.25)) : 0)
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
                                    <h4 style={{ color: '#888', fontSize: '0.75rem', marginBottom: '15px' }}>Pay Via</h4>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        {[ { id: 'FASTag', icon: <CreditCard size={18} />, label: 'FASTag (₹2,400)' }, { id: 'Wallet', icon: <Wallet size={18} />, label: `Wallet (${formatCurrency(wallet.balance)})` }, { id: 'UPI', icon: <Banknote size={18} />, label: 'UPI' } ].map(method => (
                                            <button key={method.id} onClick={() => setPaymentMethod(method.id.split(' ')[0])} style={{ flex: 1, padding: '12px 10px', background: paymentMethod === method.id.split(' ')[0] ? 'rgba(0, 230, 118, 0.1)' : 'transparent', border: paymentMethod === method.id.split(' ')[0] ? '2px solid #00E676' : '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: paymentMethod === method.id.split(' ')[0] ? '#00E676' : '#888', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.75rem', transition: '0.2s' }}> {method.icon} {method.label} </button>
                                        ))}
                                    </div>
                                </div>
                                <button 
                                    onClick={() => !timeError && handleConfirmBooking(paymentMethod)} 
                                    disabled={bookingState === 'processing' || !!timeError} 
                                    style={{ 
                                        width: '100%', 
                                        padding: '18px', 
                                        borderRadius: '16px', 
                                        background: timeError ? '#333' : '#00E676', 
                                        color: timeError ? '#666' : '#000', 
                                        fontWeight: 'bold', 
                                        fontSize: '1.1rem', 
                                        border: 'none', 
                                        cursor: timeError ? 'not-allowed' : 'pointer', 
                                        marginTop: '10px', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'center', 
                                        gap: '10px',
                                        transition: '0.3s'
                                    }}
                                >
                                    {bookingState === 'processing' ? <Loader2 className="animate-spin" /> : <Shield size={20} />}
                                    {timeError ? 'INVALID TIME' : bookingState === 'processing' ? 'PROCESSING...' : `CONFIRM & PAY VIA ${paymentMethod}`}
                                </button>
                                <button onClick={closeBookingOverlay} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#aaa', cursor: 'pointer', fontSize: '0.85rem', padding: '10px 20px', borderRadius: '12px', marginTop: '10px', width: '100%', fontWeight: '500', transition: '0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}> Cancel & Return to Map </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {bookingState === 'success' && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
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