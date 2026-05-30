import React, { useState, useMemo } from 'react';
import { Users, Search, Filter, Plus, Mail, Phone, Shield, DollarSign, Clock, TrendingUp, Briefcase, FileText, CheckCircle, Download, Award, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie } from 'recharts';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAdmin } from '../../../context/ADMIN/AdminContext';
import { useStaff } from '../../../context/ADMIN/StaffContext';

// DATABASE INTEGRATION SCHEMA:
// @table staff_members (id, full_name, role_id, status, salary, etc.)
// @table roles (id, role_name, permissions)
// @table shift_logs (id, staff_id, clock_in, clock_out)

// --- MOCK DATA GENERATOR ---
const generateMockStaff = () => {
    const roles = ['Valet', 'Security', 'Maintenance', 'Cleaning', 'Admin', 'Manager'];
    const statuses = ['On-Duty', 'Available', 'On Leave', 'Offline'];

    // Base list to ensure specific key people exist
    const baseStaff = [
        { id: 1, name: 'Suresh Das', role: 'Valet Lead', status: 'On-Duty', shift: 'Shift 1', phone: '+91 91234 56789', email: 'suresh@parkmanager.in', salary: 28000, ot: 1200, deductions: 500, bonus: 2000, joinDate: '2023-01-15', avatarColor: '#00E676', performance: 'Top Performer' },
        { id: 2, name: 'Ramesh Patel', role: 'Valet', status: 'Available', shift: 'Shift 2', phone: '+91 92345 67890', email: 'ramesh@parkmanager.in', salary: 20000, ot: 800, deductions: 200, bonus: 1500, joinDate: '2023-03-10', avatarColor: '#2979FF' },
        { id: 3, name: 'Vikram Singh', role: 'Security Head', status: 'On-Duty', shift: 'Both', phone: '+91 93456 78901', email: 'vikram@parkmanager.in', salary: 32000, ot: 2500, deductions: 800, bonus: 1000, joinDate: '2022-11-05', avatarColor: '#FFC107', performance: 'Top Performer' },
        { id: 4, name: 'Anita Roy', role: 'Admin Manager', status: 'On-Duty', shift: 'Shift 1', phone: '+91 94567 89012', email: 'anita@parkmanager.in', salary: 45000, ot: 0, deductions: 2000, bonus: 5000, joinDate: '2022-05-20', avatarColor: '#ba68c8' },
        { id: 5, name: 'Rajiv M.', role: 'Maintenance', status: 'Busy', shift: 'Shift 2', phone: '+91 95678 90123', email: 'rajiv@parkmanager.in', salary: 22000, ot: 1500, deductions: 300, bonus: 500, joinDate: '2023-06-12', avatarColor: '#FF5722' },
    ];

    const firstNames = ['Amit', 'Rahul', 'Priya', 'Sneha', 'Arjun', 'Karan', 'Pooja', 'Neha', 'Vijay', 'Sanjay', 'Deepak', 'Anjali', 'Riya', 'Mohit', 'Sunil', 'Kavya', 'Krish', 'Rohan', 'Ishaan', 'Aditya'];
    const lastNames = ['Sharma', 'Verma', 'Gupta', 'Kumar', 'Singh', 'Yadav', 'Mishra', 'Reddy', 'Nair', 'Iyer', 'Khan', 'Joshi', 'Mehta', 'Malhotra', 'Bhat', 'Rao', 'Desai', 'More', 'Kulkarni', 'Jain'];
    const shifts = ['Shift 1', 'Shift 2', 'Both'];

    const generated = Array.from({ length: 40 }, (_, i) => {
        const role = roles[Math.floor(Math.random() * roles.length)];
        const baseSalary = role === 'Manager' ? 50000 : role === 'Admin' ? 35000 : role === 'Security' ? 18000 : role === 'Valet' ? 20000 : 15000;
        const shift = shifts[Math.floor(Math.random() * shifts.length)];

        return {
            id: baseStaff.length + i + 1,
            name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
            role: role,
            shift: shift,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            phone: `+91 9${Math.floor(100000000 + Math.random() * 900000000).toString().substring(0, 9)}`,
            email: `staff${baseStaff.length + i + 1}@parkmanager.in`,
            salary: baseSalary + Math.floor(Math.random() * 5000),
            ot: Math.random() > 0.5 ? Math.floor(Math.random() * 2000) : 0,
            deductions: Math.floor(Math.random() * 1000),
            bonus: Math.random() > 0.8 ? Math.floor(Math.random() * 3000) : 0,
            joinDate: `202${3 + Math.floor(Math.random())}-${Math.floor(1 + Math.random() * 12).toString().padStart(2, '0')}-${Math.floor(1 + Math.random() * 28).toString().padStart(2, '0')}`,
            paymentStatus: Math.random() > 0.6 ? 'Paid' : Math.random() > 0.5 ? 'Processing' : 'Pending',
            avatarColor: ['#00E676', '#2979FF', '#FFC107', '#ba68c8', '#FF5722', '#00BCD4'][Math.floor(Math.random() * 6)],
            performance: Math.random() > 0.9 ? 'Top Performer' : null
        };
    });

    return [...baseStaff, ...generated];
};

const StaffManagement = () => {
    // DATABASE INTEGRATION POINT:
    // Use the useStaff() context to fetch and manage persistent data.
    // Replace generateMockStaff() calls with actual state from PostgreSQL.
    const { staffList, addStaffMember, updateStaffMember, deleteStaffMember, isLoading: isStaffLoading } = useStaff();

    const [activeTab, setActiveTab] = useState('overview');
    const { data: stats, actions } = useAdmin();
    const [searchTerm, setSearchTerm] = useState('');
    const [shiftFilter, setShiftFilter] = useState('All');

    const staff = staffList || [];

    // --- ATTENDANCE STATE ---
    const [attendanceData, setAttendanceData] = useState(() => {
        // Generate comprehensive mock history for the last 15 days
        const mockStaffList = generateMockStaff();
        const mockData = [];
        const today = new Date();

        for (let i = 0; i <= 15; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dateStr = d.toLocaleDateString();

            mockStaffList.forEach(s => {
                const isPresent = Math.random() > 0.15; // 85% attendance rate
                if (!isPresent && i !== 0) return; // leave past days missing if absent

                let checkInTime = '08:00 AM';
                let checkOutTime = '08:00 PM';

                if (s.shift === 'Shift 2') {
                    checkInTime = '08:00 PM';
                    checkOutTime = '08:00 AM';
                } else if (s.shift === 'Both') {
                    if (Math.random() > 0.5) {
                        checkInTime = '08:00 AM'; checkOutTime = '08:00 PM';
                    } else {
                        checkInTime = '08:00 PM'; checkOutTime = '08:00 AM';
                    }
                }

                let checkIn = checkInTime;
                let checkOut = (i === 0 && Math.random() > 0.5) ? '--' : checkOutTime;
                let status = (i === 0 && checkOut === '--') ? 'Active' : 'Completed';

                if (isPresent || i === 0) {
                    mockData.push({
                        id: s.id,
                        name: s.name,
                        role: s.role,
                        checkIn: checkIn,
                        checkOut: checkOut,
                        status: status,
                        date: dateStr
                    });
                }
            });
        }
        return mockData;
    });
    const [currentLogDate, setCurrentLogDate] = useState(new Date());
    const [selectedPunchEmp, setSelectedPunchEmp] = useState('');
    const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
    const [attendanceForm, setAttendanceForm] = useState({ empId: '', checkIn: '', checkOut: '', status: 'Active', date: '' });
    const [searchTermAttendance, setSearchTermAttendance] = useState('');

    // --- MODAL & FORM STATE ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [staffForm, setStaffForm] = useState({ name: '', role: 'Valet', phone: '', email: '', salary: '', ot: '', bonus: '' });

    // --- HANDLERS ---
    const openAddModal = () => {
        setEditingId(null);
        setStaffForm({ name: '', role: 'Valet', phone: '', email: '', salary: '', ot: '', bonus: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (staffMember) => {
        setEditingId(staffMember.id);
        setStaffForm({
            name: staffMember.name,
            role: staffMember.role,
            phone: staffMember.phone,
            email: staffMember.email,
            salary: staffMember.salary,
            ot: staffMember.ot || 0,
            bonus: staffMember.bonus || 0
        });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingId(null);
    };

    const handleSaveStaff = () => {
        if (!staffForm.name || !staffForm.phone || !staffForm.email || !staffForm.salary) return;

        const salary = parseInt(staffForm.salary) || 0;
        const ot = parseInt(staffForm.ot) || 0;
        const bonus = parseInt(staffForm.bonus) || 0;

        if (editingId) {
            // EDIT MODE: Update existing staff member
            actions.updateStaff(editingId, { ...staffForm, salary, ot, bonus });
        } else {
            // ADD MODE: Create new staff member
            const shiftMapping = {
                'Shift 1': '08:00 - 20:00',
                'Shift 2': '20:00 - 08:00',
                'Both': '08:00 - 20:00'
            };
            
            actions.addStaff({
                ...staffForm,
                salary,
                ot,
                bonus,
                shift: staffForm.shift ? shiftMapping[staffForm.shift] : '08:00 - 20:00'
            });
        }
        closeModal();
    };

    const handleDeleteStaff = (id) => {
        const member = staff.find(s => s.id === id);
        if (window.confirm(`Are you sure you want to remove ${member?.name || 'this staff member'}?`)) {
            actions.deleteStaff(id);
        }
    };

    const handlePaySalary = (id) => {
        const member = staff.find(s => s.id === id);
        if (window.confirm(`Confirm salary payment of ${formatCurrency(member.salary + (member.ot || 0) + (member.bonus || 0) - (member.deductions || 0))} to ${member.name}?`)) {
            actions.updateStaff(id, { paymentStatus: 'Paid' });
            alert(`Salary payment for ${member.name} processed successfully!`);
        }
    };

    const handlePayAll = () => {
        const pendingCount = staff.filter(s => s.paymentStatus !== 'Paid').length;
        if (pendingCount === 0) return alert('All salaries are already paid.');
        
        if (window.confirm(`Are you sure you want to process payroll for ${pendingCount} employees? This action will initiate bank transfers.`)) {
            staff.forEach(s => {
                if (s.paymentStatus !== 'Paid') {
                    actions.updateStaff(s.id, { paymentStatus: 'Paid' });
                }
            });
            alert(`Successfully processed payroll for ${pendingCount} employees.`);
        }
    };

    // --- ATTENDANCE HANDLERS ---
    const handlePrevDate = () => {
        setCurrentLogDate(prev => {
            const next = new Date(prev);
            next.setDate(next.getDate() - 1);
            // Limit to 15 days back
            const fifteenDaysAgo = new Date();
            fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);
            if (next < fifteenDaysAgo) return prev;
            return next;
        });
    };

    const handleNextDate = () => {
        setCurrentLogDate(prev => {
            const next = new Date(prev);
            next.setDate(next.getDate() + 1);
            // Limit to today
            if (next > new Date()) return prev;
            return next;
        });
    };

    const handlePunch = (type) => {
        if (!selectedPunchEmp) return alert('Please select an employee to punch.');

        const emp = staff.find(s => s.id === parseInt(selectedPunchEmp));
        if (!emp) return;

        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        setAttendanceData(prev => {
            const existingLog = prev.find(log => log.id === emp.id && log.date === now.toLocaleDateString());

            if (existingLog) {
                if (type === 'IN') {
                    alert('Employee has already punched in today.');
                    return prev;
                } else {
                    // PUNCH OUT
                    return prev.map(log => log.id === emp.id && log.date === now.toLocaleDateString()
                        ? { ...log, checkOut: timeStr, status: 'Completed' }
                        : log
                    );
                }
            } else {
                if (type === 'OUT') {
                    alert('Employee must punch in first.');
                    return prev;
                } else {
                    // PUNCH IN
                    return [{
                        id: emp.id,
                        name: emp.name,
                        role: emp.role,
                        checkIn: timeStr,
                        checkOut: '--',
                        status: 'Active',
                        hours: '0',
                        date: now.toLocaleDateString()
                    }, ...prev];
                }
            }
        });
        setSelectedPunchEmp('');
    };

    const openManualAttendance = () => {
        // Default to a 24h format string for time inputs
        setAttendanceForm({ empId: '', checkIn: '', checkOut: '', status: 'Active', date: currentLogDate.toLocaleDateString() });
        setIsAttendanceModalOpen(true);
    };

    const openEditAttendanceLog = (log) => {
        // Attempt to parse 'hh:mm AM' into 'HH:MM' for standard <input type="time" />
        const parseTime = (time12h) => {
            if (!time12h || time12h === '--') return '';
            const match = time12h.match(/(\d+):(\d+)\s*(AM|PM)/i);
            if (!match) return time12h; // fallback
            let [_, hours, mins, modifier] = match;
            if (modifier.toUpperCase() === 'PM' && hours !== '12') hours = parseInt(hours, 10) + 12;
            if (modifier.toUpperCase() === 'AM' && hours === '12') hours = '00';
            return `${hours.toString().padStart(2, '0')}:${mins}`;
        };

        setAttendanceForm({
            empId: log.id,
            checkIn: parseTime(log.checkIn),
            checkOut: parseTime(log.checkOut),
            status: log.status === 'Not Punched In' ? 'Active' : log.status,
            date: currentLogDate.toLocaleDateString()
        });
        setIsAttendanceModalOpen(true);
    };

    const handleSaveManualLog = () => {
        if (!attendanceForm.empId || !attendanceForm.checkIn) return;

        const emp = staff.find(s => s.id === parseInt(attendanceForm.empId));
        if (!emp) return;

        // Convert 24hr string to 12hr localized string
        const formatTime = (time24h) => {
            if (!time24h) return '--';
            const [hours, mins] = time24h.split(':');
            const d = new Date();
            d.setHours(hours, mins);
            return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        };

        const newLog = {
            id: emp.id,
            name: emp.name,
            role: emp.role,
            checkIn: attendanceForm.checkIn.includes('M') ? attendanceForm.checkIn : formatTime(attendanceForm.checkIn),
            checkOut: attendanceForm.checkOut.includes('M') ? attendanceForm.checkOut : formatTime(attendanceForm.checkOut),
            status: attendanceForm.status,
            date: attendanceForm.date
        };

        // If log already exists exactly on this date, update it. Otherwise add new.
        setAttendanceData(prev => {
            const existingIndex = prev.findIndex(log => log.id === emp.id && log.date === newLog.date);
            if (existingIndex >= 0) {
                const updated = [...prev];
                updated[existingIndex] = newLog;
                return updated;
            }
            return [newLog, ...prev];
        });

        setIsAttendanceModalOpen(false);
    };

    // --- DERIVED METRICS (useMemo) ---
    const financialMetrics = useMemo(() => {
        const stats = {
            totalPayroll: 0,
            totalOT: 0,
            totalBonus: 0,
            totalDeductions: 0,
            deptCosts: {}
        };

        staff.forEach(s => {
            stats.totalPayroll += s.salary;
            stats.totalOT += s.ot;
            stats.totalBonus += s.bonus || 0;
            stats.totalDeductions += s.deductions;

            const dept = s.role.split(' ')[0];
            if (!stats.deptCosts[dept]) stats.deptCosts[dept] = { total: 0, count: 0 };
            stats.deptCosts[dept].total += s.salary + s.ot + (s.bonus || 0);
            stats.deptCosts[dept].count += 1;
        });

        const deptChartData = Object.keys(stats.deptCosts).map(key => ({
            name: key,
            value: stats.deptCosts[key].total,
            count: stats.deptCosts[key].count,
            color: key === 'Valet' ? '#00E676' :
                key === 'Security' ? '#2979FF' :
                    key === 'Admin' ? '#ba68c8' :
                        key === 'Maintenance' ? '#FFC107' : '#FF5722'
        }));

        const pieData = [
            { name: 'Base Salary', value: stats.totalPayroll, amount: formatCurrency(stats.totalPayroll), color: '#00E676' },
            { name: 'Overtime', value: stats.totalOT, amount: formatCurrency(stats.totalOT), color: '#FFC107' },
            { name: 'Bonuses', value: stats.totalBonus, amount: formatCurrency(stats.totalBonus), color: '#2979FF' },
        ];

        return { ...stats, deptChartData, pieData };
    }, [staff]);

    const calculateHours = (checkIn, checkOut) => {
        if (!checkIn || checkIn === '--') return '-';

        // Parse "10:15 AM" -> Date object snippet
        const parseTimeStr = (tStr) => {
            if (!tStr || tStr === '--') return null;
            const match = tStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
            if (!match) return null;
            let [_, h, m, mod] = match;
            h = parseInt(h);
            if (mod.toUpperCase() === 'PM' && h !== 12) h += 12;
            if (mod.toUpperCase() === 'AM' && h === 12) h = 0;
            const d = new Date();
            d.setHours(h, parseInt(m), 0, 0);
            return d;
        };

        const inTime = parseTimeStr(checkIn);
        const outTime = parseTimeStr(checkOut) || new Date(); // If no checkout, use current time for running total

        if (!inTime) return '-';

        let diffMs = outTime - inTime;
        if (diffMs < 0) diffMs += 24 * 60 * 60 * 1000; // Handle overnight shifts

        const diffHrs = (diffMs / (1000 * 60 * 60)).toFixed(1);
        return `${diffHrs}h`;
    };

    const computedAttendanceLogs = useMemo(() => {
        const targetDateStr = currentLogDate.toLocaleDateString();

        return staff.map(emp => {
            const existingLog = attendanceData.find(log => log.id === emp.id && log.date === targetDateStr);

            if (existingLog) {
                return {
                    ...existingLog,
                    hours: calculateHours(existingLog.checkIn, existingLog.checkOut)
                };
            } else {
                return {
                    id: emp.id,
                    name: emp.name,
                    role: emp.role,
                    checkIn: 'Active →',
                    checkOut: 'Active →',
                    status: 'Not Punched In',
                    hours: '-',
                    date: targetDateStr
                };
            }
        }).filter(log => 
            log.name.toLowerCase().includes(searchTermAttendance.toLowerCase()) || 
            log.role.toLowerCase().includes(searchTermAttendance.toLowerCase())
        );
    }, [staff, attendanceData, currentLogDate, searchTermAttendance]);

    // CORRECTED: Derive workforce stats from actual attendance for the current view date
    const currentDayStats = useMemo(() => {
        const targetDateStr = currentLogDate.toLocaleDateString();
        const logs = staff.map(emp => {
            const existingLog = attendanceData.find(log => log.id === emp.id && log.date === targetDateStr);
            return existingLog || { status: 'Not Punched In' };
        });

        return {
            onDuty: logs.filter(l => l.status === 'Active').length,
            onBreak: logs.filter(l => l.status === 'Late' || l.status === 'Busy').length, // Assuming late/busy means on-site but maybe on break
            offShift: logs.filter(l => l.status === 'Not Punched In' || l.status === 'Completed').length,
            totalHours: computedAttendanceLogs.reduce((acc, log) => acc + (log.hours !== '-' ? parseFloat(log.hours) : 0), 0).toFixed(1),
            staffCount: computedAttendanceLogs.filter(log => log.status !== 'Not Punched In').length
        };
    }, [staff, attendanceData, currentLogDate, computedAttendanceLogs]);

    // --- FILTERS ---
    const filteredStaff = staff.filter(s =>
        (s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.role.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (shiftFilter === 'All' || s.shift === shiftFilter)
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '25px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Staff Management</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '8px' }}>
                        <p style={{ color: '#888', fontSize: '0.9rem' }}>{staff.length} Active Employees</p>
                        <div style={{ width: '1px', height: '14px', background: '#333' }}></div>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                            <span style={{ color: '#00E676' }}>On Duty: {currentDayStats.onDuty}</span>
                            <span style={{ color: '#FFC107' }}>On Break: {currentDayStats.onBreak}</span>
                            <span style={{ color: '#888' }}>Off Shift: {currentDayStats.offShift}</span>
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {[
                        { id: 'overview', label: 'Staff Directory' },
                        { id: 'financials', label: 'Financials & Payroll' },
                        { id: 'attendance', label: 'Attendance Logs' }
                    ].map(tab => (
                        <button 
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)} 
                            className="glass-btn" 
                            style={{ 
                                padding: '8px 18px', 
                                borderRadius: '7px', 
                                background: activeTab === tab.id ? '#fff' : 'transparent', 
                                color: activeTab === tab.id ? '#000' : '#888',
                                border: 'none',
                                fontWeight: 'bold',
                                fontSize: '0.85rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', paddingRight: '5px' }}>

                {/* 1. STAFF LIST OVERVIEW */}
                {activeTab === 'overview' && (
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', gap: '10px', flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '0 15px', borderRadius: '8px', flex: 1, maxWidth: '400px', border: '1px solid #333' }}>
                                    <Search size={18} color="#666" />
                                    <input
                                        type="text"
                                        placeholder="Search by name, role, or ID..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        style={{ background: 'transparent', border: 'none', padding: '10px', color: '#fff', width: '100%', outline: 'none', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <select
                                    value={shiftFilter}
                                    onChange={(e) => setShiftFilter(e.target.value)}
                                    style={{ padding: '10px 15px', background: 'rgba(0,0,0,0.3)', color: '#fff', border: '1px solid #333', borderRadius: '8px', outline: 'none', fontSize: '0.85rem' }}
                                >
                                    <option value="All" style={{ background: '#1a1a1a' }}>All Shifts</option>
                                    <option value="Shift 1" style={{ background: '#1a1a1a' }}>Shift 1 (8am - 8pm)</option>
                                    <option value="Shift 2" style={{ background: '#1a1a1a' }}>Shift 2 (8pm - 8am)</option>
                                    <option value="Both" style={{ background: '#1a1a1a' }}>Full Rotation</option>
                                </select>
                                <button className="glass-btn" style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
                                    <Filter size={16} /> Advanced Filters
                                </button>
                            </div>
                            <button
                                onClick={openAddModal}
                                style={{ padding: '10px 20px', background: '#00E676', color: '#000', borderRadius: '8px', border: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginLeft: '20px', fontSize: '0.9rem' }}
                            >
                                <Plus size={18} /> Add Employee
                            </button>
                        </div>

                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid #333' }}>
                                    <tr>
                                        <th style={{ padding: '15px', color: '#888' }}>NAME</th>
                                        <th style={{ padding: '15px', color: '#888' }}>ROLE</th>
                                        <th style={{ padding: '15px', color: '#888' }}>SHIFT</th>
                                        <th style={{ padding: '15px', color: '#888' }}>CONTACT</th>
                                        <th style={{ padding: '15px', color: '#888' }}>JOINED</th>
                                        <th style={{ padding: '15px', color: '#888' }}>STATUS</th>
                                        <th style={{ padding: '15px', color: '#888' }}>ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStaff.map(s => (
                                        <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{ position: 'relative' }}>
                                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: s.avatarColor || '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#000', border: '2px solid rgba(255,255,255,0.1)' }}>
                                                        {s.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    {s.performance === 'Top Performer' && (
                                                        <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', background: '#FFC107', borderRadius: '50%', padding: '2px' }} title="Top Performer">
                                                            <Award size={10} color="#000" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        {s.name}
                                                        {s.performance === 'Top Performer' && <span style={{ fontSize: '0.6rem', color: '#FFC107', background: 'rgba(255, 193, 7, 0.1)', padding: '1px 5px', borderRadius: '10px' }}>PRO</span>}
                                                    </div>
                                                    <div style={{ fontSize: '0.75rem', color: '#666', letterSpacing: '0.5px' }}>ID: EMP-{s.id.toString().padStart(3, '0')}</div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#ccc' }}>
                                                    {s.role.includes('Security') ? <Shield size={16} color="#2979FF" /> :
                                                        s.role.includes('Valet') ? <CheckCircle size={16} color="#00E676" /> :
                                                            s.role.includes('Manager') ? <Award size={16} color="#ba68c8" /> : 
                                                                s.role.includes('Maintenance') ? <Filter size={16} color="#FFC107" /> : <Users size={16} color="#888" />}
                                                    {s.role}
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ fontSize: '0.85rem', color: s.shift === 'Both' ? '#ba68c8' : '#aaa', fontWeight: s.shift === 'Both' ? 'bold' : 'normal' }}>
                                                    {s.shift}
                                                </div>
                                                <div style={{ fontSize: '0.7rem', color: '#555' }}>
                                                    {s.shift === 'Shift 1' ? '08:00 - 20:00' : s.shift === 'Shift 2' ? '20:00 - 08:00' : 'Flexible'}
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                                    <span style={{ fontSize: '0.85rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '5px' }}><Phone size={10} color="#666" /> {s.phone}</span>
                                                    <span style={{ fontSize: '0.75rem', color: '#888', display: 'flex', alignItems: 'center', gap: '5px' }}><Mail size={10} color="#666" /> {s.email}</span>
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px', color: '#888', fontSize: '0.85rem' }}>
                                                {new Date(s.joinDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <span style={{
                                                    padding: '5px 12px',
                                                    borderRadius: '6px',
                                                    fontSize: '0.75rem',
                                                    fontWeight: '800',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px',
                                                    background: s.status === 'On-Duty' ? '#00E676' :
                                                        s.status === 'Busy' ? 'rgba(255, 87, 34, 0.1)' : 'rgba(255,255,255,0.05)',
                                                    color: s.status === 'On-Duty' ? '#000' :
                                                        s.status === 'Busy' ? '#FF5722' : '#888',
                                                    boxShadow: s.status === 'On-Duty' ? '0 2px 8px rgba(0, 230, 118, 0.3)' : 'none'
                                                }}>
                                                    {s.status === 'On-Duty' ? 'Clocked In' : s.status}
                                                </span>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button onClick={() => openEditModal(s)} style={{ padding: '5px 12px', borderRadius: '4px', border: '1px solid #444', background: 'transparent', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Edit</button>
                                                    <button onClick={() => handleDeleteStaff(s.id)} style={{ padding: '5px 12px', borderRadius: '4px', border: '1px solid #FF5252', background: 'transparent', color: '#FF5252', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>Remove</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* 2. FINANCIALS DASHBOARD */}
                {activeTab === 'financials' && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                        {/* Top Metrics */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
                            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ color: '#888', display: 'flex', alignItems: 'center', gap: '8px' }}><DollarSign size={16} /> Total Monthly Payroll</div>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>₹{(financialMetrics.totalPayroll / 100000).toFixed(1)}L</div>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>Base Salaries</div>
                            </div>
                            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ color: '#888', display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={16} /> Overtime Payout</div>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(financialMetrics.totalOT)}</div>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>This Month</div>
                            </div>
                            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ color: '#888', display: 'flex', alignItems: 'center', gap: '8px' }}><TrendingUp size={16} /> Avg Salary</div>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(Math.floor(financialMetrics.totalPayroll / staff.length))}</div>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>Per Employee</div>
                            </div>
                            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ color: '#888', display: 'flex', alignItems: 'center', gap: '8px' }}><Briefcase size={16} /> Total Deductions</div>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>{formatCurrency(financialMetrics.totalDeductions)}</div>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>PF / Tax</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px', height: '350px' }}>
                            {/* Department Breakdown */}
                            <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Department-wise Cost Distribution</h3>
                                <div style={{ flex: 1 }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={financialMetrics.deptChartData}>
                                            <XAxis dataKey="name" stroke="#555" />
                                            <YAxis stroke="#555" tickFormatter={(val) => `₹${val / 1000}k`} />
                                            <Tooltip
                                                contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '8px' }}
                                                formatter={(val, name, props) => [
                                                    <div key="tip">
                                                        <div style={{ color: '#fff', fontWeight: 'bold' }}>{formatCurrency(val)}</div>
                                                        <div style={{ color: '#888', fontSize: '0.75rem' }}>Staff Count: {props.payload.count}</div>
                                                    </div>,
                                                    'Budget Allocation'
                                                ]}
                                            />
                                            <Bar dataKey="value" fill="#00E676" radius={[4, 4, 0, 0]}>
                                                {financialMetrics.deptChartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Workforce Expenses Donut */}
                            <div className="glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <h3 style={{ fontWeight: 'bold' }}>Budget Utilization</h3>
                                    <button className="glass-btn" style={{ fontSize: '0.8rem', padding: '5px 10px', background: '#00E676', color: '#000', borderRadius: '6px' }}>Generate Report</button>
                                </div>
                                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <div style={{ position: 'relative', width: '220px', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <PieChart width={220} height={220}>
                                            <Pie
                                                data={financialMetrics.pieData}
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {financialMetrics.pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
                                                itemStyle={{ color: '#fff' }}
                                                formatter={(value) => formatCurrency(value)}
                                            />
                                        </PieChart>

                                        <div style={{ position: 'absolute', flexDirection: 'column', display: 'flex', alignItems: 'center' }}>
                                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{((financialMetrics.totalPayroll + financialMetrics.totalOT + financialMetrics.totalBonus) / 100000).toFixed(1)}L</span>
                                            <span style={{ fontSize: '0.8rem', color: '#888' }}>Total Spend</span>
                                        </div>
                                    </div>
                                    <div style={{ marginLeft: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        {financialMetrics.pieData.map((d, i) => (
                                            <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                                                    <div style={{ width: '8px', height: '8px', background: d.color, borderRadius: '2px' }} /> 
                                                    {d.name}
                                                </div>
                                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginLeft: '16px', color: '#ccc' }}>{d.amount}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Detailed Salary Slips Table */}
                        <div className="glass-card" style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Payroll Entries (All Staff)</h3>
                                <button 
                                    onClick={handlePayAll}
                                    style={{ padding: '8px 16px', background: '#00E676', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,230,118,0.2)' }}
                                >
                                    Pay All Pending
                                </button>
                            </div>
                            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                    <thead style={{ position: 'sticky', top: 0, background: 'var(--bg-secondary)', zIndex: 10 }}>
                                        <tr style={{ borderBottom: '1px solid #333' }}>
                                            <th style={{ padding: '10px', color: '#888' }}>ID</th>
                                            <th style={{ padding: '10px', color: '#888' }}>EMPLOYEE</th>
                                            <th style={{ padding: '10px', color: '#888' }}>BASE</th>
                                            <th style={{ padding: '10px', color: '#888' }}>OT</th>
                                            <th style={{ padding: '10px', color: '#888' }}>BONUS</th>
                                            <th style={{ padding: '10px', color: '#888' }}>NET PAY</th>
                                            <th style={{ padding: '10px', color: '#888' }}>STATUS</th>
                                            <th style={{ padding: '10px', color: '#888' }}>ACTION</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStaff.map(s => (
                                            <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <td style={{ padding: '15px', color: '#666', fontSize: '0.8rem' }}>#{s.id}</td>
                                                <td style={{ padding: '15px', fontWeight: '500' }}>{s.name} <div style={{ fontSize: '0.7rem', color: '#888' }}>{s.role}</div></td>
                                                <td style={{ padding: '15px' }}>{formatCurrency(s.salary)}</td>
                                                <td style={{ padding: '15px', color: '#FFC107' }}>{s.ot > 0 ? `+${formatCurrency(s.ot)}` : '-'}</td>
                                                <td style={{ padding: '15px', color: '#00E676' }}>{s.bonus > 0 ? `+${formatCurrency(s.bonus)}` : '-'}</td>
                                                <td style={{ padding: '15px', fontWeight: 'bold' }}>{formatCurrency(s.salary + s.ot + s.bonus - s.deductions)}</td>
                                                <td style={{ padding: '15px' }}>
                                                    <span style={{
                                                        padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px',
                                                        background: s.paymentStatus === 'Paid' ? 'rgba(0, 230, 118, 0.1)' : s.paymentStatus === 'Processing' ? 'rgba(41, 121, 255, 0.1)' : 'rgba(255, 193, 7, 0.1)',
                                                        color: s.paymentStatus === 'Paid' ? '#00E676' : s.paymentStatus === 'Processing' ? '#2979FF' : '#FFC107'
                                                    }}>
                                                        {s.paymentStatus || 'Pending'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '15px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                                                    <button onClick={() => openEditModal(s)} style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #444', background: 'transparent', color: '#fff', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer' }}>Edit</button>
                                                    {s.paymentStatus !== 'Paid' && (
                                                        <button
                                                            onClick={() => handlePaySalary(s.id)}
                                                            style={{
                                                                background: '#00E676', color: '#000', border: 'none', borderRadius: '4px',
                                                                padding: '5px 12px', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer'
                                                            }}
                                                        >
                                                            Pay Salary
                                                        </button>
                                                    )}
                                                    <button style={{ background: 'none', border: 'none', color: '#2979FF', cursor: 'pointer', padding: '5px' }} title="Download Payslip"><Download size={16} /></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* 3. ATTENDANCE LOGS */}
                {activeTab === 'attendance' && (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {/* Smart Punch Station */}
                        <div className="glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #00E676' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}><Clock color="#00E676" /> Digital Punch Station</h2>
                                <p style={{ color: '#888', fontSize: '0.9rem' }}>Fast-track employee check-ins for the active shift.</p>
                            </div>

                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <select
                                    value={selectedPunchEmp}
                                    onChange={(e) => setSelectedPunchEmp(e.target.value)}
                                    style={{ padding: '12px', borderRadius: '8px', border: '1px solid #333', background: 'rgba(0,0,0,0.3)', color: '#fff', outline: 'none', width: '250px', fontSize: '0.9rem' }}
                                >
                                    <option value="" style={{ background: '#1a1a1a' }}>-- Select Employee --</option>
                                    {staff.map(s => <option key={s.id} value={s.id} style={{ background: '#1a1a1a' }}>{s.name} ({s.role})</option>)}
                                </select>
                                <button
                                    onClick={() => handlePunch('IN')}
                                    style={{ padding: '12px 24px', background: '#00E676', color: '#000', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,230,118,0.2)', fontSize: '0.9rem' }}
                                >
                                    Punch In
                                </button>
                                <button
                                    onClick={() => handlePunch('OUT')}
                                    style={{ padding: '12px 24px', background: 'transparent', color: '#FF5252', borderRadius: '8px', border: '1px solid #FF5252', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem' }}
                                >
                                    Punch Out
                                </button>
                            </div>
                        </div>

                        {/* Logs Table */}
                        <div className="glass-card" style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <button onClick={handlePrevDate} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#fff', padding: '6px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                                            <ChevronLeft size={16} />
                                        </button>
                                        <div style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 'bold', minWidth: '100px', textAlign: 'center' }}>
                                            {currentLogDate.toLocaleDateString() === new Date().toLocaleDateString() ? "Today" : currentLogDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </div>
                                        <button onClick={handleNextDate} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#fff', padding: '6px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '0 12px', borderRadius: '6px', border: '1px solid #333', width: '250px' }}>
                                        <Search size={14} color="#666" />
                                        <input 
                                            type="text" 
                                            placeholder="Search logs..." 
                                            value={searchTermAttendance}
                                            onChange={(e) => setSearchTermAttendance(e.target.value)}
                                            style={{ background: 'transparent', border: 'none', padding: '8px', color: '#fff', fontSize: '0.85rem', outline: 'none' }}
                                        />
                                    </div>
                                </div>

                                <button onClick={openManualAttendance} style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', color: '#fff', borderRadius: '6px', border: '1px solid #333', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                                    <Plus size={16} /> Manual Entry
                                </button>
                            </div>
                            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr>
                                        <th style={{ padding: '10px', color: '#888' }}>STAFF</th>
                                        <th style={{ padding: '10px', color: '#888' }}>ROLE</th>
                                        <th style={{ padding: '10px', color: '#888' }}>CLOCK IN</th>
                                        <th style={{ padding: '10px', color: '#888' }}>CLOCK OUT</th>
                                        <th style={{ padding: '10px', color: '#888' }}>HOURS</th>
                                        <th style={{ padding: '10px', color: '#888' }}>STATUS</th>
                                        <th style={{ padding: '10px', color: '#888' }}>ACTION</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {computedAttendanceLogs.map((log, idx) => (
                                        <tr key={log.id + '-' + idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '15px', fontWeight: 'bold', color: '#fff' }}>{log.name}</td>
                                            <td style={{ padding: '15px', color: '#888', fontSize: '0.85rem' }}>{log.role}</td>
                                            <td style={{ padding: '15px', fontWeight: 'bold', color: log.checkIn !== '--' ? '#00E676' : '#444' }}>{log.checkIn}</td>
                                            <td style={{ padding: '15px', fontWeight: 'bold', color: log.checkOut !== '--' ? '#fff' : log.status === 'Active' ? '#00E676' : '#444' }}>
                                                {log.checkOut === '--' && log.status === 'Active' ? 
                                                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', fontWeight: '800' }}>
                                                        ACTIVE <span className="pulse-dot" style={{ width: '6px', height: '6px', background: '#00E676', borderRadius: '50%' }} />
                                                    </span> : log.checkOut}
                                            </td>
                                            <td style={{ padding: '15px', fontWeight: 'bold', color: parseFloat(log.hours) > 12 ? '#FFC107' : '#fff' }}>
                                                {log.hours}
                                                {parseFloat(log.hours) > 12 && <span style={{ marginLeft: '5px', fontSize: '0.65rem', background: 'rgba(255, 193, 7, 0.1)', color: '#FFC107', padding: '2px 4px', borderRadius: '4px' }}>OT+</span>}
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <span style={{
                                                    display: 'flex', alignItems: 'center', gap: '8px',
                                                    color: log.status === 'Active' ? '#00E676' : log.status === 'Late' ? '#FFC107' : log.status === 'Completed' ? '#fff' : '#666',
                                                    fontSize: '0.8rem',
                                                    fontWeight: '700',
                                                    background: 'rgba(255,255,255,0.03)',
                                                    padding: '5px 12px',
                                                    borderRadius: '6px',
                                                    width: 'fit-content',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px'
                                                }}>
                                                    {log.status === 'Active' ? <div className="pulse-dot" style={{ width: '8px', height: '8px', background: '#00E676', borderRadius: '50%' }} /> : 
                                                     log.status === 'Completed' ? <CheckCircle size={14} color="#00E676" /> : 
                                                     <AlertCircle size={14} />} 
                                                    {log.status}
                                                </span>
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <button onClick={() => openEditAttendanceLog(log)} style={{ padding: '5px 12px', borderRadius: '4px', border: '1px solid #444', background: 'transparent', color: '#fff', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer' }}>Edit Log</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {/* Summary Row */}
                                    <tr style={{ background: 'rgba(255,255,255,0.02)', borderTop: '2px solid #333' }}>
                                        <td colSpan={4} style={{ padding: '15px', color: '#888', fontSize: '0.85rem' }}>
                                            Total Attendance: <span style={{ color: '#fff', fontWeight: 'bold' }}>{currentDayStats.staffCount} Staff Members</span>
                                        </td>
                                        <td colSpan={3} style={{ padding: '15px', color: '#888', fontSize: '0.85rem', textAlign: 'right' }}>
                                            Total Workforce Hours: <span style={{ color: '#00E676', fontWeight: 'bold' }}>{currentDayStats.totalHours}h</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* ADD / EDIT STAFF MODAL */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(5px)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }} onClick={closeModal}>
                    <div
                        className="glass-card"
                        style={{ width: '500px', padding: '30px', border: '1px solid #333' }}
                        onClick={e => e.stopPropagation()}
                    >
                        <h2 style={{ marginBottom: '20px', fontSize: '1.5rem', fontWeight: 'bold' }}>{editingId ? 'Edit Staff Details' : 'Add New Staff Member'}</h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div>
                                <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Full Name</label>
                                <input
                                    type="text"
                                    value={staffForm.name}
                                    onChange={e => setStaffForm({ ...staffForm, name: e.target.value })}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                    placeholder="Enter full name"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Role</label>
                                <select
                                    value={staffForm.role}
                                    onChange={e => setStaffForm({ ...staffForm, role: e.target.value })}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                >
                                    {['Valet', 'Security', 'Maintenance', 'Cleaning', 'Admin', 'Manager'].map(r => (
                                        <option key={r} value={r} style={{ background: '#222' }}>{r}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Base Salary (₹)</label>
                                    <input
                                        type="number"
                                        value={staffForm.salary}
                                        onChange={e => setStaffForm({ ...staffForm, salary: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                        placeholder="0"
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Overtime (₹)</label>
                                    <input
                                        type="number"
                                        value={staffForm.ot}
                                        onChange={e => setStaffForm({ ...staffForm, ot: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,193,7,0.05)', border: '1px solid #FFC107', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                        placeholder="0"
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Bonus (₹)</label>
                                    <input
                                        type="number"
                                        value={staffForm.bonus}
                                        onChange={e => setStaffForm({ ...staffForm, bonus: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(0,230,118,0.05)', border: '1px solid #00E676', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Phone</label>
                                    <input
                                        type="text"
                                        value={staffForm.phone}
                                        onChange={e => setStaffForm({ ...staffForm, phone: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                        placeholder="+91..."
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Email</label>
                                    <input
                                        type="email"
                                        value={staffForm.email}
                                        onChange={e => setStaffForm({ ...staffForm, email: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                        placeholder="email@example.com"
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button
                                    onClick={handleSaveStaff}
                                    style={{ flex: 1, padding: '12px', background: '#00E676', color: '#000', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    {editingId ? 'Save Changes' : 'Add Staff'}
                                </button>
                                <button
                                    onClick={closeModal}
                                    style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* MANUAL ATTENDANCE MODAL */}
            {isAttendanceModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
                    zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }} onClick={() => setIsAttendanceModalOpen(false)}>
                    <div className="glass-card" style={{ width: '450px', padding: '30px', border: '1px solid #333' }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '20px', fontSize: '1.5rem', fontWeight: 'bold', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Manual Attendance Entry</h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div>
                                <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Select Employee</label>
                                <select
                                    value={attendanceForm.empId}
                                    onChange={(e) => setAttendanceForm({ ...attendanceForm, empId: e.target.value })}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                >
                                    <option value="">-- Choose Staff --</option>
                                    {staff.map(s => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
                                </select>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Check In Time</label>
                                    <input
                                        type="time"
                                        value={attendanceForm.checkIn}
                                        onChange={e => setAttendanceForm({ ...attendanceForm, checkIn: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Check Out Time</label>
                                    <input
                                        type="time"
                                        value={attendanceForm.checkOut}
                                        onChange={e => setAttendanceForm({ ...attendanceForm, checkOut: e.target.value })}
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', color: '#888', marginBottom: '5px', fontSize: '0.9rem' }}>Shift Status</label>
                                <select
                                    value={attendanceForm.status}
                                    onChange={(e) => setAttendanceForm({ ...attendanceForm, status: e.target.value })}
                                    style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' }}
                                >
                                    <option value="Active" style={{ background: '#1a1a1a' }}>Active</option>
                                    <option value="Completed" style={{ background: '#1a1a1a' }}>Completed</option>
                                    <option value="Late" style={{ background: '#1a1a1a' }}>Late</option>
                                    <option value="Absent" style={{ background: '#1a1a1a' }}>Absent</option>
                                    <option value="Not Punched In" style={{ background: '#1a1a1a' }}>Not Punched In (Reset)</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button onClick={handleSaveManualLog} style={{ flex: 1, padding: '12px', background: '#2979FF', color: '#fff', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Save Entry</button>
                                <button onClick={() => setIsAttendanceModalOpen(false)} style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StaffManagement;
