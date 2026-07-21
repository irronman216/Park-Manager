import React, { useState } from 'react';
import { Calendar, Clock, Download, Repeat, AlertCircle, Star, MapPin, Crown } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency';

const PastBookingRow = ({ booking }) => {
    const [showCostDetails, setShowCostDetails] = useState(false);
    const [isDownloadHovered, setIsDownloadHovered] = useState(false);

    const hasRating = booking.rating > 0;

    return (
        <div className="past-booking-row" style={{
            padding: '1.2rem 1.5rem',
            marginBottom: '0',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            background: 'rgba(255, 255, 255, 0.01)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            transition: 'background 0.2s'
        }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.01)'}
        >
            {/* Left: Info */}
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                {booking.image ? (
                    <img src={booking.image} alt="Entry Snapshot" style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover', opacity: 0.8, border: '1px solid rgba(255,255,255,0.1)' }} />
                ) : (
                    <div style={{ 
                        width: '64px', height: '64px', borderRadius: '12px', 
                        background: 'rgba(255, 255, 255, 0.03)', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        fontSize: '1.8rem',
                        fontWeight: '800',
                        letterSpacing: '-1px'
                    }}>
                        {booking.location.charAt(0).toUpperCase()}
                    </div>
                )}

                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{booking.location}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                        {booking.date} • {booking.duration}
                    </div>
                    {/* Stars + Rate Link */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                        <div style={{ display: 'flex', gap: '2px' }}>
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={12} fill={i < booking.rating ? '#ffbb33' : 'none'} color={i < booking.rating ? '#ffbb33' : '#333'} />
                            ))}
                        </div>
                        {booking.services && booking.services.length > 0 && (
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                <span style={{ color: '#444' }}>•</span>
                                {booking.services.map((svc, i) => (
                                    <span key={i} style={{ 
                                        fontSize: '0.7rem', 
                                        background: 'rgba(0, 230, 118, 0.1)', 
                                        color: '#00E676', 
                                        padding: '2px 8px', 
                                        borderRadius: '4px',
                                        fontWeight: 'bold',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px'
                                    }}>
                                        {svc.name.includes('Valet') ? '👤' : svc.name.includes('Wash') ? '🧹' : '⚡'} {svc.name}
                                    </span>
                                ))}
                            </div>
                        )}
                        {!hasRating && !booking.services && (
                            <button style={{ 
                                background: 'transparent', border: 'none', color: '#FFD700', 
                                fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer',
                                padding: '0', textDecoration: 'underline'
                            }}>
                                Rate your visit
                            </button>
                        )}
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
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', textAlign: 'right' }}>
                        {formatCurrency(booking.totalCost || booking.cost.total)}
                    </div>
                    {booking.savings > 0 && (
                        <div style={{ 
                            fontSize: '0.65rem', 
                            color: '#fbbf24', 
                            textAlign: 'right', 
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            gap: '4px',
                            marginTop: '2px'
                        }}>
                            <Crown size={10} /> ParkPass Benefit Applied
                        </div>
                    )}
                    <div style={{ fontSize: '0.8rem', color: '#666', textAlign: 'right' }}>Total Paid</div>

                    {showCostDetails && (
                        <div style={{
                            position: 'absolute',
                            bottom: '100%',
                            right: '0',
                            marginBottom: '10px',
                            background: '#111',
                            border: '1px solid #333',
                            borderRadius: '12px',
                            padding: '15px',
                            width: '240px',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                            zIndex: 10
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888', marginBottom: '8px' }}>
                                <span>Base Fare</span> <span>{formatCurrency(booking.cost?.base || (booking.totalCost ? 0 : booking.cost.total))}</span>
                            </div>
                            
                            {/* NEW: SERVICES BREAKDOWN */}
                            {booking.services && booking.services.length > 0 && (
                                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '8px', paddingTop: '8px' }}>
                                    {booking.services.map((svc, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#00E676', marginBottom: '8px' }}>
                                            <span>{svc.name}</span> <span>{formatCurrency(svc.price)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* SAVINGS BREAKDOWN */}
                            {booking.savings > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#ff4444', marginTop: '8px', padding: '6px', background: 'rgba(255,68,68,0.05)', borderRadius: '4px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Crown size={12} /> ParkPass Saved</span>
                                    <span>- {formatCurrency(booking.savings)}</span>
                                </div>
                            )}

                            {/* OLD: LEGACY SERVICES FIELD */}
                            {!booking.services && booking.cost?.services > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#00E676', marginBottom: '8px' }}>
                                    <span>Services</span> <span>{formatCurrency(booking.cost.services)}</span>
                                </div>
                            )}

                            <div style={{ borderTop: '1px dashed #333', margin: '8px 0', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#fff', fontWeight: 'bold' }}>
                                <span>Total Paid</span> <span>{formatCurrency(booking.totalCost || booking.cost.total)}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button style={{ 
                        padding: '8px 16px', background: 'rgba(255,255,255,0.05)', color: '#fff', 
                        border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', 
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', 
                        fontSize: '0.85rem', fontWeight: '600', transition: 'all 0.2s'
                    }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                    >
                        <Repeat size={14} /> Re-book
                    </button>
                    
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <button 
                            style={{ padding: '8px', background: 'transparent', color: '#666', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }} 
                            title="Download Receipt"
                            onMouseEnter={() => { setIsDownloadHovered(true); }}
                            onMouseLeave={() => { setIsDownloadHovered(false); }}
                        >
                            <Download size={20} />
                        </button>
                        {isDownloadHovered && (
                            <div style={{ 
                                position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)',
                                background: '#333', color: '#fff', padding: '4px 8px', borderRadius: '4px',
                                fontSize: '0.7rem', whiteSpace: 'nowrap', marginBottom: '5px', pointerEvents: 'none'
                            }}>
                                Download Receipt
                            </div>
                        )}
                    </div>

                    <button style={{ padding: '8px', background: 'transparent', color: '#666', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }} 
                        title="Report Issue"
                        onMouseEnter={(e) => e.currentTarget.style.color = '#ff4444'}
                        onMouseLeave={(e) => e.currentTarget.style.color = '#666'}
                    >
                        <AlertCircle size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PastBookingRow;
