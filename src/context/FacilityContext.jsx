import React, { createContext, useContext, useState } from 'react';

const FacilityContext = createContext();

export const mockFacilities = [
    { id: 'f1', name: 'TRP MALL', distance: '1.2 km', availableSlots: 45, rate: '₹40/hr' },
    { id: 'f2', name: 'Paladium', distance: '3.5 km', availableSlots: 12, rate: '₹50/hr' },
    { id: 'f3', name: 'Nexus East', distance: '5.8 km', availableSlots: 28, rate: '₹35/hr' }
];

export const FacilityProvider = ({ children }) => {
    const [selectedFacility, setSelectedFacility] = useState(null);
    const [bookedSlots, setBookedSlots] = useState({}); // { 'f1': ['FL1-A1'] }

    const bookSlot = (facilityId, slotId) => {
        if (!facilityId || !slotId) return;
        setBookedSlots(prev => ({
            ...prev,
            [facilityId]: [...(prev[facilityId] || []), slotId]
        }));
    };

    return (
        <FacilityContext.Provider value={{ selectedFacility, setSelectedFacility, mockFacilities, bookedSlots, bookSlot }}>
            {children}
        </FacilityContext.Provider>
    );
};

export const useFacility = () => useContext(FacilityContext);
