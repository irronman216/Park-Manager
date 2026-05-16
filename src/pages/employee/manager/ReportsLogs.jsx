import React, { useState } from 'react';
import { 
    FileText, Download, Calendar, Filter, 
    Search, ChevronRight, FileCheck, FileWarning,
    History, BarChart3, ArrowUpRight
} from 'lucide-react';

const ReportsLogs = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const recentReports = [
        { id: 'REP-1024', name: 'Weekly Operational Summary', type: 'System', date: '2026-05-15', size: '2.4 MB', status: 'Generated' },
        { id: 'REP-1023', name: 'Incident Log - Shift A', type: 'Security', date: '2026-05-15', size: '1.1 MB', status: 'Generated' },
        { id: 'REP-1022', name: 'Inventory Consumption Report', type: 'Maintenance', date: '2026-05-14', size: '3.5 MB', status: 'Archived' },
        { id: 'REP-1021', name: 'Valet Revenue & Efficiency', type: 'Finance', date: '2026-05-14', size: '4.2 MB', status: 'Archived' },
        { id: 'REP-1020', name: 'Facility Health Audit', type: 'Compliance', date: '2026-05-13', size: '5.6 MB', status: 'Archived' },
    ];

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
            {/* LEFT: LOGS & HISTORY */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                                <History size={22} color="#E91E63" />
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Activity Audit Logs</h2>
                                <p style={{ fontSize: '0.8rem', color: '#666' }}>Full history of system actions and manager overrides</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Calendar size={14} /> Last 7 Days
                            </button>
                            <button style={{ padding: '8px 16px', background: '#E91E63', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Download size={14} /> Export All
                            </button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { time: '14:22', user: 'Manager', action: 'Overrode Barrier B2', target: 'GATE-04', severity: 'info' },
                            { time: '13:45', user: 'System', action: 'Thermal Threshold Exceeded', target: 'Level B3 Zone', severity: 'warning' },
                            { time: '12:30', user: 'Admin', action: 'Modified Shift Roster', target: 'Shift 02', severity: 'info' },
                            { time: '11:15', user: 'Security', action: 'Manual Gate Trigger', target: 'Exit Ramp A', severity: 'info' },
                            { time: '09:00', user: 'System', action: 'Backup Battery Low', target: 'SNS-B2-045', severity: 'warning' },
                        ].map((log, idx) => (
                            <div key={idx} style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ color: '#555', fontSize: '0.85rem', fontWeight: 'bold', minWidth: '50px' }}>{log.time}</div>
                                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: log.severity === 'warning' ? '#FFC107' : '#2979FF' }}></div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.9rem', color: '#fff' }}>{log.action} <span style={{ color: '#555' }}>on</span> {log.target}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#888' }}>Triggered by: {log.user}</p>
                                </div>
                                <button style={{ background: 'none', border: 'none', color: '#444', cursor: 'pointer' }}><ChevronRight size={18} /></button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT: GENERATED REPORTS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', padding: '24px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FileCheck size={18} color="#00E676" /> Recent Reports
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {recentReports.map((rep, idx) => (
                            <div key={idx} style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#E91E63', background: 'rgba(233, 30, 99, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>{rep.type}</span>
                                    <span style={{ fontSize: '0.7rem', color: '#555' }}>{rep.date}</span>
                                </div>
                                <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#fff', marginBottom: '4px' }}>{rep.name}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.7rem', color: '#666' }}>{rep.size}</span>
                                    <button style={{ background: 'none', border: 'none', color: '#2979FF', cursor: 'pointer', padding: '5px' }}><Download size={16} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ background: 'linear-gradient(135deg, rgba(41, 121, 255, 0.1), transparent)', border: '1px solid rgba(41, 121, 255, 0.2)', borderRadius: '20px', padding: '24px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Generate Custom Report</h3>
                    <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '1.5rem' }}>Select date range and data modules to generate a compiled PDF.</p>
                    <button style={{ width: '100%', padding: '12px', background: '#2979FF', border: 'none', borderRadius: '10px', color: '#fff', fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer' }}>
                        Start Custom Export
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReportsLogs;
