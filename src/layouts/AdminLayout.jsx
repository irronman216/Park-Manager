import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Map,
    Zap,
    BoomBox,
    ShieldAlert,
    BarChart3,
    Settings,
    LogOut,
    User,
    Ticket,
    Users,
    MoreVertical
} from 'lucide-react';
import Logo from '../components/Logo';

const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleLogout = () => {
        sessionStorage.removeItem('userRole');
        navigate('/login');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Tickets', path: '/admin/tickets', icon: <Ticket size={20} /> },
        { name: 'Floor Map', path: '/admin/floors', icon: <Map size={20} /> },
        { name: 'Service Hub', path: '/admin/services', icon: <Zap size={20} /> },
        { name: 'Gate Control', path: '/admin/gates', icon: <BoomBox size={20} /> },
        { name: 'Security', path: '/admin/security', icon: <ShieldAlert size={20} /> },
        { name: 'Analytics', path: '/admin/analytics', icon: <BarChart3 size={20} /> },
        { name: 'Staff Management', path: '/admin/staff', icon: <Users size={20} /> },
        { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-color)' }}>
            {/* Sidebar */}
            <aside style={{
                width: isCollapsed ? '80px' : '260px',
                padding: '1rem 0',
                background: 'var(--bg-secondary)',
                borderRight: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width 0.3s ease',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                height: '100vh',
                position: 'sticky',
                top: 0
            }}>
                {/* Header / Toggle */}
                <div style={{
                    padding: isCollapsed ? '0 0.5rem 2rem' : '0 1rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isCollapsed ? 'center' : 'space-between',
                    minHeight: '80px',
                    gap: isCollapsed ? 0 : '10px',
                    flexShrink: 0
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {/* Logo Icon - Always Visible */}
                        <Logo size={32} />

                        {/* Logo Text - Hides on Collapse */}
                        <div style={{
                            opacity: isCollapsed ? 0 : 1,
                            transition: 'all 0.3s ease',
                            maxWidth: isCollapsed ? 0 : '200px',
                            overflow: 'hidden',
                            whiteSpace: 'nowrap'
                        }}>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Park Manager</h2>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        style={{
                            background: 'transparent',
                            color: 'var(--text-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px',
                            borderRadius: '8px',
                            marginLeft: isCollapsed ? 0 : 'auto'
                        }}
                    >
                        <MoreVertical size={20} />
                    </button>
                </div>

                <nav style={{
                    flex: 1,
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0 1rem'
                }}>
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <li key={item.name} style={{ marginBottom: '0.5rem' }}>
                                    <Link
                                        to={item.path}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: isCollapsed ? 'center' : 'flex-start',
                                            gap: '12px',
                                            padding: '12px 16px',
                                            borderRadius: '8px',
                                            color: isActive ? '#00E676' : 'var(--text-secondary)',
                                            background: isActive ? 'rgba(0, 230, 118, 0.08)' : 'transparent',
                                            fontWeight: isActive ? '600' : '400',
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                            position: 'relative',
                                            whiteSpace: 'nowrap',
                                            borderLeft: isActive ? '3px solid #00E676' : '3px solid transparent',
                                            borderTopLeftRadius: '0',
                                            borderBottomLeftRadius: '0',
                                            transform: isActive ? 'translateX(0)' : 'scale(1) translateX(0)',
                                            boxShadow: 'none'
                                        }}
                                        title={isCollapsed ? item.name : ''}
                                        onMouseEnter={(e) => {
                                            if (!isActive) {
                                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                                e.currentTarget.style.color = '#fff';
                                                e.currentTarget.style.transform = 'translateX(2px)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isActive) {
                                                e.currentTarget.style.background = 'transparent';
                                                e.currentTarget.style.color = 'var(--text-secondary)';
                                                e.currentTarget.style.transform = 'translateX(0)';
                                            }
                                        }}
                                    >
                                        <div style={{ minWidth: '20px', display: 'flex', justifyContent: 'center' }}>
                                            {item.icon}
                                        </div>

                                        <span style={{
                                            opacity: isCollapsed ? 0 : 1,
                                            transition: 'all 0.2s ease',
                                            maxWidth: isCollapsed ? 0 : '200px',
                                            overflow: 'hidden',
                                            whiteSpace: 'nowrap'
                                        }}>
                                            {item.name}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Footer / User Profile */}
                <div style={{
                    padding: isCollapsed ? '1rem 0' : '1rem',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isCollapsed ? 'center' : 'space-between',
                    marginTop: 'auto',
                    flexDirection: isCollapsed ? 'column' : 'row',
                    gap: isCollapsed ? '20px' : '0',
                    flexShrink: 0
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {/* Avatar - Always Visible */}
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            <User size={18} />
                        </div>

                        {/* User Info - Hides on Collapse */}
                        <div style={{
                            opacity: isCollapsed ? 0 : 1,
                            transition: 'all 0.2s ease',
                            maxWidth: isCollapsed ? 0 : '150px',
                            overflow: 'hidden',
                            marginLeft: isCollapsed ? 0 : '10px',
                            whiteSpace: 'nowrap'
                        }}>
                            <p style={{ fontSize: '0.9rem', fontWeight: '500' }}>Admin User</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00E676', boxShadow: '0 0 10px rgba(0, 230, 118, 0.5)', animation: 'pulse 2s infinite' }}></div>
                                <p style={{ fontSize: '0.75rem', color: 'gray' }}>Online</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        style={{
                            color: 'var(--text-secondary)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0,
                            display: 'flex'
                        }}
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: '2rem', minWidth: 0, overflowX: 'auto', overflowY: 'auto' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
