import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, User, HardHat, MoreVertical, Briefcase, Key, Activity, ShieldAlert, MonitorPlay, FileText, Wrench, Navigation, CheckCircle, Clock, ShieldCheck, Megaphone, History, Map, Camera, TrendingUp, Users, Inbox, Zap, ClipboardList, Droplets, BarChart3 } from 'lucide-react';
import Logo from '../components/Logo';

const EmployeeLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleLogout = () => {
        sessionStorage.removeItem('userRole');
        sessionStorage.removeItem('staffSubRole');
        navigate('/login');
    };

    // Determine Role Menu based on Path
    let menuItems = [{ name: 'Staff Hub', path: '/employee/home', icon: <HardHat size={20} /> }];
    let roleTitle = 'Staff Member';
    let roleColor = '#00E676'; // Default Green

    if (location.pathname.includes('/valet')) {
        roleTitle = 'Valet Operations';
        roleColor = '#00E676';
        menuItems = [
            { name: 'Command Center', path: '/employee/valet', icon: <Activity size={20} /> },
            { name: 'Key Tracking', path: '/employee/valet/keys', icon: <Key size={20} /> },
            { name: 'LOGISTICS', isHeader: true },
            { name: 'Vehicle Inspections', path: '/employee/valet/inspections', icon: <Camera size={20} /> },
            { name: 'Valet Routing Map', path: '/employee/valet/map', icon: <Navigation size={20} /> },
            { name: 'MY PERFORMANCE', isHeader: true },
            { name: 'My Shift & Tips', path: '/employee/valet/performance', icon: <TrendingUp size={20} /> },
            { name: 'Incident Log', path: '/employee/valet/incidents', icon: <ShieldAlert size={20} /> }
        ];
    } else if (location.pathname.includes('/security') || location.pathname.includes('/gate')) {
        roleTitle = 'Gate Security';
        roleColor = '#2979FF'; // Security Blue
        menuItems = [
            { name: 'OPERATIONS', isHeader: true },
            { name: 'Security Desk', path: '/employee/security', icon: <ShieldAlert size={20} /> },
            { name: 'Live Cameras', path: '/employee/security/cameras', icon: <MonitorPlay size={20} /> },
            { name: 'Gate Access Log', path: '/employee/security/gate-logs', icon: <History size={20} /> },
            { name: 'Visitor Management', path: '/employee/security/visitors', icon: <Users size={20} /> },
            { name: 'Incident Reporting', path: '/employee/security/incidents', icon: <FileText size={20} /> },
            
            { name: 'GROUND', isHeader: true },
            { name: 'Watchlist & VIPs', path: '/employee/security/watchlist', icon: <Users size={20} /> },
            { name: 'Manual Overrides', path: '/employee/security/overrides', icon: <Zap size={20} /> },
            { name: 'Patrol & Checkpoints', path: '/employee/security/patrol', icon: <Navigation size={20} /> },
            { name: 'Exception Logs', path: '/employee/security/logs', icon: <FileText size={20} /> },
            { name: 'Lost & Found', path: '/employee/security/lost-found', icon: <Inbox size={20} /> },
            { name: 'Broadcasts', path: '/employee/security/broadcasts', icon: <Megaphone size={20} /> },
            
            { name: 'MY PORTAL', isHeader: true },
            { name: 'My Shifts', path: '/employee/security/shifts', icon: <Clock size={20} /> },
        ];
    } else if (location.pathname.includes('/service')) {
        roleTitle = 'Facility Service';
        roleColor = '#FFC107'; // Maintenance Yellow
        menuItems = [
            { name: 'CORE OPERATIONS', isHeader: true },
            { name: 'Service Hub', path: '/employee/service', icon: <Activity size={20} /> },
            { name: 'Active Taskboard', path: '/employee/service/tasks', icon: <ClipboardList size={20} /> },
            
            { name: 'PREMIUM SERVICES', isHeader: true },
            { name: 'EV Charging Bay', path: '/employee/service/ev-charging', icon: <Zap size={20} /> },
            { name: 'Wash & Detailing', path: '/employee/service/wash-detailing', icon: <Droplets size={20} /> },
            
            { name: 'FACILITY UPKEEP', isHeader: true },
            { name: 'Hardware Alerts', path: '/employee/service/hardware-alerts', icon: <Wrench size={20} /> },
            { name: 'Work Order Logs', path: '/employee/service/logs', icon: <History size={20} /> },
            
            { name: 'MY PORTAL', isHeader: true },
            { name: 'My Shifts', path: '/employee/service/shifts', icon: <Clock size={20} /> },
        ];
    } else if (location.pathname.includes('/manager')) {
        roleTitle = 'Operations Manager';
        roleColor = '#E91E63'; // Manager Pink/Magenta
        menuItems = [
            { name: 'Manager Dashboard', path: '/employee/manager', icon: <Activity size={20} /> },
            { name: 'Zone Map / Live Map', path: '/employee/manager/map', icon: <Map size={20} /> },
            
            { name: 'TEAM OPS', isHeader: true },
            { name: 'Shift Roster', path: '/employee/manager/shifts', icon: <Clock size={20} /> },
            { name: 'Staff Performance', path: '/employee/manager/performance', icon: <BarChart3 size={20} /> },
            { name: 'Incident Command', path: '/employee/manager/incidents', icon: <History size={20} /> },
            
            { name: 'ASSET MANAGEMENT', isHeader: true },
            { name: 'Inventory Orders', path: '/employee/manager/inventory', icon: <Briefcase size={20} /> },
            { name: 'Safety & Compliance', path: '/employee/manager/compliance', icon: <ShieldCheck size={20} /> },
            
            { name: 'COMMUNICATION', isHeader: true },
            { name: 'Broadcast Center', path: '/employee/manager/broadcast', icon: <Megaphone size={20} /> },

            { name: 'REPORTS & ANALYTICS', isHeader: true },
            { name: 'Reports & Logs', path: '/employee/manager/reports', icon: <FileText size={20} /> },
        ];
    }

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#0a0a0a', color: '#fff' }}>
            {/* Sidebar */}
            <aside style={{
                width: isCollapsed ? '80px' : '260px',
                padding: '2rem 1rem',
                background: 'rgba(20, 20, 20, 0.8)',
                backdropFilter: 'blur(10px)',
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
                        <Logo size={32} />
                        <div style={{
                            opacity: isCollapsed ? 0 : 1,
                            transition: 'all 0.3s ease',
                            maxWidth: isCollapsed ? 0 : '140px',
                            overflow: 'hidden',
                            whiteSpace: 'nowrap',
                            textOverflow: 'ellipsis'
                        }}>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: roleColor, margin: 0, textOverflow: 'ellipsis', overflow: 'hidden' }} title={roleTitle}>{roleTitle}</h2>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        style={{
                            background: 'transparent',
                            color: '#888',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px',
                            borderRadius: '8px',
                            border: 'none',
                            cursor: 'pointer',
                            marginLeft: isCollapsed ? 0 : 'auto'
                        }}
                    >
                        <MoreVertical size={20} />
                    </button>
                </div>

                <nav className="custom-sidebar-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                        {menuItems.map((item, idx) => {
                            if (item.isHeader) {
                                return (
                                    <li key={`header-${idx}`} style={{ 
                                        marginTop: '1rem', 
                                        marginBottom: '0.25rem', 
                                        padding: '0 16px',
                                        display: isCollapsed ? 'none' : 'block'
                                    }}>
                                        <span style={{ 
                                            fontSize: '0.65rem', 
                                            fontWeight: 'bold', 
                                            color: '#555', 
                                            letterSpacing: '0.05em' 
                                        }}>
                                            {item.name}
                                        </span>
                                    </li>
                                );
                            }
                            const isActive = location.pathname === item.path;
                            return (
                                <li key={item.name} style={{ marginBottom: '0.2rem' }}>
                                    <Link
                                        to={item.path}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: isCollapsed ? 'center' : 'flex-start',
                                            gap: '12px',
                                            padding: '10px 16px',
                                            borderLeft: isActive ? `3px solid ${roleColor}` : '3px solid transparent',
                                            borderRadius: '0 8px 8px 0',
                                            color: isActive ? '#fff' : '#888',
                                            background: isActive ? `${roleColor}1A` : 'transparent',
                                            fontWeight: isActive ? 'bold' : 'normal',
                                            textDecoration: 'none',
                                            transition: 'all 0.2s',
                                        }}
                                        title={isCollapsed ? item.name : ''}
                                    >
                                        <div style={{ minWidth: '20px', display: 'flex', justifyContent: 'center', color: isActive ? roleColor : 'inherit' }}>
                                            {item.icon}
                                        </div>
                                        <span style={{
                                            opacity: isCollapsed ? 0 : 1,
                                            transition: 'all 0.2s ease',
                                            maxWidth: isCollapsed ? 0 : '200px',
                                            overflow: 'hidden',
                                            color: isActive ? '#fff' : 'inherit'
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
                    gap: isCollapsed ? '20px' : '0'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '50%', background: `rgba(${roleColor === '#00E676' ? '0,230,118' : roleColor === '#2979FF' ? '41,121,255' : '255,193,7'}, 0.2)`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: roleColor,
                            fontSize: '0.9rem', fontWeight: 'bold'
                        }}>
                            EM
                        </div>
                        <div style={{
                            opacity: isCollapsed ? 0 : 1,
                            transition: 'all 0.2s ease',
                            maxWidth: isCollapsed ? 0 : '150px',
                            overflow: 'hidden',
                            marginLeft: isCollapsed ? 0 : '10px'
                        }}>
                            <p style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Employee</p>
                            <p style={{ fontSize: '0.75rem', color: roleColor }}>Active Shift</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        style={{ color: '#888', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem', overflowY: 'auto', overflowX: 'auto', minWidth: 0, position: 'relative' }}>
                <Outlet />
            </main>
            <style>{`
                .custom-sidebar-scroll::-webkit-scrollbar { display: none; }
                .custom-sidebar-scroll { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    );
};

export default EmployeeLayout;
