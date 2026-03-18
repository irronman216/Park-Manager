import React, { useState, useEffect } from 'react';
import { adminStore } from '../../data/adminData';
import { 
    Users, 
    AlertTriangle, 
    Package, 
    CheckCircle, 
    XCircle, 
    Clock, 
    TrendingUp, 
    Briefcase,
    ShieldAlert,
    Wrench,
    Navigation,
    Activity
} from 'lucide-react';

const ManagerDashboard = () => {
    const [stats, setStats] = useState(adminStore.state);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(newStats => {
            setStats({ ...newStats });
        });
        return unsubscribe;
    }, []);

    const handleInventory = (id, status) => {
        adminStore.updateInventoryRequest(id, status);
    };

    const handleResolveEscalation = (id) => {
        adminStore.resolveEscalation(id);
    };

    const getRoleIcon = (role) => {
        switch(role) {
            case 'Valet': return <Activity size={16} color="#00E676" />;
            case 'Security': return <ShieldAlert size={16} color="#2979FF" />;
            case 'Service Hub': return <Wrench size={16} color="#FFC107" />;
            default: return <Users size={16} />;
        }
    };

    return (
        <div style={{ color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Operations Manager Dashboard</h1>
                    <p style={{ color: '#888' }}>The "Boss on the Floor" — Real-time Staff & Asset Oversight</p>
                </div>
                <div style={{ padding: '10px 20px', background: 'rgba(233, 30, 99, 0.1)', border: '1px solid rgba(233, 30, 99, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E91E63', boxShadow: '0 0 10px #E91E63' }}></div>
                    <span style={{ color: '#E91E63', fontWeight: 'bold', fontSize: '0.9rem' }}>ON DUTY: MANAGER</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* 1. SHIFT ROSTER */}
                <section style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <Users size={20} color="#00E676" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Live Shift Roster</h2>
                        <span style={{ marginLeft: 'auto', background: 'rgba(0, 230, 118, 0.15)', color: '#00E676', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem' }}>
                            {stats.shiftRoster?.length || 0} Staff Active
                        </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {stats.shiftRoster?.map(staff => (
                            <div key={staff.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    {staff.avatar}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <h3 style={{ fontSize: '0.95rem', fontWeight: '600' }}>{staff.name}</h3>
                                        <span style={{ fontSize: '0.7rem', padding: '2px 6px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: '#888' }}>{staff.role}</span>
                                    </div>
                                    <p style={{ fontSize: '0.75rem', color: '#666' }}>{staff.shift}</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ fontSize: '0.75rem', color: staff.status === 'On Break' ? '#FFC107' : '#00E676' }}>● {staff.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 2. TASK ESCALATION */}
                <section style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <AlertTriangle size={20} color="#FF3D00" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Priority Task Escalation</h2>
                    </div>

                    {stats.escalatedTasks?.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px 0', color: '#444' }}>
                            <CheckCircle size={40} style={{ marginBottom: '10px', opacity: 0.2 }} />
                            <p>No pending escalations. All clear!</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {stats.escalatedTasks?.map(task => (
                                <div key={task.id} style={{ padding: '16px', background: 'rgba(255, 61, 0, 0.05)', borderLeft: '4px solid #FF3D00', borderRadius: '0 12px 12px 0' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {getRoleIcon(task.type === 'Security' ? 'Security' : 'Service Hub')}
                                            <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: task.type === 'Security' ? '#2979FF' : '#FFC107' }}>{task.type.toUpperCase()}</span>
                                        </div>
                                        <span style={{ fontSize: '0.7rem', color: '#FF3D00', fontWeight: 'bold' }}>{task.duration} OVERDUE</span>
                                    </div>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '4px' }}>{task.title}</h3>
                                    <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '12px' }}>{task.desc}</p>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            onClick={() => handleResolveEscalation(task.id)}
                                            style={{ flex: 1, padding: '8px', background: '#FF3D00', border: 'none', borderRadius: '6px', color: '#fff', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Intervene Now</button>
                                        <button style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '6px', color: '#888', cursor: 'pointer' }}>
                                            <Navigation size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* 3. INVENTORY ORDERS */}
                <section style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <Package size={20} color="#FFC107" />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Inventory Requests</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {stats.inventoryRequests?.map(req => (
                            <div key={req.id} style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#888' }}>REQ #{req.id} • {req.requester}</span>
                                    <span style={{ fontSize: '0.7rem', color: req.priority === 'high' ? '#FF3D00' : '#888' }}>{req.time}</span>
                                </div>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '4px' }}>{req.item}</h3>
                                <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '12px' }}>Quantity: <span style={{ color: '#fff' }}>{req.qty}</span></p>
                                
                                {req.status === 'pending' ? (
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button 
                                            onClick={() => handleInventory(req.id, 'approved')}
                                            style={{ flex: 1, padding: '8px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', borderRadius: '6px', color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Approve</button>
                                        <button 
                                            onClick={() => handleInventory(req.id, 'rejected')}
                                            style={{ flex: 1, padding: '8px', background: 'rgba(255, 61, 0, 0.1)', border: '1px solid rgba(255, 61, 0, 0.3)', borderRadius: '6px', color: '#FF3D00', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}
                                        >Reject</button>
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '8px', background: req.status === 'approved' ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255, 61, 0, 0.05)', borderRadius: '6px', border: `1px solid ${req.status === 'approved' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 61, 0, 0.2)'}` }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: req.status === 'approved' ? '#00E676' : '#FF3D00', textTransform: 'uppercase' }}>
                                            {req.status}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* QUICK ACTIONS BAR */}
            <div style={{ 
                marginTop: '2rem', padding: '1.5rem', 
                background: 'linear-gradient(90deg, rgba(233, 30, 99, 0.05), rgba(41, 121, 255, 0.05))', 
                border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', gap: '24px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>Total Assets</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>1,204</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>Active Staff</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>14</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: '#888', marginBottom: '4px' }}>Daily Fines</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FF3D00' }}>₹4,230</p>
                    </div>
                </div>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ padding: '10px 20px', background: '#2979FF', border: 'none', borderRadius: '10px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ShieldAlert size={18} /> Emergency Broadcast
                    </button>
                    <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>
                        Generate Shift Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
