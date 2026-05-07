import React, { createContext, useContext, useState, useEffect } from 'react';

const StaffContext = createContext();

export const useStaff = () => useContext(StaffContext);

export const StaffProvider = ({ children }) => {
    const [staffList, setStaffList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    /**
     * DATABASE MAPPING (POSTGRESQL)
     * -----------------------------
     * @table staff_members
     * - id (UUID/PK)
     * - full_name (VARCHAR)
     * - role_id (FK -> roles)
     * - phone (VARCHAR)
     * - email (VARCHAR)
     * - join_date (DATE)
     * - base_salary (DECIMAL)
     * - status (ENUM: On-Duty, Available, On Leave, Offline)
     * 
     * @table shift_roster
     * - id (UUID/PK)
     * - staff_id (FK -> staff_members)
     * - shift_start (TIMESTAMP)
     * - shift_end (TIMESTAMP)
     * - zone_assigned (VARCHAR)
     */

    const fetchStaff = async () => {
        setIsLoading(true);
        try {
            // Simulated Fetch from PostgreSQL
            // const res = await fetch('/api/admin/staff');
            // setStaffList(await res.json());
        } catch (err) {
            console.error("Staff fetch failed:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const addStaffMember = async (newStaff) => {
        console.log("[DB SYNC] Inserting new staff into PostgreSQL...");
        // await axios.post('/api/admin/staff', newStaff);
        setStaffList(prev => [newStaff, ...prev]);
    };

    const updateStaffMember = async (id, updates) => {
        console.log(`[DB SYNC] Updating staff ${id} in PostgreSQL...`);
        // await axios.patch(`/api/admin/staff/${id}`, updates);
        setStaffList(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    };

    const deleteStaffMember = async (id) => {
        console.log(`[DB SYNC] Deleting staff ${id} from PostgreSQL...`);
        // await axios.delete(`/api/admin/staff/${id}`);
        setStaffList(prev => prev.filter(s => s.id !== id));
    };

    useEffect(() => {
        fetchStaff();
        
        // Mock Initial Data
        const mockStaff = [
            { id: 1, name: 'Suresh Das', role: 'Valet Lead', status: 'On-Duty', phone: '+91 91234 56789', email: 'suresh@parkmanager.in', salary: 28000, joinDate: '2023-01-15', performance: 'Top Performer' },
            { id: 2, name: 'Vikram Singh', role: 'Security Head', status: 'On-Duty', phone: '+91 93456 78901', email: 'vikram@parkmanager.in', salary: 32000, joinDate: '2022-11-05', performance: 'Top Performer' },
            { id: 3, name: 'Anita Roy', role: 'Admin Manager', status: 'On-Duty', phone: '+91 94567 89012', email: 'anita@parkmanager.in', salary: 45000, joinDate: '2022-05-20' },
        ];
        setStaffList(mockStaff);
    }, []);

    return (
        <StaffContext.Provider value={{ 
            staffList, 
            isLoading, 
            addStaffMember, 
            updateStaffMember, 
            deleteStaffMember 
        }}>
            {children}
        </StaffContext.Provider>
    );
};
