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
    Layout,
    Globe,
    ShieldCheck,
    Cpu,
    Trash2
} from 'lucide-react';

const Settings = () => {
    const [activeSection, setActiveSection] = useState('general');
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const sections = [
        {
            group: 'Facility',
            groupIcon: <Building2 size={14} />,
            items: [
                { id: 'general', label: 'General', icon: <Globe size={18} />, description: 'Facility identity and primary location data' },
                { id: 'hours', label: 'Operating Hours', icon: <Clock size={18} />, description: 'Shift schedules and holiday management' },
                { id: 'zones', label: 'Floor & Zone Config', icon: <Layers size={18} />, description: 'Structural layout and slot capacity' },
                { id: 'rules', label: 'Parking Rules', icon: <FileText size={18} />, description: 'Duration policies and overstay thresholds' },
            ]
        },
        {
            group: 'Financial',
            groupIcon: <DollarSign size={14} />,
            items: [
                { id: 'pricing', label: 'Pricing Engine', icon: <DollarSign size={18} />, description: 'Dynamic tariffs and billing logic' },
                { id: 'payments', label: 'Payment Methods', icon: <CreditCard size={18} />, description: 'FASTag, UPI, and Wallet integration' },
                { id: 'tax', label: 'Tax & Invoicing', icon: <Receipt size={18} />, description: 'Fiscal compliance and GST templates' },
                { id: 'fines', label: 'Fine Management', icon: <ShieldAlert size={18} />, description: 'Penalty amounts and violation rules' },
            ]
        },
        {
            group: 'Notifications',
            groupIcon: <Bell size={14} />,
            items: [
                { id: 'admin-alerts', label: 'Admin Alerts', icon: <Bell size={18} />, description: 'Operational triggers and alert channels' },
                { id: 'user-notifs', label: 'User Notifications', icon: <UserCheck size={18} />, description: 'Customer engagement preferences' },
                { id: 'escalation', label: 'Escalation Rules', icon: <AlertTriangle size={18} />, description: 'Incident response hierarchies' },
            ]
        },
        {
            group: 'Services Config',
            groupIcon: <Cpu size={14} />,
            items: [
                { id: 'ev-config', label: 'EV Settings', icon: <Zap size={18} />, description: 'Charging infrastructure and power rates' },
                { id: 'valet-config', label: 'Valet Settings', icon: <Car size={18} />, description: 'Driver assignment and queue logic' },
                { id: 'wash-config', label: 'Wash & Detail', icon: <Waves size={18} />, description: 'Service bay utility and durations' },
            ]
        },
        {
            group: 'Security',
            groupIcon: <ShieldCheck size={14} />,
            items: [
                { id: 'access', label: 'Admin Access', icon: <Shield size={18} />, description: 'RBAC and administrative permissions' },
                { id: 'sessions', label: 'Session Management', icon: <Lock size={18} />, description: 'Authentication TTL and 2FA protocols' },
                { id: 'audit', label: 'Audit Log Retention', icon: <Activity size={18} />, description: 'Regulatory logging and storage' },
                { id: 'surveillance', label: 'CCTV & ANPR Config', icon: <Video size={18} />, description: 'Hardware integration and AI sensitivity' },
            ]
        },
        {
            group: 'System',
            groupIcon: <Wrench size={14} />,
            items: [
                { id: 'integrations', label: 'Integrations', icon: <Share2 size={18} />, description: 'External API and gateway connectivity' },
                { id: 'backup', label: 'Data & Backup', icon: <Database size={18} />, description: 'System recovery and export tools' },
                { id: 'maintenance', label: 'Maintenance Mode', icon: <Power size={18} />, description: 'Control public system availability' },
                { id: 'about', label: 'About / Version', icon: <Info size={18} />, description: 'Platform versioning and licensing' },
            ]
        }
    ];

    const filteredSections = useMemo(() => {
        if (!searchTerm) return sections;
        const lowerSearch = searchTerm.toLowerCase();
        return sections.map(group => ({
            ...group,
            items: group.items.filter(item => 
                item.label.toLowerCase().includes(lowerSearch) || 
                item.description.toLowerCase().includes(lowerSearch) ||
                group.group.toLowerCase().includes(lowerSearch)
            )
        })).filter(group => group.items.length > 0);
    }, [searchTerm]);

    const activeSectionData = useMemo(() => {
        for (const group of sections) {
            const item = group.items.find(i => i.id === activeSection);
            if (item) return item;
        }
        return sections[0].items[0];
    }, [activeSection]);

    // HANDLERS
    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Settings saved successfully!');
        }, 1000);
    };

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset this section to defaults?')) {
            alert('Section reset to default values.');
        }
    };

    const handleDiscard = () => {
        if (window.confirm('Discard all unsaved changes?')) {
            alert('Changes discarded.');
        }
    };

    // Reusable UI Components
    const FormGroup = ({ title, children }) => (
        <div style={{ marginBottom: '40px', padding: '0 0 10px 25px', borderLeft: '2px solid rgba(0, 230, 118, 0.3)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: '25px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {title}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {children}
            </div>
        </div>
    );

    const FormField = ({ label, children, description }) => (
        <div style={{ width: '100%', maxWidth: '700px' }}>
            <label style={{ display: 'block', color: '#888', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '0.5px' }}>{label}</label>
            <div>
                {children}
            </div>
            {description && <p style={{ color: '#444', fontSize: '0.75rem', marginTop: '6px' }}>{description}</p>}
        </div>
    );

    const Input = (props) => (
        <input 
            {...props}
            style={{ 
                width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid #222', borderRadius: '10px', color: '#fff', fontSize: '0.9rem', outline: 'none', transition: 'all 0.2s',
                ...props.style 
            }}
            onFocus={(e) => e.target.style.borderColor = '#00E676'}
            onBlur={(e) => e.target.style.borderColor = '#222'}
        />
    );

    const Toggle = ({ active, onClick }) => (
        <div 
            onClick={onClick}
            style={{ 
                width: '44px', height: '24px', background: active ? '#00E676' : '#222', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s'
            }}
        >
            <div style={{ 
                width: '18px', height: '18px', background: '#fff', borderRadius: '50%', position: 'absolute', top: '3px', left: active ? '23px' : '3px', transition: 'left 0.3s'
            }} />
        </div>
    );

    const Select = ({ options, defaultValue }) => (
        <select style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid #222', borderRadius: '10px', color: '#fff', outline: 'none', cursor: 'pointer' }}>
            {options.map(opt => <option key={opt} value={opt} selected={opt === defaultValue} style={{ background: '#111' }}>{opt}</option>)}
        </select>
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            
            <div style={{ display: 'flex', flex: 1, gap: '2px', background: 'rgba(255,255,255,0.01)', border: '1px solid #222', borderRadius: '20px', overflow: 'hidden' }}>
                
                {/* LEFT SIDEBAR: NAVIGATION */}
                <div style={{ width: '320px', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.2)', borderRight: '1px solid #222' }}>
                    <style>
                        {`
                            .settings-nav::-webkit-scrollbar { width: 3px; }
                            .settings-nav::-webkit-scrollbar-track { background: transparent; }
                            .settings-nav::-webkit-scrollbar-thumb { background: #222; borderRadius: 10px; }
                        `}
                    </style>
                    <div style={{ padding: '25px' }}>
                        <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <SettingsIcon size={20} color="#00E676" /> Admin Settings
                        </h1>
                        <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.4)', padding: '0 12px', borderRadius: '8px', border: '1px solid #333' }}>
                            <Search size={16} color="#555" />
                            <input 
                                type="text" 
                                placeholder="Find a setting..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ background: 'transparent', border: 'none', padding: '10px', color: '#fff', width: '100%', outline: 'none', fontSize: '0.85rem' }}
                            />
                        </div>
                    </div>

                    <div className="settings-nav" style={{ flex: 1, overflowY: 'auto', padding: '0 15px 25px' }}>
                        {filteredSections.map((group, gIdx) => (
                            <div key={gIdx} style={{ marginBottom: '25px' }}>
                                <div style={{ fontSize: '0.65rem', fontWeight: '800', color: '#444', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px', paddingLeft: '15px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    {group.groupIcon} {group.group}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    {group.items.map(item => (
                                        <button
                                            key={item.id}
                                            onClick={() => setActiveSection(item.id)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 15px', borderRadius: '8px', border: 'none', textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
                                                background: activeSection === item.id ? 'rgba(0,230,118,0.05)' : 'transparent',
                                                color: activeSection === item.id ? '#00E676' : '#777',
                                                borderLeft: activeSection === item.id ? '2px solid #00E676' : '2px solid transparent',
                                                borderTopLeftRadius: '0', borderBottomLeftRadius: '0'
                                            }}
                                        >
                                            <span style={{ color: activeSection === item.id ? '#00E676' : '#444' }}>{item.icon}</span>
                                            <span style={{ fontSize: '0.85rem', fontWeight: activeSection === item.id ? '700' : '500' }}>{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT PANEL: CONTENT */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '40px 50px 140px' }}>
                        <div style={{ marginBottom: '40px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                                <div style={{ color: '#00E676' }}>{activeSectionData?.icon}</div>
                                <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>{activeSectionData?.label}</h2>
                            </div>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>{activeSectionData?.description}</p>
                            <div style={{ height: '1px', background: 'linear-gradient(90deg, #333 0%, transparent 100%)', width: '100%', marginTop: '15px' }} />
                        </div>

                        {/* SECTION CONTENT */}
                        {activeSection === 'general' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Facility Identity">
                                    <FormField label="Facility Name">
                                        <Input defaultValue="CyberPark Global Center" />
                                    </FormField>
                                    <FormField label="Legal Entity Name">
                                        <Input defaultValue="CyberPark Real Estate Management Solutions Ltd." />
                                    </FormField>
                                    <FormField label="Public Contact Number" description="Displayed on receipts and public apps">
                                        <Input defaultValue="+91 80 4123 4567" />
                                    </FormField>
                                    <FormField label="Operational Email">
                                        <Input defaultValue="admin@cyberpark.in" />
                                    </FormField>
                                    <FormField label="Full Address">
                                        <Input defaultValue="Outer Ring Road, Marathahalli, Bangalore, Karnataka - 560037" />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Branding">
                                    <FormField label="Logo Upload">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <div style={{ width: '60px', height: '60px', background: '#111', borderRadius: '10px', border: '1px dashed #333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Building2 size={24} color="#222" />
                                            </div>
                                            <button style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid #333', color: '#fff', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.8rem' }}>Change Logo</button>
                                        </div>
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {activeSection === 'hours' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Operational Timings">
                                    <FormField label="Weekdays (Mon-Fri)">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <Input defaultValue="00:00" style={{ textAlign: 'center', maxWidth: '100px' }} />
                                            <span style={{ color: '#333' }}>to</span>
                                            <Input defaultValue="23:59" style={{ textAlign: 'center', maxWidth: '100px' }} />
                                        </div>
                                    </FormField>
                                    <FormField label="Saturday">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <Input defaultValue="00:00" style={{ textAlign: 'center', maxWidth: '100px' }} />
                                            <span style={{ color: '#333' }}>to</span>
                                            <Input defaultValue="23:59" style={{ textAlign: 'center', maxWidth: '100px' }} />
                                        </div>
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* Other sections as placeholders */}
                        {!['general', 'hours'].includes(activeSection) && (
                            <div style={{ padding: '60px 0', textAlign: 'center' }}>
                                <div style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.02)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid #222' }}>
                                    <Layout size={24} color="#333" />
                                </div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px' }}>{activeSectionData?.label} Configuration</h3>
                                <p style={{ color: '#555', fontSize: '0.85rem' }}>This module is currently being optimized. Settings remain active in the background.</p>
                            </div>
                        )}
                    </div>

                    {/* STICKY ACTION BAR */}
                    <div style={{ 
                        position: 'absolute', bottom: '25px', left: '50px', right: '50px', padding: '15px 30px', 
                        background: '#111', borderRadius: '15px', border: '1px solid #222', 
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                        zIndex: 1000, boxShadow: '0 15px 35px rgba(0,0,0,0.5)'
                    }}>
                        <button 
                            onClick={handleReset}
                            style={{ 
                                background: 'transparent', border: '1px solid rgba(244,67,54,0.3)', color: '#f44336', 
                                padding: '8px 16px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', 
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' 
                            }}
                        >
                            <RotateCcw size={14} /> Reset Default
                        </button>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button 
                                onClick={handleDiscard}
                                style={{ padding: '10px 20px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }}
                            >
                                Discard Changes
                            </button>
                            <button 
                                onClick={handleSave}
                                disabled={isSaving}
                                style={{ padding: '10px 30px', background: '#00E676', color: '#000', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 5px 15px rgba(0,230,118,0.2)', fontSize: '0.85rem', opacity: isSaving ? 0.7 : 1 }}
                            >
                                {isSaving ? <Activity size={18} className="animate-spin" /> : <Save size={18} />}
                                {isSaving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
