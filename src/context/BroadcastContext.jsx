import React, { createContext, useContext, useState, useEffect } from 'react';

const BroadcastContext = createContext();

export const useBroadcast = () => {
    return useContext(BroadcastContext);
};

export const BroadcastProvider = ({ children }) => {
    // --- STATE ---
    const [stats, setStats] = useState({
        broadcastsToday: 7,
        ack: 142,
        total: 180,
        unack: 38,
        activeAlerts: 2,
        scheduled: 3
    });

    const [historyData, setHistoryData] = useState([
        { id: 'BRD-0031', title: 'Unauthorized Vehicle Level B3', type: 'EMERGENCY', sentBy: { name: 'Manager On-Duty', avatar: 'MO' }, audience: { roles: ['Security'], zones: ['Level B3'] }, reach: 12, ack: 12, total: 12, sent: '10 min ago', severity: 'Critical' },
        { id: 'BRD-0030', title: 'Shift Change Protocol Update', type: 'SHIFT CHANGE', sentBy: { name: 'Priya M.', avatar: 'PM' }, audience: { roles: ['All Staff'], zones: ['All Zones'] }, reach: 180, ack: 118, total: 180, sent: '2 hours ago', severity: 'Info' },
        { id: 'BRD-0029', title: 'Spill on Ramp C', type: 'SAFETY ALERT', sentBy: { name: 'Ramesh P.', avatar: 'RP' }, audience: { roles: ['Maintenance', 'Service Hub'], zones: ['Level 1'] }, reach: 18, ack: 12, total: 18, sent: '4 hours ago', severity: 'Urgent' },
        { id: 'BRD-0028', title: 'System Maintenance Window', type: 'MAINTENANCE NOTICE', sentBy: { name: 'System Admin', avatar: 'SA' }, audience: { roles: ['Managers'], zones: ['All Zones'] }, reach: 8, ack: 8, total: 8, sent: 'Yesterday, 14:00', severity: 'Info' }
    ]);

    const [scheduledData, setScheduledData] = useState([
        { id: 'SCH-01', title: 'Fire Drill Reminder', type: 'SAFETY ALERT', audience: { roles: ['All Staff'], zones: ['All Zones'] }, sendsIn: '2h 15m', sentBy: 'Priya M.', scheduledTime: 'Today, 14:00', severity: 'Urgent', status: 'Scheduled' },
        { id: 'SCH-02', title: 'Weekly Briefing Link', type: 'GENERAL', audience: { roles: ['Managers'], zones: ['All Zones'] }, sendsIn: '18h 00m', sentBy: 'System', scheduledTime: 'Tomorrow, 09:00', severity: 'Info', status: 'Scheduled' },
        { id: 'SCH-03', title: 'PPE Audit Tomorrow', type: 'ZONE UPDATE', audience: { roles: ['Maintenance', 'Security'], zones: ['Level B1'] }, sendsIn: 'Cancelled', sentBy: 'Ramesh P.', scheduledTime: 'Tomorrow, 10:00', severity: 'Info', status: 'Cancelled' }
    ]);

    const [templatesData, setTemplatesData] = useState([
        { id: 1, name: 'Shift Change Reminder', type: 'SHIFT CHANGE', preview: 'Please ensure all handovers are logged in the portal before leaving your post...', isSystem: true, icon: '🔄' },
        { id: 2, name: 'Break Rotation', type: 'GENERAL', preview: 'Break rotation schedule B is now in effect for the next 2 hours.', isSystem: true, icon: '☕' },
        { id: 3, name: 'Emergency Evacuation', type: 'EMERGENCY', preview: 'IMMEDIATE EVACUATION REQUIRED. Please guide all guests to the nearest exit...', isSystem: true, icon: '🚨' },
        { id: 4, name: 'Equipment Down', type: 'MAINTENANCE NOTICE', preview: 'Equipment is currently offline for maintenance. Do not attempt to use...', isSystem: false, icon: '🔧' },
        { id: 5, name: 'VIP Arrival', type: 'ZONE UPDATE', preview: 'VIP convoy arriving in 15 minutes. Ensure all primary routes are clear.', isSystem: false, icon: '👑' },
        { id: 6, name: 'Zone Cleared', type: 'ZONE UPDATE', preview: 'The zone has been cleared and is now safe to enter.', isSystem: true, icon: '✅' }
    ]);

    const [recentActivity, setRecentActivity] = useState([
        { id: 1, type: 'SENT', text: 'Shift Change Protocol Update', by: 'Priya M.', time: '2h ago' },
        { id: 2, type: 'ACKNOWLEDGED', text: '118 staff acknowledged BRD-0030', by: 'System', time: '2h 5m ago' },
        { id: 3, type: 'SCHEDULED', text: 'Fire Drill Reminder', by: 'Priya M.', time: '3h ago' },
        { id: 4, type: 'ESCALATED', text: 'Spill on Ramp C unacknowledged', by: 'System', time: '4h 15m ago' },
        { id: 5, type: 'CANCELLED', text: 'PPE Audit Tomorrow', by: 'Ramesh P.', time: '5h ago' }
    ]);

    const [reachChartData, setReachChartData] = useState([
        { name: 'Mon', Info: 120, Urgent: 45, Critical: 0 },
        { name: 'Tue', Info: 150, Urgent: 30, Critical: 12 },
        { name: 'Wed', Info: 180, Urgent: 50, Critical: 0 },
        { name: 'Thu', Info: 130, Urgent: 40, Critical: 0 },
        { name: 'Fri', Info: 160, Urgent: 25, Critical: 18 },
        { name: 'Sat', Info: 110, Urgent: 20, Critical: 0 },
        { name: 'Sun', Info: 90, Urgent: 15, Critical: 0 }
    ]);

    const [pendingStaff, setPendingStaff] = useState([
        { name: 'Amit Kumar', role: 'Valet', avatar: 'AK' },
        { name: 'Sneha Patel', role: 'Security', avatar: 'SP' },
        { name: 'Rahul Dev', role: 'Maintenance', avatar: 'RD' },
        { name: 'Pooja Singh', role: 'Service Hub', avatar: 'PS' }
    ]);

    const [ackStaff, setAckStaff] = useState([
        { name: 'Karan V.', time: '10 mins ago', avatar: 'KV' },
        { name: 'Neha R.', time: '15 mins ago', avatar: 'NR' },
        { name: 'Vikram S.', time: '20 mins ago', avatar: 'VS' }
    ]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- DB INTEGRATION FUNCTIONS ---

    const fetchBroadcastData = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration
            // const res = await axios.get('/api/broadcasts');
            // setHistoryData(res.data.history);
            // setStats(res.data.stats);
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch broadcast data:", err);
            setError(err.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBroadcastData();
    }, []);

    const sendBroadcast = async (data) => {
        try {
            // TODO: PostgreSQL integration
            // await axios.post('/api/broadcasts/send', data);
        } catch (err) {
            console.error("Failed to send broadcast:", err);
            throw err;
        }
    };

    const cancelScheduled = async (id) => {
        try {
            // TODO: PostgreSQL integration
            // await axios.patch(`/api/broadcasts/scheduled/${id}`, { status: 'Cancelled' });
            setScheduledData(prev => prev.map(s => s.id === id ? { ...s, status: 'Cancelled' } : s));
        } catch (err) {
            console.error("Failed to cancel scheduled broadcast:", err);
            throw err;
        }
    };

    const value = {
        stats,
        historyData,
        scheduledData,
        templatesData,
        recentActivity,
        reachChartData,
        pendingStaff,
        ackStaff,
        loading,
        error,
        fetchBroadcastData,
        sendBroadcast,
        cancelScheduled
    };

    return (
        <BroadcastContext.Provider value={value}>
            {children}
        </BroadcastContext.Provider>
    );
};
