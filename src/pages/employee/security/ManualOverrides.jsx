import React, { useState, useEffect } from 'react';
import {
    Search, QrCode, Shield, Printer, AlertCircle,
    CheckCircle2, X, ChevronRight, History, Car,
    User, Phone, Hash, Clock, Landmark, AlertTriangle, ArrowRight
} from 'lucide-react';

const ManualOverrides = () => {
    // ... rest of the code is correct
    // STATE: Search & Results
    const [searchQuery, setSearchQuery] = useState('');
    const [foundBooking, setFoundBooking] = useState(null);

    // STATE: Walk-In Form
    const [walkInPlate, setWalkInPlate] = useState('');
    const [walkInSize, setWalkInSize] = useState('Sedan');

    // STATE: Audit Modal
    const [isAuditOpen, setIsAuditOpen] = useState(false);
    const [auditReason, setAuditReason] = useState('ANPR Read Failure');
    const [pendingAction, setPendingAction] = useState(null); // { type: 'VERIFY' | 'WALK-IN', data: any }

    // STATE: QR Animation
    const [isPrinting, setIsPrinting] = useState(false);
    const [printedQR, setPrintedQR] = useState(null);

    // STATE: Shift Log
    const [logs, setLogs] = useState([
        { time: '13:45', gate: 'Gate A', action: 'Pre-Booking Verified', reason: 'ANPR Read Failure', plate: 'MH-01-BK-9922' },
        { time: '12:20', gate: 'Gate B', action: 'Walk-In Issued', reason: 'Dispenser Jammed', plate: 'DL-4C-NE-1104' },
    ]);

    // MOCK DATA: For Omni-Search
    const mockBookings = [
        { id: 'BKG-992', name: 'Rohan Sharma', plate: 'MH-12-RS-4455', phone: '9876543210', size: 'SUV', status: 'Pre-Paid' },
        { id: 'BKG-104', name: 'Priya Verma', plate: 'KA-05-PV-1100', phone: '9900887766', size: 'Compact', status: 'Pending' },
        { id: 'BKG-555', name: 'Vikram Singh', plate: 'MH-01-VS-5555', phone: '8877665544', size: 'Sedan', status: 'Pre-Paid' }
    ];

    // HANDLER: Omni-Search Logic
    useEffect(() => {
        if (searchQuery.length > 2) {
            const query = searchQuery.toLowerCase();
            const result = mockBookings.find(b =>
                b.plate.toLowerCase().includes(query) ||
                b.id.toLowerCase().includes(query) ||
                b.phone.includes(query) ||
                b.name.toLowerCase().includes(query)
            );
            setFoundBooking(result || null);
        } else {
            setFoundBooking(null);
        }
    }, [searchQuery]);

    // UI: Trigger Audit for an action
    const triggerAudit = (type, data) => {
        setPendingAction({ type, data });
        setIsAuditOpen(true);
    };

    // UI: Confirm Audit & Execute Action
    const confirmAction = () => {
        const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        const newLog = {
            time,
            gate: 'Gate A', // Mock default
            action: pendingAction.type === 'VERIFY' ? 'Pre-Booking Verified' : 'Walk-In Issued',
            reason: auditReason,
            plate: pendingAction.data.plate
        };

        setLogs([newLog, ...logs]);

        if (pendingAction.type === 'WALK-IN') {
            startPrinting(pendingAction.data.plate);
        } else {
            // Logic for verifying (e.g., success message)
            alert(`Gate Authorized for ${pendingAction.data.plate}`);
        }

        setIsAuditOpen(false);
        setSearchQuery('');
        setWalkInPlate('');
    };

    // UI: Digital QR Printing Animation
    const startPrinting = (plate) => {
        setIsPrinting(true);
        setPrintedQR(plate);
        setTimeout(() => {
            setIsPrinting(false);
            setPrintedQR(null);
        }, 4000); // 4s animation
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', position: 'relative', overflow: 'hidden', padding: '10px' }}>
            
            {/* SPLIT SCREEN LAYOUT */}
            <div style={{ display: 'flex', gap: '2rem', flex: 1, overflow: 'hidden' }}>
                
                {/* LEFT: OMNI-SEARCH (60%) */}
                <div style={{ flex: 0.6, display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto', paddingRight: '5px' }}>
                    <div style={{ position: 'relative', marginTop: '10px' }}>
                        <div style={{ 
                            position: 'absolute', top: '-8px', left: '20px', background: '#0a0a0a', 
                            padding: '0 8px', fontSize: '0.65rem', color: '#666', fontWeight: 'bold', zIndex: 1
                        }}>
                            OMNI-SEARCH TERMINAL
                        </div>
                        <Search size={24} style={{ position: 'absolute', left: '20px', top: '24px', color: '#444' }} />
                        <input
                            type="text"
                            placeholder="Search License Plate, Booking ID, Name, or Phone..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid #222',
                                padding: '24px 24px 24px 60px', borderRadius: '16px', color: '#fff',
                                fontSize: '1.1rem', outline: 'none', transition: 'all 0.3s',
                                borderLeft: searchQuery ? '4px solid #2979FF' : '1px solid #222'
                            }}
                        />
                    </div>

                    {/* SEARCH RESULTS AREA */}
                    {foundBooking ? (
                        <div style={{
                            background: 'rgba(41, 121, 255, 0.05)', border: '1px solid #2979FF30',
                            borderRadius: '20px', padding: '2rem', display: 'flex', justifyContent: 'space-between',
                            alignItems: 'center', animation: 'fadeIn 0.4s ease'
                        }}>
                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: '#2979FF15', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2979FF' }}>
                                    <User size={40} />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{foundBooking.name}</div>
                                    <div style={{ display: 'flex', gap: '15px', color: '#666', fontSize: '0.9rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Car size={14} /> {foundBooking.plate}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Hash size={14} /> {foundBooking.id}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Landmark size={14} /> {foundBooking.size} Slot</span>
                                    </div>
                                    <div style={{
                                        padding: '4px 10px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', width: 'fit-content',
                                        background: foundBooking.status === 'Pre-Paid' ? '#00E67615' : '#FFAB0015',
                                        color: foundBooking.status === 'Pre-Paid' ? '#00E676' : '#FFAB00',
                                        border: `1px solid ${foundBooking.status === 'Pre-Paid' ? '#00E67630' : '#FFAB0030'}`
                                    }}>
                                        {foundBooking.status.toUpperCase()}
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => triggerAudit('VERIFY', foundBooking)}
                                style={{
                                    background: '#2979FF', color: '#fff', border: 'none', padding: '1.2rem 2rem',
                                    borderRadius: '16px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem',
                                    display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 10px 30px rgba(41, 121, 255, 0.3)'
                                }}
                            >
                                <CheckCircle2 size={24} /> VERIFY & OPEN GATE
                            </button>
                        </div>
                    ) : searchQuery.length > 2 ? (
                        <div style={{ color: '#444', textAlign: 'center', padding: '3rem', border: '1px dashed #222', borderRadius: '20px' }}>
                            <AlertCircle size={32} style={{ marginBottom: '10px' }} />
                            <div>No matching booking found. Consider Manual Walk-In.</div>
                        </div>
                    ) : (
                        <div style={{ color: '#222', textAlign: 'center', padding: '3rem' }}>
                            Waiting for Search Input...
                        </div>
                    )}
                </div>

                {/* RIGHT: WALK-IN DISPENSER (40%) */}
                <div style={{ flex: 0.4 }}>
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.02)', border: '1px solid #222', borderRadius: '24px',
                        padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.5rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#FFAB0015', color: '#FFAB00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Printer size={20} />
                            </div>
                            <div>
                                <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>Manual Walk-In Dispenser</div>
                                <div style={{ fontSize: '0.75rem', color: '#555' }}>Issue tickets for non-booked visitors</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div>
                                <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '1px' }}>LICENSE PLATE</label>
                                <input
                                    type="text"
                                    placeholder="MH-01-XX-0000"
                                    value={walkInPlate}
                                    onChange={(e) => setWalkInPlate(e.target.value.toUpperCase())}
                                    style={{
                                        width: '100%', background: '#050505', border: '1px solid #222', padding: '16px',
                                        borderRadius: '12px', color: '#fff', fontSize: '1rem', outline: 'none'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '1px' }}>VEHICLE SIZE</label>
                                <select
                                    value={walkInSize}
                                    onChange={(e) => setWalkInSize(e.target.value)}
                                    style={{
                                        width: '100%', background: '#050505', border: '1px solid #222', padding: '16px',
                                        borderRadius: '12px', color: '#fff', fontSize: '1rem', outline: 'none'
                                    }}
                                >
                                    <option>Compact</option>
                                    <option>Sedan</option>
                                    <option>SUV</option>
                                    <option>Heavy Vehicle</option>
                                </select>
                            </div>
                        </div>

                        <button
                            disabled={!walkInPlate}
                            onClick={() => triggerAudit('WALK-IN', { plate: walkInPlate })}
                            style={{
                                marginTop: 'auto', background: '#FFAB00', color: '#000', border: 'none', padding: '1.2rem',
                                borderRadius: '16px', fontWeight: 'bold', cursor: walkInPlate ? 'pointer' : 'not-allowed',
                                fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                                opacity: walkInPlate ? 1 : 0.5
                            }}
                        >
                            <QrCode size={20} /> PRINT TICKET & OPEN
                        </button>
                    </div>
                </div>
            </div>

            {/* BOTTOM: SHIFT OVERRIDE LOG */}
            <div style={{ borderTop: '1px solid #111', paddingTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem', color: '#444' }}>
                    <History size={16} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px' }}>TODAY'S OVERRIDE LOGS [ACTIVE SHIFT]</span>
                </div>
                <div style={{ 
                    borderRadius: '16px', border: '1px solid #111', 
                    maxHeight: '180px', overflowY: 'auto'
                }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.01)' }}>
                        <thead style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                            <tr style={{ background: '#050505', borderBottom: '1px solid #111' }}>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#333', fontSize: '0.65rem', fontWeight: 'bold' }}>TIME</th>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#333', fontSize: '0.65rem', fontWeight: 'bold' }}>GATE</th>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#333', fontSize: '0.65rem', fontWeight: 'bold' }}>ACTION</th>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#333', fontSize: '0.65rem', fontWeight: 'bold' }}>PLATE</th>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#333', fontSize: '0.65rem', fontWeight: 'bold' }}>REASON</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #0a0a0a', color: '#555', fontSize: '0.85rem' }}>
                                    <td style={{ padding: '1rem' }}><span style={{ color: '#2979FF', fontWeight: 'bold' }}>{log.time}</span></td>
                                    <td style={{ padding: '1rem' }}>{log.gate}</td>
                                    <td style={{ padding: '1rem', color: '#888' }}>{log.action}</td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{log.plate}</td>
                                    <td style={{ padding: '1rem', fontSize: '0.75rem' }}>{log.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL: MANDATORY AUDIT */}
            {isAuditOpen && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(10px)',
                    zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div style={{
                        width: '100%', maxWidth: '450px', background: '#0a0a0a', border: '1px solid #ef444450',
                        borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,1)',
                        animation: 'modalSlideUp 0.3s ease-out'
                    }}>
                        <div style={{ padding: '1.5rem', background: '#ef444410', borderBottom: '1px solid #ef444420', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <AlertTriangle color="#ef4444" size={24} />
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#ef4444' }}>Mandatory Audit Required</h2>
                        </div>
                        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <div style={{ color: '#666', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
                                    You are manually opening **Gate A** for **{pendingAction.data.plate}**.
                                    This action will be logged and tied to your employee ID.
                                </div>
                                <label style={{ display: 'block', color: '#444', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '1px' }}>REASON FOR OVERRIDE</label>
                                <select
                                    value={auditReason}
                                    onChange={(e) => setAuditReason(e.target.value)}
                                    style={{
                                        width: '100%', background: '#111', border: '1px solid #222', padding: '14px',
                                        borderRadius: '12px', color: '#fff', fontSize: '1rem', outline: 'none'
                                    }}
                                >
                                    <option>ANPR Read Failure</option>
                                    <option>User Phone Dead</option>
                                    <option>Dispenser Jammed</option>
                                    <option>Emergency Vehicle</option>
                                    <option>Authorized Exception</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button onClick={() => setIsAuditOpen(false)} style={{ flex: 1, background: '#111', border: '1px solid #222', color: '#666', padding: '1rem', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>CANCEL</button>
                                <button onClick={confirmAction} style={{ flex: 2, background: '#ef4444', border: 'none', color: '#fff', padding: '1rem', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                    CONFIRM & DISPATCH <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* QR PRINTING OVERLAY */}
            {isPrinting && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 3000, pointerEvents: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="qr-receipt-anim" style={{
                        width: '240px', background: '#fff', padding: '20px', borderRadius: '4px',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)', textAlign: 'center',
                        display: 'flex', flexDirection: 'column', gap: '10px'
                    }}>
                        <div style={{ color: '#000', fontWeight: 'bold', fontSize: '0.8rem' }}>PARK MANAGER ELITE</div>
                        <div style={{ background: '#000', padding: '10px', borderRadius: '4px', display: 'flex', justifyContent: 'center' }}>
                            <QrCode size={100} color="#fff" />
                        </div>
                        <div style={{ color: '#000', fontWeight: 'bold', fontSize: '1.2rem' }}>{printedQR}</div>
                        <div style={{ color: '#666', fontSize: '0.6rem' }}>GATE A - {new Date().toLocaleTimeString()}</div>
                        <div style={{ borderTop: '1px dashed #ccc', margin: '5px 0' }}></div>
                        <div style={{ color: '#000', fontWeight: 'bold' }}>OPENED</div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes modalSlideUp {
                    from { opacity: 0; transform: translateY(30px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .qr-receipt-anim {
                    animation: printSlide 4s ease-in-out forwards;
                }
                @keyframes printSlide {
                    0% { transform: translateY(-100vh) rotate(-5deg); opacity: 0; }
                    20% { transform: translateY(0) rotate(2deg); opacity: 1; }
                    80% { transform: translateY(0) rotate(2deg); opacity: 1; }
                    100% { transform: translateY(100vh); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

export default ManualOverrides;
