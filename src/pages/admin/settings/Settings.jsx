import React, { useState, useMemo } from 'react';
import {
    Settings as SettingsIcon,
    Building2,
    Clock,
    Layers,
    FileText,
    DollarSign,
    CreditCard,
    Receipt,
    ShieldAlert,
    Bell,
    UserCheck,
    AlertTriangle,
    Zap,
    Car,
    Waves,
    Shield,
    Lock,
    Key,
    Activity,
    Video,
    Wrench,
    Share2,
    Database,
    Power,
    Info,
    Search,
    ChevronRight,
    Save,
    RotateCcw,
    Globe,
    ShieldCheck,
    Cpu,
    Wifi
} from 'lucide-react';

const Settings = () => {
    const [activeSection, setActiveSection] = useState('general');
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const [toggles, setToggles] = useState({
        is247: true,
        twoFactor: true,
        fastagEnabled: true,
        upiEnabled: true,
    });

    const handleToggle = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));

    const sections = [
        {
            group: 'Facility',
            icon: <Building2 size={14} />,
            items: [
                { id: 'general', label: 'General', icon: <Globe size={18} />, desc: 'Identity & Location' },
                { id: 'hours', label: 'Operating Hours', icon: <Clock size={18} />, desc: 'Schedules & Holidays' },
                { id: 'zones', label: 'Floors & Zones', icon: <Layers size={18} />, desc: 'Layout & Capacity' },
                { id: 'rules', label: 'Parking Rules', icon: <FileText size={18} />, desc: 'Policies & Limits' },
            ]
        },
        {
            group: 'Financial',
            icon: <DollarSign size={14} />,
            items: [
                { id: 'pricing', label: 'Pricing Engine', icon: <DollarSign size={18} />, desc: 'Rates & Peak Logic' },
                { id: 'payments', label: 'Payments', icon: <CreditCard size={18} />, desc: 'Gateways & Methods' },
                { id: 'tax', label: 'Tax & Invoices', icon: <Receipt size={18} />, desc: 'Compliance & GST' },
                { id: 'fines', label: 'Fines', icon: <ShieldAlert size={18} />, desc: 'Violation Penalties' },
            ]
        },
        {
            group: 'Security',
            icon: <ShieldCheck size={14} />,
            items: [
                { id: 'access', label: 'Access Control', icon: <Shield size={18} />, desc: 'Roles & Permissions' },
                { id: 'security', label: 'Security Auth', icon: <Lock size={18} />, desc: '2FA & Session TTL' },
                { id: 'surveillance', label: 'CCTV & ANPR', icon: <Video size={18} />, desc: 'Hardware Config' },
            ]
        }
    ];

    const filteredSections = useMemo(() => {
        if (!searchTerm) return sections;
        const s = searchTerm.toLowerCase();
        return sections.map(g => ({
            ...g,
            items: g.items.filter(i => i.label.toLowerCase().includes(s) || i.desc.toLowerCase().includes(s))
        })).filter(g => g.items.length > 0);
    }, [searchTerm]);

    const activeItem = useMemo(() => {
        for (const g of sections) {
            const i = g.items.find(x => x.id === activeSection);
            if (i) return i;
        }
        return sections[0].items[0];
    }, [activeSection]);

    const handleAction = (msg) => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert(msg);
        }, 800);
    };

    // UI HELPER COMPONENTS
    const Group = ({ title, children }) => (
        <div style={{ marginBottom: '40px', borderLeft: '3px solid #00E676', paddingLeft: '25px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: '800', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '25px' }}>{title}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>{children}</div>
        </div>
    );

    const Field = ({ label, children, desc, full }) => (
        <div style={{ gridColumn: full ? '1 / -1' : 'span 1' }}>
            <label style={{ display: 'block', color: '#888', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 'bold' }}>{label}</label>
            <div style={{ width: '100%' }}>{children}</div>
            {desc && <p style={{ color: '#444', fontSize: '0.7rem', marginTop: '6px' }}>{desc}</p>}
        </div>
    );

    const InputBox = (props) => (
        <input {...props} style={{ width: '100%', padding: '12px 15px', background: 'rgba(255,255,255,0.02)', border: '1px solid #222', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s', ...props.style }} onFocus={e => e.target.style.borderColor = '#00E676'} onBlur={e => e.target.style.borderColor = '#222'} />
    );

    const ToggleBtn = ({ on, set }) => (
        <div onClick={set} style={{ width: '40px', height: '22px', background: on ? '#00E676' : '#222', borderRadius: '11px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
            <div style={{ width: '16px', height: '16px', background: on ? '#000' : '#666', borderRadius: '50%', position: 'absolute', top: '3px', left: on ? '21px' : '3px', transition: '0.3s' }} />
        </div>
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', gap: '20px' }}>
            
            {/* SIDEBAR */}
            <div className="glass-card" style={{ width: '300px', display: 'flex', flexDirection: 'column', padding: '20px' }}>
                <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <SettingsIcon size={20} color="#00E676" /> Settings
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '0 12px', borderRadius: '8px', border: '1px solid #333', marginBottom: '20px' }}>
                    <Search size={14} color="#444" />
                    <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ background: 'transparent', border: 'none', padding: '10px', color: '#fff', width: '100%', outline: 'none', fontSize: '0.85rem' }} />
                </div>
                <div style={{ flex: 1, overflowY: 'auto', paddingRight: '5px' }}>
                    {filteredSections.map((g, idx) => (
                        <div key={idx} style={{ marginBottom: '25px' }}>
                            <div style={{ fontSize: '0.65rem', color: '#444', fontWeight: '900', textTransform: 'uppercase', marginBottom: '10px', paddingLeft: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                {g.icon} {g.group}
                            </div>
                            {g.items.map(i => (
                                <button key={i.id} onClick={() => setActiveSection(i.id)} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '8px', border: 'none', textAlign: 'left', cursor: 'pointer', background: activeSection === i.id ? 'rgba(0,230,118,0.05)' : 'transparent', color: activeSection === i.id ? '#00E676' : '#666', borderLeft: activeSection === i.id ? '2px solid #00E676' : '2px solid transparent', borderTopLeftRadius: '0', borderBottomLeftRadius: '0' }}>
                                    <span style={{ color: activeSection === i.id ? '#00E676' : '#333' }}>{i.icon}</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: activeSection === i.id ? '700' : '500' }}>{i.label}</span>
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
                <div style={{ flex: 1, overflowY: 'auto', padding: '40px 50px' }}>
                    <div style={{ marginBottom: '40px', borderBottom: '1px solid #222', paddingBottom: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                            <div style={{ color: '#00E676' }}>{activeItem.icon}</div>
                            <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>{activeItem.label}</h2>
                        </div>
                        <p style={{ color: '#555', fontSize: '0.9rem' }}>{activeItem.desc}</p>
                    </div>

                    {activeSection === 'general' && (
                        <div className="animate-fade-in">
                            <Group title="Facility Identity">
                                <Field label="Facility Name"><InputBox defaultValue="CyberPark Global Center" /></Field>
                                <Field label="Legal Entity Name" full><InputBox defaultValue="CyberPark Real Estate Management Solutions Ltd." /></Field>
                                <Field label="Public Contact" desc="Shown on receipts"><InputBox defaultValue="+91 80 4123 4567" /></Field>
                                <Field label="Support Email"><InputBox defaultValue="admin@cyberpark.in" /></Field>
                                <Field label="Address" full><InputBox defaultValue="Outer Ring Road, Marathahalli, Bangalore, KA - 560037" /></Field>
                            </Group>
                            <Group title="Branding Assets">
                                <Field label="Logo">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <div style={{ width: '60px', height: '60px', background: '#111', borderRadius: '10px', border: '1px dashed #333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Building2 size={24} color="#222" /></div>
                                        <button style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem' }}>Replace Logo</button>
                                    </div>
                                </Field>
                            </Group>
                        </div>
                    )}

                    {activeSection === 'hours' && (
                        <div className="animate-fade-in">
                            <Group title="Operational Schedule">
                                <Field label="Open 24/7" desc="Ignore day-specific timings">
                                    <ToggleBtn on={toggles.is247} set={() => handleToggle('is247')} />
                                </Field>
                                {!toggles.is247 && <>
                                    <Field label="Weekdays"><div style={{ display: 'flex', gap: '10px' }}><InputBox defaultValue="00:00" /><InputBox defaultValue="23:59" /></div></Field>
                                    <Field label="Saturday"><div style={{ display: 'flex', gap: '10px' }}><InputBox defaultValue="00:00" /><InputBox defaultValue="23:59" /></div></Field>
                                    <Field label="Sunday"><div style={{ display: 'flex', gap: '10px' }}><InputBox defaultValue="08:00" /><InputBox defaultValue="22:00" /></div></Field>
                                </>}
                            </Group>
                        </div>
                    )}

                    {activeSection === 'pricing' && (
                        <div className="animate-fade-in">
                            <Group title="Rate Configuration">
                                <Field label="Car Rate (per hr)"><InputBox defaultValue="40" /></Field>
                                <Field label="Bike Rate (per hr)"><InputBox defaultValue="20" /></Field>
                                <Field label="Peak Multiplier"><InputBox defaultValue="1.5x" /></Field>
                            </Group>
                        </div>
                    )}

                    {['security', 'access', 'sessions'].includes(activeSection) && (
                        <div className="animate-fade-in">
                            <Group title="Security Protocols">
                                <Field label="Two-Factor Auth"><ToggleBtn on={toggles.twoFactor} set={() => handleToggle('twoFactor')} /></Field>
                                <Field label="Session Timeout"><InputBox defaultValue="30 mins" /></Field>
                            </Group>
                        </div>
                    )}

                    {!['general', 'hours', 'pricing', 'security', 'access', 'sessions'].includes(activeSection) && (
                        <div style={{ padding: '60px', textAlign: 'center', opacity: 0.3 }}>
                            <Wrench size={40} style={{ margin: '0 auto 20px' }} />
                            <p>Section Under Maintenance</p>
                        </div>
                    )}
                </div>

                {/* FOOTER ACTION BAR */}
                <div style={{ padding: '20px 40px', background: '#0a0a0a', borderTop: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button onClick={() => handleAction('Resetting section...')} style={{ background: 'transparent', border: '1px solid rgba(244,67,54,0.3)', color: '#f44336', padding: '8px 15px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <RotateCcw size={14} /> Reset Default
                    </button>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button onClick={() => handleAction('Discarding changes...')} style={{ background: 'transparent', border: '1px solid #333', color: '#fff', padding: '10px 20px', borderRadius: '8px', fontSize: '0.85rem', cursor: 'pointer' }}>Discard Changes</button>
                        <button onClick={() => handleAction('Settings saved!')} disabled={isSaving} style={{ background: '#00E676', color: '#000', border: 'none', padding: '10px 30px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 15px rgba(0,230,118,0.2)', opacity: isSaving ? 0.7 : 1 }}>
                            {isSaving ? <Activity size={18} className="animate-spin" /> : <Save size={18} />} Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
