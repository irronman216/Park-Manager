import React, { createContext, useContext, useState, useEffect } from 'react';
import { Clock, AlertCircle, User, ShieldAlert, Folder, Megaphone } from 'lucide-react';

const ReportsLogsContext = createContext();

export const useReportsLogs = () => {
    return useContext(ReportsLogsContext);
};

export const ReportsLogsProvider = ({ children }) => {
    // --- STATE ---
    const [stats, setStats] = useState({
        generatedToday: 12,
        exportsThisWeek: 34,
        flaggedLogs: 5,
        criticalEvents: 3,
        lastReport: '10 mins ago'
    });

    const [overviewReports, setOverviewReports] = useState([
        { id: 'shift', name: 'Shift Summary', icon: <Clock size={20} color="#2979FF" />, desc: 'Daily shift performance snapshot', lastGen: '2h ago', status: 'ready' },
        { id: 'incident', name: 'Incident Report', icon: <AlertCircle size={20} color="#FF3D00" />, desc: 'All incidents raised + resolution status', lastGen: 'Yesterday', status: 'ready' },
        { id: 'staff', name: 'Staff Performance', icon: <User size={20} color="#00E676" />, desc: 'Attendance, tasks, ratings export', lastGen: 'No report yet', status: 'none' },
        { id: 'safety', name: 'Safety & Compliance', icon: <ShieldAlert size={20} color="#FF9100" />, desc: 'Inspection scores, violations, cert status', lastGen: '3 days ago', status: 'ready' },
        { id: 'inventory', name: 'Inventory Summary', icon: <Folder size={20} color="#E91E63" />, desc: 'Orders, deliveries, stock levels', lastGen: '1w ago', status: 'ready' },
        { id: 'broadcast', name: 'Broadcast Log', icon: <Megaphone size={20} color="#9C27B0" />, desc: 'All broadcasts sent + ack rates', lastGen: '5h ago', status: 'ready' }
    ]);

    const [recentReportsData, setRecentReportsData] = useState([
        { id: 'RPT-0091', type: 'SHIFT', by: 'System', avatar: 'SYS', period: 'May 20, 2026', status: 'Ready', size: '2.4 MB' },
        { id: 'RPT-0090', type: 'INCIDENT', by: 'Priya M.', avatar: 'PM', period: 'Week 20', status: 'Generating', size: '--' },
        { id: 'RPT-0089', type: 'COMPLIANCE', by: 'System', avatar: 'SYS', period: 'April 2026', status: 'Failed', size: '--' },
        { id: 'RPT-0088', type: 'BROADCAST', by: 'Ramesh P.', avatar: 'RP', period: 'May 19, 2026', status: 'Ready', size: '1.1 MB' }
    ]);

    const [incidentLogsData, setIncidentLogsData] = useState([
        { id: 'INC-4042', type: 'SAFETY', zone: 'Level B2', severity: 'Critical', reportedBy: 'Sensor B2-A', source: 'SENSOR', responder: 'Rajesh K.', responderRole: 'Security', responseTime: '2m', targetTime: '5m', status: 'Resolved' },
        { id: 'INC-4043', type: 'MAINTENANCE', zone: 'North Gate', severity: 'High', reportedBy: 'Amit S.', source: 'STAFF', responder: 'Vikram M.', responderRole: 'Maintenance', responseTime: '12m', targetTime: '15m', status: 'Open' },
        { id: 'INC-4044', type: 'MEDICAL', zone: 'Food Court', severity: 'High', reportedBy: 'System AI', source: 'SYSTEM', responder: 'Priya M.', responderRole: 'Manager', responseTime: '8m', targetTime: '5m', status: 'Escalated' }
    ]);

    const [staffLogsData, setStaffLogsData] = useState([
        { id: 1, staff: 'Amit Kumar', avatar: 'AK', role: 'Valet', event: 'CLOCK-IN', zone: 'Valet Desk', time: 'Today, 08:00', by: 'SYSTEM', note: '—', flagged: false },
        { id: 5, staff: 'Amit Kumar', avatar: 'AK', role: 'Valet', event: 'BREAK', zone: 'Valet Desk', time: 'Today, 12:00', by: 'SYSTEM', note: 'Break start', flagged: false },
        { id: 2, staff: 'Neha R.', avatar: 'NR', role: 'Security', event: 'FLAGGED', zone: 'Level 1', time: 'Today, 09:15', by: 'Priya M.', note: 'Absent from post for 20m', flagged: true },
        { id: 3, staff: 'Rajesh K.', avatar: 'RK', role: 'Security', event: 'OVERTIME', zone: 'Level B2', time: 'Yesterday, 18:00', by: 'SYSTEM', note: '+2 hours approved', flagged: false },
        { id: 4, staff: 'Vikram M.', avatar: 'VM', role: 'Maintenance', event: 'REASSIGNED', zone: 'North Gate', time: 'Yesterday, 14:30', by: 'Priya M.', note: 'Moved from South Gate', flagged: false }
    ]);

    const [complianceLogsData, setComplianceLogsData] = useState([
        { id: 'CLG-081', event: 'Fire Extinguisher Check', category: 'EQUIPMENT', zone: 'Level 1', by: 'Vikram M.', avatar: 'VM', outcome: 'Passed', time: 'Today, 10:00' },
        { id: 'CLG-082', event: 'Safety Walkthrough', category: 'INSPECTION', zone: 'Level B2', by: 'Priya M.', avatar: 'PM', outcome: 'Failed', time: 'Yesterday, 16:45' },
        { id: 'CLG-083', event: 'First Aid Restock', category: 'EQUIPMENT', zone: 'Food Court', by: 'Amit S.', avatar: 'AS', outcome: 'Pending', time: 'Yesterday, 14:00' },
        { id: 'CLG-084', event: 'Blocked Fire Exit', category: 'VIOLATION', zone: 'Level B3', by: 'SYSTEM', avatar: 'SYS', outcome: 'Flagged', time: 'May 18, 09:30' }
    ]);

    const [systemLogsData, setSystemLogsData] = useState([
        { id: 1, time: '14:22:05', type: 'DATA', desc: 'Manager Priya M. generated report RPT-0090', actor: 'Priya M.', severity: 'Info', status: 'Success' },
        { id: 2, time: '14:15:12', type: 'ERROR', desc: 'API connection timeout to Payment Gateway', actor: 'SYSTEM', severity: 'Error', status: 'Failed' },
        { id: 6, time: '14:05:00', type: 'API', desc: 'Roboflow detection endpoint returned 429', actor: 'SYSTEM', severity: 'Warning', status: 'Failed' },
        { id: 3, time: '14:10:00', type: 'AUTH', desc: 'Failed login attempt from IP 192.168.1.45', actor: 'SYSTEM', severity: 'Warning', status: 'Failed' },
        { id: 4, time: '13:45:33', type: 'ALERT', desc: 'Thermal threshold exceeded in Server Room', actor: 'SYSTEM', severity: 'Warning', status: 'Success' },
        { id: 5, time: '13:00:00', type: 'BROADCAST', desc: 'Automated shift change reminder sent', actor: 'SYSTEM', severity: 'Info', status: 'Success' }
    ]);

    const [scheduledReportsData, setScheduledReportsData] = useState([
        { id: 1, name: 'Daily Shift Summary', schedule: 'Every day 20:00' },
        { id: 2, name: 'Weekly Staff Performance', schedule: 'Every Monday 08:00' },
        { id: 3, name: 'Monthly Compliance Report', schedule: '1st of month 09:00' }
    ]);

    const [exportQueueData, setExportQueueData] = useState([
        { id: 1, name: 'Incident_Export_Q2', type: 'CSV', progress: 100, status: 'Done' },
        { id: 2, name: 'Staff_Logs_May', type: 'PDF', progress: 45, status: 'Generating' }
    ]);

    const [flaggedLogsData, setFlaggedLogsData] = useState([
        { id: 'CLG-084', type: 'VIOLATION', desc: 'Blocked Fire Exit reported by camera', by: 'System AI', time: 'May 18, 09:30' },
        { id: 'STF-102', type: 'STAFF', desc: 'Neha R. absent from post for 20m', by: 'Priya M.', time: 'Today, 09:15' }
    ]);

    const [activityTimelineData, setActivityTimelineData] = useState([
        { name: 'May 14', incidents: 4, compliance: 12, flags: 1, broadcasts: 5 },
        { name: 'May 15', incidents: 2, compliance: 8, flags: 0, broadcasts: 3 },
        { name: 'May 16', incidents: 6, compliance: 15, flags: 3, broadcasts: 8 },
        { name: 'May 17', incidents: 1, compliance: 10, flags: 0, broadcasts: 2 },
        { name: 'May 18', incidents: 5, compliance: 14, flags: 2, broadcasts: 6 },
        { name: 'May 19', incidents: 3, compliance: 9, flags: 1, broadcasts: 4 },
        { name: 'May 20', incidents: 2, compliance: 11, flags: 1, broadcasts: 5 }
    ]);

    // Loading & Error States
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- DB INTEGRATION FUNCTIONS ---
    
    // Fetch all logs and reports from DB
    const fetchAllData = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration - replace with actual API calls
            // const [incidentsRes, staffRes, complianceRes] = await Promise.all([
            //     axios.get('/api/logs/incidents'),
            //     axios.get('/api/logs/staff'),
            //     axios.get('/api/logs/compliance')
            // ]);
            // setIncidentLogsData(incidentsRes.data);
            // setStaffLogsData(staffRes.data);
            // setComplianceLogsData(complianceRes.data);
            
            // Simulating network delay for now
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch reports and logs:", err);
            setError(err.message || 'An error occurred while fetching data.');
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        fetchAllData();
    }, []);

    // Example action: Resolve a flagged log
    const resolveFlag = async (id) => {
        try {
            // TODO: PostgreSQL integration
            // await axios.patch(`/api/logs/flagged/${id}`, { status: 'Resolved' });
            setFlaggedLogsData(prev => prev.filter(log => log.id !== id));
        } catch (err) {
            console.error("Failed to resolve flag:", err);
            throw err;
        }
    };

    // Example action: Delete an incident entry
    const deleteIncident = async (id) => {
        try {
            // TODO: PostgreSQL integration
            // await axios.delete(`/api/logs/incidents/${id}`);
            setIncidentLogsData(prev => prev.filter(log => log.id !== id));
        } catch (err) {
            console.error("Failed to delete incident:", err);
            throw err;
        }
    };

    const value = {
        stats,
        overviewReports,
        recentReportsData,
        incidentLogsData,
        staffLogsData,
        complianceLogsData,
        systemLogsData,
        scheduledReportsData,
        exportQueueData,
        flaggedLogsData,
        activityTimelineData,
        loading,
        error,
        fetchAllData,
        resolveFlag,
        deleteIncident
    };

    return (
        <ReportsLogsContext.Provider value={value}>
            {children}
        </ReportsLogsContext.Provider>
    );
};
