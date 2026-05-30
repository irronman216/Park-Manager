import React, { useState } from 'react';
import { Car, IndianRupee, Activity, AlertTriangle, ArrowUpRight, RefreshCw, Check, Download, ChevronDown, FileText, X, Plus, ChevronRight, Calendar, FileSpreadsheet, File } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { useAdmin } from '../../../context/ADMIN/AdminContext';
import { formatCurrency } from '../../../utils/formatCurrency';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Report Dropdown State
    const [showReportMenu, setShowReportMenu] = useState(false);
    const [downloadingReport, setDownloadingReport] = useState(null); // '24h', 'week', 'month', 'year' or null

    // Alert State
    const [showAllAlerts, setShowAllAlerts] = useState(false);
    const [isAddingAlert, setIsAddingAlert] = useState(false);
    const [newAlertText, setNewAlertText] = useState('');



    // SYNC STATE WITH LIVE STORE
    const { data, actions } = useAdmin();

    const stats = [
        { title: 'Occupancy', value: `${data.occupancy.rate}%`, subtext: `${data.occupancy.trend} vs yesterday`, icon: <Car />, color: '#fff', path: '/admin/floors' },
        { title: 'Daily Revenue', value: formatCurrency(data.revenue.daily), subtext: `${data.revenue.trend} vs yesterday`, icon: <IndianRupee />, color: '#4caf50', path: '/admin/analytics' },
        { title: 'Active Services', value: `${data.services.active}`, subtext: data.services.details, icon: <Activity />, color: '#2196f3', path: '/admin/services' },
        { title: 'Pending Alerts', value: `${data.alerts.count}`, subtext: 'Requires Attention', icon: <AlertTriangle />, color: '#ff4444', path: '#alerts', urgent: true },
    ];


    const handleRefresh = () => {
        setIsRefreshing(true);
        setIsSuccess(false);

        // Simulate a network request and data update
        setTimeout(() => {
            // Trigger Global Simulation Step
            actions.simulationStep();

            setIsRefreshing(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 2000);
        }, 1000);
    };

    const handleDownloadReport = (format) => {
        setDownloadingReport(format);
        setShowReportMenu(false);

        // Simulate Report Generation
        setTimeout(() => {
            setDownloadingReport(null);
        }, 2000);
    };

    // Helper for relative timestamps
    const getRelativeTime = (timeStr) => {
        if (!timeStr) return '--';
        return timeStr;
    };

    // Helper for staff avatar colors
    const getAvatarColor = (index) => {
        const colors = [
            'rgba(33, 150, 243, 0.2)',  // Blue
            'rgba(0, 200, 81, 0.2)',   // Green
            'rgba(255, 68, 68, 0.2)',  // Red
            'rgba(255, 187, 51, 0.2)', // Orange
            'rgba(170, 102, 255, 0.2)', // Purple
            'rgba(0, 188, 212, 0.2)'    // Cyan
        ];
        return colors[index % colors.length];
    };

    const revenueData = [
        { name: 'Parking', value: data.revenue.breakdown.parking, color: '#2196f3' },
        { name: 'Services', value: data.revenue.breakdown.services, color: '#00C851' },
        { name: 'Subscriptions', value: data.revenue.breakdown.subscriptions, color: '#aa66ff' },
        { name: 'Fines', value: data.revenue.breakdown.fines, color: '#ff4444' }
    ];

    const totalRevenue = revenueData.reduce((acc, curr) => acc + curr.value, 0);

    const handleAddAlert = (e) => {
        e.preventDefault();
        if (!newAlertText.trim()) return;
        actions.addAlert(newAlertText, 'med');
        setNewAlertText('');
        setIsAddingAlert(false);
    };

    const chartData = (data.graphs.trend || []).map(d => ({
        time: d.time,
        occupancy: d.value,
        yesterday: Math.floor(d.value * 0.82)
    }));

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Dashboard Overview</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Real-time updates | {new Date().toLocaleDateString()}</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        onClick={handleRefresh}
                        disabled={isRefreshing || isSuccess}
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: isSuccess ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.1)',
                            color: isSuccess ? '#00E676' : '#fff',
                            borderRadius: '8px',
                            border: isSuccess ? '1px solid rgba(0, 230, 118, 0.5)' : '1px solid rgba(255,255,255,0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            transition: 'all 0.3s',
                            cursor: (isRefreshing || isSuccess) ? 'default' : 'pointer',
                            minWidth: '120px'
                        }}
                        onMouseEnter={(e) => !isRefreshing && !isSuccess && (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
                        onMouseLeave={(e) => !isRefreshing && !isSuccess && (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                    >
                        {isSuccess ? (
                            <>
                                <Check size={20} className="animate-pop" />
                                <span>Updated</span>
                            </>
                        ) : (
                            <>
                                <RefreshCw
                                    size={20}
                                    style={{
                                        animation: isRefreshing ? 'spin 1s linear infinite' : 'none'
                                    }}
                                />
                                <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
                            </>
                        )}
                    </button>

                    {/* Report Dropdown */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowReportMenu(!showReportMenu)}
                            disabled={!!downloadingReport}
                            style={{
                                padding: '0.75rem 1.5rem',
                                background: downloadingReport ? 'rgba(33, 150, 243, 0.2)' : 'rgba(255,255,255,0.1)',
                                color: downloadingReport ? '#2196f3' : '#fff',
                                borderRadius: '8px',
                                border: downloadingReport ? '1px solid rgba(33, 150, 243, 0.5)' : '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                cursor: downloadingReport ? 'wait' : 'pointer',
                                transition: 'all 0.2s',
                                minWidth: '180px',
                                justifyContent: 'space-between'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                {downloadingReport ? (
                                    <RefreshCw size={18} className="animate-spin" />
                                ) : (
                                    <Download size={18} />
                                )}
                                <span>{downloadingReport ? 'Generating...' : 'Download Report'}</span>
                            </div>
                            {!downloadingReport && <ChevronDown size={16} style={{ transform: showReportMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />}
                        </button>

                        {/* Dropdown Menu */}
                        {showReportMenu && (
                            <div className="animate-scale-in" style={{
                                position: 'absolute',
                                top: 'calc(100% + 8px)',
                                right: 0,
                                background: '#1a1a1a',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '8px',
                                padding: '8px',
                                minWidth: '200px',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                                zIndex: 100,
                                backdropFilter: 'blur(10px)'
                            }}>
                                <div style={{ fontSize: '0.75rem', color: '#888', padding: '8px 12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Select Format</div>
                                {[
                                    { name: 'PDF Document', format: 'PDF', icon: <FileText size={16} color="#ff4444" /> },
                                    { name: 'CSV Spreadsheet', format: 'CSV', icon: <FileSpreadsheet size={16} color="#00C851" /> },
                                    { name: 'Excel Worksheet', format: 'Excel', icon: <File size={16} color="#2196f3" /> }
                                ].map((item) => (
                                    <button
                                        key={item.format}
                                        onClick={() => handleDownloadReport(item.format)}
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            background: 'transparent',
                                            border: 'none',
                                            color: '#fff',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            borderRadius: '6px',
                                            transition: 'background 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <FileText size={16} color="#888" />
                                        <span>{item.name}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <div 
                        key={index} 
                        className="glass-card" 
                        style={{ 
                            padding: '1.5rem', 
                            display: 'flex', 
                            flexDirection: 'column',
                            cursor: 'pointer',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            border: stat.urgent ? '1px solid rgba(255, 68, 68, 0.2)' : '1px solid rgba(255,255,255,0.05)',
                            background: stat.urgent ? 'rgba(255, 68, 68, 0.03)' : 'var(--bg-secondary)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = stat.urgent ? '0 10px 30px rgba(255, 68, 68, 0.1)' : '0 10px 30px rgba(0,0,0,0.3)';
                            e.currentTarget.style.borderColor = stat.urgent ? 'rgba(255, 68, 68, 0.4)' : 'rgba(255,255,255,0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                            e.currentTarget.style.borderColor = stat.urgent ? 'rgba(255, 68, 68, 0.2)' : 'rgba(255,255,255,0.05)';
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                            <div style={{ 
                                padding: '10px', 
                                borderRadius: '8px', 
                                background: stat.urgent ? 'rgba(255, 68, 68, 0.1)' : 'rgba(255,255,255,0.05)', 
                                color: stat.color 
                            }}>
                                {stat.icon}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(255,255,255,0.3)' }}>
                                <ChevronRight size={16} />
                            </div>
                        </div>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.urgent ? '#ff4444' : '#fff' }}>{stat.value}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>{stat.title}</p>
                        <p style={{ marginTop: 'auto', paddingTop: '1rem', fontSize: '0.85rem', color: stat.urgent ? 'rgba(255, 68, 68, 0.6)' : '#888', fontWeight: '500' }}>
                            {stat.subtext}
                        </p>
                        
                        {/* Decorative glow for urgent cards */}
                        {stat.urgent && (
                            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '60px', height: '60px', background: 'rgba(255, 68, 68, 0.1)', filter: 'blur(20px)', borderRadius: '50%' }}></div>
                        )}
                    </div>
                ))}
            </div>

            {/* Second Row: Graphs and Alerts */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>

                {/* Graph Section */}
                <div className="glass-card" style={{ padding: '1.5rem', height: '500px', gridColumn: 'span 3', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <h3 style={{ margin: 0, fontWeight: 'bold' }}>Occupancy Trends</h3>
                            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>Real-time demand vs. historical avg.</p>
                        </div>
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '8px', gap: '4px' }}>
                            {['Today', 'Week', 'Month'].map(range => (
                                <button key={range} style={{ 
                                    padding: '6px 12px', 
                                    fontSize: '0.75rem', 
                                    border: 'none', 
                                    borderRadius: '6px', 
                                    background: range === 'Today' ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    color: range === 'Today' ? '#fff' : '#888',
                                    cursor: 'pointer',
                                    fontWeight: range === 'Today' ? 'bold' : 'normal'
                                }}>{range}</button>
                            ))}
                        </div>
                    </div>
                    <div style={{ width: '100%', flex: 1 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorOcc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fff" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#fff" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#444" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis
                                    dataKey="time"
                                    stroke="#555"
                                    tick={{ fill: '#555', fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                    interval={3}
                                />
                                <YAxis
                                    stroke="#555"
                                    tick={{ fill: '#555', fontSize: 11 }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 100]}
                                    ticks={[0, 25, 50, 75, 100]}
                                    tickFormatter={(val) => `${val}%`}
                                />
                                <Tooltip
                                    contentStyle={{ background: '#0a0a0a', border: '1px solid #444', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.8)' }}
                                    itemStyle={{ color: '#fff', fontSize: '13px', fontWeight: 'bold' }}
                                    labelStyle={{ color: '#aaa', marginBottom: '8px', fontSize: '11px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="yesterday"
                                    stroke="#444"
                                    strokeWidth={1}
                                    strokeDasharray="5 5"
                                    fillOpacity={1}
                                    fill="url(#colorPrev)"
                                    name="Yesterday"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="occupancy"
                                    stroke="#fff"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorOcc)"
                                    name="Today"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Alerts Section */}
                <div className="glass-card" style={{ padding: '1.5rem', minHeight: '400px', gridColumn: 'span 3', display: 'flex', flexDirection: 'column', marginTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <h3 style={{ fontWeight: 'bold', margin: 0 }}>Live Alerts</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
                                <span style={{ fontSize: '0.65rem', color: '#ff4444', display: 'flex', alignItems: 'center', gap: '4px' }}>🔴 Critical</span>
                                <span style={{ fontSize: '0.65rem', color: '#ffbb33', display: 'flex', alignItems: 'center', gap: '4px' }}>🟠 Warning</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.75rem', padding: '4px 10px', background: 'rgba(255, 68, 68, 0.15)', color: '#ff4444', borderRadius: '4px', fontWeight: 'bold' }}>{data.alerts.count} Active</span>
                            <button
                                onClick={() => setIsAddingAlert(!isAddingAlert)}
                                style={{
                                    background: isAddingAlert ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    color: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '24px',
                                    height: '24px'
                                }}
                                title="Add Custom Alert"
                            >
                                <Plus size={14} />
                            </button>
                        </div>
                    </div>

                    {isAddingAlert && (
                        <form onSubmit={handleAddAlert} style={{ marginBottom: '1rem', display: 'flex', gap: '8px' }}>
                            <input
                                type="text"
                                value={newAlertText}
                                onChange={(e) => setNewAlertText(e.target.value)}
                                placeholder="Type alert message..."
                                autoFocus
                                style={{
                                    flex: 1,
                                    padding: '8px',
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '4px',
                                    color: '#fff',
                                    fontSize: '0.9rem'
                                }}
                            />
                            <button type="submit" style={{
                                padding: '8px 12px',
                                background: '#2196f3',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                fontWeight: 'bold'
                            }}>Add</button>
                        </form>
                    )}

                    <ul style={{ listStyle: 'none' }}>
                        {data.recentAlerts.map((alert) => (
                            <li key={alert.id} style={{
                                padding: '14px 0',
                                borderBottom: '1px solid rgba(255,255,255,0.03)',
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'start'
                            }}>
                                <div style={{
                                    marginTop: '6px',
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: alert.level === 'high' ? '#ff4444' : alert.level === 'med' ? '#ffbb33' : '#00C851',
                                    boxShadow: `0 0 10px ${alert.level === 'high' ? 'rgba(255, 68, 68, 0.4)' : 'rgba(255, 187, 51, 0.4)'}`,
                                    flexShrink: 0
                                }}></div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.9rem', fontWeight: '500', color: '#fff', margin: 0, lineHeight: '1.4' }}>{alert.text}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>{getRelativeTime(alert.time)}</p>
                                </div>
                                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
                                    <button style={{
                                        fontSize: '0.65rem',
                                        padding: '4px 12px',
                                        border: (alert.level === 'high' || alert.text.toLowerCase().includes('overstay')) ? '1px solid #ff4444' : '1px solid #ffbb33',
                                        color: (alert.level === 'high' || alert.text.toLowerCase().includes('overstay')) ? '#ff4444' : '#ffbb33',
                                        borderRadius: '6px',
                                        background: (alert.level === 'high' || alert.text.toLowerCase().includes('overstay')) ? 'rgba(255,68,68,0.05)' : 'rgba(255,187,51,0.05)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontWeight: 'bold',
                                        minWidth: '80px'
                                    }} onMouseEnter={e => e.currentTarget.style.background = (alert.level === 'high' || alert.text.toLowerCase().includes('overstay')) ? 'rgba(255,68,68,0.1)' : 'rgba(255,187,51,0.1)'} onMouseLeave={e => e.currentTarget.style.background = (alert.level === 'high' || alert.text.toLowerCase().includes('overstay')) ? 'rgba(255,68,68,0.05)' : 'rgba(255,187,51,0.05)'}>
                                        {(alert.level === 'high' || alert.text.toLowerCase().includes('overstay')) ? 'RESOLVE' : 'ACTION'}
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => setShowAllAlerts(true)}
                        style={{
                            width: '100%',
                            marginTop: '1.5rem',
                            padding: '12px 24px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: '#fff',
                            borderRadius: '8px',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            fontWeight: '600',
                            textAlign: 'center'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    >
                        View System History
                    </button>
                </div>

            </div>

            {/* THIRD ROW: RECENT TRANSACTIONS & STAFF STATUS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '1.5rem', marginBottom: '4rem' }}>
                
                {/* RECENT TRANSACTIONS */}
                <div className="glass-card" style={{ padding: '1.5rem', height: '480px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontWeight: 'bold', margin: 0 }}>Recent Activity</h3>
                    </div>
                    <div style={{ overflowY: 'auto', flex: 1, paddingRight: '8px' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', position: 'sticky', top: 0, background: 'var(--bg-secondary)', zIndex: 1 }}>
                                    <th style={{ padding: '12px 8px' }}>Vehicle</th>
                                    <th style={{ padding: '12px 8px' }}>Type</th>
                                    <th style={{ padding: '12px 8px' }}>Amount</th>
                                    <th style={{ padding: '12px 8px' }}>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(data.recentTransactions || []).map((tx, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', fontSize: '0.85rem' }}>
                                        <td style={{ padding: '14px 8px', fontWeight: 'bold', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{tx.plate}</td>
                                        <td style={{ padding: '14px 8px' }}>
                                            <span style={{ 
                                                fontSize: '0.7rem', 
                                                padding: '2px 8px', 
                                                borderRadius: '4px', 
                                                background: tx.type === 'Parking' ? 'rgba(33, 150, 243, 0.1)' : tx.type === 'Fine' ? 'rgba(255, 68, 68, 0.1)' : 'rgba(0, 200, 81, 0.1)',
                                                color: tx.type === 'Parking' ? '#2196f3' : tx.type === 'Fine' ? '#ff4444' : '#00C851'
                                            }}>{tx.type}</span>
                                        </td>
                                        <td style={{ padding: '14px 8px', color: '#fff' }}>{formatCurrency(tx.amount)}</td>
                                        <td style={{ padding: '14px 8px', color: '#555' }}>{tx.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <button 
                         onClick={() => navigate('/admin/analytics')}
                         style={{ 
                            width: '100%', 
                            marginTop: '1.5rem', 
                            padding: '10px', 
                            background: 'rgba(255,255,255,0.03)', 
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '8px',
                            color: '#888',
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >Full History →</button>
                </div>

                {/* STAFF ON DUTY QUICK VIEW */}
                <div className="glass-card" style={{ padding: '1.5rem', height: '480px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontWeight: 'bold', margin: 0 }}>Staff On-Duty</h3>
                        <span style={{ fontSize: '0.75rem', color: '#00E676', background: 'rgba(0, 230, 118, 0.1)', padding: '4px 10px', borderRadius: '4px', fontWeight: 'bold' }}>
                            {data.shiftRoster.filter(s => s.status === 'Clocked In').length} Active
                        </span>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '8px', overflowY: 'auto', flex: 1, paddingRight: '8px' }}>
                        {data.shiftRoster.filter(s => s.status === 'Clocked In').slice(0, 10).map((staff, idx) => (
                            <div key={idx} style={{ 
                                padding: '10px', 
                                background: 'rgba(255,255,255,0.02)', 
                                borderRadius: '10px',
                                border: '1px solid rgba(255,255,255,0.03)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}>
                                <div style={{ 
                                    width: '28px', 
                                    height: '28px', 
                                    borderRadius: '6px', 
                                    background: getAvatarColor(idx), 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    fontSize: '0.65rem',
                                    fontWeight: 'bold',
                                    color: '#fff',
                                    border: '1px solid rgba(255,255,255,0.1)'
                                }}>{staff.avatar}</div>
                                <div style={{ minWidth: 0 }}>
                                    <p style={{ fontSize: '0.75rem', margin: 0, fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{staff.name}</p>
                                    <p style={{ fontSize: '0.65rem', color: '#666', margin: 0 }}>{staff.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => navigate('/admin/staff')}
                        style={{ 
                            width: '100%', 
                            padding: '10px', 
                            background: 'transparent', 
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            color: '#fff',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            marginTop: '15px',
                            transition: 'all 0.2s',
                            fontWeight: '600'
                        }}
                    >
                        View {data.shiftRoster.filter(s => s.status === 'Clocked In').length - 10 > 0 ? `+${data.shiftRoster.filter(s => s.status === 'Clocked In').length - 10} more staff →` : 'Full Roster →'}
                    </button>
                </div>

                {/* REVENUE BREAKDOWN DONUT */}
                <div className="glass-card" style={{ padding: '1.5rem', height: '480px', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontWeight: 'bold', margin: '0 0 1.5rem' }}>Revenue Stream</h3>
                    <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                        <ResponsiveContainer width="100%" height={240}>
                            <PieChart>
                                <Pie
                                    data={revenueData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={95}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {revenueData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '8px' }}
                                    itemStyle={{ fontSize: '12px' }}
                                    formatter={(value) => formatCurrency(value)}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ position: 'absolute', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.75rem', color: '#888', margin: 0 }}>Total Daily</p>
                            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', margin: 0 }}>{formatCurrency(totalRevenue)}</p>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '6px', marginTop: '1rem', overflowY: 'auto' }}>
                        {revenueData.map(item => (
                            <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: item.color }}></div>
                                    <span style={{ fontSize: '0.75rem', color: '#fff' }}>{item.name}</span>
                                </div>
                                <span style={{ fontSize: '0.75rem', color: '#888' }}>
                                    {formatCurrency(item.value)} ({totalRevenue > 0 ? ((item.value / totalRevenue) * 100).toFixed(1) : '0'}%)
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* All Alerts Modal */}
            {showAllAlerts && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass-card" style={{ width: '600px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', padding: '0' }}>
                        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Alert History</h2>
                            <button onClick={() => setShowAllAlerts(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X /></button>
                        </div>
                        <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
                            <ul style={{ listStyle: 'none' }}>
                                {(data.allAlerts || data.recentAlerts).map((alert) => (
                                    <li key={alert.id} style={{
                                        padding: '15px',
                                        marginBottom: '10px',
                                        background: 'rgba(255,255,255,0.02)',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        gap: '15px',
                                        alignItems: 'center',
                                        borderLeft: `4px solid ${alert.level === 'high' ? '#ff4444' : alert.level === 'med' ? '#ffbb33' : '#00C851'}`
                                    }}>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '4px' }}>{alert.text}</p>
                                            <p style={{ fontSize: '0.8rem', color: '#888' }}>{alert.time} • ID: #{alert.id}</p>
                                        </div>
                                        <span style={{
                                            fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px',
                                            background: alert.level === 'high' ? 'rgba(255, 68, 68, 0.1)' : alert.level === 'med' ? 'rgba(255, 187, 51, 0.1)' : 'rgba(0, 200, 81, 0.1)',
                                            color: alert.level === 'high' ? '#ff4444' : alert.level === 'med' ? '#ffbb33' : '#00C851',
                                            textTransform: 'uppercase', fontWeight: 'bold'
                                        }}>{alert.level}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
