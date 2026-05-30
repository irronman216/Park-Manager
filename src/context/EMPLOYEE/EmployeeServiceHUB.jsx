import React, { createContext, useContext, useState, useEffect } from 'react';

const EmployeeServiceHubContext = createContext();

export const useEmployeeServiceHub = () => {
    const context = useContext(EmployeeServiceHubContext);
    if (!context) {
        throw new Error('useEmployeeServiceHub must be used within a EmployeeServiceHubProvider');
    }
    return context;
};

export const EmployeeServiceHubProvider = ({ children }) => {
    // ==========================================
    // 1. HARDWARE ALERTS (Faults Table)
    // PostgreSQL Schema:
    // CREATE TABLE hardware_alerts (
    //     id SERIAL PRIMARY KEY,
    //     device VARCHAR(50) NOT NULL,
    //     mac VARCHAR(20) NOT NULL,
    //     loc VARCHAR(100) NOT NULL,
    //     severity VARCHAR(20) NOT NULL,
    //     error VARCHAR(50) NOT NULL,
    //     time_down VARCHAR(20) NOT NULL,
    //     type VARCHAR(20) NOT NULL,
    //     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    // );
    // ==========================================
    const [faults, setFaults] = useState([
        { id: 1, device: 'GATE-B-CAM', mac: '8A:B2:C4:DE:90:11', loc: 'North Exit Ramp', severity: 'CRITICAL', error: 'VIDEO_LOSS_TIMEOUT', timeDown: '14m', type: 'Camera' },
        { id: 2, device: 'SNS-B2-045', mac: 'BC:88:E2:C4:44:90', loc: 'Level B2 • Slot 45', severity: 'WARNING', error: 'LOW_BATTERY', timeDown: '2h', type: 'Sensor' },
        { id: 3, device: 'BARRIER-01', mac: '00:1A:2B:3C:4D:5E', loc: 'Main Entrance', severity: 'OFFLINE', error: 'NO_PING_TIMEOUT', timeDown: '5m', type: 'Barrier' },
        { id: 4, device: 'SNS-A1-102', mac: 'CC:99:A1:B2:C3:D4', loc: 'Level A1 • Slot 102', severity: 'WARNING', error: 'SIGNAL_INTERFERENCE', timeDown: '31m', type: 'Sensor' }
    ]);

    // ==========================================
    // 2. WORK ORDER LOGS (Work Orders Table)
    // PostgreSQL Schema:
    // CREATE TABLE work_orders (
    //     id VARCHAR(20) PRIMARY KEY, -- e.g., 'WO-9921'
    //     time VARCHAR(20) NOT NULL,
    //     type VARCHAR(50) NOT NULL,
    //     tech VARCHAR(50) NOT NULL,
    //     duration VARCHAR(20) NOT NULL,
    //     outcome VARCHAR(20) NOT NULL,
    //     cost DECIMAL(10,2),
    //     plate VARCHAR(20),
    //     parts TEXT[], -- Array of parts used
    //     before_img VARCHAR(255),
    //     after_img VARCHAR(255),
    //     date_tag VARCHAR(20), -- For quick filtering ('Today', 'Last 7 Days')
    //     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    // );
    // ==========================================
    const [logs, setLogs] = useState([
        { id: 'WO-9921', time: '14:30 PM', type: 'WASH & DETAIL', tech: 'Anil K.', duration: '45m', outcome: 'Resolved', cost: 1200.00, plate: 'MH-04-EV-2024', parts: ['Eco-Foam XL', 'Microfiber Pack'], before: 'https://placehold.co/600x400/111/444?text=PRE-SERVICE+CAR', after: 'https://placehold.co/600x400/111/444?text=POST-SERVICE+CAR', date_tag: 'Today' },
        { id: 'WO-9918', time: '12:15 PM', type: 'EV CONNECTION', tech: 'Suresh V.', duration: '12m', outcome: 'Resolved', cost: 450.00, plate: 'DL-01-XX-1102', parts: ['Level 2 Connector Head'], before: 'https://placehold.co/600x400/111/444?text=PRE-SERVICE+EV', after: 'https://placehold.co/600x400/111/444?text=POST-SERVICE+EV', date_tag: 'Today' }
    ]);

    // ==========================================
    // 3. EMPLOYEE SHIFTS (Shifts Table)
    // PostgreSQL Schema:
    // CREATE TABLE employee_shifts (
    //     id SERIAL PRIMARY KEY,
    //     emp_id VARCHAR(20) NOT NULL,
    //     date DATE NOT NULL,
    //     shift_type VARCHAR(20) NOT NULL, -- 'Morning', 'Evening', 'Night'
    //     clock_in VARCHAR(20),
    //     clock_out VARCHAR(20),
    //     hours_worked VARCHAR(20),
    //     tasks_completed INTEGER DEFAULT 0,
    //     status VARCHAR(20) NOT NULL -- 'Completed', 'Half Day', 'Absent'
    // );
    // ==========================================
    const [shifts, setShifts] = useState([
        { id: 1, date: '2026-05-12', shift_type: 'Morning', clock_in: '08:00 AM', clock_out: '04:00 PM', hours_worked: '8h 00m', tasks_completed: 12, status: 'Completed' },
        { id: 2, date: '2026-05-11', shift_type: 'Morning', clock_in: '08:05 AM', clock_out: '04:02 PM', hours_worked: '7h 57m', tasks_completed: 14, status: 'Completed' },
        { id: 3, date: '2026-05-10', shift_type: 'Evening', clock_in: '04:00 PM', clock_out: '12:00 AM', hours_worked: '8h 00m', tasks_completed: 10, status: 'Completed' },
        { id: 4, date: '2026-05-09', shift_type: 'Morning', clock_in: '08:00 AM', clock_out: '12:00 PM', hours_worked: '4h 00m', tasks_completed: 5, status: 'Half Day' },
        { id: 5, date: '2026-05-08', shift_type: 'Night', clock_in: '--:--', clock_out: '--:--', hours_worked: '0h 00m', tasks_completed: 0, status: 'Absent' },
    ]);

    // ==========================================
    // 4. UPCOMING SCHEDULE (Schedule Table)
    // PostgreSQL Schema:
    // CREATE TABLE employee_schedule (
    //     id SERIAL PRIMARY KEY,
    //     emp_id VARCHAR(20) NOT NULL,
    //     date VARCHAR(50) NOT NULL, -- e.g., 'Tomorrow · May 16' or ISO date
    //     shift_type VARCHAR(50) NOT NULL,
    //     location VARCHAR(100),
    //     status VARCHAR(20) NOT NULL -- 'Scheduled', 'Day Off', 'Leave'
    // );
    // ==========================================
    const [schedule, setSchedule] = useState([
        { id: 1, date: 'Tomorrow · May 16', shift_type: 'Morning · 08:00–16:00', location: 'EV Bay Zone · Level B1', status: 'Scheduled' },
        { id: 2, date: 'Sun · May 17', shift_type: 'Day Off', location: '--', status: 'Day Off' },
        { id: 3, date: 'Mon · May 18', shift_type: 'Evening · 16:00–00:00', location: 'Wash Station · Level B1', status: 'Scheduled' },
        { id: 4, date: 'Tue · May 19', shift_type: 'Morning · 08:00–16:00', location: 'EV Bay Zone · Level B1', status: 'Scheduled' },
    ]);

    // ==========================================
    // 5. PAYSLIPS (Payslips Table)
    // PostgreSQL Schema:
    // CREATE TABLE payslips (
    //     id SERIAL PRIMARY KEY,
    //     emp_id VARCHAR(20) NOT NULL,
    //     month VARCHAR(20) NOT NULL,
    //     base_pay DECIMAL(10,2) NOT NULL,
    //     overtime DECIMAL(10,2) DEFAULT 0,
    //     bonus DECIMAL(10,2) DEFAULT 0,
    //     deductions DECIMAL(10,2) DEFAULT 0,
    //     net_pay DECIMAL(10,2) NOT NULL,
    //     status VARCHAR(20) NOT NULL -- 'Pending', 'Paid'
    // );
    // ==========================================
    const [payslips, setPayslips] = useState([
        { id: 1, month: 'May 2026', base_pay: 22000, overtime: 1500, bonus: 500, deductions: 2200, net_pay: 21800, status: 'Pending' },
        { id: 2, month: 'April 2026', base_pay: 22000, overtime: 1000, bonus: 200, deductions: 2700, net_pay: 20500, status: 'Paid' },
        { id: 3, month: 'March 2026', base_pay: 22000, overtime: 1200, bonus: 300, deductions: 1400, net_pay: 22100, status: 'Paid' },
    ]);

    // ==========================================
    // 6. FACILITY STATS (Stats Table)
    // PostgreSQL Schema:
    // CREATE TABLE facility_stats (
    //     id SERIAL PRIMARY KEY,
    //     uptime VARCHAR(10) NOT NULL,
    //     anpr_online INTEGER NOT NULL,
    //     anpr_total INTEGER NOT NULL,
    //     barriers_online INTEGER NOT NULL,
    //     barriers_total INTEGER NOT NULL,
    //     sensors_online INTEGER NOT NULL,
    //     sensors_total INTEGER NOT NULL
    // );
    // ==========================================
    const [stats, setStats] = useState({
        uptime: '99.2%',
        anpr: { online: 12, total: 12, status: 'stable' },
        barriers: { online: 3, total: 4, status: 'fault' },
        sensors: { online: 418, total: 420, status: 'warning' }
    });

    const [isLoading, setIsLoading] = useState(true);

    // Simulated API Fetch
    useEffect(() => {
        const fetchDBData = async () => {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            setIsLoading(false);
        };
        fetchDBData();
    }, []);

    // Actions that would map to API requests
    const dispatchWorkOrder = (id, newLog) => {
        setFaults(prev => prev.filter(f => f.id !== id));
        setLogs(prev => [newLog, ...prev]);
    };

    const resolveFault = (id) => {
        setFaults(prev => prev.filter(f => f.id !== id));
    };

    const clockIn = async () => {
        // API call: UPDATE employee_shifts SET clock_in = NOW() WHERE date = TODAY
        console.log('Clocked In');
    };

    const clockOut = async () => {
        // API call: UPDATE employee_shifts SET clock_out = NOW() WHERE date = TODAY
        console.log('Clocked Out');
    };

    const requestLeave = async (date, reason) => {
        // API call: INSERT INTO leave_requests (date, reason) VALUES (...)
        console.log('Leave requested', { date, reason });
    };

    const value = {
        faults,
        logs,
        shifts,
        schedule,
        payslips,
        stats,
        isLoading,
        dispatchWorkOrder,
        resolveFault,
        clockIn,
        clockOut,
        requestLeave
    };

    return (
        <EmployeeServiceHubContext.Provider value={value}>
            {children}
        </EmployeeServiceHubContext.Provider>
    );
};
