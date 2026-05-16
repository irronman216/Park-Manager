import React, { useState } from 'react';
import { 
    X, AlertTriangle, UserPlus, Radio, 
    ChevronDown, Search, Check, Megaphone, 
    Clock, Shield, Info, AlertCircle, Zap
} from 'lucide-react';

const ModalOverlay = ({ children, onClose }) => (
    <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: '20px'
    }} onClick={onClose}>
        <div onClick={e => e.stopPropagation()} style={{
            background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '24px', width: '100%', maxWidth: '500px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
            overflow: 'hidden', animation: 'scaleUp 0.2s ease-out'
        }}>
            {children}
        </div>
        <style>{`
            @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        `}</style>
    </div>
);

export const RaiseIncidentModal = ({ onClose, stats, actions }) => {
    const [type, setType] = useState('Security');
    const [severity, setSeverity] = useState('Medium');
    const [zone, setZone] = useState('VIP Zone');
    const [desc, setDesc] = useState('');

    const handleSubmit = () => {
        actions.addAlert(`${type} Incident raised in ${zone}`, severity === 'Critical' ? 'high' : 'med');
        actions.addIncident({
            title: `${type}: ${desc.slice(0, 30)}...`,
            location: zone,
            severity: severity
        });
        window.alert(`🚨 Incident Logged: ${type} at ${zone}. Escalation triggered.`);
        onClose();
    };

    return (
        <ModalOverlay onClose={onClose}>
            <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ padding: '8px', background: 'rgba(255, 61, 0, 0.1)', borderRadius: '10px' }}>
                        <AlertTriangle size={20} color="#FF3D00" />
                    </div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Raise Incident</h2>
                </div>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Incident Type</label>
                    <select value={type} onChange={e => setType(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}>
                        {['Security', 'Medical', 'Equipment Failure', 'Fire/Safety', 'Unauthorized Access', 'Staff Issue', 'Other'].map(t => (
                            <option key={t} value={t} style={{ background: '#1a1a1a' }}>{t}</option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Severity</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {['Low', 'Medium', 'Critical'].map(s => (
                            <button key={s} onClick={() => setSeverity(s)} style={{ 
                                flex: 1, padding: '10px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer',
                                background: severity === s ? (s === 'Critical' ? '#FF3D00' : s === 'Medium' ? '#FFC107' : '#2979FF') : 'rgba(255,255,255,0.05)',
                                color: severity === s ? '#000' : '#888', border: 'none', transition: 'all 0.2s'
                            }}>{s}</button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Zone</label>
                    <select value={zone} onChange={e => setZone(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}>
                        {['VIP Zone', 'Gate A', 'Gate B', 'Parking B1', 'Parking B2', 'EV Bay', 'Main Hub'].map(z => (
                            <option key={z} value={z} style={{ background: '#1a1a1a' }}>{z}</option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Description</label>
                    <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Describe the situation..." rows="3" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none', resize: 'none' }}></textarea>
                </div>
            </div>

            <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', display: 'flex', gap: '15px' }}>
                <button onClick={onClose} style={{ flex: 1, padding: '14px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleSubmit} style={{ flex: 1, padding: '14px', background: '#FF3D00', border: 'none', borderRadius: '12px', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}>Raise Incident</button>
            </div>
        </ModalOverlay>
    );
};

export const ReassignStaffModal = ({ onClose, stats, actions }) => {
    const [selectedStaff, setSelectedStaff] = useState(stats.shiftRoster?.[0]?.id || '');
    const [targetZone, setTargetZone] = useState('Parking B1');
    const [reason, setReason] = useState('Understaffed Zone');

    const staff = stats.shiftRoster?.find(s => s.id === parseInt(selectedStaff));

    const handleConfirm = () => {
        actions.updateStaff(parseInt(selectedStaff), { zone: targetZone });
        window.alert(`🔄 Reassignment Confirmed: ${staff?.name} moved to ${targetZone}.`);
        onClose();
    };

    return (
        <ModalOverlay onClose={onClose}>
            <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ padding: '8px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '10px' }}>
                        <UserPlus size={20} color="#FFC107" />
                    </div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Reassign Staff</h2>
                </div>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Select Staff Member</label>
                    <select value={selectedStaff} onChange={e => setSelectedStaff(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}>
                        {stats.shiftRoster?.filter(s => s.status !== 'Offline').map(s => (
                            <option key={s.id} value={s.id} style={{ background: '#1a1a1a' }}>{s.name} · {s.role} · {s.zone}</option>
                        ))}
                    </select>
                </div>

                {staff && (
                    <div style={{ padding: '12px', background: 'rgba(255, 193, 7, 0.05)', borderRadius: '12px', border: '1px solid rgba(255, 193, 7, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', color: '#888' }}>Current Zone</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#FFC107', background: 'rgba(255, 193, 7, 0.1)', padding: '4px 10px', borderRadius: '30px' }}>{staff.zone}</span>
                    </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Reassign To</label>
                    <select value={targetZone} onChange={e => setTargetZone(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}>
                        {['VIP Zone', 'Gate A', 'Gate B', 'Parking B1', 'Parking B2', 'EV Bay', 'Main Hub'].map(z => (
                            <option key={z} value={z} style={{ background: '#1a1a1a' }}>{z} · {Math.floor(Math.random() * 5 + 1)} staff active</option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Reason</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {['Understaffed', 'VIP Request', 'Break Cover', 'Incident Response'].map(r => (
                            <button key={r} onClick={() => setReason(r)} style={{ 
                                padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer',
                                background: reason === r ? '#FFC107' : 'rgba(255,255,255,0.05)',
                                color: reason === r ? '#000' : '#888', border: 'none'
                            }}>{r}</button>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', display: 'flex', gap: '15px' }}>
                <button onClick={onClose} style={{ flex: 1, padding: '14px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleConfirm} style={{ flex: 1, padding: '14px', background: '#FFC107', border: 'none', borderRadius: '12px', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}>Confirm Reassign</button>
            </div>
        </ModalOverlay>
    );
};

export const BroadcastModal = ({ onClose, stats, actions }) => {
    const [audience, setAudience] = useState(['All Staff']);
    const [priority, setPriority] = useState('Info');
    const [message, setMessage] = useState('');

    const templates = ['VIP Arriving', 'Clear Zone', 'Shift Change', 'All Clear', 'Report to Post'];

    const toggleAudience = (aud) => {
        if (aud === 'All Staff') {
            setAudience(['All Staff']);
        } else {
            const filtered = audience.filter(a => a !== 'All Staff');
            if (filtered.includes(aud)) {
                setAudience(filtered.filter(a => a !== aud));
            } else {
                setAudience([...filtered, aud]);
            }
        }
    };

    const handleSend = () => {
        actions.addAlert(`Broadcast: ${message.slice(0, 30)}...`, priority === 'Critical' ? 'high' : 'low');
        window.alert(`📢 Broadcast Sent to ${audience.join(', ')} · ${priority}`);
        onClose();
    };

    return (
        <ModalOverlay onClose={onClose}>
            <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ padding: '8px', background: 'rgba(41, 121, 255, 0.1)', borderRadius: '10px' }}>
                        <Megaphone size={20} color="#2979FF" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Broadcast Message</h2>
                        <p style={{ fontSize: '0.75rem', color: '#666' }}>Announce to your team instantly</p>
                    </div>
                </div>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Audience</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {['All Staff', 'Valet Team', 'Security Team', 'Service Hub', 'Zone: VIP', 'Zone: Gate A'].map(aud => (
                            <button key={aud} onClick={() => toggleAudience(aud)} style={{ 
                                padding: '8px 14px', borderRadius: '30px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer',
                                background: audience.includes(aud) ? '#2979FF' : 'rgba(255,255,255,0.05)',
                                color: audience.includes(aud) ? '#000' : '#888', border: 'none', transition: 'all 0.2s'
                            }}>{aud}</button>
                        ))}
                    </div>
                    <p style={{ fontSize: '0.7rem', color: '#555' }}>Broadcasting to approx. 18 staff</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Priority Level</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {[
                            { label: 'Info', color: '#2979FF', icon: <Info size={14} /> },
                            { label: 'Urgent', color: '#FFC107', icon: <AlertCircle size={14} /> },
                            { label: 'Critical', color: '#FF3D00', icon: <Zap size={14} /> }
                        ].map(p => (
                            <button key={p.label} onClick={() => setPriority(p.label)} style={{ 
                                flex: 1, padding: '10px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer',
                                background: priority === p.label ? p.color : 'rgba(255,255,255,0.05)',
                                color: priority === p.label ? '#000' : '#888', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                            }}>{p.icon} {p.label}</button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>Message</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                        {templates.map(t => (
                            <button key={t} onClick={() => setMessage(t)} style={{ 
                                padding: '4px 10px', borderRadius: '6px', fontSize: '0.7rem', background: 'rgba(255,255,255,0.03)', 
                                border: '1px solid rgba(255,255,255,0.05)', color: '#888', cursor: 'pointer'
                            }}>{t}</button>
                        ))}
                    </div>
                    <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Type message..." rows="3" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px', color: '#fff', fontSize: '0.9rem', outline: 'none', resize: 'none' }}></textarea>
                </div>
            </div>

            <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', display: 'flex', gap: '15px' }}>
                <button onClick={onClose} style={{ flex: 1, padding: '14px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleSend} style={{ 
                    flex: 1, padding: '14px', borderRadius: '12px', color: '#000', fontWeight: 'bold', cursor: 'pointer',
                    background: priority === 'Critical' ? '#FF3D00' : priority === 'Urgent' ? '#FFC107' : '#2979FF'
                }}>📢 Broadcast Now</button>
            </div>
        </ModalOverlay>
    );
};
