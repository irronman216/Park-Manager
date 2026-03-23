import React, { useState, useEffect } from 'react';
import { adminStore } from '../../../data/adminData';
import { 
    Search, Filter, Calendar, AlertCircle, ExternalLink, 
    User, Shield, Clock, Camera, FileText, ChevronRight,
    Search as SearchIcon, Filter as FilterIcon, X, Info,
    AlertTriangle, ShieldCheck, Zap
} from 'lucide-react';

const SecurityLogs = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSeverity, setFilterSeverity] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [selectedLog, setSelectedLog] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [guardNote, setGuardNote] = useState('');

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { exceptionLogs = [] } = storeState;

    const filteredLogs = exceptionLogs.filter(log => {
        const matchesSearch = log.plate.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             log.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSeverity = filterSeverity === 'all' || log.severity === filterSeverity;
        const matchesCategory = filterCategory === 'all' || log.category === filterCategory;
        return matchesSearch && matchesSeverity && matchesCategory;
    });

    const categories = ['all', ...new Set(exceptionLogs.map(log => log.category))];

    const getSeverityStyle = (severity) => {
        switch (severity) {
            case 'high': return { bg: 'rgba(255, 61, 87, 0.1)', color: '#FF3D57', border: 'rgba(255, 61, 87, 0.2)' };
            case 'med': return { bg: 'rgba(255, 193, 7, 0.1)', color: '#FFC107', border: 'rgba(255, 193, 7, 0.2)' };
            default: return { bg: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: 'rgba(41, 121, 255, 0.2)' };
        }
    };

    const handleRowClick = (log) => {
        setSelectedLog(log);
        setIsDrawerOpen(true);
        setGuardNote('');
    };

    const handleActionSubmit = (e) => {
        e.preventDefault();
        // In a real app, we'd update the log status in the store
        alert(`Guard Action Logged: ${guardNote}`);
        setIsDrawerOpen(false);
    };

    return (
        <div style={{ padding: '30px', color: '#fff', minHeight: '100vh', background: '#0a0a0a' }} className="animate-fade-in">
            {/* Header Area */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
                <div>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0, letterSpacing: '-1px' }}>Exception Logs</h1>
                    <p style={{ margin: '5px 0 0', color: '#666', fontSize: '0.9rem' }}>Real-time security anomaly tracking & pattern analysis</p>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.03)', padding: '5px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <Clock size={16} color="#444" />
                        <span style={{ fontSize: '0.8rem', color: '#888', fontWeight: 'bold' }}>SHIFT START: 06:00</span>
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div style={{ 
                display: 'flex', 
                gap: '20px', 
                marginBottom: '25px', 
                padding: '20px', 
                background: 'rgba(255,255,255,0.02)', 
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.05)',
                alignItems: 'center'
            }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <SearchIcon size={18} color="#444" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input 
                        type="text" 
                        placeholder="Search by Plate or Category..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ 
                            width: '100%', 
                            padding: '12px 12px 12px 45px', 
                            background: 'rgba(0,0,0,0.3)', 
                            border: '1px solid rgba(255,255,255,0.05)', 
                            borderRadius: '12px', 
                            color: '#fff',
                            fontSize: '0.9rem'
                        }} 
                    />
                </div>
                
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <FilterIcon size={18} color="#444" />
                    <select 
                        value={filterSeverity} 
                        onChange={(e) => setFilterSeverity(e.target.value)}
                        style={{ padding: '10px 15px', background: '#111', border: '1px solid #222', borderRadius: '10px', color: '#888', fontSize: '0.85rem' }}
                    >
                        <option value="all">All Severities</option>
                        <option value="high">High Risk (Red)</option>
                        <option value="med">Medium Risk (Amber)</option>
                        <option value="low">Low Risk (Blue)</option>
                    </select>

                    <select 
                        value={filterCategory} 
                        onChange={(e) => setFilterCategory(e.target.value)}
                        style={{ padding: '10px 15px', background: '#111', border: '1px solid #222', borderRadius: '10px', color: '#888', fontSize: '0.85rem' }}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                        ))}
                    </select>

                    <div style={{ display: 'flex', background: '#111', borderRadius: '10px', border: '1px solid #222', padding: '2px' }}>
                        {['1H', 'Shift', '24H'].map(range => (
                            <button key={range} style={{ padding: '8px 15px', border: 'none', background: range === '1H' ? '#2979FF' : 'transparent', color: range === '1H' ? '#fff' : '#666', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>
                                {range}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Table View */}
            <div className="glass-card" style={{ border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '20px', fontSize: '0.75rem', color: '#444', textTransform: 'uppercase', letterSpacing: '1px' }}>Timestamp & Category</th>
                            <th style={{ padding: '20px', fontSize: '0.75rem', color: '#444', textTransform: 'uppercase', letterSpacing: '1px' }}>Location/Gate</th>
                            <th style={{ padding: '20px', fontSize: '0.75rem', color: '#444', textTransform: 'uppercase', letterSpacing: '1px' }}>Identity/Plate</th>
                            <th style={{ padding: '20px', fontSize: '0.75rem', color: '#444', textTransform: 'uppercase', letterSpacing: '1px' }}>Evidence</th>
                            <th style={{ padding: '20px', fontSize: '0.75rem', color: '#444', textTransform: 'uppercase', letterSpacing: '1px' }}>Severity</th>
                            <th style={{ padding: '20px', fontSize: '0.75rem', color: '#444', textTransform: 'uppercase', letterSpacing: '1px' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLogs.map((log) => {
                            const sev = getSeverityStyle(log.severity);
                            return (
                                <tr 
                                    key={log.id} 
                                    onClick={() => handleRowClick(log)}
                                    style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', cursor: 'pointer', transition: 'background 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                    <td style={{ padding: '20px' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{log.category}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>{log.timestamp}</div>
                                    </td>
                                    <td style={{ padding: '20px', fontSize: '0.9rem', color: '#888' }}>
                                        {log.location}
                                    </td>
                                    <td style={{ padding: '20px' }}>
                                        <div style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1rem', color: log.plate === 'Unknown' ? '#FF3D57' : '#fff' }}>
                                            {log.plate}
                                        </div>
                                    </td>
                                    <td style={{ padding: '20px' }}>
                                        <div style={{ width: '60px', height: '36px', borderRadius: '6px', overflow: 'hidden', background: '#000', border: '1px solid rgba(255,255,255,0.1)' }}>
                                            <img src={log.evidence} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                                        </div>
                                    </td>
                                    <td style={{ padding: '20px' }}>
                                        <span style={{ 
                                            padding: '4px 10px', 
                                            borderRadius: '6px', 
                                            background: sev.bg, 
                                            color: sev.color, 
                                            fontSize: '0.7rem', 
                                            fontWeight: 'bold',
                                            border: `1px solid ${sev.border}`,
                                            textTransform: 'uppercase'
                                        }}>
                                            {log.severity}
                                        </span>
                                    </td>
                                    <td style={{ padding: '20px', textAlign: 'right' }}>
                                        <ChevronRight size={18} color="#222" />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {filteredLogs.length === 0 && (
                    <div style={{ padding: '100px', textAlign: 'center', color: '#444' }}>
                        <Info size={40} style={{ marginBottom: '15px', opacity: 0.2 }} />
                        <p>No exception logs match your current filters.</p>
                    </div>
                )}
            </div>

            {/* Investigation Drawer */}
            {isDrawerOpen && selectedLog && (
                <>
                    <div 
                        onClick={() => setIsDrawerOpen(false)}
                        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', zIndex: 1000 }} 
                    />
                    <div className="animate-slide-in-right" style={{ 
                        position: 'fixed', right: 0, top: 0, bottom: 0, width: '500px', 
                        background: 'rgba(10,10,10,0.95)', borderLeft: '1px solid rgba(255,255,255,0.05)',
                        backdropFilter: 'blur(30px)', zIndex: 1001, display: 'flex', flexDirection: 'column'
                    }}>
                        {/* Drawer Header */}
                        <div style={{ padding: '30px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontSize: '0.7rem', color: '#2979FF', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>Deep Investigation</div>
                                <h3 style={{ margin: 0, fontSize: '1.4rem' }}>{selectedLog.category}</h3>
                            </div>
                            <button onClick={() => setIsDrawerOpen(false)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer' }}>
                                <X size={18} />
                            </button>
                        </div>

                        {/* Drawer Content */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '30px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {/* Evidence Playback */}
                            <div>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '15px' }}>Evidence Playback</label>
                                <div style={{ width: '100%', height: '240px', borderRadius: '16px', overflow: 'hidden', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <img src={selectedLog.evidence} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.6)', padding: '5px 10px', borderRadius: '6px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Clock size={12} /> {selectedLog.timestamp}
                                    </div>
                                    <div style={{ position: 'absolute', bottom: '15px', left: '15px', display: 'flex', gap: '10px' }}>
                                        <button style={{ padding: '8px 15px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '8px', fontSize: '0.7rem', cursor: 'pointer' }}>Zoom Frame</button>
                                        <button style={{ padding: '8px 15px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', borderRadius: '8px', fontSize: '0.7rem', cursor: 'pointer' }}>Save Evidence</button>
                                    </div>
                                </div>
                            </div>

                            {/* Driver Profile if recognized */}
                            {selectedLog.plate !== 'Unknown' && (
                                <div style={{ background: 'rgba(41, 121, 255, 0.05)', border: '1px solid rgba(41, 121, 255, 0.1)', borderRadius: '16px', padding: '20px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(41, 121, 255, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <User color="#2979FF" size={20} />
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>Siddharth Mehta</div>
                                                <div style={{ fontSize: '0.75rem', color: '#444' }}>Onyx Tier Member</div>
                                            </div>
                                        </div>
                                        <span style={{ fontSize: '0.65rem', color: '#00E676', fontWeight: 'bold', padding: '4px 8px', borderRadius: '4px', background: 'rgba(0,230,118,0.1)' }}>VERIFIED OWNER</span>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '8px' }}>
                                            <div style={{ fontSize: '0.6rem', color: '#444', textTransform: 'uppercase' }}>Vehicle Reg</div>
                                            <div style={{ fontSize: '0.9rem', color: '#888' }}>Mercedes GLS</div>
                                        </div>
                                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '8px' }}>
                                            <div style={{ fontSize: '0.6rem', color: '#444', textTransform: 'uppercase' }}>Phone</div>
                                            <div style={{ fontSize: '0.9rem', color: '#888' }}>+91 98XXX XXX00</div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* System Notes */}
                            <div>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '15px' }}>System Diagnostics</label>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderLeft: '3px solid #666', borderRadius: '4px' }}>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#777', lineHeight: '1.6', fontFamily: 'monospace' }}>
                                        [SC-ANPR-01] Optical Character Recognition (OCR) confidence: 42.4%<br/>
                                        [GT-SY-04] Barrier state mismatch detected.<br/>
                                        [AI-SEC] Probability of false positive: 1.2%<br/>
                                        -- {selectedLog.notes}
                                    </p>
                                </div>
                            </div>

                            {/* Guard Action Form */}
                            <form onSubmit={handleActionSubmit} style={{ marginTop: 'auto' }}>
                                <label style={{ fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '15px' }}>Resolution Action</label>
                                <textarea 
                                    required
                                    rows="4"
                                    placeholder="Document your physical check or resolution..."
                                    value={guardNote}
                                    onChange={(e) => setGuardNote(e.target.value)}
                                    style={{ width: '100%', padding: '15px', background: '#000', border: '1px solid #222', borderRadius: '12px', color: '#fff', fontSize: '0.9rem', resize: 'none' }}
                                />
                                <button type="submit" style={{ width: '100%', marginTop: '20px', padding: '15px', background: '#2979FF', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                    <ShieldCheck size={18} /> COMMIT RESOLUTION
                                </button>
                            </form>
                        </div>
                    </div>
                </>
            )}

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes slide-in-right {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.3s ease-out forwards;
                }
            `}} />
        </div>
    );
};

export default SecurityLogs;
