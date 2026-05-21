import React, { createContext, useContext, useState, useEffect } from 'react';

const StaffContext = createContext();

export const useStaff = () => {
    return useContext(StaffContext);
};

export const StaffProvider = ({ children }) => {
    const [staffData, setStaffData] = useState([
        { id: 401, name: 'Anil Kumar', role: 'Valet', avatar: 'AK', rating: 4.9, reviews: 142, attendance: 98, lates: 0, tasksDone: 156, tasksAssigned: 158, incidents: 0, trend: 'up', isFlagged: false, isTop: true, rank: 1, status: 'Active Today', score: 94 },
        { id: 403, name: 'Priya S.', role: 'Service Hub', avatar: 'PS', rating: 4.8, reviews: 98, attendance: 99, lates: 0, tasksDone: 88, tasksAssigned: 90, incidents: 0, trend: 'up', isFlagged: false, isTop: true, rank: 2, status: 'Active Today', score: 92 },
        { id: 402, name: 'Suresh V.', role: 'Security', avatar: 'SV', rating: 4.7, reviews: 45, attendance: 95, lates: 1, tasksDone: 65, tasksAssigned: 65, incidents: 0, trend: 'flat', isFlagged: false, isTop: true, rank: 3, status: 'Off Duty', score: 89 },
        { id: 410, name: 'Vikram Singh', role: 'Security', avatar: 'VS', rating: 4.5, reviews: 32, attendance: 90, lates: 2, tasksDone: 55, tasksAssigned: 58, incidents: 0, trend: 'up', isFlagged: false, isTop: false, status: 'Active Today', score: 85 },
        { id: 408, name: 'Ramesh Patel', role: 'Maintenance', avatar: 'RP', rating: 4.2, reviews: 24, attendance: 88, lates: 3, tasksDone: 42, tasksAssigned: 50, incidents: 0, trend: 'down', isFlagged: false, isTop: false, status: 'Active Today', score: 78 },
        { id: 404, name: 'Rahul Mishra', role: 'Valet', avatar: 'RM', rating: 3.8, reviews: 85, attendance: 75, lates: 5, tasksDone: 110, tasksAssigned: 140, incidents: 1, trend: 'down', isFlagged: true, flagReason: 'LATE PATTERN', flagDate: 'May 16', isTop: false, status: 'Active Today', score: 62 },
        { id: 409, name: 'Anita Roy', role: 'Service Hub', avatar: 'AR', rating: 3.5, reviews: 40, attendance: 82, lates: 2, tasksDone: 70, tasksAssigned: 95, incidents: 2, trend: 'down', isFlagged: true, flagReason: 'INCIDENT', flagDate: 'May 14', isTop: false, status: 'Off Duty', score: 58 },
    ]);

    const [pendingRequests, setPendingRequests] = useState([
        { id: 'REQ-1', staff: 'Rajiv M.', role: 'Maintenance', type: 'Shift Swap', with: 'Sanjay Mishra', time: '10m ago', status: 'pending' },
        { id: 'REQ-2', staff: 'Anita Roy', role: 'Service Hub', type: 'Early Leave', reason: 'Personal Appointment', time: '25m ago', status: 'pending' },
        { id: 'REQ-3', staff: 'Amit Sharma', role: 'Valet', type: 'Pickup', reason: 'Extra Shift', time: '1h ago', status: 'pending' }
    ]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchStaffData = async () => {
        setLoading(true);
        setError(null);
        try {
            // TODO: PostgreSQL integration
            // const res = await axios.get('/api/staff');
            // setStaffData(res.data.staffData);
            // setPendingRequests(res.data.pendingRequests);
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (err) {
            console.error("Failed to fetch staff data:", err);
            setError(err.message || 'An error occurred.');
        } finally {
            setLoading(false);
        }
    };

    const updateRequestStatus = async (id, status) => {
        // TODO: PostgreSQL integration
        setPendingRequests(prev => prev.filter(r => r.id !== id));
    };

    useEffect(() => {
        fetchStaffData();
    }, []);

    const value = {
        staffData,
        pendingRequests,
        setPendingRequests,
        updateRequestStatus,
        loading,
        error,
        fetchStaffData
    };

    return (
        <StaffContext.Provider value={value}>
            {children}
        </StaffContext.Provider>
    );
};
