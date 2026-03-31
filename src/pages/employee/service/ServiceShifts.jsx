import React, { useState, useEffect } from 'react';
import { 
    Clock, Shield, User, MapPin, Calendar, 
    Award, TrendingUp, AlertTriangle, Camera, 
    Fingerprint, Map, ChevronRight, CheckCircle2,
    Coffee, LogOut, Info, Wrench, Smartphone,
    HardHat, ShieldCheck, Zap, Droplets, ArrowRight,
    Lock, Check, Loader2, X
} from 'lucide-react';

const ServiceShifts = () => {
    const [shiftState, setShiftState] = useState('PRE_FLIGHT'); 
    const [currentTime, setCurrentTime] = useState(new Date());
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [ppeCheck, setPpeCheck] = useState({
        vest: false,
        tablet: false,
        loto: false
    });
    const [showSignOff, setShowSignOff] = useState(false);
    const [pinEntry, setPinEntry] = useState('');

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
            if (shiftState === 'ACTIVE') {
                setElapsedSeconds(prev => prev + 1);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [shiftState]);

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-GB', { hour12: false }) + ' IST';
    };

    const formatElapsed = (totalSeconds) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const COLORS = {
        yellow: '#facc15',
        orange: '#f97316',
        red: '#ef4444',
        green: '#00E676',
        blue: '#3b82f6',
        bg: '#050505',
        card: '#0a0a0a',
        zinc900: '#18181b',
        border: '#1a1a1a'
    };

    const isUnlocked = Object.values(ppeCheck).every(Boolean);

    const SignOffModal = () => {
        const isPinValid = pinEntry === '1234';
        return (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}>
                <div style={{ width: '400px', background: COLORS.card, padding: '3rem', borderRadius: '32px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: COLORS.red, fontWeight: '900', letterSpacing: '2px', marginBottom: '10px' }}>SHIFT SUMMARY</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff' }}>{formatElapsed(elapsedSeconds)}</div>
                        <div style={{ fontSize: '0.8rem', color: '#444', marginTop: '4px' }}>Total Active Duty Logged</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div style={{ background: '#111', padding: '15px', borderRadius: '16px' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: '900', color: COLORS.green }}>4</div>
                            <div style={{ fontSize: '0.6rem', color: '#444' }}>TASKS DONE</div>
                        </div>
                        <div style={{ background: '#111', padding: '15px', borderRadius: '16px' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: '900', color: COLORS.yellow }}>98%</div>
                            <div style={{ fontSize: '0.6rem', color: '#444' }}>EFFICIENCY</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ fontSize: '0.65rem', color: '#666', textAlign: 'left', fontWeight: 'bold' }}>ENTER 4-DIGIT PIN TO SIGN OFF</div>
                        <input 
                            type="password" 
                            maxLength="4"
                            value={pinEntry}
                            onChange={(e) => setPinEntry(e.target.value)}
                            placeholder="****"
                            style={{ width: '100%', background: '#000', border: `1px solid ${COLORS.border}`, padding: '15px', borderRadius: '12px', textAlign: 'center', fontSize: '1.5rem', letterSpacing: '15px', color: COLORS.yellow, outline: 'none' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={() => setShowSignOff(false)} style={{ flex: 1, padding: '15px', background: 'transparent', border: 'none', color: '#444', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}>CANCEL</button>
                        <button 
                            onClick={() => { if(isPinValid) { setShiftState('PRE_FLIGHT'); setShowSignOff(false); setElapsedSeconds(0); setPinEntry(''); setPpeCheck({ vest: false, tablet: false, loto: false }); } }}
                            disabled={!isPinValid}
                            style={{ flex: 2, padding: '15px', background: isPinValid ? COLORS.red : '#222', color: isPinValid ? '#fff' : '#444', border: 'none', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '900', cursor: isPinValid ? 'pointer' : 'default' }}>
                            CONFIRM CLOCK OUT
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: COLORS.bg, position: 'relative', overflow: 'hidden' }}>
            {/* TOP BAR */}
            <div style={{ padding: '1.5rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: shiftState === 'ACTIVE' ? COLORS.green : shiftState === 'BREAK' ? COLORS.orange : COLORS.red }} />
                    <div style={{ fontSize: '0.8rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>KRISH S. • <span style={{ color: '#444' }}>TECH-04</span></div>
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#444', letterSpacing: '1px' }}>
                    {currentTime.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} • {formatTime(currentTime)}
                </div>
            </div>

            {/* MAIN CONTENT GRID */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                {shiftState === 'PRE_FLIGHT' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '3rem', width: '1100px', maxWidth: '100%' }}>
                        {/* LEFT: INTERACTIVE TERMINAL */}
                        <div style={{ background: COLORS.card, borderRadius: '48px', padding: '3.5rem', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: COLORS.yellow, fontWeight: '900', letterSpacing: '3px', marginBottom: '8px' }}>INITIALIZING SHIFT</div>
                                <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', margin: 0 }}>Gear Verification</h2>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {[
                                    { id: 'vest', label: 'High-Vis Vest Secured', icon: ShieldCheck },
                                    { id: 'tablet', label: 'Diagnostic Tablet Paired', icon: Smartphone },
                                    { id: 'loto', label: 'Lockout/Tagout Kit Equipped', icon: Wrench }
                                ].map(item => (
                                    <div 
                                        key={item.id}
                                        onClick={() => setPpeCheck(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                                        style={{ 
                                            padding: '1.5rem', background: ppeCheck[item.id] ? `${COLORS.zinc900}88` : '#080808',
                                            borderRadius: '24px', border: `1px solid ${ppeCheck[item.id] ? 'rgba(250, 204, 21, 0.2)' : 'transparent'}`,
                                            display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}>
                                        <div style={{ 
                                            width: '44px', height: '44px', borderRadius: '12px', background: ppeCheck[item.id] ? `${COLORS.yellow}22` : '#111',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: ppeCheck[item.id] ? COLORS.yellow : '#333'
                                        }}>
                                            <item.icon size={22} />
                                        </div>
                                        <div style={{ flex: 1, fontSize: '1.1rem', fontWeight: 'bold', color: ppeCheck[item.id] ? '#fff' : '#444' }}>{item.label}</div>
                                        {ppeCheck[item.id] && <CheckCircle2 size={24} color={COLORS.yellow} />}
                                    </div>
                                ))}
                            </div>

                            <button 
                                onClick={() => isUnlocked && setShiftState('ACTIVE')}
                                disabled={!isUnlocked}
                                style={{ 
                                    width: '100%', padding: '24px', borderRadius: '24px', 
                                    background: isUnlocked ? COLORS.yellow : COLORS.zinc900,
                                    color: isUnlocked ? '#000' : '#444',
                                    border: 'none', fontSize: '1rem', fontWeight: '900', letterSpacing: '2px',
                                    cursor: isUnlocked ? 'pointer' : 'not-allowed',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: isUnlocked ? `0 20px 40px ${COLORS.yellow}22` : 'none'
                                }}>
                                {isUnlocked ? <Zap size={20} /> : <Lock size={20} />}
                                {isUnlocked ? 'INITIALIZE SHIFT' : 'COMPLETE GEAR CHECK TO UNLOCK'}
                            </button>
                        </div>

                        {/* RIGHT: PRE-SHIFT INTELLIGENCE */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Card 1: Today's Deployment */}
                            <div style={{ background: '#0a0a0a', padding: '2rem', borderRadius: '32px', border: `1px solid ${COLORS.border}`, flex: 1 }}>
                                <div style={{ fontSize: '0.7rem', color: '#444', fontWeight: '900', letterSpacing: '1px', marginBottom: '1.5rem' }}>TODAY'S DEPLOYMENT</div>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                                    <div style={{ background: `${COLORS.blue}11`, padding: '15px', borderRadius: '20px' }}>
                                        <MapPin color={COLORS.blue} size={32} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', lineHeight: '1.1' }}>📍 SECTOR: WASH BAY 2</div>
                                        <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '8px', fontWeight: 'bold' }}>Level B1 • Premium Station</div>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Supervisor Briefing */}
                            <div style={{ background: 'rgba(250, 204, 21, 0.03)', padding: '2rem', borderRadius: '32px', border: `1px solid ${COLORS.yellow}11`, flex: 1.2 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: COLORS.yellow, fontSize: '0.75rem', fontWeight: '900', marginBottom: '1rem' }}>
                                    <AlertTriangle size={16} /> SUPERVISOR BRIEFING
                                </div>
                                <p style={{ color: '#aaa', fontSize: '1rem', lineHeight: '1.6', margin: 0, fontWeight: '500' }}>
                                    "Water pressure in Bay 1 is fluctuating. Use Bay 2 for premium details. Sign off all logs by 16:00."
                                </p>
                            </div>

                            {/* Card 3: Shift Telemetry */}
                            <div style={{ background: '#0a0a0a', padding: '2rem', borderRadius: '32px', border: `1px solid ${COLORS.border}`, flex: 1 }}>
                                <div style={{ fontSize: '0.7rem', color: '#444', fontWeight: '900', letterSpacing: '1px', marginBottom: '1rem' }}>SHIFT TELEMETRY</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                    <div>
                                        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff' }}>38.2h</div>
                                        <div style={{ fontSize: '0.7rem', color: COLORS.yellow, fontWeight: 'bold' }}>LOGGED THIS WEEK</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <TrendingUp color={COLORS.green} size={24} style={{ marginBottom: '8px' }} />
                                        <div style={{ fontSize: '0.7rem', color: COLORS.green, fontWeight: 'bold' }}>+2.4h vs AVG</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div style={{ width: '600px', background: COLORS.card, borderRadius: '48px', padding: '3.5rem', border: `1px solid ${COLORS.border}`, position: 'relative', boxShadow: '0 40px 100px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', gap: '2.5rem', overflow: 'hidden' }}>
                        {shiftState === 'BREAK' && <div style={{ position: 'absolute', inset: 0, opacity: 1, pointerEvents: 'none', background: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${COLORS.orange}08 10px, ${COLORS.orange}08 20px)` }} />}
                        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
                            <div style={{ fontSize: '0.8rem', color: shiftState === 'BREAK' ? COLORS.orange : COLORS.green, fontWeight: '900', letterSpacing: '3px', marginBottom: '8px' }}>{shiftState === 'BREAK' ? 'ON APPROVED BREAK' : 'ACTIVE DUTY LOGGED'}</div>
                            <div style={{ fontSize: '6rem', fontWeight: '900', color: '#fff', fontFamily: 'monospace', letterSpacing: '-4px', lineHeight: '1', textShadow: shiftState === 'ACTIVE' ? `0 0 40px ${COLORS.green}22` : 'none' }}>{formatElapsed(elapsedSeconds)}</div>
                        </div>
                        <div style={{ background: '#080808', padding: '2rem', borderRadius: '32px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', zIndex: 2 }}>
                            <div style={{ background: `${COLORS.blue}11`, padding: '15px', borderRadius: '20px' }}><MapPin color={COLORS.blue} size={28} /></div>
                            <div>
                                <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: '900', letterSpacing: '1px' }}>NEXT COMMAND</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff' }}>📍 HEAD TO WASH BAY 2</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1.25rem', position: 'relative', zIndex: 2 }}>
                            {shiftState === 'ACTIVE' ? (
                                <>
                                    <button onClick={() => setShiftState('BREAK')} style={{ flex: 1, padding: '20px', background: 'transparent', border: `1px solid ${COLORS.orange}`, borderRadius: '24px', color: COLORS.orange, fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}><Coffee size={20} /> REQUEST BREAK</button>
                                    <button onClick={() => setShowSignOff(true)} style={{ flex: 1, padding: '20px', background: COLORS.red, border: 'none', borderRadius: '24px', color: '#fff', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: `0 10px 30px ${COLORS.red}33` }}><LogOut size={20} /> END SHIFT</button>
                                </>
                            ) : (
                                <button onClick={() => setShiftState('ACTIVE')} style={{ width: '100%', padding: '24px', background: COLORS.blue, border: 'none', borderRadius: '24px', color: '#fff', fontWeight: '900', cursor: 'pointer', fontSize: '1.1rem', letterSpacing: '1px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', boxShadow: `0 10px 40px ${COLORS.blue}44` }}><Zap size={24} /> RESUME DUTY</button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* BOTTOM BAR PANEL (Optional Secondary Info) */}
            <div style={{ padding: '2rem 3rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', borderTop: `1px solid ${COLORS.border}`, background: 'rgba(255,255,255,0.01)' }}>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Calendar color={COLORS.blue} size={18} />
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>TOMORROW</div>
                        <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold' }}>08:00 • WASH BAY 1</div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Award color={COLORS.green} size={18} />
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>98.4%</div>
                        <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold' }}>CSAT RATING</div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Smartphone color="#888" size={18} />
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>SYNCED</div>
                        <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold' }}>DB: MAIN_TERMINAL</div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Info color="#888" size={18} />
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#fff' }}>V2.1.0-STABLE</div>
                        <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: 'bold' }}>BUILD ID: EX-404</div>
                    </div>
                </div>
            </div>

            {showSignOff && <SignOffModal />}
            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ServiceShifts;
