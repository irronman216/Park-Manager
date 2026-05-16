import React, { useState } from 'react';
import { 
    TrendingUp, Users, Award, Star, Clock, 
    AlertTriangle, CheckCircle, Search, Filter,
    ChevronRight, ArrowUpRight, ArrowDownRight,
    Target, Zap, Activity
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

const StaffPerformance = () => {
    const { data: stats } = useAdmin();
    const [searchTerm, setSearchTerm] = useState('');

    const staffData = [
        { id: 401, name: 'Anil K.', role: 'Valet', rating: 4.9, tasks: 124, onTime: '98%', trend: '+12%', status: 'Top Performer' },
        { id: 402, name: 'Suresh V.', role: 'Security', rating: 4.7, tasks: 89, onTime: '95%', trend: '+5%', status: 'Consistent' },
        { id: 403, name: 'Priya S.', role: 'Service Hub', rating: 4.8, tasks: 110, onTime: '99%', trend: '+8%', status: 'Top Performer' },
        { id: 404, name: 'Rahul M.', role: 'Valet', rating: 4.2, tasks: 95, onTime: '88%', trend: '-2%', status: 'Needs Review' },
        { id: 405, name: 'Deepa K.', role: 'Maintenance', rating: 4.6, tasks: 78, onTime: '94%', trend: '+3%', status: 'Improving' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* OVERVIEW STATS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                {[
                    { label: 'Avg Team Rating', val: '4.72', unit: '/ 5.0', icon: <Star size={20} color="#FFC107" />, trend: '+0.2' },
                    { label: 'Task Completion', val: '94.8', unit: '%', icon: <CheckCircle size={20} color="#00E676" />, trend: '+1.5%' },
                    { label: 'Punctuality Rate', val: '92.4', unit: '%', icon: <Clock size={20} color="#2979FF" />, trend: '-0.8%' },
                    { label: 'Incident Resolution', val: '12m', unit: 'avg', icon: <Zap size={20} color="#E91E63" />, trend: '-2m' }
                ].map((stat, idx) => (
                    <div key={idx} style={{ padding: '20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>{stat.icon}</div>
                            <span style={{ fontSize: '0.8rem', color: stat.trend.startsWith('+') ? '#00E676' : '#FF3D00', fontWeight: 'bold' }}>{stat.trend}</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '4px' }}>{stat.label}</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.val}<span style={{ fontSize: '0.9rem', color: '#444', marginLeft: '4px' }}>{stat.unit}</span></p>
                    </div>
                ))}
            </div>

            {/* PERFORMANCE TABLE */}
            <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', overflow: 'hidden' }}>
                <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <TrendingUp size={20} color="#00E676" /> Individual KPI Tracking
                    </h2>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                            <input 
                                type="text" 
                                placeholder="Search staff..." 
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '8px 12px 8px 36px', color: '#fff', fontSize: '0.85rem', outline: 'none' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#888', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Filter size={14} /> Filter
                        </button>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ color: '#555', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <th style={{ padding: '16px 20px' }}>Employee</th>
                                <th style={{ padding: '16px 20px' }}>Role</th>
                                <th style={{ padding: '16px 20px' }}>Rating</th>
                                <th style={{ padding: '16px 20px' }}>Tasks Done</th>
                                <th style={{ padding: '16px 20px' }}>Punctuality</th>
                                <th style={{ padding: '16px 20px' }}>Trend</th>
                                <th style={{ padding: '16px 20px' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staffData.map((staff, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s' }}>
                                    <td style={{ padding: '16px 20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>{staff.name.charAt(0)}</div>
                                            <div>
                                                <p style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{staff.name}</p>
                                                <p style={{ fontSize: '0.7rem', color: '#555' }}>ID: {staff.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px 20px', fontSize: '0.85rem', color: '#aaa' }}>{staff.role}</td>
                                    <td style={{ padding: '16px 20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Star size={12} fill="#FFC107" color="#FFC107" />
                                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{staff.rating}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px 20px', fontSize: '0.9rem', fontWeight: '500' }}>{staff.tasks}</td>
                                    <td style={{ padding: '16px 20px', fontSize: '0.9rem', color: '#aaa' }}>{staff.onTime}</td>
                                    <td style={{ padding: '16px 20px' }}>
                                        <span style={{ color: staff.trend.startsWith('+') ? '#00E676' : '#FF3D00', fontSize: '0.85rem', fontWeight: 'bold' }}>{staff.trend}</span>
                                    </td>
                                    <td style={{ padding: '16px 20px' }}>
                                        <span style={{ 
                                            padding: '4px 10px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 'bold',
                                            background: staff.status === 'Top Performer' ? 'rgba(0,230,118,0.1)' : staff.status === 'Needs Review' ? 'rgba(255,61,0,0.1)' : 'rgba(255,255,255,0.05)',
                                            color: staff.status === 'Top Performer' ? '#00E676' : staff.status === 'Needs Review' ? '#FF3D00' : '#888'
                                        }}>{staff.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StaffPerformance;
