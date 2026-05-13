import React, { useState, useEffect } from 'react';
import { 
    Droplets, Clock, User, CheckCircle2, 
    AlertCircle, MapPin, CreditCard, 
    History, Plus, ArrowRight, Bell,
    Wind, Trash2, Calendar
} from 'lucide-react';

const WashDetailing = () => {
    // MOCK DATA
    const [queue, setQueue] = useState([
        { id: 1, plate: 'MH-04-EV-2024', worker: 'Rohan S.', loc: 'L2 • C14', type: 'Premium Detailing', start: Date.now() - 25 * 60000, status: 'wet' },
        { id: 2, plate: 'DL-01-XX-1102', worker: 'Aman K.', loc: 'L1 • B02', type: 'Quick Wash', start: Date.now() - 5 * 60000, status: 'wet' },
        { id: 3, plate: 'KA-05-GT-8899', worker: 'Suresh V.', loc: 'L3 • G88', type: 'Full Clean', start: Date.now() - 15 * 60000, status: 'drying' },
        { id: 4, plate: 'MH-12-RR-0001', worker: 'Vikram J.', loc: 'L2 • A01', type: 'Premium Detailing', start: Date.now() - 40 * 60000, status: 'done' },
    ]);

    const [completedLog, setCompletedLog] = useState([
        { id: 101, plate: 'MH-14-GH-9911', type: 'Quick Wash', worker: 'Rohan S.', time: '14m', completedAt: new Date(Date.now() - 30 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        { id: 102, plate: 'KA-01-MQ-3042', type: 'Full Clean', worker: 'Vikram J.', time: '22m', completedAt: new Date(Date.now() - 120 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);

    const [newPlate, setNewPlate] = useState('');
    const [newType, setNewType] = useState('Quick Wash');
    const [newWorker, setNewWorker] = useState('Auto-Assign');
    const [isSuccess, setIsSuccess] = useState(false);

    // UI COLORS
    const COLORS = {
        bg: '#0a0a0a',
        zinc900: '#18181b',
        zinc800: '#27272a',
        neonGreen: '#00E676',
        neonRed: '#ef4444',
        safetyYellow: '#FFC107',
        border: '#222'
    };

    const handleAdd = () => {
        if (!newPlate) return;
        
        setIsSuccess(true);
        setQueue([...queue, {
            id: Date.now(),
            plate: newPlate.toUpperCase(),
            worker: newWorker === 'Auto-Assign' ? 'Rahul M.' : newWorker,
            loc: 'WASH BAY A',
            type: newType,
            start: Date.now(),
            status: 'wet',
            isNew: true // Flag for entrance animation
        }]);
        setNewPlate('');

        setTimeout(() => setIsSuccess(false), 2000);
    };

    const handleNext = (id) => {
        setQueue(prev => prev.map(car => {
            if (car.id === id) {
                if (car.status === 'wet') return { ...car, status: 'drying', isNew: false };
                if (car.status === 'drying') return { ...car, status: 'done', isNew: false };
            }
            return car;
        }));
    };

    const handlePing = (id) => {
        const car = queue.find(c => c.id === id);
        if (car) {
            alert(`🛎️ Valet pinged for ${car.plate}`);
            setQueue(prev => prev.filter(c => c.id !== id));
            const totalMinutes = Math.floor((Date.now() - car.start) / 60000);
            setCompletedLog([{
                id: car.id,
                plate: car.plate,
                type: car.type,
                worker: car.worker,
                time: `${totalMinutes}m`,
                completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }, ...completedLog]);
        }
    };

    const VehicleCard = ({ car }) => {
        const [elapsed, setElapsed] = useState(Math.floor((Date.now() - car.start) / 60000));
        const isDelayed = elapsed > 20 && car.status !== 'done';

        useEffect(() => {
            const timer = setInterval(() => {
                setElapsed(Math.floor((Date.now() - car.start) / 60000));
            }, 60000);
            return () => clearInterval(timer);
        }, [car.start]);

        return (
            <div style={{ 
                background: COLORS.zinc900, borderRadius: '20px', padding: '1.25rem', 
                border: `1px solid ${isDelayed ? COLORS.neonRed : COLORS.border}`,
                borderLeft: `4px solid ${isDelayed ? COLORS.neonRed : '#333'}`,
                display: 'flex', flexDirection: 'column', gap: '12px',
                transition: 'all 0.3s ease',
                width: '100%',
                minWidth: '100%',
                boxSizing: 'border-box',
                alignSelf: 'stretch',
                animation: car.isNew ? 'slideIn 0.4s ease-out' : 'none',
                boxShadow: isDelayed ? `0 8px 30px ${COLORS.neonRed}22` : `0 8px 30px rgba(0,0,0,0.4)`,
                opacity: car.status === 'done' ? 0.6 : 1
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <div style={{ fontSize: '1rem', fontWeight: '900', color: '#fff', fontFamily: 'monospace' }}>{car.plate}</div>
                        <div style={{ fontSize: '0.65rem', color: '#aaa', fontWeight: 'bold' }}>{car.type}</div>
                    </div>
                    {isDelayed && (
                        <span style={{ fontSize: '0.6rem', background: `${COLORS.neonRed}22`, color: COLORS.neonRed, padding: '2px 8px', borderRadius: '4px', fontWeight: '900' }}>DELAYED</span>
                    )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#aaa' }}>
                        <User size={12} color={COLORS.safetyYellow} /> {car.worker}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#aaa' }}>
                        <MapPin size={12} color={COLORS.safetyYellow} /> {car.loc}
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: isDelayed ? COLORS.neonRed : COLORS.safetyYellow, fontWeight: 'bold' }}>
                        <Clock size={12} /> {elapsed}m elapsed
                    </div>
                    {car.status !== 'done' ? (
                        <button 
                            onClick={() => handleNext(car.id)}
                            style={{ background: COLORS.safetyYellow, color: '#000', border: 'none', borderRadius: '8px', padding: '6px 12px', fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {car.status === 'wet' ? 'DRYING' : 'COMPLETE'} <ArrowRight size={10} color="#000" />
                        </button>
                    ) : (
                        <button 
                            onClick={() => handlePing(car.id)}
                            style={{ background: COLORS.neonGreen, color: '#000', border: 'none', borderRadius: '8px', padding: '6px 12px', fontSize: '0.65rem', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Bell size={10} /> PING VALET
                        </button>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflowY: 'auto' }} className="custom-scroll">
            
            {/* 1. PAGE HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#fff', margin: 0 }}>Wash & Detailing</h1>
                    <p style={{ fontSize: '0.8rem', color: '#555', margin: '4px 0 0 0' }}>Real-time car wash queue & throughput monitor</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, color: '#888', padding: '10px 20px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <History size={16} /> View History
                    </button>
                    <button 
                        onClick={() => document.getElementById('plateInput').focus()}
                        style={{ background: COLORS.safetyYellow, border: 'none', color: '#000', padding: '10px 20px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <Plus size={16} color="#000" /> Add Car to Queue
                    </button>
                </div>
            </div>

            {/* 2. STATS ROW */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'CARS WASHED TODAY', val: '42', icon: CheckCircle2, color: COLORS.neonGreen },
                    { label: 'IN QUEUE NOW', val: queue.length, icon: Clock, color: COLORS.safetyYellow },
                    { label: 'AVG WASH TIME', val: '18m', icon: Clock, color: COLORS.safetyYellow },
                    { label: 'REVENUE TODAY', val: '₹12,450', icon: CreditCard, color: COLORS.neonGreen }
                ].map((stat, i) => (
                    <div key={i} style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '20px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: 'bold' }}>{stat.label}</div>
                            <div style={{ background: `${stat.color}15`, padding: '6px', borderRadius: '8px' }}>
                                <stat.icon size={14} color={stat.color} />
                            </div>
                        </div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>{stat.val}</div>
                    </div>
                ))}
            </div>

            {/* 3. ADD CAR BAR */}
            <div style={{ background: COLORS.zinc900, padding: '1.25rem', borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', gap: '1.5rem', alignItems: 'center', transition: 'all 0.3s ease' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900', marginBottom: '6px' }}>PLATE NUMBER</div>
                    <input 
                        id="plateInput"
                        type="text" 
                        placeholder="MH-04-EV-0000" 
                        value={newPlate}
                        onChange={(e) => setNewPlate(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                        style={{ width: '100%', background: '#0a0a0a', border: '1px solid #333', color: '#fff', padding: '10px', borderRadius: '8px', fontSize: '0.85rem', fontFamily: 'monospace', outline: 'none' }} 
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900', marginBottom: '6px' }}>SERVICE TYPE</div>
                    <select 
                        value={newType}
                        onChange={(e) => setNewType(e.target.value)}
                        style={{ width: '100%', background: '#0a0a0a', border: '1px solid #333', color: '#fff', padding: '11px', borderRadius: '8px', fontSize: '0.85rem' }}>
                        <option>Quick Wash</option>
                        <option>Full Clean</option>
                        <option>Premium Detailing</option>
                    </select>
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '900', marginBottom: '6px' }}>ASSIGN WORKER</div>
                    <select 
                        value={newWorker}
                        onChange={(e) => setNewWorker(e.target.value)}
                        style={{ width: '100%', background: '#0a0a0a', border: '1px solid #333', color: '#fff', padding: '11px', borderRadius: '8px', fontSize: '0.85rem' }}>
                        <option>Auto-Assign</option>
                        <option>Rohan S.</option>
                        <option>Aman K.</option>
                        <option>Suresh V.</option>
                    </select>
                </div>
                <button 
                    onClick={handleAdd}
                    style={{ 
                        marginTop: '20px', 
                        background: isSuccess ? COLORS.neonGreen : COLORS.safetyYellow, 
                        color: '#000', 
                        border: 'none', borderRadius: '12px', 
                        padding: '12px 24px', fontWeight: '900', 
                        fontSize: '0.8rem', cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: isSuccess ? `0 0 20px ${COLORS.neonGreen}44` : 'none',
                        transform: isSuccess ? 'scale(1.05)' : 'scale(1)'
                    }}>
                    {isSuccess ? '✅ Added' : 'Add to Queue'}
                </button>
            </div>

            {/* 4. KANBAN BOARD */}
            <div style={{ display: 'flex', gap: '1.5rem', flex: 1, minHeight: '600px', alignItems: 'stretch' }}>
                {[
                    { title: '💧 Wet', type: 'wet', color: COLORS.safetyYellow },
                    { title: '🌬️ Drying', type: 'drying', color: COLORS.safetyYellow },
                    { title: '✅ Done', type: 'done', color: COLORS.neonGreen }
                ].map((col, i) => (
                    <div key={i} style={{ flex: 1, background: 'rgba(24, 24, 27, 0.4)', padding: '1.5rem', borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'stretch' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            {col.title}
                            <span style={{ 
                                background: col.color, 
                                color: '#000', 
                                padding: '2px 8px', 
                                borderRadius: '10px', 
                                fontSize: '0.7rem',
                                fontWeight: 'bold'
                            }}>
                                {queue.filter(c => c.status === col.type).length}
                            </span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'stretch', width: '100%' }}>
                            {queue.filter(c => c.status === col.type).map(car => (
                                <VehicleCard key={car.id} car={car} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* 5. RECENTLY COMPLETED */}
            <div style={{ background: COLORS.zinc900, padding: '1.5rem', borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ fontSize: '1rem', fontWeight: '900', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <History size={18} color={COLORS.safetyYellow} /> Today's Completed
                </div>
                {completedLog.length > 0 ? (
                    <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <thead>
                            <tr style={{ color: '#555', borderBottom: `1px solid ${COLORS.border}` }}>
                                <th style={{ padding: '8px 12px', fontWeight: 'bold' }}>Plate</th>
                                <th style={{ padding: '8px 12px', fontWeight: 'bold' }}>Service Type</th>
                                <th style={{ padding: '8px 12px', fontWeight: 'bold' }}>Worker</th>
                                <th style={{ padding: '8px 12px', fontWeight: 'bold' }}>Total Time</th>
                                <th style={{ padding: '8px 12px', fontWeight: 'bold' }}>Completed At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {completedLog.map(log => (
                                <tr key={log.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                    <td style={{ padding: '12px', color: '#fff', fontFamily: 'monospace', fontWeight: 'bold' }}>{log.plate}</td>
                                    <td style={{ padding: '12px', color: '#aaa' }}>{log.type}</td>
                                    <td style={{ padding: '12px', color: '#aaa' }}>{log.worker}</td>
                                    <td style={{ padding: '12px', color: COLORS.safetyYellow, fontWeight: 'bold' }}>{log.time}</td>
                                    <td style={{ padding: '12px', color: '#888' }}>{log.completedAt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div style={{ color: '#555', fontSize: '0.85rem', padding: '1rem 0' }}>No completed orders today yet.</div>
                )}
            </div>

            <style>{`
                @keyframes slideIn {
                    0% { transform: translateY(12px); opacity: 0; }
                    100% { transform: translateY(0); opacity: 1; }
                }
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default WashDetailing;
