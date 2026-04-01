import React, { useState, useMemo } from 'react';
import { 
    Search, Calendar, Download, Filter, 
    Clock, CreditCard, CheckCircle2, 
    ArrowUpRight, Camera, Package,
    User, ChevronRight, X, Image as ImageIcon,
    Droplets, Zap, Wrench, AlertCircle,
    Loader2
} from 'lucide-react';
import { useMaintenance } from '../../../context/MaintenanceContext';

const WorkOrderLogs = () => {
    const { logs, isLoading } = useMaintenance();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterDate, setFilterDate] = useState('Last 7 Days');
    const [exportStatus, setExportStatus] = useState('idle'); // 'idle' | 'exporting' | 'success'

    // OMNI-SEARCH LOGIC
    const filteredLogs = useMemo(() => {
        return logs.filter(log => 
            log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.tech.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.plate.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [logs, searchQuery]);

    // EXPORT HANDLER
    const handleExport = () => {
        setExportStatus('exporting');
        setTimeout(() => {
            setExportStatus('success');
            setTimeout(() => setExportStatus('idle'), 3000);
        }, 1500);
    };

    // UI COLORS
    const COLORS = {
        bg: '#0a0a0a',
        zinc900: '#18181b',
        wash: '#3b82f6',
        ev: '#00E676',
        hardware: '#f97316',
        resolved: '#00E676',
        pending: '#fbbf24',
        border: '#222'
    };

    const StatusPill = ({ type }) => {
        const styles = {
            'WASH & DETAIL': { bg: `${COLORS.wash}15`, text: COLORS.wash, icon: Droplets },
            'EV CONNECTION': { bg: `${COLORS.ev}15`, text: COLORS.ev, icon: Zap },
            'HARDWARE REPAIR': { bg: `${COLORS.hardware}15`, text: COLORS.hardware, icon: Wrench },
        };
        const s = styles[type] || { bg: '#222', text: '#888', icon: AlertCircle };
        return (
            <div style={{ background: s.bg, color: s.text, padding: '4px 12px', borderRadius: '50px', fontSize: '0.65rem', fontWeight: '900', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <s.icon size={12} /> {type}
            </div>
        );
    };

    const ProofOfWorkDrawer = () => {
        if (!selectedOrder) return null;
        return (
            <div style={{ 
                position: 'fixed', right: 0, top: 0, bottom: 0, width: '450px', 
                background: '#0a0a0a', borderLeft: `1px solid ${COLORS.border}`,
                boxShadow: '-20px 0 50px rgba(0,0,0,0.8)', zIndex: 1000,
                padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem',
                animation: 'slideInRight 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>WORK ORDER DETAILS</div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff', margin: 0 }}>{selectedOrder.id}</h2>
                    </div>
                    <button onClick={() => setSelectedOrder(null)} style={{ background: COLORS.zinc900, border: 'none', color: '#fff', padding: '10px', borderRadius: '50%', cursor: 'pointer' }}>
                        <X size={20} />
                    </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                        <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold' }}>TECHNICIAN</div>
                        <div style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 'bold' }}>{selectedOrder.tech}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold' }}>PLATE / DEVICE</div>
                        <div style={{ fontSize: '0.9rem', color: '#aaa', fontWeight: '900', fontFamily: 'monospace' }}>{selectedOrder.plate}</div>
                    </div>
                </div>

                <div>
                    <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold', marginBottom: '12px' }}>PARTS CONSUMED</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {selectedOrder.parts.map((part, i) => (
                            <span key={i} style={{ background: '#111', color: '#888', padding: '6px 12px', borderRadius: '8px', fontSize: '0.7rem', border: '1px solid #222' }}>
                                <Package size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> {part}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <div style={{ fontSize: '0.6rem', color: '#444', fontWeight: 'bold', marginBottom: '12px' }}>VISUAL PROOF (SNAPSHOTS)</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid #222' }}>
                            <img src={selectedOrder.before} style={{ width: '100%', height: '160px', objectFit: 'cover', opacity: 0.8 }} />
                            <div style={{ position: 'absolute', bottom: 10, left: 10, background: 'rgba(0,0,0,0.8)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: '900', color: '#fff' }}>PRE-SERVICE</div>
                        </div>
                        <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid #222' }}>
                            <img src={selectedOrder.after} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', bottom: 10, left: 10, background: COLORS.resolved, padding: '4px 10px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: '900', color: '#000' }}>POST-SERVICE</div>
                        </div>
                    </div>
                </div>

                <button style={{ marginTop: 'auto', background: 'transparent', border: `1px solid ${COLORS.border}`, color: '#fff', padding: '14px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <Download size={16} /> GENERATE PDF REPORT
                </button>
            </div>
        );
    };

    if (isLoading) {
        return (
            <div style={{ height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#888' }}>
                <Loader2 size={40} className="animate-spin" />
                <p style={{ fontWeight: 'bold', letterSpacing: '1px' }}>SYNCING SERVICE LEDGER...</p>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
            
            {/* 1. AUDIT ANALYTICS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'SERVICE REVENUE', val: '₹14,500', icon: CreditCard, color: COLORS.ev },
                    { label: 'AVG. RESOLUTION', val: '14m 30s', icon: Clock, color: COLORS.wash },
                    { label: 'TASKS COMPLETED', val: '42', icon: CheckCircle2, color: COLORS.ev }
                ].map((stat, i) => (
                    <div key={i} style={{ background: COLORS.zinc900, padding: '1.5rem', borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                        <div style={{ background: `${stat.color}15`, padding: '12px', borderRadius: '15px' }}>
                            <stat.icon size={22} color={stat.color} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900', marginBottom: '4px' }}>{stat.label}</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>{stat.val}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* 2. TOOLBAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '12px', flex: 1 }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
                        <input 
                            type="text" 
                            placeholder="Omni-Search by Order ID, Tech, or Plate..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ width: '100%', background: COLORS.zinc900, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '12px 12px 12px 45px', color: '#fff', fontSize: '0.85rem' }}
                        />
                    </div>
                    <select 
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        style={{ background: COLORS.zinc900, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '0 15px', color: '#fff', fontSize: '0.8rem', cursor: 'pointer' }}>
                        <option>Today's Shift</option>
                        <option>Last 7 Days</option>
                        <option>This Month</option>
                    </select>
                </div>
                <button 
                    onClick={handleExport}
                    disabled={exportStatus !== 'idle'}
                    style={{ 
                        background: exportStatus === 'success' ? `${COLORS.resolved}22` : 'transparent', 
                        border: `1px solid ${exportStatus === 'success' ? COLORS.resolved : COLORS.ev}`, 
                        color: exportStatus === 'success' ? COLORS.resolved : COLORS.ev, 
                        borderRadius: '12px', padding: '0 20px', fontSize: '0.75rem', fontWeight: '900', 
                        cursor: exportStatus === 'idle' ? 'pointer' : 'default', 
                        display: 'flex', alignItems: 'center', gap: '10px',
                        transition: 'all 0.3s ease',
                        minWidth: '180px',
                        justifyContent: 'center'
                    }}>
                    {exportStatus === 'exporting' ? <Loader2 size={16} className="animate-spin" /> : 
                     exportStatus === 'success' ? <CheckCircle2 size={16} /> : <Download size={16} />}
                    {exportStatus === 'exporting' ? 'GENERATING...' : 
                     exportStatus === 'success' ? 'FILES READY' : 'EXPORT SHIFT LEDGER'}
                </button>
            </div>

            {/* 3. HISTORICAL LEDGER TABLE */}
            <div style={{ flex: 1, overflow: 'auto', background: COLORS.zinc900, borderRadius: '24px', border: `1px solid ${COLORS.border}` }} className="custom-scroll">
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: `1px solid ${COLORS.border}`, background: 'rgba(255,255,255,0.02)' }}>
                            {['ORDER ID & TIME', 'TASK TYPE', 'TECHNICIAN', 'DURATION', 'OUTCOME', ''].map((h, i) => (
                                <th key={i} style={{ padding: '1.25rem', fontSize: '0.65rem', color: '#555', fontWeight: '900' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLogs.map((log, i) => (
                            <tr 
                                key={i} 
                                onClick={() => setSelectedOrder(log)}
                                style={{ 
                                    borderBottom: `1px solid ${COLORS.border}`, 
                                    cursor: 'pointer', 
                                    transition: 'all 0.2s ease',
                                    background: selectedOrder?.id === log.id 
                                        ? 'rgba(59, 130, 246, 0.1)' 
                                        : (i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)')
                                }}
                                className="ledger-row"
                            >
                                <td style={{ padding: '1.25rem' }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#fff' }}>{log.id}</div>
                                    <div style={{ fontSize: '0.65rem', color: '#555' }}>{log.time}</div>
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <StatusPill type={log.type} />
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <div style={{ fontSize: '0.8rem', color: '#aaa', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <User size={12} color={COLORS.wash} /> {log.tech}
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem', fontSize: '0.8rem', color: '#888', fontWeight: 'bold' }}>
                                    ⏳ {log.duration}
                                </td>
                                <td style={{ padding: '1.25rem' }}>
                                    <span style={{ 
                                        fontSize: '0.7rem', fontWeight: '900', 
                                        color: log.outcome === 'Resolved' ? COLORS.resolved : COLORS.pending 
                                    }}>
                                        {log.outcome.toUpperCase()}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                                    <ChevronRight size={18} color="#333" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ProofOfWorkDrawer />

            <style>{`
                .ledger-row:hover { background: rgba(255,255,255,0.05) !important; }
                .ledger-row { animation: staggerFadeIn 0.4s ease forwards; opacity: 0; }
                @keyframes staggerFadeIn {
                    from { transform: translateY(10px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default WorkOrderLogs;
