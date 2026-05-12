import React, { useState } from 'react';
import { 
    Wrench, Battery, Droplets, Info, 
    AlertTriangle, CheckCircle2, Clock, 
    ChevronRight, MapPin, Hammer, Users,
    Search, Filter, Plus, ClipboardList,
    Briefcase
} from 'lucide-react';

const ActiveTaskboard = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    
    // MOCK DATA
    const INITIAL_TASKS = [
        { 
            id: 'WO-101', 
            type: 'Hardware/Fix', 
            priority: 'CRITICAL', 
            title: 'Boom Barrier Gate B Motor Jammed', 
            loc: 'Level B2 • Pillar C-14', 
            desc: 'Physical obstruction detected in motor gears. Requires manual override and lubrication.',
            tools: ['Torx Wrench', 'Ladder', 'Industrial WD-40'],
            status: 'open'
        },
        { 
            id: 'WO-102', 
            type: 'EV Connect', 
            priority: 'STANDARD', 
            title: 'EV Charger Fault - Node 104', 
            loc: 'Level B1 • Slot EV-04', 
            desc: 'Handshake failed with Tesla Model 3. Inspect cable pins and reset breaker.',
            tools: ['Multimeter', 'Insulated Gloves'],
            status: 'open'
        },
        { 
            id: 'WO-103', 
            type: 'Wash/Detail', 
            priority: 'VIP', 
            title: 'Premium Ceramic Coating', 
            loc: 'Wash Bay A - Level 0', 
            desc: 'Luxury Detailing: Hand wash, clay bar, and ceramic seal. Client arriving in 2h.',
            tools: ['Microfiber Pads', 'Ceramic Kit'],
            status: 'progress'
        },
        { 
            id: 'WO-104', 
            type: 'Customer Assist', 
            priority: 'URGENT', 
            title: 'Vehicle Battery Dead - Jumpstart', 
            loc: 'Level B3 • Slot G-88', 
            desc: 'User reported dead battery. Dispatch portable booster pack immediately.',
            tools: ['Jump Starter Pack'],
            status: 'open'
        },
        { 
            id: 'WO-105', 
            type: 'Hardware/Fix', 
            priority: 'STABLE', 
            title: 'Pillar Light Replacement', 
            loc: 'Level B4 • Zone D', 
            desc: 'Section 4 reporting 3 dead LED panels. Replace ballast and test wiring.',
            tools: ['LED Ballast', 'Wire Strippers'],
            status: 'done'
        }
    ];

    const [tasks, setTasks] = useState(INITIAL_TASKS);

    // COLORS
    const COLORS = {
        safetyYellow: '#FFC107',
        neonGreen: '#00E676',
        neonRed: '#ef4444',
        zinc900: '#18181b',
        zinc800: '#27272a',
        bg: '#0a0a0a'
    };

    const handleAction = (id) => {
        setTasks(prev => prev.map(task => {
            if (task.id === id) {
                if (task.status === 'open') return { ...task, status: 'progress' };
                if (task.status === 'progress') return { ...task, status: 'done' };
            }
            return task;
        }));
    };

    const filteredTasks = tasks.filter(task => 
        activeFilter === 'All' || task.type === activeFilter
    );

    const KanbanColumn = ({ title, status, icon: Icon }) => {
        const columnTasks = filteredTasks.filter(t => t.status === status);
        
        return (
            <div style={{ 
                flex: 1, background: COLORS.zinc900, borderRadius: '24px', 
                padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem',
                border: '1px solid #222', minWidth: '350px', minHeight: '600px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '1rem', borderBottom: '1px solid #333', marginBottom: '0.5rem' }}>
                    <Icon size={18} color={COLORS.safetyYellow} />
                    <h3 style={{ fontSize: '0.85rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>{title}</h3>
                    <span style={{ 
                        marginLeft: 'auto', 
                        background: status === 'open' ? COLORS.safetyYellow : 
                                    status === 'done' ? COLORS.neonGreen : '#333', 
                        color: (status === 'open' || status === 'done') ? '#000' : '#888', 
                        padding: '2px 8px', borderRadius: '10px', fontSize: '0.7rem',
                        fontWeight: 'bold'
                    }}>
                        {columnTasks.length}
                    </span>
                </div>

                <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '1rem',
                    maxHeight: '60vh',
                    overflowY: 'auto',
                    paddingRight: '4px'
                }} className="custom-scroll">
                    {columnTasks.map(task => (
                        <div key={task.id} style={{ 
                            background: '#111', border: '1px solid #222', borderRadius: '20px', 
                            padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '12px',
                            boxShadow: task.priority === 'CRITICAL' ? `inset 0 0 20px ${COLORS.neonRed}11` : 'none',
                            opacity: task.status === 'done' ? 0.6 : 1
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <span style={{ 
                                    fontSize: '0.6rem', fontWeight: '900', letterSpacing: '1px', 
                                    background: task.priority === 'CRITICAL' ? COLORS.neonRed : 
                                               task.priority === 'VIP' ? COLORS.safetyYellow : 
                                               task.priority === 'URGENT' ? '#ff9800' : '#222',
                                    color: (task.priority === 'CRITICAL' || task.priority === 'VIP' || task.priority === 'URGENT') ? '#000' : '#aaa',
                                    padding: '4px 8px', borderRadius: '100px',
                                    display: 'inline-flex', alignItems: 'center'
                                }}>
                                    {task.priority}
                                </span>
                                <span style={{ fontSize: '0.65rem', color: '#aaa' }}>#{task.id}</span>
                            </div>

                            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff', lineHeight: '1.1' }}>
                                {task.loc}
                            </div>

                            <div style={{ fontSize: '0.8rem', color: '#ccc', lineHeight: '1.4' }}>
                                {task.desc}
                            </div>

                            {/* TOOLS SECTION */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '4px' }}>
                                {task.tools.map((tool, i) => (
                                    <span key={i} style={{ 
                                        background: '#1a1a1a', color: '#a1a1aa', fontSize: '0.65rem', 
                                        padding: '6px 12px', borderRadius: '8px', border: '1px solid #333',
                                        display: 'flex', alignItems: 'center', gap: '6px'
                                    }}>
                                        <Hammer size={10} color={COLORS.safetyYellow} /> {tool}
                                    </span>
                                ))}
                            </div>

                            <button 
                                onClick={() => handleAction(task.id)}
                                style={{ 
                                    marginTop: '8px', width: '100%', padding: '12px', borderRadius: '12px',
                                    background: task.status === 'open' ? COLORS.safetyYellow : 
                                                 task.status === 'progress' ? COLORS.neonGreen : '#27272a',
                                    color: task.status === 'done' ? '#888' : '#000', 
                                    fontWeight: '900', border: 'none', cursor: task.status === 'done' ? 'default' : 'pointer',
                                    fontSize: '0.75rem', letterSpacing: '0.5px'
                                }}
                                disabled={task.status === 'done'}
                            >
                                {task.status === 'open' ? 'CLAIM WORK ORDER' : 
                                 task.status === 'progress' ? 'MARK AS COMPLETE' : 'WORK LOGS FILED'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%', overflowY: 'auto' }} className="custom-scroll">
            
            {/* 1. TECH COMMAND BAR */}
            <div style={{ background: COLORS.zinc900, borderRadius: '24px', padding: '1.25rem 2rem', border: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {['All', 'Hardware/Fix', 'EV Connect', 'Wash/Detail', 'Customer Assist'].map(filter => {
                        const count = filter === 'All' ? tasks.length : tasks.filter(t => t.type === filter).length;
                        return (
                            <button 
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                style={{ 
                                    background: activeFilter === filter ? COLORS.safetyYellow : '#1a1a1a',
                                    color: activeFilter === filter ? '#000' : '#888',
                                    border: 'none', padding: '8px 16px', borderRadius: '100px',
                                    fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {filter} ({count})
                            </button>
                        );
                    })}
                </div>
                
                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: 'bold' }}>TASK STATUS</div>
                        <div style={{ fontSize: '0.8rem', color: COLORS.neonGreen, fontWeight: '900' }}>12 OPEN | 4 ACTIVE</div>
                    </div>
                    <div 
                        style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        title="Team View"
                    >
                        <Users size={20} color="#888" />
                    </div>
                </div>
            </div>

            {/* 2. KANBAN BOARD */}
            <div style={{ display: 'flex', gap: '1.5rem', flex: 1, paddingBottom: '4rem' }}>
                <KanbanColumn title="Open Work Orders" status="open" icon={ClipboardList} />
                <KanbanColumn title="In Progress" status="progress" icon={Wrench} />
                <KanbanColumn title="Done / Review" status="done" icon={CheckCircle2} />
            </div>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ActiveTaskboard;
