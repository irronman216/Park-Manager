import React, { createContext, useContext, useState, useEffect } from 'react';
import { Zap, Flame, Activity, Wrench, ShieldCheck } from 'lucide-react';

const SafetyContext = createContext();

export const useSafety = () => {
    return useContext(SafetyContext);
};

export const SafetyProvider = ({ children }) => {
    const [topStats, setTopStats] = useState({ compliantZones: 6, totalZones: 8, openViolations: 3, overdueInspections: 2, expiringCerts: 4, equipmentDue: 5 });

    const [inspectionsData, setInspectionsData] = useState([
        { id: 'INS-0041', zone: 'North Gate', type: 'ELECTRICAL', typeIcon: <Zap size={14}/>, inspector: { name: 'Vikram S.', role: 'Security', avatar: 'VS' }, scheduled: 'Today, 14:00 (2h ago)', status: 'Completed', score: 94 },
        { id: 'INS-0042', zone: 'Level B2', type: 'FIRE', typeIcon: <Flame size={14}/>, inspector: { name: 'Priya M.', role: 'Safety', avatar: 'PM' }, scheduled: 'Today, 16:30 (In 30m)', status: 'In Progress', score: null },
        { id: 'INS-0043', zone: 'Service Hub', type: 'HYGIENE', typeIcon: <Activity size={14}/>, inspector: { name: 'Ramesh P.', role: 'Maint', avatar: 'RP' }, scheduled: 'Yesterday, 09:00', status: 'Overdue', score: null },
        { id: 'INS-0044', zone: 'Level 1', type: 'STRUCTURAL', typeIcon: <Wrench size={14}/>, inspector: { name: 'Anita D.', role: 'Engineer', avatar: 'AD' }, scheduled: 'Tomorrow, 10:00', status: 'Scheduled', score: null },
        { id: 'INS-0045', zone: 'Level B1', type: 'GENERAL', typeIcon: <ShieldCheck size={14}/>, inspector: { name: 'Vikram S.', role: 'Security', avatar: 'VS' }, scheduled: '2 Days Ago', status: 'Completed', score: 78 }
    ]);

    const [violationsData, setViolationsData] = useState([
        { id: 'VIO-0017', desc: 'Blocked Fire Exit', zone: 'Level B1', severity: 'Critical', raisedBy: { name: 'System', avatar: 'SYS', isSystem: true }, status: 'Open', deadline: 'Today, 18:00' },
        { id: 'VIO-0018', desc: 'Spill near Elevator C', zone: 'Level 2', severity: 'High', raisedBy: { name: 'Ramesh P.', avatar: 'RP', isSystem: false }, status: 'Under Review', deadline: 'Tomorrow, 12:00' },
        { id: 'VIO-0019', desc: 'Flickering Lights Bay 4', zone: 'Level B2', severity: 'Medium', raisedBy: { name: 'Priya M.', avatar: 'PM', isSystem: false }, status: 'Resolved', deadline: '2 Days Ago' },
        { id: 'VIO-0020', desc: 'Minor Water Leak', zone: 'Service Hub', severity: 'Low', raisedBy: { name: 'System', avatar: 'SYS', isSystem: true }, status: 'Escalated', deadline: 'Yesterday, 10:00' }
    ]);

    const [certsData, setCertsData] = useState([
        { staff: { name: 'Vikram S.', role: 'Security Lead', avatar: 'VS' }, cert: 'Fire Safety L2', issuer: 'NFPA', issued: '12 Jan 2025', expires: '12 Jan 2027', status: 'Valid' },
        { staff: { name: 'Priya M.', role: 'Medical Ops', avatar: 'PM' }, cert: 'Advanced First Aid', issuer: 'Red Cross', issued: '05 Mar 2024', expires: '05 Mar 2026', status: 'Valid' },
        { staff: { name: 'Ramesh P.', role: 'Maintenance', avatar: 'RP' }, cert: 'Hazmat Handling', issuer: 'OSHA', issued: '20 May 2023', expires: '20 May 2026', status: 'Expiring Soon' },
        { staff: { name: 'Anita D.', role: 'Engineer', avatar: 'AD' }, cert: 'Electrical Safety', issuer: 'INTERNAL', issued: '10 Feb 2023', expires: '10 Feb 2025', status: 'Expired' }
    ]);

    const [equipmentData, setEquipmentData] = useState([
        { equip: 'Fire Extinguisher', icon: '🧯', location: 'Level B1 • Near Exit A', lastChecked: '12 May by VS', nextDue: 'Today', condition: 'Good' },
        { equip: 'AED Defibrillator', icon: '⚡', location: 'Level 1 • Lobby', lastChecked: '10 May by PM', nextDue: '10 Jun 2026', condition: 'Needs Attention' },
        { equip: 'CCTV Node 4', icon: '📷', location: 'North Gate', lastChecked: '01 May by AD', nextDue: 'Yesterday', condition: 'Fair' },
        { equip: 'Boom Barrier', icon: '🚧', location: 'South Exit', lastChecked: '15 May by RP', nextDue: '15 Jun 2026', condition: 'Good' }
    ]);

    const [zoneCompliance, setZoneCompliance] = useState([
        { name: 'Level 1', score: 98, status: 'green' },
        { name: 'Level B1', score: 85, status: 'amber' },
        { name: 'Level B2', score: 92, status: 'green' },
        { name: 'Service Hub', score: 68, status: 'red' },
        { name: 'North Gate', score: 95, status: 'green' }
    ]);

    const [upcomingDeadlines, setUpcomingDeadlines] = useState([
        { type: 'INSPECTION DUE', desc: 'Hygiene Audit - Service Hub', due: 'In 2 hrs', status: 'red' },
        { type: 'VIOLATION DEADLINE', desc: 'VIO-0017 Resolution', due: 'In 4 hrs', status: 'red' },
        { type: 'EQUIPMENT CHECK', desc: 'Fire Extinguishers L2', due: 'Tomorrow', status: 'amber' },
        { type: 'CERT EXPIRY', desc: 'Ramesh P. - Hazmat', due: 'In 12 days', status: 'amber' },
        { type: 'INSPECTION DUE', desc: 'Structural - Roof', due: 'Next Week', status: 'grey' },
        { type: 'EQUIPMENT CHECK', desc: 'CCTV Node 4 Maintenance', due: 'In 14 days', status: 'grey' }
    ]);

    const [chartData, setChartData] = useState([
        { name: 'May 1', violations: 4, resolved: 3 },
        { name: 'May 5', violations: 6, resolved: 5 },
        { name: 'May 10', violations: 2, resolved: 4 },
        { name: 'May 15', violations: 8, resolved: 7 },
        { name: 'May 20', violations: 3, resolved: 5 }
    ]);

    const [auditLogData, setAuditLogData] = useState([
        { time: 'Today, 14:15', actor: 'Vikram S.', action: 'Completed Inspection INS-0041', type: 'INSPECTION' },
        { time: 'Today, 11:30', actor: 'SYSTEM', action: 'Auto-flagged VIO-0017 (Blocked Exit)', type: 'VIOLATION' },
        { time: 'Yesterday, 16:45', actor: 'Manager On-Duty', action: 'Escalated VIO-0020 to Maintenance', type: 'SYSTEM' }
    ]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchSafetyData = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration
            // const res = await axios.get('/api/safety');
            // setTopStats(res.data.topStats);
            // ...
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch safety data:", err);
            setError(err.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSafetyData();
    }, []);

    const value = {
        topStats,
        inspectionsData,
        violationsData,
        certsData,
        equipmentData,
        zoneCompliance,
        upcomingDeadlines,
        chartData,
        auditLogData,
        loading,
        error,
        fetchSafetyData
    };

    return (
        <SafetyContext.Provider value={value}>
            {children}
        </SafetyContext.Provider>
    );
};
