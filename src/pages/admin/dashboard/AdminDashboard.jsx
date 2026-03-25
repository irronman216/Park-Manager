import React, { useState, useEffect } from 'react';
import { Car, IndianRupee, Activity, AlertTriangle, ArrowUpRight, RefreshCw, Check, Download, ChevronDown, FileText, X, Plus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { adminStore } from '../../../data/adminData';
import { formatCurrency } from '../../../utils/formatCurrency';

const AdminDashboard = () => {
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
    const [data, setData] = useState(adminStore.state);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe((newState) => {
            setData(newState);
        });
        return () => unsubscribe();
    }, []);

    const stats = [
        { title: 'Occupancy', value: `${data.occupancy.rate}%`, subtext: `${data.occupancy.count}/${data.occupancy.total} Slots`, icon: <Car />, color: '#fff' },
        { title: 'Daily Revenue', value: formatCurrency(data.revenue.daily), subtext: `${data.revenue.trend} vs yesterday`, icon: <IndianRupee />, color: '#4caf50' },
        { title: 'Active Services', value: `${data.services.active}`, subtext: data.services.details, icon: <Activity />, color: '#2196f3' },
        { title: 'Pending Alerts', value: `${data.alerts.count}`, subtext: 'Requires Attention', icon: <AlertTriangle />, color: '#ff9800' },
    ];

    // Graph Data State (Initialized from Store)
    const [trendData, setTrendData] = useState(data.graphs.trend.map(d => ({
        time: d.time,
        occupancy: d.value
    })));

    const handleRefresh = () => {
        setIsRefreshing(true);
        setIsSuccess(false);

        // Simulate a network request and data update
        setTimeout(() => {
            // Trigger Global Simulation Step
            adminStore.simulationStep();

            setIsRefreshing(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 2000);
        }, 1000);
    };

    const handleDownloadReport = (period) => {
        setDownloadingReport(period);
        setShowReportMenu(false);

        // Simulate Report Generation
        setTimeout(() => {
            setDownloadingReport(null);
            // Could add a toast here, but for now we just reset
            // Maybe set a temporary 'reportReady' state if we want visual feedback
        }, 2000);
    };

    const handleAddAlert = (e) => {
        e.preventDefault();
        if (!newAlertText.trim()) return;
        adminStore.addAlert(newAlertText, 'med');
        setNewAlertText('');
        setIsAddingAlert(false);
    };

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
                                <div style={{ fontSize: '0.75rem', color: '#888', padding: '8px 12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Select Period</div>
                                {['24 Hours', 'Last Week', 'Monthly', 'Yearly'].map((period) => (
                                    <button
                                        key={period}
                                        onClick={() => handleDownloadReport(period)}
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
                                        <span>{period} Report</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <div key={index} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                            <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: stat.color }}>
                                {stat.icon}
                            </div>
                            {index === 1 && <span style={{ fontSize: '0.8rem', color: '#4caf50', display: 'flex', alignItems: 'center' }}>+12% <ArrowUpRight size={14} /></span>}
                        </div>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stat.value}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>{stat.title}</p>
                        <p style={{ marginTop: 'auto', paddingTop: '1rem', fontSize: '0.85rem', color: '#888' }}>{stat.subtext}</p>
                    </div>
                ))}
            </div>

            {/* Second Row: Graphs and Alerts */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>

                {/* Graph Section */}
                <div className="glass-card" style={{ padding: '1.5rem', height: '400px', gridColumn: 'span 2' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Occupancy Trends</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorOcc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fff" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#fff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis
                                    dataKey="time"
                                    stroke="#888"
                                    tick={{ fill: '#888', fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                    interval={3}
                                />
                                <YAxis
                                    stroke="#888"
                                    tick={{ fill: '#888', fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 500]}
                                    ticks={[0, 100, 200, 300, 400, 500]}
                                />
                                <Tooltip
                                    contentStyle={{ background: '#000', border: '1px solid #333', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="occupancy"
                                    stroke="#fff"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorOcc)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Alerts Section */}
                <div className="glass-card" style={{ padding: '1.5rem', height: '400px', gridColumn: 'span 1' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontWeight: 'bold' }}>Pending Alerts</h3>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.8rem', padding: '4px 8px', background: 'rgba(255, 152, 0, 0.2)', color: 'orange', borderRadius: '4px' }}>{data.alerts.count} Active</span>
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
                                padding: '12px 0',
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'start'
                            }}>
                                <div style={{
                                    marginTop: '4px',
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    background: alert.level === 'high' ? '#ff4444' : alert.level === 'med' ? '#ffbb33' : '#00C851',
                                    boxShadow: `0 0 5px ${alert.level === 'high' ? '#ff4444' : alert.level === 'med' ? '#ffbb33' : '#00C851'}`
                                }}></div>
                                <div>
                                    <p style={{ fontSize: '0.95rem', fontWeight: '500' }}>{alert.text}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#888' }}>{alert.time}</p>
                                </div>
                                {alert.level === 'high' && (
                                    <button style={{
                                        marginLeft: 'auto',
                                        fontSize: '0.7rem',
                                        padding: '4px 8px',
                                        border: '1px solid #ff4444',
                                        color: '#ff4444',
                                        borderRadius: '4px',
                                        background: 'transparent'
                                    }}>Action</button>
                                )}
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => setShowAllAlerts(true)}
                        style={{
                            width: '100%',
                            marginTop: '1rem',
                            padding: '10px',
                            background: 'rgba(255,255,255,0.05)',
                            color: 'var(--text-secondary)',
                            borderRadius: '8px',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            border: 'none',
                            transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    >
                        View All Alerts
                    </button>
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
