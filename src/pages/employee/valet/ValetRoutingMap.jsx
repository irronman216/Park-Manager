import React, { useState, useEffect, useMemo } from 'react';
import { Navigation, Map as MapIcon, ShieldAlert, CheckCircle, Clock, Zap, AlertTriangle, Target, ChevronRight, CornerDownRight, TrendingUp, X } from 'lucide-react';
import { findPath, getTurnByTurnInstructions } from '../../../utils/pathfinding';

// 1. DIMENSIONS & GRID SPEC (Logical Basement B1)
const GRID_SIZE = { x: 30, y: 15 };
const LANDMARKS = [
    { x: 2, y: 7, name: 'Valet Desk' },
    { x: 10, y: 3, name: 'Pillar A1' },
    { x: 10, y: 12, name: 'Pillar B1' },
    { x: 20, y: 3, name: 'Pillar C1' },
    { x: 20, y: 12, name: 'Pillar D1' },
    { x: 28, y: 7, name: 'Exit Ramp' }
];

// Obstacles (1 = Wall/Blocked)
const BASE_GRID = Array.from({ length: GRID_SIZE.y }, (_, y) => 
    Array.from({ length: GRID_SIZE.x }, (_, x) => {
        // Create vertical blocks
        if (x % 10 === 0 && x !== 0 && x !== 30) return 0; // Vertical roads are walkable
        if (y === 7) return 0; // Horizontal main lane is walkable
        // Create blocks of slots (obstacles except when walking into them)
        if (x > 3 && x < 8 && y < 6) return 1;
        if (x > 3 && x < 8 && y > 8) return 1;
        if (x > 13 && x < 18 && y < 6) return 1;
        if (x > 13 && x < 18 && y > 8) return 1;
        if (x > 23 && x < 28 && y < 6) return 1;
        if (x > 23 && x < 28 && y > 8) return 1;
        return 0;
    })
);

const MOCK_MISSIONS = [
    {
        start: { x: 2, y: 7 }, // Valet Desk
        targetSlot: 'B1-C04',
        target: { x: 15, y: 4 },
        car: 'Tesla Model 3',
        plate: 'MH-01-AB-1234',
        type: 'Sedan'
    },
    {
        start: { x: 2, y: 7 },
        targetSlot: 'B1-A08',
        target: { x: 5, y: 10 },
        car: 'BMW 3 Series',
        plate: 'KA-05-XX-9999',
        type: 'Sedan'
    },
    {
        start: { x: 2, y: 7 },
        targetSlot: 'B1-D12',
        target: { x: 25, y: 4 },
        car: 'Audi A4',
        plate: 'DL-04-AB-5555',
        type: 'Sedan'
    }
];

const ValetRoutingMap = () => {
    const [currentFloor, setCurrentFloor] = useState('B1');
    const [missionActive, setMissionActive] = useState(false);
    const [obstacles, setObstacles] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [zoom, setZoom] = useState(1);
    
    // Interactive States
    const [missionIndex, setMissionIndex] = useState(0);
    const [currentMission, setCurrentMission] = useState(MOCK_MISSIONS[0]);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [issueText, setIssueText] = useState('');

    // Mock stats for employee
    const stats = {
        parked: 8,
        retrieved: 5,
        avgTime: '3m 20s'
    };

    // Dynamic Grid with Current Obstacles
    const dynamicGrid = useMemo(() => {
        const grid = JSON.parse(JSON.stringify(BASE_GRID));
        obstacles.forEach(obs => {
            if (grid[obs.y] && grid[obs.y][obs.x] !== undefined) {
                grid[obs.y][obs.x] = 1;
            }
        });
        return grid;
    }, [obstacles]);

    const path = useMemo(() => {
        if (!missionActive) return [];
        return findPath(dynamicGrid, currentMission.start, currentMission.target);
    }, [missionActive, dynamicGrid, currentMission]);

    const instructions = useMemo(() => {
        return getTurnByTurnInstructions(path, LANDMARKS);
    }, [path]);

    useEffect(() => {
        if (missionActive && currentStep < instructions.length - 1) {
            const timer = setTimeout(() => setCurrentStep(prev => prev + 1), 3000);
            return () => clearTimeout(timer);
        }
    }, [missionActive, currentStep, instructions]);

    // Helper to get slot status based on coordinates
    const getSlotStatus = (x, y) => {
        if (x === currentMission.target.x && y === currentMission.target.y) return 'target';
        // Mock statuses for other slots
        const hash = (x * 7 + y * 13) % 10;
        if (hash < 3) return 'occupied';
        if (hash < 6) return 'available';
        if (hash < 8) return 'ev';
        return 'reserved';
    };

    // Action Handlers
    const handleMarkAsParked = () => {
        alert(`Vehicle ${currentMission.plate} marked as parked!`);
        setMissionActive(false);
        // Load next mission for next time
        const nextIndex = (missionIndex + 1) % MOCK_MISSIONS.length;
        setMissionIndex(nextIndex);
        setCurrentMission(MOCK_MISSIONS[nextIndex]);
        setCurrentStep(0);
    };

    const handleReassignSlot = () => {
        // Pick a new random target from available areas
        const alternativeSlots = [
            { targetSlot: 'B1-B09', target: { x: 15, y: 10 } },
            { targetSlot: 'B1-D02', target: { x: 25, y: 10 } },
            { targetSlot: 'B1-A03', target: { x: 5, y: 4 } }
        ];
        const randomAlt = alternativeSlots[Math.floor(Math.random() * alternativeSlots.length)];
        
        setCurrentMission(prev => ({
            ...prev,
            targetSlot: randomAlt.targetSlot,
            target: randomAlt.target
        }));
        setCurrentStep(0);
        alert(`Slot reassigned to ${randomAlt.targetSlot}`);
    };

    const handleReportIssue = () => {
        setIsReportModalOpen(true);
    };

    const handleSubmitIssue = () => {
        alert(`Issue reported: "${issueText}"`);
        setIsReportModalOpen(false);
        setIssueText('');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', color: '#fff', gap: '1.5rem', background: '#050505', overflow: 'hidden', padding: '1.5rem' }}>
            
            {/* SECTION 1 — MISSION BANNER */}
            {!missionActive ? (
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px 20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: '#888', fontSize: '0.9rem' }}>
                        No active mission · Scan a vehicle to begin
                    </div>
                    <button 
                        onClick={() => setMissionActive(true)}
                        style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #00E676', color: '#00E676', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.85rem' }}
                    >
                        Start Mission
                    </button>
                </div>
            ) : (
                <div style={{ background: 'rgba(0, 230, 118, 0.1)', border: '1px solid #00E676', padding: '15px 20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '10px', height: '10px', background: '#00E676', borderRadius: '50%', animation: 'pulse-green 1.5s infinite' }} />
                        <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
                            🚗 Routing to {currentMission.targetSlot} · {currentMission.car} · ETA 2 min
                        </span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#00E676', fontWeight: 'bold' }}>
                        Next: {instructions[currentStep] || "Straight ahead"}
                    </div>
                </div>
            )}

            <div style={{ flex: 1, display: 'flex', gap: '1.5rem', overflow: 'hidden' }}>
                
                {/* SECTION 2 — 2D MAP (Left 65%) */}
                <div style={{ width: '65%', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                    
                    {/* Floor Selector */}
                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', padding: '5px', borderRadius: '12px', width: 'fit-content', margin: '15px auto 0', gap: '5px' }}>
                        {['B1', 'B2', 'G0'].map(floor => (
                            <button
                                key={floor}
                                onClick={() => setCurrentFloor(floor)}
                                style={{
                                    padding: '8px 16px',
                                    background: currentFloor === floor ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    color: currentFloor === floor ? '#fff' : '#666',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    fontSize: '0.85rem'
                                }}
                            >
                                {floor}
                            </button>
                        ))}
                    </div>

                    {/* The Grid Map */}
                    <div style={{ flex: 1, position: 'relative', overflow: 'auto', padding: '2rem' }}>
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: `repeat(${GRID_SIZE.x}, 1fr)`,
                            gridTemplateRows: `repeat(${GRID_SIZE.y}, 1fr)`,
                            width: `${100 * zoom}%`,
                            height: `${100 * zoom}%`,
                            gap: '2px',
                            transition: 'all 0.2s'
                        }}>
                            {dynamicGrid.map((row, y) => row.map((walkable, x) => {
                                const isStart = missionActive && currentMission.start.x === x && currentMission.start.y === y;
                                const isPath = missionActive && path.some(p => p.x === x && p.y === y);
                                const isPillar = LANDMARKS.some(l => l.name.startsWith('Pillar') && l.x === x && l.y === y);
                                const isEdge = x === 0 || y === 0 || x === GRID_SIZE.x - 1 || y === GRID_SIZE.y - 1;
                                const isSlot = walkable === 1;
                                
                                let cellBg = 'rgba(255,255,255,0.02)';
                                let cellBorder = 'none';
                                let cellStatus = '';

                                if (isSlot) {
                                    const status = getSlotStatus(x, y);
                                    cellStatus = status;
                                    if (status === 'target') {
                                        cellBg = '#FFD600';
                                        cellBorder = '2px solid #FFD600';
                                    } else if (status === 'occupied') {
                                        cellBg = 'rgba(213, 0, 0, 0.3)';
                                    } else if (status === 'available') {
                                        cellBg = 'rgba(0, 200, 83, 0.3)';
                                    } else if (status === 'ev') {
                                        cellBg = 'rgba(41, 98, 255, 0.3)';
                                    } else if (status === 'reserved') {
                                        cellBg = 'transparent';
                                        cellBorder = '1px solid rgba(255,255,255,0.2)';
                                    }
                                } else if (isPillar) {
                                    cellBg = '#333';
                                } else if (isEdge) {
                                    cellBg = 'transparent';
                                }

                                return (
                                    <div 
                                        key={`${x}-${y}`} 
                                        onClick={() => {
                                            if (isSlot) {
                                                const id = `${currentFloor}-R${y}-S${x}`;
                                                setSelectedSlot({ id, status: cellStatus, x, y });
                                            }
                                        }}
                                        style={{ 
                                            background: cellBg,
                                            border: cellBorder,
                                            borderRadius: isSlot ? '2px' : '0',
                                            position: 'relative',
                                            cursor: isSlot ? 'pointer' : 'default',
                                            boxShadow: cellStatus === 'target' ? '0 0 15px #FFD600' : 'none',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        {/* Dotted Path */}
                                        {isPath && !isSlot && (
                                            <div style={{ 
                                                width: '4px', height: '4px', background: '#00E676', borderRadius: '50%',
                                                boxShadow: '0 0 5px #00E676'
                                            }} />
                                        )}
                                        {/* Start Icon */}
                                        {isStart && (
                                            <div style={{ width: '8px', height: '8px', background: '#2196f3', borderRadius: '50%' }} />
                                        )}
                                        {/* Pillar Label */}
                                        {isPillar && (
                                            <span style={{ fontSize: '0.5rem', color: '#888', fontWeight: 'bold' }}>P</span>
                                        )}
                                        {/* Entry/Exit Arrows */}
                                        {x === 2 && y === 7 && <span style={{ color: '#00E676', fontSize: '0.8rem' }}>→</span>}
                                        {x === 28 && y === 7 && <span style={{ color: '#FF5252', fontSize: '0.8rem' }}>→</span>}
                                    </div>
                                );
                            }))}
                        </div>

                        {/* Tooltip */}
                        {selectedSlot && (
                            <div style={{ 
                                position: 'absolute', 
                                left: `${(selectedSlot.x / GRID_SIZE.x) * 100}%`,
                                top: `${(selectedSlot.y / GRID_SIZE.y) * 100}%`,
                                transform: 'translate(-50%, -120%)',
                                background: 'rgba(0,0,0,0.9)',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                zIndex: 100,
                                fontSize: '0.75rem',
                                whiteSpace: 'nowrap'
                            }}>
                                <div style={{ fontWeight: 'bold' }}>{selectedSlot.id}</div>
                                <div style={{ color: '#888', textTransform: 'capitalize' }}>
                                    {selectedSlot.status} {selectedSlot.status === 'ev' ? '· EV Zone' : ''}
                                </div>
                                <button onClick={() => setSelectedSlot(null)} style={{ position: 'absolute', top: '2px', right: '5px', background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>×</button>
                            </div>
                        )}
                    </div>

                    {/* Legend (Bottom Left) */}
                    <div style={{ position: 'absolute', bottom: '15px', left: '15px', background: 'rgba(0,0,0,0.8)', padding: '10px', borderRadius: '8px', display: 'flex', gap: '15px', fontSize: '0.7rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '8px', height: '8px', background: 'rgba(0, 200, 83, 0.3)', borderRadius: '2px' }} /> Available</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '8px', height: '8px', background: 'rgba(213, 0, 0, 0.3)', borderRadius: '2px' }} /> Occupied</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '8px', height: '8px', background: '#FFD600', borderRadius: '2px' }} /> Target</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '8px', height: '8px', background: 'rgba(41, 98, 255, 0.3)', borderRadius: '2px' }} /> EV</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '8px', height: '8px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '2px' }} /> Reserved</div>
                    </div>

                    {/* Zoom Controls (Bottom Right) */}
                    <div style={{ position: 'absolute', bottom: '15px', right: '15px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <button onClick={() => setZoom(prev => Math.min(prev + 0.1, 2))} style={{ width: '28px', height: '28px', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                        <button onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))} style={{ width: '28px', height: '28px', background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
                    </div>
                </div>

                {/* SECTION 3 — ACTION PANEL (Right 35%) */}
                <div style={{ width: '35%', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto' }} className="custom-scroll">
                    
                    {/* Card 1 — Vehicle Identity */}
                    <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                        {missionActive ? (
                            <>
                                <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem' }}>🚗</div>
                                    <div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{currentMission.car}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#888' }}>{currentMission.plate} · {currentMission.type}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Optimal Slot</div>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00E676' }}>{currentMission.targetSlot}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Max Clearance</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>2.1m</div>
                                    </div>
                                </div>
                                <div style={{ marginTop: '10px' }}>
                                    <div style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Floor</div>
                                    <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>Basement Level 1</div>
                                </div>
                            </>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '1rem', color: '#666' }}>
                                <Zap size={32} style={{ marginBottom: '10px', opacity: 0.5 }} />
                                <div>Ready for Next Vehicle</div>
                                <div style={{ fontSize: '0.8rem' }}>Scan a vehicle to begin mission</div>
                            </div>
                        )}
                    </div>

                    {/* Card 2 — Navigation Info / Stats */}
                    <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                        {missionActive ? (
                            <>
                                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Navigation</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: '#666' }}>EST. WALK TIME</div>
                                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#00E676' }}>~2 min walk</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '0.75rem', color: '#666' }}>DISTANCE</div>
                                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>~120m</div>
                                    </div>
                                </div>
                                <div style={{ fontSize: '0.85rem', color: '#ccc', marginBottom: '1rem', background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                                    <strong>Route notes:</strong> Turn left at Pillar A1, straight to Row C
                                </div>
                                <div style={{ fontSize: '0.85rem', color: '#888' }}>
                                    <div style={{ marginBottom: '5px' }}>1. Exit valet desk and turn right.</div>
                                    <div style={{ marginBottom: '5px' }}>2. Proceed down the main lane to Pillar A1.</div>
                                    <div>3. Turn left and proceed to target slot {currentMission.targetSlot}.</div>
                                </div>
                            </>
                        ) : (
                            <>
                                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Today's Performance</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', textAlign: 'center' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>{stats.parked}</div>
                                        <div style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase' }}>Parked</div>
                                    </div>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2196f3' }}>{stats.retrieved}</div>
                                        <div style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase' }}>Retrieved</div>
                                    </div>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                                        <div style={{ fontSize: '1rem', fontWeight: 'bold', lineHeight: '1.5rem' }}>3m 20s</div>
                                        <div style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase' }}>Avg Time</div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Card 3 — Quick Actions */}
                    <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <button 
                            onClick={handleMarkAsParked}
                            disabled={!missionActive}
                            style={{ width: '100%', padding: '12px', background: missionActive ? '#00E676' : '#333', color: missionActive ? '#000' : '#666', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: missionActive ? 'pointer' : 'not-allowed' }}
                        >
                            Mark as Parked
                        </button>
                        <button 
                            onClick={handleReportIssue}
                            disabled={!missionActive}
                            style={{ width: '100%', padding: '12px', background: 'transparent', border: `1px solid ${missionActive ? '#FFC107' : '#333'}`, color: missionActive ? '#FFC107' : '#666', borderRadius: '8px', fontWeight: 'bold', cursor: missionActive ? 'pointer' : 'not-allowed' }}
                        >
                            Report Issue
                        </button>
                        <button 
                            onClick={handleReassignSlot}
                            disabled={!missionActive}
                            style={{ width: '100%', padding: '12px', background: 'transparent', border: `1px solid ${missionActive ? 'rgba(255,255,255,0.2)' : '#333'}`, color: missionActive ? '#fff' : '#666', borderRadius: '8px', fontWeight: 'bold', cursor: missionActive ? 'pointer' : 'not-allowed' }}
                        >
                            Reassign Slot
                        </button>
                        {missionActive && (
                            <button 
                                onClick={() => setMissionActive(false)}
                                style={{ width: '100%', padding: '8px', background: 'none', border: 'none', color: '#FF5252', fontSize: '0.85rem', cursor: 'pointer', marginTop: '5px' }}
                            >
                                Cancel Mission
                            </button>
                        )}
                    </div>

                </div>
            </div>

            {/* ISSUE REPORT MODAL */}
            {isReportModalOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(5px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Report Issue</h3>
                            <button onClick={() => setIsReportModalOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <p style={{ color: '#888', fontSize: '0.9rem' }}>Describe the issue with slot {currentMission.targetSlot} or the vehicle.</p>
                        <textarea 
                            value={issueText}
                            onChange={(e) => setIssueText(e.target.value)}
                            placeholder="e.g., Slot is blocked by another car..."
                            style={{ width: '100%', height: '100px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '10px', color: '#fff', outline: 'none', resize: 'none' }}
                        />
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button onClick={() => setIsReportModalOpen(false)} style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer' }}>Cancel</button>
                            <button onClick={handleSubmitIssue} style={{ padding: '10px 15px', background: '#FFC107', border: 'none', borderRadius: '8px', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}>Submit</button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes pulse-green {
                    0% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(0, 230, 118, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0); }
                }
                .custom-scroll::-webkit-scrollbar { width: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); borderRadius: 10px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
            `}</style>
        </div>
    );
};

export default ValetRoutingMap;
