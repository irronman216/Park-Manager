import React, { useState, useEffect } from 'react';
import {
    Activity, DollarSign, Car, Clock, Zap, AlertTriangle, BarChart as BarChartIcon,
    Download, LayoutDashboard, Map, CloudRain, ShieldCheck,
    Battery, Wind, Server, Wifi, Filter, Search, MoreHorizontal
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { useAdmin } from '../../../context/AdminContext'; // Using Context
import { formatCurrency } from '../../../utils/formatCurrency';

const Analytics = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [timeframe, setTimeframe] = useState('24h');
    const [systemMsg, setSystemMsg] = useState('System Optimal');

    // SYNC STATE WITH LIVE STORE
    const { data } = useAdmin();

    // --- STABLE GRAPH DATA (From Store) ---
    const dataWaitTime = data.graphs.trend;
    const dataForecast = data.graphs.forecast;

    const dataServices = [
        { name: 'EV Charging', count: 145 },
        { name: 'Car Wash', count: 86 },
        { name: 'Valet', count: 210 },
        { name: 'Air Check', count: 54 },
    ];

    const occupancyZones = [
        { id: 'Z-01', name: 'Zone A (Premium)', cap: 50, occ: 48, status: 'Full' },
        { id: 'Z-02', name: 'Zone B (General)', cap: 200, occ: 145, status: 'Available' },
        { id: 'Z-03', name: 'Zone C (EV Only)', cap: 20, occ: 12, status: 'Available' },
        { id: 'Z-04', name: 'Basement L1', cap: 150, occ: 110, status: 'Filling' },
    ];

    const techLogs = [
        { id: 101, device: 'Gate Cam #4', status: 'Online', ping: '12ms', lastCheck: 'Just now' },
        { id: 102, device: 'IoT Node #8', status: 'Offline', ping: '-', lastCheck: '2m ago' },
        { id: 103, device: 'Server Main', status: 'Online', ping: '4ms', lastCheck: 'Just now' },
        { id: 104, device: 'Pay Kiosk #2', status: 'Warning', ping: '450ms', lastCheck: '1m ago' },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            const msgs = ["Syncing IoT Mesh...", "Analysing Traffic...", "Optimizing Revenue...", "System Optimal"];
            setSystemMsg(msgs[Math.floor(Math.random() * msgs.length)]);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    // --- REUSABLE PATTERNS ---
    const StatCard = ({ label, value, subtext, icon, color }) => (
        <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', borderLeft: `4px solid ${color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                <div style={{ padding: '8px', borderRadius: '6px', background: `${color}15`, color: color }}>
                    {icon}
                </div>
                <div style={{ fontSize: '0.7rem', color: color, fontWeight: 'bold', background: `${color}10`, padding: '2px 8px', borderRadius: '10px' }}>{subtext.includes('+') ? '↑ UP' : 'STABLE'}</div>
            </div>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{value}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>{label}</p>
            <p style={{ marginTop: 'auto', paddingTop: '10px', fontSize: '0.85rem', color: '#888' }}>{subtext}</p>
        </div>
    );

    const Table = ({ headers, children }) => (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
                <tr style={{ color: '#888', textAlign: 'left', borderBottom: '1px solid #333' }}>
                    {headers.map((h, i) => <th key={i} style={{ padding: '10px' }}>{h}</th>)}
                </tr>
            </thead>
            <tbody>{children}</tbody>
        </table>
    );

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>

            {/* HEADER */}
            <div className="glass-card" style={{
                padding: '15px 25px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                flexWrap: 'wrap', gap: '15px', // Responsive wrapping
                background: 'rgba(0, 230, 118, 0.05)', border: '1px solid rgba(0, 230, 118, 0.2)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '1 1 auto', minWidth: 'min-content' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className="animate-pulse" style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00E676', flexShrink: 0 }}></div>
                        <h2 style={{ fontSize: '1rem', fontWeight: '500', color: '#00E676', letterSpacing: '0.5px' }}>
                            ANALYTICS HQ: {
                                activeTab === 'occupancy' ? 'OCCUPANCY VIEW' : 
                                activeTab === 'financials' ? 'REVENUE VIEW' : 
                                activeTab === 'services' ? 'SERVICE OPS' :
                                systemMsg.toUpperCase()
                            }
                        </h2>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '3px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        {['24h', '7d', '30d'].map(t => (
                            <button 
                                key={t}
                                onClick={() => setTimeframe(t)}
                                style={{ 
                                    padding: '6px 14px', borderRadius: '4px', border: 'none', 
                                    background: timeframe === t ? '#fff' : 'transparent', 
                                    color: timeframe === t ? '#000' : '#888',
                                    fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s',
                                    boxShadow: timeframe === t ? '0 2px 4px rgba(0,0,0,0.2)' : 'none'
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                    <button style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: '#00E676', color: '#000', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer' }}>
                        <Download size={16} /> Export
                    </button>
                </div>
            </div>

            {/* NAVIGATION */}
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '5px' }}>
                {[
                    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
                    { id: 'occupancy', label: 'Occupancy', icon: <Map size={18} /> },
                    { id: 'financials', label: 'Financials', icon: <DollarSign size={18} /> },
                    { id: 'services', label: 'Service Ops', icon: <Zap size={18} /> },
                    { id: 'predictive', label: 'Predictive AI', icon: <CloudRain size={18} /> },
                    { id: 'technical', label: 'Tech Health', icon: <ShieldCheck size={18} /> },
                ].map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '8px',
                            background: activeTab === tab.id ? '#00E676' : 'rgba(255,255,255,0.05)',
                            color: activeTab === tab.id ? '#000' : '#888', border: 'none', cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap'
                        }}
                    >
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* CONTENT AREA */}
            <div style={{ flex: 1, overflowY: 'auto' }}>

                {/* --- TAB: OVERVIEW (Redesigned for Insights) --- */}
                {activeTab === 'overview' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {/* 1. ANALYTICAL KPIS (Efficiency & Trends) */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                            <StatCard
                                label="Rev. Efficiency"
                                value={data?.revenue?.daily ? `${formatCurrency(Math.floor(data.revenue.daily / 500))}/slot` : '₹0/slot'}
                                subtext="Top 10% Overall"
                                icon={<Activity size={24} />} color="#00E676"
                            />
                            <StatCard
                                label="Peak Utilization"
                                value="94%"
                                subtext="Peak: 18:00 Daily"
                                icon={<BarChartIcon size={24} />} color="#00E676"
                            />
                            <StatCard
                                label="Service Attach Rate"
                                value="18.5%"
                                subtext="+2.4% vs last week"
                                icon={<Zap size={24} />} color="#FFC107"
                            />
                            <StatCard
                                label="Avg Dwell Time"
                                value="2h 14m"
                                subtext="Turnover Optimal"
                                icon={<Clock size={24} />} color="#00E676"
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                            {/* 2. WEEKLY COMPARISON CHART */}
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Weekly Performance (This Week vs Last)</h3>
                                <div style={{ height: '300px' }}>
                                    <ResponsiveContainer>
                                        <BarChart data={dataWaitTime.filter((_, i) => i % 2 === 0)} barGap={8}> {/* Thicker bars via filtering or hourly buckets */}
                                            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                            <XAxis dataKey="time" stroke="#666" axisLine={false} tick={{ fontSize: 11 }} />
                                            <YAxis stroke="#666" axisLine={false} label={{ value: 'Vehicles', angle: -90, position: 'insideLeft', fill: '#666', offset: 10, fontSize: 12 }} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff', borderRadius: '8px' }}
                                                itemStyle={{ color: '#fff' }}
                                                labelStyle={{ color: '#888', marginBottom: '4px' }}
                                            />
                                            <Legend 
                                                wrapperStyle={{ paddingTop: '20px' }} 
                                                formatter={(value) => <span style={{ color: '#fff', fontSize: '12px', fontWeight: '500' }}>{value}</span>}
                                            />
                                            <Bar dataKey="value" name="This Week" fill="#00E676" radius={[4, 4, 0, 0]} barSize={25} />
                                            <Bar dataKey="expected" name="Last Week" fill="#444" radius={[4, 4, 0, 0]} barSize={25} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* 3. ZONE PERFORMANCE RANKING */}
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Top Performing Zones</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    {[
                                        { name: 'Zone A (Premium)', score: 98, rev: '₹42k' },
                                        { name: 'Zone C (EV Only)', score: 92, rev: '₹28k' },
                                        { name: 'Basement L1', score: 85, rev: '₹35k' },
                                        { name: 'Zone B (General)', score: 74, rev: '₹15k' },
                                    ].map((z, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: i === 0 ? '#00E676' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold', color: i === 0 ? '#000' : '#888' }}>
                                                {i + 1}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                    <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{z.name}</span>
                                                    <span style={{ fontWeight: 'bold', color: '#fff' }}>{z.rev}</span>
                                                </div>
                                                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                                                    <div style={{ width: `${z.score}%`, height: '100%', background: z.score > 90 ? '#00E676' : z.score > 80 ? '#2979FF' : '#FFC107', borderRadius: '2px' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div style={{ 
                                    marginTop: '25px', padding: '15px', 
                                    background: 'rgba(255,255,255,0.02)', borderLeft: '4px solid #00E676', 
                                    borderRadius: '4px', fontSize: '0.85rem', color: '#ccc' 
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                                        <Zap size={16} color="#00E676" />
                                        <span style={{ fontWeight: 'bold', color: '#00E676', fontSize: '0.75rem', textTransform: 'uppercase' }}>AI Insight</span>
                                    </div>
                                    Premium zones are generating <b>2.5x more revenue</b> per sq.ft than General zones. Consider dynamic pricing for Zone B.
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- MOCK CONTENT FOR OTHER TABS --- */}
                {activeTab === 'occupancy' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px', paddingBottom: '30px' }}>
                        <div className="glass-card" style={{ padding: '20px' }}>
                            <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Zone Status</h3>
                            <Table headers={['Zone ID', 'Name', 'Capacity', 'Status']}>
                                {occupancyZones.map(z => (
                                    <tr key={z.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '12px 10px', fontFamily: 'monospace', color: '#555', fontSize: '0.75rem' }}>{z.id}</td>
                                        <td style={{ padding: '10px', fontWeight: 'bold' }}>{z.name}</td>
                                        <td style={{ padding: '10px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                <span style={{ fontSize: '0.8rem', color: '#ccc' }}>{z.occ}/{z.cap}</span>
                                                <div style={{ width: '80px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                                                    <div style={{ 
                                                        width: `${(z.occ/z.cap)*100}%`, 
                                                        height: '100%', 
                                                        background: (z.occ/z.cap) > 0.9 ? '#FF5252' : (z.occ/z.cap) > 0.7 ? '#FFC107' : '#00E676',
                                                        borderRadius: '2px' 
                                                    }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '10px' }}>
                                            <span style={{
                                                padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold',
                                                background: z.status === 'Full' ? '#FF5252' : z.status === 'Filling' ? '#FFC107' : 'transparent',
                                                border: z.status === 'Available' ? '1px solid #00E676' : 'none',
                                                color: z.status === 'Full' || z.status === 'Filling' ? '#000' : '#00E676'
                                            }}>
                                                {z.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </Table>
                        </div>
                        <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Occupancy Distribution</h3>
                            <div style={{ height: '350px', position: 'relative', width: '100%' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie 
                                            data={occupancyZones} 
                                            dataKey="occ" 
                                            nameKey="name" 
                                            cx="50%" 
                                            cy="50%" 
                                            innerRadius={70}
                                            outerRadius={100} 
                                            paddingAngle={3}
                                            label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                            labelLine={false}
                                        >
                                            {occupancyZones.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff', borderRadius: '8px' }}
                                            itemStyle={{ color: '#fff' }}
                                            formatter={(value, name) => [`${value} slots`, name]}
                                        />
                                        <Legend 
                                            verticalAlign="bottom" 
                                            align="center"
                                            iconType="circle"
                                            formatter={(value) => {
                                                const zone = occupancyZones.find(z => z.name === value);
                                                return <span style={{ color: '#888', fontSize: '0.75rem', fontWeight: '500' }}>{value} · <b style={{ color: '#ccc' }}>{zone?.occ} slots</b></span>;
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ 
                                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -65%)', 
                                    textAlign: 'center', pointerEvents: 'none', width: '100%'
                                }}>
                                    <h4 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0, color: '#fff' }}>315</h4>
                                    <p style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase', letterSpacing: '1.5px', marginTop: '-2px' }}>/ 420 OCCUPIED</p>
                                </div>
                            </div>
                            <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', textAlign: 'center' }}>
                                    <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Utilization</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>75%</p>
                                </div>
                                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', textAlign: 'center' }}>
                                    <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Available</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>105</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'financials' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '30px' }}>
                        {/* 1. REVENUE BREAKDOWN CARDS */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                            <div className="glass-card" style={{ padding: '15px', borderLeft: '4px solid #00E676' }}>
                                <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>Parking Revenue</p>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹2.4L</h3>
                                <p style={{ fontSize: '0.7rem', color: '#00E676', marginTop: '4px' }}>↑ 12% vs last period</p>
                            </div>
                            <div className="glass-card" style={{ padding: '15px', borderLeft: '4px solid #2979FF' }}>
                                <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>Service Revenue</p>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹84k</h3>
                                <p style={{ fontSize: '0.7rem', color: '#2979FF', marginTop: '4px' }}>↑ 8% vs last period</p>
                            </div>
                            <div className="glass-card" style={{ padding: '15px', borderLeft: '4px solid #FFC107' }}>
                                <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>Subscriptions</p>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹1.2L</h3>
                                <p style={{ fontSize: '0.7rem', color: '#FFC107', marginTop: '4px' }}>Stable (+1.2%)</p>
                            </div>
                            <div className="glass-card" style={{ padding: '15px', borderLeft: '4px solid #FF5252' }}>
                                <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>Penalty / Fines</p>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹15.2k</h3>
                                <p style={{ fontSize: '0.7rem', color: '#FF5252', marginTop: '4px' }}>↓ 4% (Higher Compliance)</p>
                            </div>
                        </div>

                        {/* 2. MAIN CHART */}
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <div>
                                    <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Revenue Trend</h3>
                                    <p style={{ color: '#666', fontSize: '0.75rem', marginTop: '4px' }}>Historical data vs previous period comparison</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>₹4.59L</p>
                                    <p style={{ fontSize: '0.65rem', color: '#888', textTransform: 'uppercase' }}>Total Period Revenue</p>
                                </div>
                            </div>
                            <div style={{ height: '280px' }}>
                                <ResponsiveContainer>
                                    <AreaChart data={dataWaitTime}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#00E676" stopOpacity={0.15}/>
                                                <stop offset="95%" stopColor="#00E676" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                        <XAxis dataKey="time" stroke="#555" axisLine={false} tick={{ fontSize: 10 }} />
                                        <YAxis 
                                            stroke="#555" 
                                            axisLine={false} 
                                            tick={{ fontSize: 10 }}
                                            tickFormatter={(value) => `₹${value}k`}
                                        />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff', borderRadius: '8px' }}
                                            itemStyle={{ color: '#fff' }}
                                            formatter={(value) => [`₹${value},000`, 'Revenue']}
                                        />
                                        <Area type="monotone" dataKey="expected" stroke="#444" strokeDasharray="5 5" fill="none" name="Previous" />
                                        <Area type="monotone" dataKey="value" stroke="#00E676" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" name="Current" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* 3. SUMMARY & TOP HOURS */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '0.95rem' }}>Top Revenue Hours</h3>
                                <Table headers={['Time Slot', 'Peak Revenue', 'Volume', 'Avg Ticket']}>
                                    {[
                                        { time: '09:00 - 11:00 AM', rev: '₹45,200', vol: '124 cars', avg: '₹364' },
                                        { time: '18:00 - 20:00 PM', rev: '₹38,900', vol: '98 cars', avg: '₹396' },
                                        { time: '13:00 - 15:00 PM', rev: '₹22,100', vol: '65 cars', avg: '₹340' },
                                        { time: '21:00 - 23:00 PM', rev: '₹18,500', vol: '42 cars', avg: '₹440' },
                                    ].map((row, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '12px 10px', fontWeight: 'bold', color: '#fff' }}>{row.time}</td>
                                            <td style={{ padding: '10px', color: '#00E676', fontWeight: 'bold' }}>{row.rev}</td>
                                            <td style={{ padding: '10px', color: '#888' }}>{row.vol}</td>
                                            <td style={{ padding: '10px', color: '#ccc' }}>{row.avg}</td>
                                        </tr>
                                    ))}
                                </Table>
                            </div>
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '0.95rem' }}>Today's Financial Health</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    <div style={{ padding: '15px', background: 'rgba(0, 230, 118, 0.05)', borderRadius: '8px', border: '1px solid rgba(0, 230, 118, 0.1)' }}>
                                        <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Total Collected</p>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00E676' }}>₹1,45,200</p>
                                        <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '4px' }}>Real-time settlement active</p>
                                    </div>
                                    <div style={{ padding: '15px', background: 'rgba(255, 193, 7, 0.05)', borderRadius: '8px', border: '1px solid rgba(255, 193, 7, 0.1)' }}>
                                        <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Pending / In-Transit</p>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#FFC107' }}>₹12,450</p>
                                        <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '4px' }}>32 transactions awaiting bank sync</p>
                                    </div>
                                    <div style={{ padding: '15px', background: 'rgba(255, 82, 82, 0.05)', borderRadius: '8px', border: '1px solid rgba(255, 82, 82, 0.1)' }}>
                                        <p style={{ color: '#888', fontSize: '0.7rem', textTransform: 'uppercase' }}>Refunds Issued</p>
                                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FF5252' }}>₹1,200</p>
                                        <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '4px' }}>2 disputed overstay fines reversed</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <h3 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Service Utilization</h3>
                        <Table headers={['Service Name', 'Daily Usage', 'Trend', 'Status']}>
                            {dataServices.map((s, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '12px 10px', fontWeight: 'bold' }}>{s.name}</td>
                                    <td style={{ padding: '10px' }}>{s.count} requests</td>
                                    <td style={{ padding: '10px', color: '#00E676' }}>+5%</td>
                                    <td style={{ padding: '10px' }}><span style={{ color: '#00E676' }}>Operational</span></td>
                                </tr>
                            ))}
                        </Table>
                    </div>
                )}

                {activeTab === 'predictive' && (
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h3 style={{ fontWeight: 'bold' }}>Demand Forecast (Next 24 Hours)</h3>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '4px' }}>Simulate Rain</button>
                                <button style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '4px' }}>Simulate Event</button>
                            </div>
                        </div>
                        <div style={{ height: '350px' }}>
                            <ResponsiveContainer>
                                <LineChart data={dataForecast}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <XAxis dataKey="time" stroke="#666" axisLine={false} />
                                    <YAxis stroke="#666" axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff' }}
                                        itemStyle={{ color: '#fff' }}
                                        labelStyle={{ color: '#fff' }}
                                    />
                                    <Line type="monotone" dataKey="value" stroke="#7C4DFF" strokeWidth={3} dot={false} name="Projects" />
                                    <Line type="monotone" dataKey="expected" stroke="#888" strokeDasharray="5 5" name="Hist. Average" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}

                {activeTab === 'technical' && (
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h3 style={{ fontWeight: 'bold' }}>Infrastructure Status Log</h3>
                            <button style={{ padding: '6px 12px', background: '#2979FF', border: 'none', color: '#fff', borderRadius: '4px' }}>Run Diagnostics</button>
                        </div>
                        <Table headers={['Device ID', 'Device Name', 'Status', 'Ping', 'Last Check']}>
                            {techLogs.map(log => (
                                <tr key={log.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '12px 10px', fontFamily: 'monospace', color: '#888' }}>#{log.id}</td>
                                    <td style={{ padding: '10px' }}>{log.device}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            color: log.status === 'Offline' ? '#FF5252' : log.status === 'Warning' ? '#FFC107' : '#00E676',
                                            fontWeight: 'bold'
                                        }}>
                                            {log.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px', fontFamily: 'monospace' }}>{log.ping}</td>
                                    <td style={{ padding: '10px', color: '#888' }}>{log.lastCheck}</td>
                                </tr>
                            ))}
                        </Table>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Analytics;
