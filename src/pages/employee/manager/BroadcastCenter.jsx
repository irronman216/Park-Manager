import React, { useState } from 'react';
import {
    Globe, Shield, Car, Wrench, Radio, AlertTriangle,
    Send, Eye, Check, Clock, ChevronDown, ChevronUp,
    Monitor, Zap, Crown, CloudRain, Settings, X, Users
} from 'lucide-react';

const C = { magenta: '#E91E63', pink: '#ec4899', red: '#ef4444', green: '#22c55e', yellow: '#facc15', orange: '#f97316', blue: '#3b82f6', cyan: '#22d3ee', bg: '#050505', card: '#0a0a0a', border: '#1a1a1a' };

const CHANNELS = [
    { id: 'all', icon: '🌐', label: 'All Active Staff', count: 24 },
    { id: 'security', icon: '🛡️', label: 'Security & Patrol', count: 6 },
    { id: 'valet', icon: '🚗', label: 'Valet Hub', count: 12 },
    { id: 'service', icon: '🔧', label: 'Facility Service', count: 6 },
];

const TEMPLATES = [
    { icon: '👑', text: 'VIP Convoy arriving — clear Ramp B immediately.' },
    { icon: '🌧️', text: 'Heavy rain alert — shift to indoor operations protocol.' },
    { icon: '⚠️', text: 'System maintenance in 15 min — save all work.' },
    { icon: '🚧', text: 'North Entry closed for emergency — reroute all traffic.' },
];

const INITIAL_LOG = [
    { id: 1, time: 'Today, 14:30 PM', severity: 'high', targets: ['Valet Hub', 'Security'], msg: 'Keep VIP Ramp B clear for the next 45 minutes.', delivered: 14, read: 12, pending: ['Ajay M.', 'Kavya P.'] },
    { id: 2, time: 'Today, 11:15 AM', severity: 'standard', targets: ['All Active Staff'], msg: 'Monthly PPE audit scheduled for this Friday. Ensure compliance.', delivered: 24, read: 22, pending: ['Ravi K.', 'Suresh N.'] },
    { id: 3, time: 'Yesterday, 18:40 PM', severity: 'critical', targets: ['Security & Patrol'], msg: 'Unauthorized vehicle detected Level B3. Sweep and report.', delivered: 6, read: 6, pending: [] },
    { id: 4, time: 'Yesterday, 09:00 AM', severity: 'standard', targets: ['Facility Service'], msg: 'New chemical storage protocol effective today. Check email for SOPs.', delivered: 6, read: 5, pending: ['Anita D.'] },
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

    const toggleChannel = (id) => {
        if (id === 'all') {
            setSelectedChannels(selectedChannels.includes('all') ? [] : ['all', 'security', 'valet', 'service']);
        } else {
            setSelectedChannels(prev => {
                const next = prev.includes(id) ? prev.filter(c => c !== id) : [...prev.filter(c => c !== 'all'), id];
                return next;
            });
        }
    };

    const totalTargeted = selectedChannels.includes('all') ? 24 : CHANNELS.filter(c => selectedChannels.includes(c.id)).reduce((a, c) => a + c.count, 0);

    const handleTransmit = () => {
        if (!message.trim() || selectedChannels.length === 0) return;
        setIsSending(true);
        setTimeout(() => {
            const newEntry = {
                id: Date.now(),
                time: `Today, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
                severity,
                targets: selectedChannels.includes('all') ? ['All Active Staff'] : CHANNELS.filter(c => selectedChannels.includes(c.id)).map(c => c.label),
                msg: message,
                delivered: totalTargeted,
                read: 0,
                pending: []
            };
            setLog(prev => [newEntry, ...prev]);
            setMessage('');
            setSelectedChannels([]);
            setSeverity('standard');
            setPushToLED(false);
            setIsSending(false);
            setToast(`📢 Broadcast transmitted to ${totalTargeted} devices${pushToLED ? ' + LED boards' : ''}`);
            setTimeout(() => setToast(null), 3000);
        }, 1200);
    };

    const sevConfig = {
        standard: { label: 'STANDARD', color: '#a1a1aa', bg: '#52525b', desc: 'Silent notification on screens' },
        high: { label: 'HIGH PRIORITY', color: C.yellow, bg: C.yellow, desc: 'Audible ping on all devices' },
        critical: { label: 'CRITICAL OVERRIDE', color: C.red, bg: C.red, desc: 'Full-screen takeover until acknowledged' },
    };

    const canSend = message.trim().length > 0 && selectedChannels.length > 0;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '1.5rem', alignItems: 'start' }}>

            {/* ═══ LEFT: COCKPIT COMPOSER ═══ */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* 1. TARGETING MATRIX */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, padding: '2rem', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '2px' }}>TARGETING MATRIX</div>
                            <div style={{ fontSize: '0.75rem', color: '#444', marginTop: '4px' }}>Select broadcast recipients</div>
                        </div>
                        {selectedChannels.length > 0 && (
                            <div style={{ padding: '6px 14px', borderRadius: '10px', background: `${C.magenta}15`, border: `1px solid ${C.magenta}33` }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: C.magenta }}>{totalTargeted} devices targeted</span>
                            </div>
                        )}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                        {CHANNELS.map(ch => {
                            const active = selectedChannels.includes(ch.id);
                            return (
                                <button key={ch.id} onClick={() => toggleChannel(ch.id)}
                                    style={{
                                        padding: '1.2rem', borderRadius: '16px',
                                        background: active ? `${C.magenta}12` : '#080808',
                                        border: `2px solid ${active ? C.magenta : '#1a1a1a'}`,
                                        boxShadow: active ? `0 0 0 3px ${C.magenta}22, 0 4px 20px ${C.magenta}18` : 'none',
                                        color: active ? '#fff' : '#666', cursor: 'pointer',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                                        transition: 'all 0.2s ease', textAlign: 'center'
                                    }}>
                                    <span style={{ fontSize: '1.5rem' }}>{ch.icon}</span>
                                    <span style={{ fontSize: '0.75rem', fontWeight: '700' }}>{ch.label}</span>
                                    <span style={{ fontSize: '0.65rem', color: active ? C.magenta : '#444', fontWeight: '700' }}>{ch.count} online</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 2. COMMAND COMPOSER */}
                <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, padding: '2rem', overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.7rem', color: '#555', fontWeight: '800', letterSpacing: '2px', marginBottom: '1.2rem' }}>COMMAND COMPOSER</div>

                    {/* Severity Pills */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '1.2rem' }}>
                        {Object.entries(sevConfig).map(([key, cfg]) => (
                            <button key={key} onClick={() => setSeverity(key)}
                                style={{
                                    flex: 1, padding: '12px', borderRadius: '12px',
                                    background: severity === key ? `${cfg.bg}15` : '#080808',
                                    border: `1px solid ${severity === key ? cfg.color : '#1a1a1a'}`,
                                    color: severity === key ? cfg.color : '#555',
                                    cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                                    transition: 'all 0.2s'
                                }}>
                                <span style={{ fontSize: '0.72rem', fontWeight: '800' }}>{cfg.label}</span>
                                <span style={{ fontSize: '0.6rem', color: '#444' }}>{cfg.desc}</span>
                            </button>
                        ))}
                    </div>

                    {/* Message Input */}
                    <textarea value={message} onChange={e => setMessage(e.target.value)}
                        placeholder="Type your broadcast message..."
                        style={{ width: '100%', height: '120px', padding: '16px', background: '#080808', border: `1px solid ${C.border}`, borderRadius: '14px', color: '#fff', fontSize: '0.9rem', lineHeight: '1.6', resize: 'none', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />

                    {/* Quick Templates */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px', marginBottom: '1.2rem' }}>
                        {TEMPLATES.map((t, i) => (
                            <button key={i} onClick={() => setMessage(t.text)}
                                style={{ padding: '6px 14px', background: '#111', border: `1px solid ${C.border}`, borderRadius: '20px', color: '#777', fontSize: '0.72rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.2s' }}>
                                {t.icon} {t.text.substring(0, 30)}...
                            </button>
                        ))}
                    </div>

                    {/* LED Toggle */}
                    <div onClick={() => setPushToLED(!pushToLED)}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: pushToLED ? `${C.cyan}08` : '#080808', border: `1px solid ${pushToLED ? `${C.cyan}33` : C.border}`, borderRadius: '14px', cursor: 'pointer', marginBottom: '1.2rem', transition: 'all 0.3s' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Monitor size={20} color={pushToLED ? C.cyan : '#444'} />
                            <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: pushToLED ? C.cyan : '#777' }}>💡 Push to Facility LED Boards</div>
                                <div style={{ fontSize: '0.65rem', color: '#444' }}>Broadcast to parking speed-limit signs & availability screens</div>
                            </div>
                        </div>
                        <div style={{ width: '44px', height: '24px', borderRadius: '12px', background: pushToLED ? C.cyan : '#222', padding: '2px', transition: 'all 0.3s', display: 'flex', alignItems: pushToLED ? 'center' : 'center', justifyContent: pushToLED ? 'flex-end' : 'flex-start' }}>
                            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#fff', transition: 'all 0.3s' }} />
                        </div>
                    </div>

                    {/* TRANSMIT BUTTON */}
                    <button onClick={handleTransmit} disabled={!canSend || isSending}
                        style={{
                            width: '100%', padding: '18px', borderRadius: '16px',
                            background: canSend ? (isSending ? '#333' : C.magenta) : '#27272a',
                            border: 'none', color: canSend ? '#fff' : '#71717a',
                            fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', cursor: canSend ? 'pointer' : 'not-allowed',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                            boxShadow: canSend ? `0 10px 40px ${C.magenta}33` : 'none',
                            transition: 'all 0.3s'
                        }}>
                        {isSending ? (
                            <><Radio size={20} style={{ animation: 'spin 1s linear infinite' }} /> TRANSMITTING...</>
                        ) : (
                            <><Send size={20} /> 📢 TRANSMIT BROADCAST</>
                        )}
                    </button>
                </div>
            </div>

            {/* ═══ RIGHT: TRANSMISSION LOG ═══ */}
            <div style={{ background: C.card, borderRadius: '24px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem', borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>Transmission Log</div>
                    <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px' }}>Past broadcasts & delivery analytics</div>
                </div>

                <div style={{ maxHeight: 'calc(100vh - 300px)', overflowY: 'auto' }} className="broadcast-scroll">
                    {log.map(entry => {
                        const sev = sevConfig[entry.severity];
                        const isExpanded = expandedLog === entry.id;
                        return (
                            <div key={entry.id} style={{ padding: '1.3rem 1.5rem', borderBottom: `1px solid ${C.border}` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: sev.color }} />
                                        <span style={{ fontSize: '0.7rem', color: '#555', fontWeight: '600' }}>{entry.time}</span>
                                    </div>
                                    <span style={{ fontSize: '0.6rem', fontWeight: '800', color: sev.color, padding: '3px 8px', borderRadius: '6px', background: `${sev.bg}15` }}>{sev.label}</span>
                                </div>

                                <div style={{ fontSize: '0.88rem', color: '#ccc', lineHeight: '1.5', marginBottom: '10px' }}>"{entry.msg}"</div>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                                    {entry.targets.map((t, i) => (
                                        <span key={i} style={{ padding: '3px 10px', borderRadius: '8px', background: '#111', border: `1px solid ${C.border}`, fontSize: '0.65rem', color: '#888', fontWeight: '700' }}>{t}</span>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.75rem' }}>
                                    <span style={{ color: '#666', display: 'flex', alignItems: 'center', gap: '4px' }}><Send size={12} /> {entry.delivered} delivered</span>
                                    <span style={{ color: C.green, display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={12} /> {entry.read} read</span>
                                    {entry.pending.length > 0 && (
                                        <button onClick={() => setExpandedLog(isExpanded ? null : entry.id)}
                                            style={{ background: 'none', border: 'none', color: C.orange, fontSize: '0.72rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <AlertTriangle size={12} /> {entry.pending.length} pending {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                        </button>
                                    )}
                                </div>

                                {isExpanded && entry.pending.length > 0 && (
                                    <div style={{ marginTop: '10px', padding: '10px 14px', background: `${C.orange}08`, borderRadius: '10px', border: `1px solid ${C.orange}22` }}>
                                        <div style={{ fontSize: '0.65rem', color: '#555', fontWeight: '800', letterSpacing: '1px', marginBottom: '8px' }}>PENDING ACKNOWLEDGMENTS</div>
                                        {entry.pending.map((p, i) => (
                                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < entry.pending.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                                                <span style={{ fontSize: '0.8rem', color: '#aaa', fontWeight: '600' }}>{p}</span>
                                                <span style={{ fontSize: '0.65rem', color: C.orange, fontWeight: '700' }}>⏳ Unread</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* TOAST */}
            {toast && (
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: C.magenta, color: '#fff', padding: '16px 28px', borderRadius: '16px', fontWeight: '800', fontSize: '0.85rem', boxShadow: `0 10px 40px ${C.magenta}44`, zIndex: 999 }}>
                    {toast}
                </div>
            )}

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .broadcast-scroll::-webkit-scrollbar { width: 3px; }
                .broadcast-scroll::-webkit-scrollbar-track { background: transparent; }
                .broadcast-scroll::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default BroadcastCenter;
