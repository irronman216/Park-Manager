import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminStore } from '../../data/adminData';

const AdminContext = createContext();

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};

export const AdminProvider = ({ children }) => {
    // Hold the live state from the store
    const [data, setData] = useState(adminStore.state);

    useEffect(() => {
        // Subscribe to live updates from the simulation.
        // Once DB is swapped in, replace this with a WebSocket or Polling fetch
        const unsubscribe = adminStore.subscribe(setData);
        return () => unsubscribe();
    }, []);

    // Encapsulate safe mutation methods for components to interact with.
    // When DB is added, swap these to async fetch calls
    const actions = {
        addKeyHook: (hookData) => adminStore.addKeyHook(hookData),
        acceptValetRetrieval: (id) => adminStore.removeValetRequest(id),
        addStaff: (staffData) => adminStore.addStaff(staffData),
        updateStaff: (id, updates) => adminStore.updateStaff(id, updates),
        deleteStaff: (id) => adminStore.deleteStaff(id),
        updateWashStatus: (id, newStatus) => adminStore.updateWashStatus(id, newStatus),
        updateIncidentStatus: (id, newStatus) => adminStore.updateIncidentStatus(id, newStatus),
        addIncident: (incidentData) => adminStore.addIncident(incidentData),
        overrideCharger: (id, action) => adminStore.overrideCharger(id, action),
        joinSmartQueue: (itemData) => adminStore.joinSmartQueue(itemData),
        completeSmartQueue: (id) => adminStore.completeSmartQueue(id),
        updateQueueStatus: (id, status) => adminStore.updateQueueStatus(id, status),
        toggleGate: (gateId, action) => adminStore.toggleGate(gateId, action),
        updateInventoryRequest: (id, newStatus) => adminStore.updateInventoryRequest(id, newStatus),
        resolveEscalation: (id) => adminStore.resolveEscalation(id),
        addAlert: (text, level) => adminStore.addAlert(text, level),
        simulationStep: () => adminStore.simulationStep()
    };

    return (
        <AdminContext.Provider value={{ data, actions }}>
            {children}
        </AdminContext.Provider>
    );
};
