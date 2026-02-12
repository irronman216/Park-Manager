import React, { useState } from 'react';
import { Calendar, Clock, Download, Repeat, AlertCircle, Star } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency';

const PastBookingRow = ({ booking }) => {
    const [showCostDetails, setShowCostDetails] = useState(false);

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
            gap: '1rem',
            transition: 'background 0.2s'
        }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'}
        >
            {/* Left: Info */}
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <img src={booking.image} alt="Entry Snapshot" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', opacity: 0.8 }} />

                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{booking.location}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                        {booking.date} • {booking.duration}
                    </div>
                    {/* Stars */}
                    <div style={{ display: 'flex', gap: '2px', marginTop: '6px' }}>
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill={i < booking.rating ? '#ffbb33' : 'none'} color={i < booking.rating ? '#ffbb33' : '#444'} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Right: Cost & Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                {/* Cost with Tooltip */}
                <div
                    style={{ position: 'relative', cursor: 'help' }}
                    onMouseEnter={() => setShowCostDetails(true)}
                    onMouseLeave={() => setShowCostDetails(false)}
                >
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', textAlign: 'right' }}>{formatCurrency(booking.cost.total)}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888', textAlign: 'right' }}>Total Paid</div>

                    {showCostDetails && (
                        <div style={{
                            position: 'absolute',
                            bottom: '100%',
                            right: '0',
                            marginBottom: '10px',
                            background: '#000',
                            border: '1px solid #333',
                            borderRadius: '8px',
                            padding: '10px',
                            width: '200px',
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#aaa', marginBottom: '4px' }}>
                                <span>Base Fare</span> <span>{formatCurrency(booking.cost.base)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#aaa', marginBottom: '4px' }}>
                                <span>Tax (GST)</span> <span>{formatCurrency(booking.cost.tax)}</span>
                            </div>
                            {booking.cost.services > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#448aff', marginBottom: '4px' }}>
                                    <span>Services</span> <span>{formatCurrency(booking.cost.services)}</span>
                                </div>
                            )}
                            <hr style={{ borderColor: '#333', margin: '6px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#fff', fontWeight: 'bold' }}>
                                <span>Total</span> <span>{formatCurrency(booking.cost.total)}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                        <Repeat size={14} /> Re-book
                    </button>
                    <button style={{ padding: '8px', background: 'transparent', color: '#888', border: 'none', cursor: 'pointer' }} title="Download Receipt">
                        <Download size={18} />
                    </button>
                    <button style={{ padding: '8px', background: 'transparent', color: '#888', border: 'none', cursor: 'pointer' }} title="Report Issue">
                        <AlertCircle size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PastBookingRow;
