import React from 'react';
import { Calendar, Clock, Edit2, ArrowUpCircle, XCircle } from 'lucide-react';

const UpcomingBookingCard = ({ booking }) => {
    const bookingDate = new Date(booking.date)
    return (
        
        <div className="glass-card" style={{
            padding: '1.5rem',
            marginBottom: '0',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            background: 'rgba(255, 255, 255, 0.01)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem',
            transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'}
        >
            {/* Left: Date & Location */}
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    padding: '10px 15px', background: 'rgba(255, 215, 0, 0.05)', borderRadius: '12px', color: '#FFD700',
                    minWidth: '60px'
                }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{bookingDate.toLocaleString('en-US', { month: 'short' }).toUpperCase()}</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{bookingDate.getDate()}</span>
                </div>

                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '6px', letterSpacing: '0.5px' }}>{booking.location}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#888', fontSize: '0.9rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {booking.time}</div>
                        <span style={{ width: '3px', height: '3px', background: '#444', borderRadius: '50%' }}></span>
                        <div style={{ 
                            padding: '2px 8px', 
                            borderRadius: '4px', 
                            fontSize: '0.75rem', 
                            fontWeight: 'bold',
                            background: booking.status === 'Confirmed' ? 'rgba(0, 200, 81, 0.1)' : 'rgba(255, 215, 0, 0.1)',
                            color: booking.status === 'Confirmed' ? '#00C851' : '#FFD700',
                            border: `1px solid ${booking.status === 'Confirmed' ? 'rgba(0, 200, 81, 0.2)' : 'rgba(255, 215, 0, 0.2)'}`
                        }}>
                            {booking.status.toUpperCase()}
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle: Vehicle & Slot */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: '1.5rem' }}>
                <div style={{ color: '#fff', fontSize: '0.95rem', fontWeight: '500' }}>{booking.vehicle}</div>
                <div style={{ color: '#666', fontSize: '0.8rem' }}>{booking.slotType} Slot</div>
            </div>

            {/* Right: Actions */}
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <button 
                    disabled={booking.status === 'Draft'}
                    style={{ 
                        padding: '10px 16px', 
                        background: booking.status === 'Draft' ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)', 
                        color: booking.status === 'Draft' ? '#333' : '#fff', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: '10px', 
                        cursor: booking.status === 'Draft' ? 'not-allowed' : 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', gap: '8px', fontSize: '0.85rem',
                        fontWeight: '600',
                        transition: 'all 0.2s',
                        filter: booking.status === 'Draft' ? 'grayscale(1)' : 'none'
                    }}
                    onMouseEnter={(e) => { if(booking.status !== 'Draft') e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                    onMouseLeave={(e) => { if(booking.status !== 'Draft') e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                >
                    <Calendar size={16} /> Add to Calendar
                </button>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                        style={{ padding: '8px', background: 'transparent', color: '#666', border: 'none', cursor: 'pointer', transition: 'all 0.2s', borderRadius: '50%' }} 
                        title="Reschedule"
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; e.currentTarget.style.background = 'transparent'; }}
                    >
                        <Edit2 size={22} />
                    </button>
                    <button 
                        style={{ padding: '8px', background: 'transparent', color: '#666', border: 'none', cursor: 'pointer', transition: 'all 0.2s', borderRadius: '50%' }} 
                        title="Cancel Booking"
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#ff4444'; e.currentTarget.style.background = 'rgba(255,68,68,0.05)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; e.currentTarget.style.background = 'transparent'; }}
                    >
                        <XCircle size={22} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UpcomingBookingCard;
