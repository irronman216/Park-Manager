import React from 'react';
import { Calendar, Clock, Edit2, ArrowUpCircle, MapPin } from 'lucide-react';

const UpcomingBookingCard = ({ booking }) => {
    const bookingDate = new Date(booking.date)
    return (
        
        <div className="glass-card" style={{
            padding: '1.5rem',
            marginBottom: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            background: 'rgba(255, 255, 255, 0.02)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
        }}>
            {/* Left: Date & Location */}
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    padding: '10px 15px', background: 'rgba(33, 150, 243, 0.1)', borderRadius: '12px', color: '#2196f3'
                }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{bookingDate.toLocaleString('en-US', { month: 'short' }).toUpperCase()}</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{bookingDate.getDate()}</span>
                </div>

                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{booking.location}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                        <Clock size={14} /> {booking.time} • {booking.duration}
                        <span style={{ width: '4px', height: '4px', background: '#444', borderRadius: '50%' }}></span>
                        <span style={{ color: booking.status === 'Confirmed' ? '#00C851' : '#ffbb33' }}>{booking.status}</span>
                    </div>
                </div>
            </div>

            {/* Middle: Vehicle & Slot */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ color: '#fff', fontSize: '0.95rem' }}>{booking.vehicle}</div>
                <div style={{ color: '#888', fontSize: '0.8rem' }}>{booking.slotType} Slot</div>
            </div>

            {/* Right: Actions */}
            <div style={{ display: 'flex', gap: '10px' }}>
                <button style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                    <Calendar size={14} /> Add to Calendar
                </button>
                <button style={{ padding: '8px', background: 'transparent', color: '#888', border: 'none', cursor: 'pointer' }} title="Reschedule">
                    <Edit2 size={16} />
                </button>
                <button style={{ padding: '8px', background: 'transparent', color: '#888', border: 'none', cursor: 'pointer' }} title="Upgrade Slot">
                    <ArrowUpCircle size={16} />
                </button>
            </div>
        </div>
    );
};

export default UpcomingBookingCard;
