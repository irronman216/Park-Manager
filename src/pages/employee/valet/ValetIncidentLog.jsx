import React, { useState, useEffect } from 'react';
import { 
    AlertTriangle, Shield, Search, Filter, Eye, Paperclip, 
    MessageSquare, Clock, MapPin, User, ChevronRight, X, 
    Mic, Camera, CheckCircle2, Inbox, Battery, Zap, AlertOctagon, UserX
} from 'lucide-react';

const ValetIncidentLog = () => {
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [filter, setFilter] = useState('All');
    const [updatingStatusId, setUpdatingStatusId] = useState(null);
    
    const VALET_GREEN = '#00E676';

    // MOCK INCIDENTS DATA
    const [incidents, setIncidents] = useState([
        { 
            id: 'INC-102', 
            ticket: 'TKT-8000', 
            plate: 'MH-07-LF-8307',
            car: 'BMW X5',
            category: 'Vehicle Damage', 
            reportedBy: 'Ramesh P.', 
            time: '8:14 PM',
            status: 'Open',
            location: 'Basement B1 - Slot C04',
            description: 'Scuff mark found on rear bumper while retrieving vehicle.',
            hasAttachments: true,
            timeline: [
                { user: 'Ramesh P.', time: '20:14', text: 'Reported damage detected.' },
            ]
        },
        { 
            id: 'INC-105', 
            ticket: 'TKT-8122', 
            plate: 'MH-01-AB-1234',
            car: 'Tesla Model 3',
            category: 'Lost & Found', 
            reportedBy: 'You', 
            time: '7:45 PM',
            status: 'Investigating',
            location: 'Valet Desk',
            description: 'Black leather wallet found on passenger seat during intake.',
            hasAttachments: false,
            timeline: [
                { user: 'Valet (You)', time: '19:45', text: 'Wallet found and logged.' },
                { user: 'Manager', time: '20:05', text: 'Customer contacted, returning shortly.' },
            ]
        },
        { 
            id: 'INC-108', 
            ticket: 'TKT-8345', 
            plate: 'MH-12-XY-9999',
            car: 'Mercedes S-Class',
            category: 'Dead Battery', 
            reportedBy: 'Suresh D.', 
            time: '6:30 PM',
            status: 'Resolved',
            location: 'Slot D12',
            description: 'Car wouldnt start. Service hub called for jump cables.',
            hasAttachments: true,
            timeline: [
                { user: 'Suresh D.', time: '18:30', text: 'Vehicle dead on retrieval.' },
                { user: 'Service Hub', time: '18:45', text: 'Jump cables applied, vehicle running.' },
            ]
        },
        { 
            id: 'INC-110', 
            ticket: 'TKT-8500', 
            plate: 'MH-04-DE-2022',
            car: 'Audi A6',
            category: 'Aggressive Customer', 
            reportedBy: 'Ramesh P.', 
            time: '5:15 PM',
            status: 'Resolved',
            location: 'Drop-off Zone',
            description: 'Customer aggressive regarding wait time. Security intervention requested.',
            hasAttachments: false,
            timeline: [
                { user: 'Ramesh P.', time: '17:15', text: 'Customer shouting. Panic button hit.' },
                { user: 'Security', time: '17:20', text: 'Guard arrived, situation de-escalated.' },
            ]
        }
    ]);

    const getCategoryStyles = (cat) => {
        switch(cat) {
            case 'Lost & Found': return { bg: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', icon: <Inbox size={14} /> };
            case 'Vehicle Damage': return { bg: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', icon: <AlertTriangle size={14} /> };
            case 'Dead Battery': 
            case 'Maintenance': return { bg: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', icon: <Battery size={14} /> };
            case 'Aggressive Customer': return { bg: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', icon: <UserX size={14} /> };
            default: return { bg: 'rgba(255, 255, 255, 0.05)', color: '#888', icon: <Shield size={14} /> };
        }
    };

    const getStatusStyles = (status) => {
        switch(status) {
            case 'Open': return { bg: 'rgba(239, 68, 68, 0.2)', color: '#ff4d4d', glow: '0 0 10px rgba(239, 68, 68, 0.15)' };
            case 'Investigating': return { bg: 'rgba(255, 193, 7, 0.2)', color: '#ffc107', glow: 'none' };
            case 'Resolved': return { bg: 'rgba(0, 230, 118, 0.2)', color: '#00e676', glow: 'none' };
            default: return { bg: 'rgba(255, 255, 255, 0.1)', color: '#888', glow: 'none' };
        }
    };

    const handleRowClick = (incident) => {
        setSelectedIncident(incident);
        setIsDrawerOpen(true);
    };

    const filteredIncidents = incidents.filter(i => 
        filter === 'All' || i.status === filter
    );

    const unresolvedCount = incidents.filter(i => i.status !== 'Resolved').length;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: '100%', color: '#fff', padding: '1.5rem' }}>
            
            {/* HEADER & ACTION BAR */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <AlertOctagon size={36} color={VALET_GREEN} /> Incident Command
                    </h1>
                    <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                        Immutable emergency log • {incidents.filter(i => i.status === 'Open').length} Active Alert{incidents.filter(i => i.status === 'Open').length !== 1 ? 's' : ''}
                    </p>
                </div>

                <button 
                    onClick={() => setIsReportModalOpen(true)}
                    style={{ 
                        padding: '12px 24px', 
                        background: 'rgba(0, 230, 118, 0.05)',
                        border: `1px solid ${VALET_GREEN}`, color: VALET_GREEN, borderRadius: '12px',
                        fontWeight: '800', fontSize: '0.9rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '10px',
                        transition: 'all 0.2s',
                        letterSpacing: '0.5px'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 230, 118, 0.1)';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 230, 118, 0.05)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                >
                    <AlertTriangle size={18} /> Report New Incident
                </button>
            </header>

            {/* ALERT BANNER */}
            {unresolvedCount > 0 && (
                <div style={{ 
                    background: 'linear-gradient(90deg, rgba(239, 68, 68, 0.2) 0%, rgba(239, 68, 68, 0.05) 100%)',
                    borderLeft: '4px solid #ef4444',
                    padding: '12px 20px',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    animation: 'pulse 2s infinite'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <AlertTriangle size={20} color="#ef4444" />
                        <span style={{ fontWeight: 'bold', color: '#ff4d4d', fontSize: '0.9rem' }}>
                            {unresolvedCount} incidents require your immediate attention
                        </span>
                    </div>
                    <button 
                        onClick={() => setFilter('Open')}
                        style={{ background: 'none', border: 'none', color: '#ff4d4d', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                    >
                        Jump to Open →
                    </button>
                </div>
            )}

            {/* QUICK STATS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                <div className="glass-card" style={{ padding: '1.5rem', borderLeft: `4px solid #ef4444` }}>
                    <div style={{ color: '#666', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '0.5px' }}>Unresolved</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '8px', color: '#ef4444' }}>02</div>
                </div>
                <div className="glass-card" style={{ padding: '1.5rem', borderLeft: `4px solid ${VALET_GREEN}` }}>
                    <div style={{ color: '#666', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '0.5px' }}>Items recovered</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '8px' }}>14</div>
                </div>
                <div className="glass-card" style={{ padding: '1.5rem', borderLeft: `4px solid ${VALET_GREEN}` }}>
                    <div style={{ color: '#666', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '0.5px' }}>Vehicle assists</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '8px' }}>08</div>
                </div>
                <div className="glass-card" style={{ padding: '1.5rem', borderLeft: `4px solid ${VALET_GREEN}` }}>
                    <div style={{ color: '#666', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '0.5px' }}>Safety score</div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '8px' }}>99.8%</div>
                </div>
            </div>

            {/* FILTER BAR */}
            <div id="incident-table-section" style={{ display: 'flex', gap: '10px' }}>
                {['All', 'Open', 'Investigating', 'Resolved'].map(tab => {
                    const count = tab === 'All' ? incidents.length : incidents.filter(i => i.status === tab).length;
                    return (
                        <button 
                            key={tab}
                            onClick={() => setFilter(tab)}
                            style={{ 
                                padding: '8px 20px', borderRadius: '20px', fontSize: '0.8rem',
                                background: filter === tab ? VALET_GREEN : 'rgba(255,255,255,0.05)',
                                border: 'none', color: filter === tab ? '#000' : '#888',
                                fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', gap: '5px'
                            }}
                        >
                            {tab} <span style={{ opacity: 0.6 }}>({count})</span>
                        </button>
                    );
                })}
            </div>

            {/* INCIDENT TABLE */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ overflowX: 'auto', width: '100%' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ position: 'sticky', top: 0, background: '#111', zIndex: 10 }}>
                            <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.05)' }}>
                                <th style={{ padding: '15px 20px', fontSize: '0.75rem', color: '#666', fontWeight: '900', letterSpacing: '1px' }}>ID & TICKET</th>
                                <th style={{ padding: '15px 20px', fontSize: '0.75rem', color: '#666', fontWeight: '900', letterSpacing: '1px' }}>CATEGORY</th>
                                <th style={{ padding: '15px 20px', fontSize: '0.75rem', color: '#666', fontWeight: '900', letterSpacing: '1px' }}>REPORTED BY</th>
                                <th style={{ padding: '15px 20px', fontSize: '0.75rem', color: '#666', fontWeight: '900', letterSpacing: '1px' }}>STATUS</th>
                                <th style={{ padding: '15px 20px', fontSize: '0.75rem', color: '#666', fontWeight: '900', letterSpacing: '1px' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredIncidents.map((incident) => {
                                const catStyle = getCategoryStyles(incident.category);
                                const statusStyle = getStatusStyles(incident.status);
                                return (
                                    <tr 
                                        key={incident.id} 
                                        onClick={() => handleRowClick(incident)}
                                        style={{ 
                                            borderBottom: '1px solid rgba(255,255,255,0.05)', 
                                            cursor: 'pointer',
                                            transition: 'background 0.2s'
                                        }}
                                        className="table-row-hover"
                                    >
                                        <td style={{ padding: '24px 20px' }}>
                                            <div style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>{incident.id}</div>
                                            <div style={{ fontSize: '0.7rem', color: VALET_GREEN, marginTop: '2px', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => alert(`Opening ticket ${incident.ticket}`)}>Ref: {incident.ticket}</div>
                                        </td>
                                        <td style={{ padding: '24px 20px' }}>
                                            <div style={{ 
                                                display: 'flex', alignItems: 'center', gap: '8px', 
                                                padding: '4px 10px', borderRadius: '4px',
                                                background: catStyle.bg, color: catStyle.color,
                                                fontSize: '0.7rem', fontWeight: 'bold', width: 'fit-content',
                                                border: `1px solid ${catStyle.color}22`
                                            }}>
                                                {catStyle.icon} {incident.category}
                                            </div>
                                        </td>
                                        <td style={{ padding: '24px 20px' }}>
                                            <div style={{ fontSize: '0.85rem', fontWeight: '500' }}>{incident.reportedBy}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#888' }}>{incident.time}</div>
                                        </td>
                                        <td style={{ padding: '24px 20px' }}>
                                            <div style={{ 
                                                padding: '4px 10px', borderRadius: '4px',
                                                background: statusStyle.bg, color: statusStyle.color,
                                                fontSize: '0.7rem', fontWeight: '900', width: 'fit-content',
                                                boxShadow: statusStyle.glow, border: `1px solid ${statusStyle.color}44`
                                            }}>
                                                {incident.status.toUpperCase()}
                                            </div>
                                        </td>
                                        <td style={{ padding: '24px 20px' }} onClick={(e) => e.stopPropagation()}>
                                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', position: 'relative' }}>
                                                <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', padding: 0 }} onClick={() => handleRowClick(incident)}>
                                                    <Eye size={18} />
                                                </button>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: incident.hasAttachments ? VALET_GREEN : '#444' }}>
                                                    <Paperclip size={16} />
                                                    <span style={{ fontSize: '0.7rem' }}>{incident.hasAttachments ? '2' : '0'}</span>
                                                </div>
                                                
                                                <div style={{ position: 'relative' }}>
                                                    {incident.status === 'Resolved' ? (
                                                        <button 
                                                            onClick={() => handleRowClick(incident)}
                                                            style={{ 
                                                                fontSize: '0.7rem', fontWeight: 'bold', color: '#888',
                                                                background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)',
                                                                padding: '6px 10px', borderRadius: '6px', cursor: 'pointer',
                                                                transition: 'all 0.2s'
                                                            }}
                                                        >
                                                            View Report
                                                        </button>
                                                    ) : (
                                                        <button 
                                                            onClick={() => setUpdatingStatusId(updatingStatusId === incident.id ? null : incident.id)}
                                                            style={{ 
                                                                fontSize: '0.7rem', fontWeight: 'bold', color: VALET_GREEN,
                                                                background: 'rgba(0, 230, 118, 0.05)', border: `1px solid ${VALET_GREEN}44`,
                                                                padding: '6px 10px', borderRadius: '6px', cursor: 'pointer',
                                                                transition: 'all 0.2s'
                                                            }}
                                                        >
                                                            Update Status
                                                        </button>
                                                    )}

                                                    {updatingStatusId === incident.id && (
                                                        <div className="glass-card animate-pop-in" style={{ 
                                                            position: 'absolute', right: 0, top: 'calc(100% + 8px)', 
                                                            zIndex: 50, width: '180px', padding: '6px',
                                                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                                                            border: '1px solid #333'
                                                        }}>
                                                            {[
                                                                { label: 'Mark as Investigating', action: 'Investigating', color: '#ffc107' },
                                                                { label: 'Mark as Resolved', action: 'Resolved', color: VALET_GREEN },
                                                                { label: 'Escalate to Manager', action: 'Escalate', color: '#ff4d4d' }
                                                            ].map(opt => (
                                                                <button 
                                                                    key={opt.action}
                                                                    onClick={() => {
                                                                        if(opt.action === 'Escalate') {
                                                                            alert(`Incident ${incident.id} escalated to Manager.`);
                                                                        } else {
                                                                            setIncidents(prev => prev.map(i => i.id === incident.id ? {...i, status: opt.action} : i));
                                                                        }
                                                                        setUpdatingStatusId(null);
                                                                    }}
                                                                    style={{ 
                                                                        width: '100%', textAlign: 'left', padding: '10px 12px',
                                                                        background: 'transparent', border: 'none', borderRadius: '6px',
                                                                        color: '#ccc', cursor: 'pointer', fontSize: '0.75rem',
                                                                        transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px'
                                                                    }}
                                                                    onMouseOver={(e) => {
                                                                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                                                        e.currentTarget.style.color = opt.color;
                                                                    }}
                                                                    onMouseOut={(e) => {
                                                                        e.currentTarget.style.background = 'transparent';
                                                                        e.currentTarget.style.color = '#ccc';
                                                                    }}
                                                                >
                                                                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: opt.color }} />
                                                                    {opt.label}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* REPORT INCIDENT MODAL */}
            {isReportModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div style={{ width: '500px', background: '#0a0a0a', border: '1px solid #333', borderRadius: '24px', padding: '2rem', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <AlertOctagon color="#ff6b00" /> Quick Report
                                </h2>
                                <p style={{ color: '#666', fontSize: '0.9rem' }}>Record an incident in seconds.</p>
                            </div>
                            <button onClick={() => setIsReportModalOpen(false)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X /></button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="input-field">
                                <label style={{ fontSize: '0.75rem', color: '#666', fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>TICKET ID (LINK)</label>
                                <input placeholder="e.g. TKT-8000" style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '12px', borderRadius: '8px', color: '#fff' }} />
                            </div>

                            <div className="input-field">
                                <label style={{ fontSize: '0.75rem', color: '#666', fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>CATEGORY</label>
                                <select style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '12px', borderRadius: '8px', color: '#fff' }}>
                                    <option>Lost & Found</option>
                                    <option>Vehicle Damage</option>
                                    <option>Maintenance / Dead Battery</option>
                                    <option>Aggressive Customer</option>
                                    <option>Lost Key / Tag</option>
                                </select>
                            </div>

                            <div className="input-field">
                                <label style={{ fontSize: '0.75rem', color: '#666', fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>NOTES (VOICE-TO-TEXT)</label>
                                <div style={{ position: 'relative' }}>
                                    <textarea placeholder="Speak or type the issue..." style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '12px', borderRadius: '8px', color: '#fff', height: '100px', resize: 'none' }} />
                                    <button style={{ position: 'absolute', right: '10px', bottom: '10px', background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.3)', color: '#ff6b00', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}>
                                        <Mic size={18} />
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button style={{ flex: 1, padding: '12px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontWeight: 'bold' }}>
                                    <Camera size={18} /> Camera Snap
                                </button>
                                <button style={{ flex: 1, padding: '12px', background: VALET_GREEN, border: 'none', color: '#000', borderRadius: '8px', fontWeight: '900' }}>
                                    Submit Alert
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* RESOLUTION DRAWER */}
            <div style={{ 
                position: 'fixed', top: 0, right: isDrawerOpen ? 0 : '-550px', 
                width: '550px', height: '100vh', background: '#0a0a0a', 
                borderLeft: '1px solid #333', zIndex: 1000, transition: 'right 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                padding: '2.5rem', display: 'flex', flexDirection: 'column'
            }}>
                {selectedIncident && (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                            <div>
                                <div style={{ color: '#ff6b00', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>INCIDENT DOSSIER</div>
                                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '5px' }}>{selectedIncident.id}</h2>
                            </div>
                            <button onClick={() => setIsDrawerOpen(false)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}><X /></button>
                        </div>

                        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto' }}>
                            <section style={{ marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ padding: '1rem', background: '#111', borderRadius: '12px', flex: 1 }}>
                                        <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase' }}>Vehicle</div>
                                        <div style={{ fontWeight: 'bold', marginTop: '4px' }}>{selectedIncident.plate}</div>
                                        <div style={{ fontSize: '0.8rem', color: '#888' }}>{selectedIncident.car}</div>
                                    </div>
                                    <div style={{ padding: '1rem', background: '#111', borderRadius: '12px', flex: 1 }}>
                                        <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase' }}>Location</div>
                                        <div style={{ fontWeight: 'bold', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <MapPin size={14} color="#ff6b00" /> {selectedIncident.location}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', marginBottom: '8px' }}>Description</div>
                                    <p style={{ lineHeight: '1.6', color: '#ccc' }}>{selectedIncident.description}</p>
                                </div>
                            </section>

                            <section style={{ marginBottom: '2rem' }}>
                                <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', marginBottom: '15px' }}>Evidence Gallery</div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div style={{ height: '200px', background: '#111', borderRadius: '12px', border: '1px dashed #333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444' }}>
                                        <Camera size={40} />
                                    </div>
                                    <div style={{ height: '200px', background: '#111', borderRadius: '12px', border: '1px dashed #333', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444' }}>
                                        <Camera size={40} />
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', marginBottom: '15px' }}>Resolution Timeline</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {selectedIncident.timeline.map((entry, idx) => (
                                        <div key={idx} style={{ display: 'flex', gap: '15px' }}>
                                            <div style={{ width: '2px', background: '#333', position: 'relative', margin: '5px 0' }}>
                                                <div style={{ position: 'absolute', top: 0, left: '-4px', width: '10px', height: '10px', borderRadius: '50%', background: '#ff6b00' }} />
                                            </div>
                                            <div style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                                    <span style={{ fontWeight: 'bold', fontSize: '0.85rem' }}>{entry.user}</span>
                                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>{entry.time}</span>
                                                </div>
                                                <p style={{ fontSize: '0.85rem', color: '#aaa' }}>{entry.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #333' }}>
                            <div style={{ position: 'relative' }}>
                                <input placeholder="Add comment..." style={{ width: '100%', background: '#000', border: '1px solid #333', padding: '15px', borderRadius: '12px', color: '#fff', paddingRight: '50px' }} />
                                <button style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#ff6b00', cursor: 'pointer' }}>
                                    <ChevronRight />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <style>{`
                .glass-card {
                    background: rgba(255, 255, 255, 0.02);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 20px;
                }
                .table-row-hover:hover {
                    background: rgba(0, 230, 118, 0.03) !important;
                }
                .animate-pop-in {
                    animation: popIn 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                @keyframes popIn {
                    from { opacity: 0; transform: scale(0.95) translateY(-10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
                @keyframes pulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.8; }
                    100% { opacity: 1; }
                }
                .custom-scroll::-webkit-scrollbar { width: 5px; height: 5px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #333; border-radius: 5px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: #444; }
                
                select {
                    appearance: none;
                }
                
                input:focus, select:focus, textarea:focus {
                    outline: none;
                    border-color: ${VALET_GREEN} !important;
                    box-shadow: 0 0 10px rgba(0, 230, 118, 0.1);
                }
            `}</style>
        </div>
    );
};

export default ValetIncidentLog;
