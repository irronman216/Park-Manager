import React, { useState, useEffect } from 'react';
import {
    Globe, Shield, Car, Wrench, Radio, AlertTriangle,
    Send, Eye, Check, Clock, ChevronDown, ChevronUp,
    Monitor, Zap, Crown, CloudRain, Settings, X, Users,
    Calendar, Info
} from 'lucide-react';

const C = { 
    magenta: '#E91E63', 
    pink: '#ec4899', 
    red: '#ef4444', 
    green: '#22c55e', 
    yellow: '#facc15', 
    orange: '#f97316', 
    blue: '#3b82f6', 
    cyan: '#22d3ee', 
    bg: '#050505', 
    card: '#0a0a0a', 
    border: '#1a1a1a' 
};

const CHANNELS = [
    { id: 'all', icon: '🌐', label: 'All Active Staff', count: 24 },
    { id: 'security', icon: '🛡️', label: 'Security & Patrol', count: 6 },
    { id: 'valet', icon: '🚗', label: 'Valet Hub', count: 12 },
    { id: 'service', icon: '🔧', label: 'Facility Service', count: 6 },
];

const TEMPLATES = [
    { icon: '👑', text: 'VIP Convoy arriving — clear Ramp B immediately.' },
    { icon: '🌧️', text: 'Heavy rain alert — shift to indoor protocol.' },
    { icon: '⚠️', text: 'System maintenance in 15 min — save work.' },
    { icon: '🚧', text: 'North Entry closed for emergency — reroute.' },
];

const INITIAL_LOG = [
    { id: 1, time: 'Today, 14:30 PM', severity: 'high', targets: ['Valet Hub', 'Security'], msg: 'Keep VIP Ramp B clear for the next 45 minutes.', delivered: 14, read: 12, unread: 2, pending: ['Ajay M.', 'Kavya P.'] },
    { id: 2, time: 'Today, 11:15 AM', severity: 'standard', targets: ['All Active Staff'], msg: 'Monthly PPE audit scheduled for this Friday. Ensure compliance.', delivered: 24, read: 22, unread: 2, pending: ['Ravi K.', 'Suresh N.'] },
    { id: 3, time: 'Yesterday, 18:40 PM', severity: 'critical', targets: ['Security & Patrol'], msg: 'Unauthorized vehicle detected Level B3. Sweep and report.', delivered: 6, read: 6, unread: 0, pending: [] },
    { id: 4, time: 'Yesterday, 09:00 AM', severity: 'standard', targets: ['Facility Service'], msg: 'New chemical storage protocol effective today. Check email for SOPs.', delivered: 6, read: 5, unread: 1, pending: ['Anita D.'] },
];

const BroadcastCenter = () => {
    const [selectedChannels, setSelectedChannels] = useState([]);
    const [severity, setSeverity] = useState('standard');
    const [message, setMessage] = useState('');
    const [pushToLED, setPushToLED] = useState(false);
    const [log, setLog] = useState(INITIAL_LOG);
    const [expandedLog, setExpandedLog] = useState(null);
    const [toast, setToast] = useState(null);
    const [isSending, setIsSending] = useState(false);
    const [isConfirmingCritical, setIsConfirmingCritical] = useState(false);
    const [sendMode, setSendMode] = useState('now');
    const [scheduledTime, setScheduledTime] = useState('14:45');

    // 5s Auto-dismiss for Critical Confirmation
    useEffect(() => {
        if (isConfirmingCritical) {
            const timer = setTimeout(() => setIsConfirmingCritical(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [isConfirmingCritical]);

    const toggleChannel = (id) => {
        if (id === 'all') {
            setSelectedChannels(selectedChannels.includes('all') ? [] : ['all', 'security', 'valet', 'service']);
        } else {
            setSelectedChannels(prev => {
                const filtered = prev.filter(c => c !== 'all');
                const next = prev.includes(id) ? filtered.filter(c => c !== id) : [...filtered, id];
                return next;
            });
        }
    };

    const totalTargeted = selectedChannels.includes('all') ? 24 : CHANNELS.filter(c => selectedChannels.includes(c.id)).reduce((a, c) => a + c.count, 0);

    const handleTransmit = () => {
        if (!message.trim() || selectedChannels.length === 0) return;
        
        if (severity === 'critical' && !isConfirmingCritical) {
            setIsConfirmingCritical(true);
            return;
        }

        setIsSending(true);
        setIsConfirmingCritical(false);

        setTimeout(() => {
            const newEntry = {
                id: Date.now(),
                time: sendMode === 'now' ? `Today, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}` : `Today, ${scheduledTime} PM (Scheduled)`,
                severity,
                targets: selectedChannels.includes('all') ? ['All Active Staff'] : CHANNELS.filter(c => selectedChannels.includes(c.id)).map(c => c.label),
                msg: message,
                delivered: sendMode === 'now' ? totalTargeted : 0,
                read: 0,
                unread: sendMode === 'now' ? totalTargeted : 0,
                pending: []
            };
            setLog(prev => [newEntry, ...prev]);
            setMessage('');
            setSelectedChannels([]);
            setSeverity('standard');
            setPushToLED(false);
            setIsSending(false);
            setToast(sendMode === 'now' ? `📢 Broadcast transmitted to ${totalTargeted} devices` : `⏰ Broadcast scheduled for ${scheduledTime} PM`);
            setTimeout(() => setToast(null), 3000);
        }, 1200);
    };

    const sevConfig = {
        standard: { label: 'STANDARD', color: '#888', bg: '#222', desc: 'Silent notification' },
        high: { label: 'HIGH PRIORITY', color: C.yellow, bg: C.yellow, desc: 'Audible ping alert' },
        critical: { label: 'CRITICAL OVERRIDE', color: '#fff', bg: C.red, desc: 'Full-screen takeover' },
    };

    const canSend = message.trim().length > 0 && selectedChannels.length > 0;
    const charLimit = 280;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '1.5rem', alignItems: 'start' }}>

            {/* ═══ LEFT: COCKPIT COMPOSER ═══ */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* 1. TARGETING MATRIX */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, padding: '2rem', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '2px' }}>TARGETING MATRIX</div>
                            <div style={{ fontSize: '0.8rem', color: '#444', marginTop: '4px' }}>Multi-select recipient groups</div>
                        </div>
                        <div style={{ padding: '8px 16px', borderRadius: '12px', background: selectedChannels.length > 0 ? `${C.magenta}15` : '#111', border: `1px solid ${selectedChannels.length > 0 ? `${C.magenta}33` : '#222'}`, transition: 'all 0.3s' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: '900', color: selectedChannels.length > 0 ? C.magenta : '#444' }}>
                                {selectedChannels.length > 0 ? `TARGETING: ${totalTargeted} ONLINE` : 'No recipients selected'}
                            </span>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                        {CHANNELS.map(ch => {
                            const active = selectedChannels.includes(ch.id);
                            return (
                                <button key={ch.id} onClick={() => toggleChannel(ch.id)}
                                    style={{
                                        padding: '1.4rem 1rem', borderRadius: '20px',
                                        background: active ? `${C.magenta}18` : '#080808',
                                        border: `2px solid ${active ? C.magenta : '#1a1a1a'}`,
                                        color: active ? '#fff' : '#444', cursor: 'pointer',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', textAlign: 'center'
                                    }}>
                                    <span style={{ fontSize: '1.8rem' }}>{ch.icon}</span>
                                    <span style={{ fontSize: '0.75rem', fontWeight: '800' }}>{ch.label}</span>
                                    <span style={{ fontSize: '0.7rem', color: active ? C.magenta : '#333', fontWeight: '700' }}>{ch.count} online</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 2. COMMAND COMPOSER */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, padding: '2rem', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                        <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '2px' }}>COMMAND COMPOSER</div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '800', color: message.length > charLimit ? C.red : '#444' }}>
                            {message.length} <span style={{ color: '#222' }}>/</span> {charLimit}
                        </div>
                    </div>

                    {/* Broadcast Tiers */}
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
                        {Object.entries(sevConfig).map(([key, cfg]) => {
                            const active = severity === key;
                            return (
                                <button key={key} onClick={() => { setSeverity(key); setIsConfirmingCritical(false); }}
                                    style={{
                                        flex: 1, padding: '16px 12px', borderRadius: '16px',
                                        background: active ? cfg.bg : '#080808',
                                        border: `2px solid ${active ? (key === 'critical' ? '#fff' : cfg.color) : '#1a1a1a'}`,
                                        color: active ? (key === 'critical' ? '#fff' : cfg.color) : '#444',
                                        cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                                        transition: 'all 0.3s', boxShadow: active ? `0 10px 25px ${cfg.bg}33` : 'none'
                                    }}>
                                    <span style={{ fontSize: '0.78rem', fontWeight: '900', letterSpacing: '0.5px' }}>{cfg.label}</span>
                                    <span style={{ fontSize: '0.6rem', color: active ? 'rgba(255,255,255,0.6)' : '#333', fontWeight: '600' }}>{cfg.desc}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Message Input */}
                    <textarea value={message} onChange={e => setMessage(e.target.value)}
                        placeholder="Type your broadcast message..."
                        maxLength={charLimit}
                        style={{ width: '100%', height: '130px', padding: '18px', background: '#050505', border: `1px solid ${C.border}`, borderRadius: '18px', color: '#fff', fontSize: '0.95rem', lineHeight: '1.6', resize: 'none', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />

                    {/* Quick Templates - Full Width & Responsive */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '15px', marginBottom: '1.5rem' }}>
                        {TEMPLATES.map((t, i) => (
                            <button key={i} onClick={() => setMessage(t.text)}
                                style={{ padding: '8px 16px', background: '#0a0a0a', border: `1px solid ${C.border}`, borderRadius: '12px', color: '#666', fontSize: '0.78rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}>
                                <span style={{ fontSize: '1.1rem' }}>{t.icon}</span>
                                <span>{t.text}</span>
                            </button>
                        ))}
                    </div>

                    {/* Tools: LED + Scheduler */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1.5rem' }}>
                        <div onClick={() => setPushToLED(!pushToLED)}
                            style={{ padding: '14px 18px', background: pushToLED ? `${C.cyan}08` : '#080808', border: `1px solid ${pushToLED ? `${C.cyan}33` : C.border}`, borderRadius: '18px', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Monitor size={18} color={pushToLED ? C.cyan : '#444'} />
                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: pushToLED ? C.cyan : '#555' }}>Push to LED Boards</div>
                        </div>
                        <div onClick={() => setSendMode(sendMode === 'now' ? 'scheduled' : 'now')}
                            style={{ padding: '14px 18px', background: sendMode === 'scheduled' ? `${C.blue}08` : '#080808', border: `1px solid ${sendMode === 'scheduled' ? `${C.blue}33` : C.border}`, borderRadius: '18px', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Calendar size={18} color={sendMode === 'scheduled' ? C.blue : '#444'} />
                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: sendMode === 'scheduled' ? C.blue : '#555' }}>{sendMode === 'now' ? 'Transmit Now' : `Schedule: ${scheduledTime}`}</div>
                        </div>
                    </div>

                    {sendMode === 'scheduled' && (
                        <div style={{ marginBottom: '1.5rem', animation: 'fadeIn 0.2s' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px', background: '#0a0a0a', borderRadius: '16px', border: `1px solid ${C.border}` }}>
                                <Clock size={16} color={C.blue} />
                                <span style={{ fontSize: '0.75rem', color: '#666', fontWeight: '700' }}>Schedule Transmission For:</span>
                                <input type="time" value={scheduledTime} onChange={e => setScheduledTime(e.target.value)} 
                                    style={{ background: 'transparent', border: 'none', color: C.blue, fontSize: '0.85rem', fontWeight: '900', outline: 'none', cursor: 'pointer' }} />
                            </div>
                        </div>
                    )}

                    {/* TRANSMIT BUTTON / CONFIRMATION */}
                        {isConfirmingCritical && (
                            <div style={{ padding: '14px 20px', background: C.red, borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', animation: 'fadeIn 0.2s' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <AlertTriangle size={16} color="#fff" />
                                    <span style={{ fontSize: '0.8rem', color: '#fff', fontWeight: '900' }}>Confirm Critical Override?</span>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button onClick={() => setIsConfirmingCritical(false)} style={{ padding: '6px 12px', background: 'rgba(0,0,0,0.2)', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '0.7rem', fontWeight: '800', cursor: 'pointer' }}>Cancel</button>
                                    <button onClick={handleTransmit} style={{ padding: '6px 14px', background: '#fff', border: 'none', borderRadius: '8px', color: C.red, fontSize: '0.7rem', fontWeight: '900', cursor: 'pointer' }}>Confirm</button>
                                </div>
                            </div>
                        )}

                        <button onClick={handleTransmit} disabled={!canSend || isSending}
                            style={{
                                width: '100%', padding: '20px', borderRadius: '20px',
                                background: canSend ? (isSending ? '#333' : C.magenta) : '#1a1a1a',
                                border: 'none', color: canSend ? '#fff' : '#444',
                                fontSize: '1.05rem', fontWeight: '950', letterSpacing: '1px', cursor: canSend ? 'pointer' : 'not-allowed',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                                boxShadow: canSend ? `0 12px 45px ${C.magenta}44` : 'none',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                            }}>
                            {isSending ? (
                                <><Radio size={22} style={{ animation: 'wait 1s linear infinite' }} /> TRANSMITTING...</>
                            ) : (
                                <><Send size={22} /> {sendMode === 'now' ? 'TRANSMIT BROADCAST' : 'SCHEDULE BROADCAST'}</>
                            )}
                        </button>
                </div>
            </div>

            {/* ═══ RIGHT: TRANSMISSION LOG ═══ */}
            <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>Transmission Log</div>
                    <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>Broadcast history & unread tracking</div>
                </div>

                <div style={{ flex: 1, maxHeight: 'calc(100vh - 350px)', overflowY: 'auto' }} className="broadcast-scroll">
                    {log.map(entry => {
                        const sev = sevConfig[entry.severity];
                        const isExpanded = expandedLog === entry.id;
                        return (
                            <div key={entry.id} style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: sev.color, boxShadow: `0 0 10px ${sev.color}` }} />
                                        <span style={{ fontSize: '0.7rem', color: '#555', fontWeight: '700' }}>{entry.time}</span>
                                    </div>
                                    <span style={{ fontSize: '0.65rem', fontWeight: '950', color: sev.color, padding: '4px 10px', borderRadius: '8px', background: `${sev.color}15`, border: `1px solid ${sev.color}22` }}>{sev.label}</span>
                                </div>

                                <div style={{ padding: '14px', background: '#080808', borderRadius: '14px', borderLeft: `4px solid ${sev.color}55`, marginBottom: '12px', fontStyle: 'italic', color: '#aaa', fontSize: '0.9rem', lineHeight: '1.5' }}>
                                    "{entry.msg}"
                                </div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                                    {entry.targets.map((t, i) => (
                                        <span key={i} style={{ padding: '4px 10px', borderRadius: '8px', background: '#050505', border: `1px solid ${C.border}`, fontSize: '0.65rem', color: '#666', fontWeight: '700' }}>{t}</span>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.75rem' }}>
                                    <span style={{ color: '#444', display: 'flex', alignItems: 'center', gap: '6px' }}><Send size={12} /> {entry.delivered} delivered</span>
                                    <span style={{ color: C.green, display: 'flex', alignItems: 'center', gap: '6px' }}><Eye size={12} /> {entry.read} read</span>
                                    {entry.unread > 0 && (
                                        <button onClick={() => setExpandedLog(isExpanded ? null : entry.id)}
                                            style={{ background: 'transparent', border: 'none', color: C.orange, fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <AlertTriangle size={12} /> {entry.unread} unread tracking {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                        </button>
                                    )}
                                </div>

                                {isExpanded && entry.pending.length > 0 && (
                                    <div style={{ marginTop: '12px', padding: '14px', background: `${C.orange}08`, borderRadius: '14px', border: `1px solid ${C.orange}22`, animation: 'fadeIn 0.2s' }}>
                                        <div style={{ fontSize: '0.7rem', color: C.orange, fontWeight: '900', letterSpacing: '1px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}><Info size={12} /> PENDING ACKNOWLEDGMENT</div>
                                        {entry.pending.map((p, i) => (
                                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < entry.pending.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                                                <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: '600' }}>{p}</span>
                                                <span style={{ fontSize: '0.7rem', color: '#444', fontWeight: '700' }}>⏳ UNDELIVERED</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <button style={{ padding: '1.2rem', background: '#080808', border: 'none', borderTop: `1px solid ${C.border}`, color: '#555', fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer', transition: 'all 0.3s' }}>
                    VIEW FULL TRANSMISSION HISTORY
                </button>
            </div>

            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.card, border: `1px solid ${C.magenta}44`, color: '#fff', padding: '18px 32px', borderRadius: '20px', fontWeight: '900', fontSize: '1rem', boxShadow: `0 20px 60px rgba(0,0,0,0.9)`, zIndex: 999, animation: 'fadeIn 0.3s' }}>
                    {toast}
                </div>
            )}

            <style>{`
                @keyframes wait { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                .broadcast-scroll::-webkit-scrollbar { width: 3px; }
                .broadcast-scroll::-webkit-scrollbar-track { background: transparent; }
                .broadcast-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default BroadcastCenter;
