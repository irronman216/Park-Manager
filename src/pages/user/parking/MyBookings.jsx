import React, { useState } from 'react';
import { Search, Filter, Calendar, History, FileText, Loader2, Sparkles } from 'lucide-react';
import { useBookings } from '../../../context/USER/BookingsContext';
import { useUser } from '../../../context/USER/UserContext';
import ActiveTicketCard from '../components/ActiveTicketCard';
import UpcomingBookingCard from '../components/UpcomingBookingCard';
import PastBookingRow from '../components/PastBookingRow';

const MyBookings = () => {
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const { activeSession, upcomingBookings, pastBookings, isLoading } = useBookings();
    const { subscription } = useUser();

    if (isLoading) {
        return (
            <div style={{ height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                <Loader2 size={40} className="animate-spin" />
                <p style={{ fontWeight: 'bold', letterSpacing: '1px' }}>SYNCING YOUR TRIPS...</p>
            </div>
        );
    }

    // Derived State
    const filteredUpcoming = upcomingBookings.filter(b =>
        (filter === 'All' || filter === 'Upcoming') &&
        (b.location.toLowerCase().includes(searchQuery.toLowerCase()) || b.vehicle.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const filteredPast = pastBookings.filter(b =>
        (filter === 'All' || filter === 'Past') &&
        (b.location.toLowerCase().includes(searchQuery.toLowerCase()) || b.id.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '100px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', marginBottom: '0.5rem' }}>My Bookings</h1>
                    <p style={{ color: '#888', marginBottom: '0.4rem' }}>Manage your active sessions and trip history.</p>
                    <div style={{ fontSize: '0.85rem', color: '#666', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: '#FFD700' }}>{upcomingBookings.length} upcoming</span>
                        <span style={{ opacity: 0.3 }}>•</span>
                        <span>{pastBookings.length} past bookings</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <button style={{ 
                        padding: '10px 22px', 
                        background: 'transparent', 
                        color: '#fff', 
                        border: '1px solid rgba(255,255,255,0.4)', 
                        borderRadius: '50px', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        transition: 'all 0.2s'
                    }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                    >
                        <History size={18} /> Export History
                    </button>
                </div>
            </header>

            {/* --- MONTHLY SAVINGS BANNER --- */}
            {subscription?.active && (
                <div style={{
                    marginBottom: '2rem',
                    background: subscription.tier === 'Onyx' 
                        ? 'linear-gradient(90deg, rgba(139, 92, 246, 0.2) 0%, rgba(10,10,10,0) 100%)' 
                        : 'linear-gradient(90deg, rgba(251, 191, 36, 0.15) 0%, rgba(10,10,10,0) 100%)',
                    border: subscription.tier === 'Onyx' 
                        ? '1px solid rgba(139, 92, 246, 0.3)' 
                        : '1px solid rgba(251, 191, 36, 0.3)',
                    padding: '20px 25px',
                    borderRadius: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ 
                            width: '48px', 
                            height: '48px', 
                            borderRadius: '12px', 
                            background: subscription.tier === 'Onyx' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(251, 191, 36, 0.2)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center' 
                        }}>
                            <Sparkles size={24} color={subscription.tier === 'Onyx' ? '#c4b5fd' : '#fbbf24'} />
                        </div>
                        <div>
                            <h4 style={{ color: '#fff', margin: 0, fontSize: '1.1rem' }}>You're saving big!</h4>
                            <p style={{ color: '#888', margin: 0, fontSize: '0.85rem' }}>You saved <b>₹{subscription.savingsThisMonth || 0}</b> with <b>{subscription.tier} ParkPass</b> this month.</p>
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#00E676', fontWeight: 'bold', fontSize: '1.2rem' }}>₹{subscription.savingsThisMonth || 0}</div>
                        <div style={{ color: '#666', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Savings</div>
                    </div>
                </div>
            )}

            {/* --- ACTIVE TICKET SECTION --- */}
            {activeSession && (
                <section style={{ marginBottom: '4rem', marginTop: '1rem' }}>
                    <ActiveTicketCard session={activeSession} />
                </section>
            )}

            {/* --- UTILITY BAR --- */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '20px' }}>
                {/* Search */}
                <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                    <Search style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#666' }} size={20} />
                    <input
                        type="text"
                        placeholder="Search by location, vehicle, or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px 12px 12px 45px',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            color: '#fff',
                            fontSize: '1rem',
                            outline: 'none'
                        }}
                    />
                </div>

                {/* Filter Tabs */}
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '12px' }}>
                    {['All', 'Upcoming', 'Past', 'Business'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            style={{
                                padding: '8px 20px',
                                background: filter === tab ? 'rgba(255,255,255,0.1)' : 'transparent',
                                color: filter === tab ? '#fff' : '#888',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: filter === tab ? '600' : '400',
                                transition: 'all 0.2s'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- UPCOMING RESERVATIONS --- */}
            {(filter === 'All' || filter === 'Upcoming') && filteredUpcoming.length > 0 && (
                <section style={{ marginBottom: '3rem' }}>
                    <h3 style={{ color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Calendar size={20} color="#448aff" /> Upcoming Reservations
                    </h3>
                    {filteredUpcoming.map(booking => (
                        <UpcomingBookingCard key={booking.id} booking={booking} />
                    ))}
                </section>
            )}

            {/* --- PAST HISTORY --- */}
            {(filter === 'All' || filter === 'Past') && filteredPast.length > 0 && (
                <section>
                    <h3 style={{ color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FileText size={20} color="#888" /> Past History
                    </h3>
                    {filteredPast.map(booking => (
                        <PastBookingRow key={booking.id} booking={booking} />
                    ))}
                </section>
            )}

            {filteredUpcoming.length === 0 && filteredPast.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                    No bookings found matching "{searchQuery}"
                </div>
            )}

        </div>
    );
};

export default MyBookings;
