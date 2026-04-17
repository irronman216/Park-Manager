import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { MapPin, ChevronDown } from 'lucide-react';
import UserSidebar from '../components/UserSidebar';
import { useUser } from '../context/UserContext';
import { useFacility } from '../context/FacilityContext';
import { useVehicles } from '../context/VehiclesContext';
import { FLOORS } from '../config/constants';
import { generateFloorData, getAvailableSlotsCount } from '../utils/mockData';

const UserLayout = () => {
    const { vehicles } = useVehicles();
    const { preferences } = useUser();
    const hasVehicle = vehicles.length > 0;
    const [isCollapsed, setIsCollapsed] = useState(false);
    const { selectedFacility, setSelectedFacility, mockFacilities, bookedSlots } = useFacility();
    const [showFacilityMenu, setShowFacilityMenu] = useState(false);

    // --- THEME ENGINE ---
    useEffect(() => {
        const applyTheme = (theme) => {
            const isLight = theme === 'light' || 
                (theme === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches);
            
            if (isLight) {
                document.body.classList.add('light-mode');
            } else {
                document.body.classList.remove('light-mode');
            }
        };

        applyTheme(preferences.theme);

        // Optional: Listen for system preference changes if 'system' is selected
        if (preferences.theme === 'system') {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
            const listener = (e) => applyTheme('system');
            mediaQuery.addEventListener('change', listener);
            return () => mediaQuery.removeEventListener('change', listener);
        }
    }, [preferences.theme]);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)', color: 'var(--text-primary)', transition: '0.3s' }}>
            <UserSidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} hasVehicle={hasVehicle} />

            {/* Main Content Area */}
            <main style={{
                flex: 1,
                overflowY: 'auto',
                height: '100vh',
                background: 'var(--bg-color)',
                display: 'flex',
                flexDirection: 'column',
                transition: '0.3s'
            }}>
                {/* Global Header */}
                <header style={{
                    padding: '1.5rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    borderBottom: '1px solid var(--glass-border)',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(10px)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 50,
                    transition: '0.3s'
                }}>
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowFacilityMenu(!showFacilityMenu)}
                            className={!selectedFacility ? "animate-pulse" : ""}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 16px',
                                borderRadius: '30px',
                                background: 'var(--sidebar-active-bg)',
                                border: !selectedFacility ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid var(--glass-border)',
                                color: 'var(--text-primary)',
                                fontWeight: 'bold',
                                fontSize: '0.95rem',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: !selectedFacility ? '0 0 15px rgba(59, 130, 246, 0.2)' : 'none'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MapPin size={18} color="#FFD700" style={{ filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.4))' }} />
                                <span style={{ fontWeight: '800', letterSpacing: '0.5px' }}>
                                    {!selectedFacility ? 'Select Location' : selectedFacility.name.toUpperCase()}
                                </span>
                            </div>
                            <ChevronDown size={18} color="#FFD700" style={{ marginLeft: '4px', opacity: 0.8 }} />
                        </button>

                        {/* Dropdown Menu */}
                        {showFacilityMenu && (
                            <>
                                <div style={{ position: 'fixed', inset: 0, zIndex: 90 }} onClick={() => setShowFacilityMenu(false)}></div>
                                <div className="animate-slide-up" style={{
                                    position: 'absolute',
                                    top: '50px',
                                    left: 0,
                                    width: '320px',
                                    background: 'var(--bg-secondary)',
                                    borderRadius: '16px',
                                    zIndex: 100,
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.8), 0 0 20px rgba(59, 130, 246, 0.05)',
                                    border: '1px solid var(--glass-border)',
                                    padding: '1rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '8px'
                                }}>
                                    <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 8px 8px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Available Facilities</h3>
                                    {mockFacilities.map(fac => {
                                        const facBookedSlots = bookedSlots?.[fac.id] || [];
                                        const dynamicSlots = getAvailableSlotsCount(generateFloorData(FLOORS, fac.id, facBookedSlots));

                                        return (
                                            <div
                                                key={fac.id}
                                                onClick={() => { setSelectedFacility(fac); setShowFacilityMenu(false); }}
                                                style={{
                                                    padding: '12px',
                                                    borderRadius: '12px',
                                                    background: selectedFacility?.id === fac.id ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                                                    border: selectedFacility?.id === fac.id ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    transition: 'background 0.2s'
                                                }}
                                            >
                                                <div>
                                                    <div style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1rem', marginBottom: '4px' }}>{fac.name}</div>
                                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'flex', gap: '8px' }}>
                                                        <span>{fac.distance}</span> • <span>{fac.rate}</span>
                                                    </div>
                                                </div>
                                                <div style={{
                                                    background: 'rgba(0, 230, 118, 0.1)',
                                                    color: '#00E676',
                                                    padding: '4px 8px',
                                                    borderRadius: '6px',
                                                    fontWeight: 'bold',
                                                    fontSize: '0.8rem'
                                                }}>
                                                    {dynamicSlots.totalEmpty} free
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </>
                        )}
                    </div>
                </header>

                <div className="animate-fade-in" style={{ padding: '2rem', flex: 1 }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default UserLayout;
