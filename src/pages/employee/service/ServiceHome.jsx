import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { adminStore } from '../../../data/adminData';
import { Settings, BatteryWarning, Car, Wrench, Camera, Play, CheckCircle, AlertTriangle, Zap, LogOut, PowerOff, Droplets, Clock } from 'lucide-react';

const ServiceHome = () => {
    const [storeState, setStoreState] = useState(adminStore.state);
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [activePhotoWash, setActivePhotoWash] = useState(null);

    const location = useLocation();
    const smartQueueRef = useRef(null);
    const [activeTab, setActiveTab] = useState('wash');
    const [isAddingQueue, setIsAddingQueue] = useState(false);
    const [newQueueItem, setNewQueueItem] = useState({ name: '', car: '', waitTime: '', timeUnit: 'min' });

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        if (queryParams.get('tab') === 'queue') {
            setActiveTab('queue');
            setTimeout(() => {
                smartQueueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [location.search]);

    useEffect(() => {
        const unsubscribe = adminStore.subscribe(setStoreState);
        return () => unsubscribe();
    }, []);

    const { washQueue = [], chargers = [], smartQueue = [] } = storeState;

    // Filter logic
    const activeWashes = washQueue.filter(w => w.status !== 'Completed');
    const faultyOrIdleChargers = chargers.filter(c => c.status === 'fault' || (c.status === 'charging' && c.battery === 100));

    const pendingWashes = activeWashes.filter(w => w.status === 'Pending').length;
    const inProgressWashes = activeWashes.filter(w => w.status === 'In Progress').length;
    const faultCount = chargers.filter(c => c.status === 'fault').length;
    const idle100Count = chargers.filter(c => c.status === 'charging' && c.battery === 100).length;

    const handleStartWash = (id) => {
        adminStore.updateWashStatus(id, 'In Progress');
    };

    const handleFinishWash = (wash) => {
        setActivePhotoWash(wash);
        setShowPhotoModal(true);
    };

    const submitPhotoProof = () => {
        if (activePhotoWash) {
            adminStore.updateWashStatus(activePhotoWash.id, 'Completed');
        }
        setShowPhotoModal(false);
        setActivePhotoWash(null);
    };

    const handleChargerAction = (id, action) => {
        adminStore.overrideCharger(id, action);
    };

    const handleAddQueue = () => {
        if (!newQueueItem.name || !newQueueItem.car) return;
        adminStore.joinSmartQueue(newQueueItem);
        setNewQueueItem({ name: '', car: '', waitTime: '', timeUnit: 'min' });
        setIsAddingQueue(false);
    };

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header summary */}
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '5px' }}>Service Hub</h1>
                    <p style={{ color: '#FFC107', margin: 0 }}>Active Task Board</p>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                    <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)' }}>
                        <Car size={20} color="#00E676" />
                        <div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>Active Washes</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>{inProgressWashes} / {inProgressWashes + pendingWashes}</div>
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 61, 87, 0.1)', border: '1px solid rgba(255, 61, 87, 0.3)' }}>
                        <AlertTriangle size={20} color="#FF3D57" />
                        <div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>Hardware Faults</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FF3D57' }}>{faultCount}</div>
                        </div>
                    </div>
                    <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.3)' }}>
                        <BatteryWarning size={20} color="#FFC107" />
                        <div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>Idle EVs (100%)</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FFC107' }}>{idle100Count}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', flex: 1, minHeight: 0 }}>
                {/* LEFT: Wash Queue (Middle Row from requirements) */}
                <div style={{ flex: '1.2', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <button onClick={() => setActiveTab('wash')} style={{ background: 'transparent', border: 'none', color: activeTab === 'wash' ? '#00E676' : '#888', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: activeTab === 'wash' ? '2px solid #00E676' : '2px solid transparent', paddingBottom: '8px' }}>
                            <Droplets size={20} /> Wash & Detail ({washQueue.length})
                        </button>
                        <button onClick={() => setActiveTab('queue')} style={{ background: 'transparent', border: 'none', color: activeTab === 'queue' ? '#2979FF' : '#888', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: activeTab === 'queue' ? '2px solid #2979FF' : '2px solid transparent', paddingBottom: '8px' }}>
                            <Clock size={20} /> Smart Queue ({smartQueue.length})
                        </button>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {activeTab === 'wash' && activeWashes.length === 0 ? (
                            <div style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No active washes.</div>
                        ) : (
                            activeWashes.map(wash => (
                                <div key={wash.id} className="glass-card" style={{ padding: '20px', borderLeft: `4px solid ${wash.status === 'In Progress' ? '#00E676' : '#FFC107'}` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', fontFamily: 'monospace', letterSpacing: '1px', color: '#fff' }}>{wash.plate}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#888' }}>{wash.model} • {wash.location}</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ color: wash.status === 'In Progress' ? '#00E676' : '#FFC107', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', background: `rgba(${wash.status === 'In Progress' ? '0,230,118' : '255,193,7'}, 0.1)`, padding: '4px 8px', borderRadius: '4px', display: 'inline-block' }}>
                                                {wash.status}
                                            </div>
                                            <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '5px', fontWeight: 'bold' }}>{wash.tier}</div>
                                        </div>
                                    </div>

                                    {/* Action Button - Massive for gloved hands */}
                                    {wash.status === 'Pending' ? (
                                        <button
                                            onClick={() => handleStartWash(wash.id)}
                                            className="hover-scale"
                                            style={{ width: '100%', padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'rgba(0, 230, 118, 0.1)', border: '1px solid rgba(0, 230, 118, 0.3)', borderRadius: '12px', color: '#00E676', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer' }}
                                        >
                                            <Play size={24} /> START WASH
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleFinishWash(wash)}
                                            className="hover-scale"
                                            style={{ width: '100%', padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.3)', borderRadius: '12px', color: '#FFC107', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer' }}
                                        >
                                            <CheckCircle size={24} /> FINISH WASH & SNAP PHOTO
                                        </button>
                                    )}
                                </div>
                            ))
                        )}

                        {activeTab === 'queue' && (
                            <div ref={smartQueueRef} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                    <h4 style={{ color: '#888', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Waitlist</h4>
                                    <button onClick={() => setIsAddingQueue(!isAddingQueue)} style={{ background: '#2979FF', border: 'none', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}>
                                        + Add to Queue
                                    </button>
                                </div>

                                {isAddingQueue && (
                                    <div style={{ background: 'rgba(41, 121, 255, 0.1)', border: '1px solid rgba(41, 121, 255, 0.3)', padding: '15px', borderRadius: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                            <input type="text" placeholder="Guest Name" value={newQueueItem.name} onChange={e => setNewQueueItem({ ...newQueueItem, name: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', outline: 'none' }} />
                                            <input type="text" placeholder="Car Model" value={newQueueItem.car} onChange={e => setNewQueueItem({ ...newQueueItem, car: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', outline: 'none' }} />
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                            <input type="number" placeholder="Wait Time" value={newQueueItem.waitTime} onChange={e => setNewQueueItem({ ...newQueueItem, waitTime: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', outline: 'none' }} />
                                            <select value={newQueueItem.timeUnit} onChange={e => setNewQueueItem({ ...newQueueItem, timeUnit: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', outline: 'none' }}>
                                                <option value="min">Minutes</option>
                                                <option value="hr">Hours</option>
                                            </select>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                                            <button onClick={() => setIsAddingQueue(false)} style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid #555', color: '#fff', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                                            <button onClick={handleAddQueue} disabled={!newQueueItem.name || !newQueueItem.car} style={{ flex: 1, padding: '10px', background: '#2979FF', border: 'none', color: '#fff', borderRadius: '6px', fontWeight: 'bold', cursor: (!newQueueItem.name || !newQueueItem.car) ? 'not-allowed' : 'pointer', opacity: (!newQueueItem.name || !newQueueItem.car) ? 0.5 : 1 }}>Save</button>
                                        </div>
                                    </div>
                                )}

                                {smartQueue.length === 0 && !isAddingQueue ? (
                                    <div style={{ padding: '30px', textAlign: 'center', color: '#555', background: 'rgba(0,0,0,0.2)', borderRadius: '10px', border: '1px dashed #333' }}>
                                        No guests currently in queue.
                                    </div>
                                ) : (
                                    smartQueue.map(q => (
                                        <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'var(--sidebar-active-bg)', borderRadius: '8px', borderLeft: '3px solid #2979FF' }}>
                                            <div>
                                                <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '4px', color: '#fff' }}>{q.name}</div>
                                                <div style={{ fontSize: '0.85rem', color: '#888' }}>{q.car}</div>
                                            </div>
                                            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                                                <span style={{ color: '#E040FB', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {q.waitTime}</span>
                                                <button
                                                    onClick={() => adminStore.completeSmartQueue(q.id)}
                                                    style={{ background: 'transparent', border: '1px solid rgba(0,230,118,0.5)', color: '#00E676', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', transition: '0.2s', fontWeight: 'bold' }}
                                                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0, 230, 118, 0.1)'; e.currentTarget.style.borderColor = '#00E676'; }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(0,230,118,0.5)'; }}
                                                >
                                                    Mark Complete
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT: EV Command Center (Priority Alerts) */}
                <div style={{ flex: '1', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Zap color="#FF3D57" />
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>EV Priority Alerts</h2>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {faultyOrIdleChargers.length === 0 ? (
                            <div style={{ color: '#888', textAlign: 'center', padding: '40px' }}>No EV alerts requiring attention.</div>
                        ) : (
                            faultyOrIdleChargers.map((charger, index) => {
                                const isIdleWarning = charger.battery === 100;
                                const isFault = charger.status === 'fault';

                                return (
                                    <div key={charger.id + '-' + index} className="glass-card" style={{ padding: '20px', borderLeft: `4px solid ${isFault ? '#FF3D57' : '#FFC107'}`, background: isFault ? 'rgba(255, 61, 87, 0.05)' : 'rgba(255, 193, 7, 0.05)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'flex-start' }}>
                                            <div>
                                                <div style={{ color: isFault ? '#FF3D57' : '#FFC107', fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>
                                                    {isFault ? 'Hardware Fault' : 'Idle Penalty Warning'}
                                                </div>
                                                <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#fff' }}>Terminal {charger.id}</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                {isIdleWarning && <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#FFC107' }}>100%</div>}
                                            </div>
                                        </div>

                                        <div style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '20px', lineHeight: 1.4 }}>
                                            {isFault
                                                ? `FAULT: Charger ${charger.id} Offline. Manual intervention required.`
                                                : `MOVE VEHICLE: Slot ${charger.id} is at 100% and blocking others.`}
                                        </div>

                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            {isFault ? (
                                                <>
                                                    <button onClick={() => handleChargerAction(charger.id, 'reboot')} className="hover-scale" style={{ flex: 1, padding: '12px', background: 'rgba(255, 255, 255, 0.1)', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                        <PowerOff size={18} /> Reboot
                                                    </button>
                                                    <button className="hover-scale" style={{ flex: 1, padding: '12px', background: 'rgba(255, 61, 87, 0.2)', border: '1px solid rgba(255, 61, 87, 0.5)', borderRadius: '8px', color: '#FF3D57', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                        <Wrench size={18} /> Call Tech
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button className="hover-scale" style={{ flex: 1, padding: '12px', background: 'rgba(255, 193, 7, 0.2)', border: '1px solid rgba(255, 193, 7, 0.5)', borderRadius: '8px', color: '#FFC107', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                        <Car size={18} /> Dispatch Valet
                                                    </button>
                                                    <button onClick={() => handleChargerAction(charger.id, 'unplug')} className="hover-scale" style={{ flex: 1, padding: '12px', background: 'rgba(255, 255, 255, 0.1)', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                        <LogOut size={18} /> Unplug
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
                        )}

                        {/* Static Override Card just for demonstration purposes below the live ones */}
                        <div className="glass-card" style={{ padding: '20px', borderLeft: `4px solid #2979FF`, marginTop: 'auto' }}>
                            <div style={{ color: '#2979FF', fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>
                                System Override
                            </div>
                            <div style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '15px' }}>
                                Network Drop Bypass
                            </div>
                            <button className="hover-scale hover-glow" style={{ width: '100%', padding: '12px', background: 'rgba(41, 121, 255, 0.2)', border: '1px solid rgba(41, 121, 255, 0.5)', borderRadius: '8px', color: '#2979FF', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                <Zap size={18} /> Force Start Free Charge
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Photo Proof Modal */}
            {showPhotoModal && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-card animate-fade-in" style={{ width: '400px', background: 'var(--bg-secondary)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '30px', textAlign: 'center' }}>
                        <Camera size={50} color="#00E676" style={{ margin: '0 auto 20px' }} />
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px' }}>Capture Photo Proof</h2>
                        <p style={{ color: '#888', marginBottom: '30px' }}>
                            Snap a picture of {activePhotoWash?.plate}'s completed {activePhotoWash?.tier} wash to send to the owner.
                        </p>

                        <div style={{ height: '200px', background: 'rgba(0,0,0,0.5)', borderRadius: '12px', border: '2px dashed #00E676', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '30px', color: '#00E676', cursor: 'pointer' }}>
                            [ Open Camera Viewer ]
                        </div>

                        <button
                            onClick={submitPhotoProof}
                            className="hover-scale hover-glow"
                            style={{ width: '100%', padding: '15px', background: '#00E676', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer' }}
                        >
                            Upload & Notify User
                        </button>
                        <button
                            onClick={() => setShowPhotoModal(false)}
                            style={{ width: '100%', padding: '15px', background: 'transparent', border: 'none', color: '#888', marginTop: '10px', cursor: 'pointer' }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ServiceHome;
