import React, { useState, useEffect, useMemo } from 'react';
import { Navigation, Map as MapIcon, ShieldAlert, CheckCircle, Clock, Zap, AlertTriangle, Target, ChevronRight, CornerDownRight, TrendingUp } from 'lucide-react';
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

const MOCK_MISSION = {
    start: { x: 2, y: 7 }, // Valet Desk
    targetSlot: 'B1-C04',
    target: { x: 15, y: 4 },
    car: 'Tesla Model 3',
    plate: 'MH-01-AB-1234',
    type: 'Sedan'
};

const ValetRoutingMap = () => {
    const [missionActive, setMissionActive] = useState(false);
    const [obstacles, setObstacles] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [showSecondaryTask, setShowSecondaryTask] = useState(false);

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
        return findPath(dynamicGrid, MOCK_MISSION.start, MOCK_MISSION.target);
    }, [missionActive, dynamicGrid]);

    const instructions = useMemo(() => {
        return getTurnByTurnInstructions(path, LANDMARKS);
    }, [path]);

    // Handle Obstacle Simulation
    const toggleObstacle = (x, y) => {
        setObstacles(prev => {
            const exists = prev.find(o => o.x === x && o.y === y);
            if (exists) return prev.filter(o => o.x !== x || o.y !== y);
            return [...prev, { x, y }];
        });
    };

    useEffect(() => {
        if (missionActive && currentStep < instructions.length - 1) {
            const timer = setTimeout(() => setCurrentStep(prev => prev + 1), 3000);
            return () => clearTimeout(timer);
        }
    }, [missionActive, currentStep, instructions]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', color: '#fff', gap: '1.5rem', background: '#050505', overflow: 'hidden' }}>
            
            {/* 1. ACTIVE MISSION HUD */}
            <div className="glass-card" style={{ 
                padding: '1.2rem 2rem', 
                border: missionActive ? '1px solid #00E676' : '1px solid rgba(255,255,255,0.05)', 
                background: missionActive ? 'rgba(0, 230, 118, 0.05)' : 'rgba(255,255,255,0.02)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ 
                        width: '60px', height: '60px', borderRadius: '50%', 
                        background: missionActive ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255,255,255,0.05)', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: missionActive ? '#00E676' : '#666',
                        animation: missionActive ? 'pulse-green 2s infinite' : 'none'
                    }}>
                        <Navigation size={32} />
                    </div>
                    {missionActive ? (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                                <span style={{ padding: '2px 8px', background: '#00E676', color: '#000', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>ACTIVE MISSION</span>
                                <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>To Slot {MOCK_MISSION.targetSlot}</h2>
                            </div>
                            <div style={{ color: '#00E676', fontSize: '1.1rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <CornerDownRight size={18} /> {instructions[currentStep] || "Calculating..."}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#666' }}>No Active Mission</h2>
                            <p style={{ color: '#444', fontSize: '0.9rem' }}>Scan a vehicle in Inspections to start.</p>
                        </div>
                    )}
                </div>

                {missionActive && (
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>DISTANCE</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{(path.length * 2.5).toFixed(0)}m</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>ETA</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00E676' }}>{Math.ceil(path.length / 5)}m</div>
                        </div>
                        <button 
                            onClick={() => { setMissionActive(false); setCurrentStep(0); }}
                            style={{ padding: '10px 20px', background: 'rgba(255, 82, 82, 0.1)', border: '1px solid #FF5252', color: '#FF5252', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            CANCEL
                        </button>
                    </div>
                )}
                
                {!missionActive && (
                    <button 
                        onClick={() => setMissionActive(true)}
                        className="hover-glow"
                        style={{ padding: '12px 24px', background: '#00E676', color: '#000', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                        START MISSION
                    </button>
                )}
            </div>

            {/* MAIN MAP AREA */}
            <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', gap: '1.5rem' }}>
                
                {/* 2. ISOMETRIC NAVIGATION ENGINE */}
                <div className="glass-card" style={{ 
                    flex: 1, 
                    background: '#0a0a0a', 
                    padding: '2rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    perspective: '1200px',
                    overflow: 'hidden'
                }}>
                    <div style={{ 
                        width: '900px', 
                        height: '500px', 
                        transform: 'rotateX(50deg) rotateZ(-35deg)', 
                        transformStyle: 'preserve-3d',
                        position: 'relative',
                        transition: 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)',
                        filter: missionActive ? 'none' : 'grayscale(0.5) contrast(0.8)'
                    }}>
                        {/* THE GRID */}
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: `repeat(${GRID_SIZE.x}, 1fr)`,
                            gridTemplateRows: `repeat(${GRID_SIZE.y}, 1fr)`,
                            width: '100%',
                            height: '100%',
                            border: '2px solid rgba(255,255,255,0.05)',
                            background: 'rgba(255,255,255,0.01)'
                        }}>
                            {dynamicGrid.map((row, y) => row.map((walkable, x) => {
                                const isStart = missionActive && MOCK_MISSION.start.x === x && MOCK_MISSION.start.y === y;
                                const isTarget = missionActive && MOCK_MISSION.target.x === x && MOCK_MISSION.target.y === y;
                                const isPath = missionActive && path.some(p => p.x === x && p.y === y);
                                const isObstacle = walkable === 1;
                                const isLandmark = LANDMARKS.some(l => l.x === x && l.y === y);

                                return (
                                    <div 
                                        key={`${x}-${y}`} 
                                        onClick={() => toggleObstacle(x, y)}
                                        style={{ 
                                            border: '0.1px solid rgba(255,255,255,0.03)',
                                            background: isPath ? 'rgba(0, 230, 118, 0.15)' : 'transparent',
                                            position: 'relative',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {isPath && (
                                            <div style={{ 
                                                position: 'absolute', inset: '20%', background: '#00E676', borderRadius: '50%',
                                                boxShadow: '0 0 10px #00E676', opacity: 0.8
                                            }} />
                                        )}
                                        {isStart && (
                                             <div style={{ 
                                                position: 'absolute', bottom: '0', left: '50%', transform: 'translate(-50%, -50%) translateZ(20px)',
                                                width: '12px', height: '12px', background: '#2196f3', borderRadius: '50%',
                                                boxShadow: '0 0 20px #2196f3', border: '2px solid #fff'
                                            }} />
                                        )}
                                        {isTarget && (
                                             <div style={{ 
                                                position: 'absolute', bottom: '0', left: '50%', transform: 'translate(-50%, -50%) translateZ(30px)',
                                                width: '15px', height: '15px', background: '#FF5252', borderRadius: '50%',
                                                boxShadow: '0 0 20px #FF5252', border: '2px solid #fff'
                                            }}>
                                                <Target size={15} color="#fff" />
                                            </div>
                                        )}
                                        {isObstacle && (
                                            <div style={{ 
                                                position: 'absolute', inset: '5%', background: 'rgba(255, 68, 68, 0.3)', border: '1px solid #FF5252',
                                                transform: 'translateZ(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                            }}>
                                                <AlertTriangle size={10} color="#FF5252" />
                                            </div>
                                        )}
                                        {isLandmark && !isPath && <div style={{ position: 'absolute', inset: '30%', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }} />}
                                    </div>
                                );
                            }))}
                        </div>

                        {/* Landmark Labels (Isometric Floating) */}
                        {LANDMARKS.map(l => (
                            <div key={l.name} style={{
                                position: 'absolute',
                                left: `${(l.x / GRID_SIZE.x) * 100}%`,
                                top: `${(l.y / GRID_SIZE.y) * 100}%`,
                                color: '#444',
                                fontSize: '0.6rem',
                                fontWeight: 'bold',
                                transform: 'rotateZ(35deg) rotateX(-50deg) translateZ(5px)',
                                pointerEvents: 'none'
                            }}>
                                {l.name}
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. SIDE PANEL: MISSION DETAILS & QUEUE */}
                <div style={{ width: '380px', display: 'flex', flexDirection: 'column', gap: '1.5rem', flexShrink: 0 }}>
                    
                    {/* Mission Card */}
                    <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Zap size={18} color="#00E676" /> Vehicle Identity
                        </h3>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🚗</div>
                            <div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{MOCK_MISSION.car}</div>
                                <div style={{ fontSize: '0.85rem', color: '#888' }}>{MOCK_MISSION.plate} • {MOCK_MISSION.type}</div>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.7rem', color: '#666' }}>OPTIMAL SLOT</div>
                                <div style={{ fontWeight: 'bold', color: '#00E676' }}>{MOCK_MISSION.targetSlot}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.7rem', color: '#666' }}>MAX HEIGHT</div>
                                <div style={{ fontWeight: 'bold' }}>2.1m</div>
                            </div>
                        </div>
                    </div>

                    {/* Multi-Tasking Queue (Efficiency Ping) */}
                    <div className="glass-card" style={{ 
                        padding: '1.5rem', 
                        background: 'rgba(33, 150, 243, 0.05)', 
                        border: '1px solid rgba(33, 150, 243, 0.2)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {!showSecondaryTask ? (
                            <div style={{ textAlign: 'center', padding: '1rem' }}>
                                <div style={{ color: '#2196f3', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>SCANNING NEARBY SLOTS...</div>
                                <div style={{ fontSize: '0.7rem', color: '#666' }}>Looking for secondary tasks to optimize your walking path.</div>
                                <button 
                                    onClick={() => setShowSecondaryTask(true)}
                                    style={{ marginTop: '1rem', padding: '8px 16px', background: 'rgba(33, 150, 243, 0.1)', color: '#2196f3', border: '1px dashed #2196f3', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer' }}
                                >
                                    Force Simulation
                                </button>
                            </div>
                        ) : (
                            <div className="animate-fade-in">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2196f3', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                        <ShieldAlert size={16} /> EFFICIENCY PING
                                    </div>
                                    <span style={{ fontSize: '0.7rem', color: '#2196f3' }}>10m away</span>
                                </div>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '10px', marginBottom: '1rem' }}>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '4px' }}>Return Car requested: TKT-4412</div>
                                    <div style={{ fontSize: '0.75rem', color: '#888' }}>Mercedes C-Class at Slot B1-C10</div>
                                </div>
                                <button className="hover-glow" style={{ width: '100%', padding: '12px', background: '#2196f3', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                                    ACCEPT SECONDARY TASK
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Assignment Anchor */}
                    <div style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '40px', height: '40px', background: '#00E67633', color: '#00E676', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TrendingUp size={20} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: '#666' }}>Current Assignment</div>
                            <div style={{ fontWeight: 'bold' }}>Level B1 • North Zone</div>
                        </div>
                    </div>

                </div>
            </div>

            <style>{`
                @keyframes pulse-green {
                    0% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0.4); }
                    70% { box-shadow: 0 0 0 20px rgba(0, 230, 118, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0); }
                }
                .animate-fade-in { animation: fadeIn 0.5s ease-out; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            `}</style>
        </div>
    );
};

export default ValetRoutingMap;
