import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShieldAlert, Activity, Wrench, UserX, Flame, AlertTriangle } from 'lucide-react';

const IncidentContext = createContext();

export const useIncident = () => {
    return useContext(IncidentContext);
};

export const IncidentProvider = ({ children }) => {
    const [incidents, setIncidents] = useState([
        { id: 'INC-1042', type: 'Security', icon: ShieldAlert, color: '#2979FF', zone: 'North Gate', severity: 'Critical', status: 'Escalated', assignedTo: { name: 'Vikram Singh', avatar: 'VS', role: 'Security', state: 'On Scene' }, reportedAt: '12m ago', reporter: 'System Alert', reporterType: 'SYSTEM', desc: 'Unauthorized vehicle pushed through boom barrier. Driver refused to stop.', timer: 720 },
        { id: 'INC-1041', type: 'Medical', icon: Activity, color: '#E91E63', zone: 'Level B2', severity: 'High', status: 'In Progress', assignedTo: { name: 'Priya S.', avatar: 'PS', role: 'Medical', state: 'En Route' }, reportedAt: '18m ago', reporter: 'Staff Report', reporterType: 'STAFF', desc: 'Customer feeling faint near elevator C. Needs assistance.', timer: 1080 },
        { id: 'INC-1040', type: 'Equipment', icon: Wrench, color: '#00B0FF', zone: 'Level 1', severity: 'Medium', status: 'Assigned', assignedTo: { name: 'Ramesh P.', avatar: 'RP', role: 'Maintenance', state: 'Assigned' }, reportedAt: '25m ago', reporter: 'Sensor Node', reporterType: 'SENSOR', desc: 'Ticket dispenser offline at Entry 2. Flashing red error code.', timer: 1500 },
        { id: 'INC-1039', type: 'Staff Issue', icon: UserX, color: '#9C27B0', zone: 'Service Hub', severity: 'Low', status: 'Reported', assignedTo: null, reportedAt: '4m ago', reporter: 'Manager', reporterType: 'MANAGER', desc: 'Valet delay exceeding 20 minutes for ticket #4029.', timer: 240 },
        { id: 'INC-1038', type: 'Fire/Safety', icon: Flame, color: '#FF3D00', zone: 'Level B1', severity: 'Critical', status: 'Resolved', assignedTo: { name: 'Suresh V.', avatar: 'SV', role: 'Security', state: 'Completed' }, reportedAt: '2h ago', reporter: 'Smoke Detector', reporterType: 'SENSOR', desc: 'Smoke alarm triggered in B1 section 4. False alarm.', timer: 7200, resolvedAt: '1h 30m ago', resolvedBy: 'Manager' },
        { id: 'INC-1037', type: 'Unauthorized', icon: AlertTriangle, color: '#FFC107', zone: 'Roof Level', severity: 'High', status: 'Resolved', assignedTo: { name: 'Anil K.', avatar: 'AK', role: 'Security', state: 'Completed' }, reportedAt: '3h ago', reporter: 'CCTV', reporterType: 'SYSTEM', desc: 'Teens skateboarding on roof deck.', timer: 9000, resolvedAt: '2h 15m ago', resolvedBy: 'Vikram Singh' },
    ]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchIncidents = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration
            // const res = await axios.get('/api/incidents');
            // setIncidents(res.data);
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch incidents:", err);
            setError(err.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIncidents();
    }, []);

    const addIncident = async (data) => {
        try {
            // TODO: PostgreSQL integration
            // await axios.post('/api/incidents', data);
        } catch (err) {
            console.error("Failed to add incident:", err);
            throw err;
        }
    };

    const updateIncidentStatus = async (id, status) => {
        try {
            // TODO: PostgreSQL integration
            // await axios.patch(`/api/incidents/${id}`, { status });
            setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status } : inc));
        } catch (err) {
            console.error("Failed to update incident:", err);
            throw err;
        }
    };

    const value = {
        incidents,
        loading,
        error,
        fetchIncidents,
        addIncident,
        updateIncidentStatus
    };

    return (
        <IncidentContext.Provider value={value}>
            {children}
        </IncidentContext.Provider>
    );
};
