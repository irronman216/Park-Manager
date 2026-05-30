import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import UserSidebar from '../components/UserSidebar';
import { useUser } from '../context/USER/UserContext';
import { useFacility } from '../context/FacilityContext';
import { useVehicles } from '../context/USER/VehiclesContext';

const UserLayout = () => {
    const { vehicles } = useVehicles();
    const { preferences } = useUser();
    const hasVehicle = vehicles.length > 0;
    const [isCollapsed, setIsCollapsed] = useState(false);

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
                <div className="animate-fade-in" style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default UserLayout;
