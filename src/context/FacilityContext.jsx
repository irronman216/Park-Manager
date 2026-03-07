import React, { createContext, useContext, useState } from 'react';

const FacilityContext = createContext();

export const mockFacilities = [
    { id: 'f1', name: 'TRP MALL', distance: '1.2 km', availableSlots: 45, rate: '₹40/hr' },
    { id: 'f2', name: 'Paladium', distance: '3.5 km', availableSlots: 12, rate: '₹50/hr' }
];

export const FacilityProvider = ({ children }) => {
    const [selectedFacility, setSelectedFacility] = useState(null);

    return (
        <FacilityContext.Provider value={{ selectedFacility, setSelectedFacility, mockFacilities }}>
            {children}
        </FacilityContext.Provider>
    );
};

export const useFacility = () => useContext(FacilityContext);
