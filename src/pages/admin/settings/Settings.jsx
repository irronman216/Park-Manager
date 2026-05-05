import React, { useState, useMemo, useEffect } from 'react';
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
    Plus,
    Edit2,
    Trash2,
    Info as InfoIcon,
    Layout
} from 'lucide-react';

const Settings = () => {
    const [activeSection, setActiveSection] = useState('general');
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [expandedFloor, setExpandedFloor] = useState('floor-1');

    // INITIAL DEFAULTS (Base Data)
    const initialData = {
        general: {
            name: "CyberPark Global Center",
            legalName: "CyberPark Real Estate Management Solutions Ltd.",
            contact: "+91 80 4123 4567",
            email: "admin@cyberpark.in",
            address: "Outer Ring Road, Marathahalli, Bangalore, KA - 560037"
        },
        hours: {
            is247: true,
            weekdays: { open: "00:00", close: "23:59" },
            saturday: { open: "00:00", close: "23:59" },
            sunday: { open: "08:00", close: "22:00" },
            peakStart: "17:00",
            peakEnd: "21:00",
            holidays: "Follow Sunday Schedule"
        },
        pricing: {
            carRate: "40",
            bikeRate: "20",
            peakMultiplier: "1.5x",
            evSurcharge: "10"
        },
        rules: {
            maxDuration: "24",
            gracePeriod: "15",
            bookingWindow: "2",
            sameDayBooking: true,
            overstayFine: "100",
            detectionThreshold: "30",
            autoNotify: true,
            autoIssueFine: true,
            fineThreshold: "2",
            freeCancel: "1",
            cancelFee: "50",
            waiveParkPass: true,
            vehicleSwap: false,
            slotTransfer: false,
            maxVehicles: "3",
            blockBlacklist: true
        },
        security: {
            timeout: "30 Minutes",
            twoFactor: true,
            rotation: false,
            retention: "90 Days",
            anprSensitivity: "High (Recommended)",
            cctvRetention: "30"
        },
        capacity: {
            overbooking: true,
            buffer: "5%",
            reserved: "25"
        }
    };

    // LIVE STATE
    const [formData, setFormData] = useState(JSON.parse(JSON.stringify(initialData)));
    const [baseData, setBaseData] = useState(JSON.parse(JSON.stringify(initialData)));

    // Floor & Zone State (Special handling)
    const [floors, setFloors] = useState([
        { id: 'floor-1', name: 'Basement 1', level: 'B1', total: 150, active: 145, status: 'Active' },
        { id: 'floor-2', name: 'Basement 2', level: 'B2', total: 200, active: 190, status: 'Active' },
        { id: 'floor-3', name: 'Ground Floor', level: 'G', total: 100, active: 80, status: 'Active' },
    ]);

    const [zones, setZones] = useState({
        'floor-1': [
            { id: 'z1', name: 'Zone A', type: 'General', slots: 100, pricingOverride: false },
            { id: 'z2', name: 'Zone B', type: 'EV', slots: 50, pricingOverride: true },
        ],
        'floor-2': [
            { id: 'z3', name: 'Zone C', type: 'Premium', slots: 100, pricingOverride: true },
            { id: 'z4', name: 'Zone D', type: 'Disabled', slots: 50, pricingOverride: false },
            { id: 'z5', name: 'Zone E', type: 'VIP', slots: 50, pricingOverride: true },
        ],
        'floor-3': [
            { id: 'z6', name: 'Public G', type: 'General', slots: 100, pricingOverride: false },
        ]
    });

    const zoneColors = {
        'General': '#00E676',
        'EV': '#2979FF',
        'Premium': '#FFD600',
        'Disabled': '#9E9E9E',
        'VIP': '#F44336'
    };

    // SECTIONS SCHEMA
    const sections = [
        {
            group: 'Facility',
            groupIcon: <Building2 size={14} />,
            items: [
                { id: 'general', label: 'General', icon: <Globe size={18} />, description: 'Facility identity and primary location data' },
                { id: 'hours', label: 'Operating Hours', icon: <Clock size={18} />, description: 'Shift schedules and holiday management' },
                { id: 'zones', label: 'Floors & Zones', icon: <Layers size={18} />, description: 'Structural layout and slot capacity' },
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
            group: 'Security',
            groupIcon: <ShieldCheck size={14} />,
            items: [
                { id: 'access', label: 'Admin Access', icon: <Shield size={18} />, description: 'RBAC and administrative permissions' },
                { id: 'security', label: 'Security Auth', icon: <Lock size={18} />, description: 'Authentication TTL and 2FA protocols' },
                { id: 'audit', label: 'Audit Logs', icon: <Activity size={18} />, description: 'Regulatory logging and storage' },
                { id: 'surveillance', label: 'CCTV & ANPR', icon: <Video size={18} />, description: 'Hardware integration and AI sensitivity' },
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
    const handleInputChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const handleNestedChange = (section, sub, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [sub]: { ...prev[section][sub], [field]: value }
            }
        }));
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setBaseData(JSON.parse(JSON.stringify(formData)));
            setIsSaving(false);
            alert('Settings updated successfully!');
        }, 1200);
    };

    const handleDiscard = () => {
        if (window.confirm('Discard all unsaved changes?')) {
            setFormData(JSON.parse(JSON.stringify(baseData)));
            alert('Changes discarded.');
        }
    };

    const handleResetToFactory = () => {
        if (window.confirm('Reset this section to factory defaults?')) {
            setFormData(prev => ({
                ...prev,
                [activeSection]: JSON.parse(JSON.stringify(initialData[activeSection]))
            }));
            alert('Section reset to default.');
        }
    };

    const handleZoneToggle = (floorId, zoneId) => {
        setZones(prev => ({
            ...prev,
            [floorId]: prev[floorId].map(z => z.id === zoneId ? { ...z, pricingOverride: !z.pricingOverride } : z)
        }));
    };

    // UI COMPONENTS
    const FormGroup = ({ title, children, subtitle }) => (
        <div style={{ marginBottom: '45px', background: 'rgba(255,255,255,0.01)', padding: '30px', borderRadius: '15px', border: '1px solid #222', borderLeft: '4px solid #00E676' }}>
            <div style={{ marginBottom: '25px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: '6px' }}>{title}</h3>
                {subtitle && <p style={{ color: '#444', fontSize: '0.8rem' }}>{subtitle}</p>}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>{children}</div>
        </div>
    );

    const FormField = ({ label, children, description }) => (
        <div style={{ width: '100%' }}>
            <label style={{ display: 'block', color: '#aaa', marginBottom: '10px', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.5px' }}>{label}</label>
            <div style={{ maxWidth: '650px' }}>{children}</div>
            {description && <p style={{ color: '#555', fontSize: '0.75rem', marginTop: '8px', lineHeight: '1.4' }}>{description}</p>}
        </div>
    );

    const Input = ({ value, onChange, ...props }) => (
        <input 
            {...props}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ 
                width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.4)', border: '1px solid #222', borderRadius: '10px', color: '#fff', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                ...props.style 
            }}
            onFocus={(e) => {
                e.target.style.borderColor = '#00E676';
                e.target.style.boxShadow = '0 0 0 2px rgba(0,230,118,0.1)';
            }}
            onBlur={(e) => {
                e.target.style.borderColor = '#222';
                e.target.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.2)';
            }}
        />
    );

    const Toggle = ({ active, onClick }) => (
        <div 
            onClick={onClick}
            style={{ 
                width: '46px', height: '24px', background: active ? '#00E676' : '#222', borderRadius: '13px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                border: `1px solid ${active ? '#00E676' : '#333'}`
            }}
        >
            <div style={{ 
                width: '18px', height: '18px', background: active ? '#000' : '#666', borderRadius: '50%', position: 'absolute', top: '2px', left: active ? '25px' : '3px', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: active ? '0 2px 4px rgba(0,0,0,0.3)' : 'none'
            }} />
        </div>
    );

    const SelectInput = ({ options, value, onChange }) => (
        <div style={{ position: 'relative' }}>
            <select 
                value={value}
                onChange={(e) => onChange(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.4)', border: '1px solid #222', borderRadius: '10px', color: '#fff', outline: 'none', cursor: 'pointer', appearance: 'none', fontSize: '0.9rem' }}
            >
                {options.map(opt => <option key={opt} value={opt} style={{ background: '#111' }}>{opt}</option>)}
            </select>
            <ChevronRight size={14} color="#555" style={{ position: 'absolute', right: '15px', top: '16px', transform: 'rotate(90deg)' }} />
        </div>
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            
            <div style={{ display: 'flex', flex: 1, gap: '2px', background: 'rgba(255,255,255,0.01)', border: '1px solid #222', borderRadius: '24px', overflow: 'hidden' }}>
                
                {/* LEFT NAVIGATION */}
                <div style={{ width: '330px', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.3)', borderRight: '1px solid #222' }}>
                    <style>
                        {`
                            .settings-nav::-webkit-scrollbar { width: 3px; }
                            .settings-nav::-webkit-scrollbar-track { background: transparent; }
                            .settings-nav::-webkit-scrollbar-thumb { background: #222; borderRadius: 10px; }
                        `}
                    </style>
                    <div style={{ padding: '30px 25px 20px' }}>
                        <h1 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <SettingsIcon size={22} color="#00E676" /> Admin Settings
                        </h1>
                        <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.4)', padding: '0 15px', borderRadius: '12px', border: '1px solid #333' }}>
                            <Search size={16} color="#555" />
                            <input 
                                type="text" 
                                placeholder="Find a setting..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ background: 'transparent', border: 'none', padding: '12px', color: '#fff', width: '100%', outline: 'none', fontSize: '0.9rem' }}
                            />
                        </div>
                    </div>

                    <div className="settings-nav" style={{ flex: 1, overflowY: 'auto', padding: '0 15px 30px' }}>
                        {filteredSections.map((group, gIdx) => (
                            <div key={gIdx} style={{ marginBottom: '28px' }}>
                                <div style={{ fontSize: '0.65rem', fontWeight: '900', color: '#555', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: '12px', paddingLeft: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {group.groupIcon} {group.group}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                    {group.items.map(item => (
                                        <button
                                            key={item.id}
                                            onClick={() => setActiveSection(item.id)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 15px', borderRadius: '10px', border: 'none', textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
                                                background: activeSection === item.id ? 'rgba(0,230,118,0.06)' : 'transparent',
                                                color: activeSection === item.id ? '#00E676' : '#777',
                                                borderLeft: activeSection === item.id ? '2px solid #00E676' : '2px solid transparent',
                                                borderTopLeftRadius: '0', borderBottomLeftRadius: '0'
                                            }}
                                        >
                                            <span style={{ color: activeSection === item.id ? '#00E676' : '#444', display: 'flex' }}>{item.icon}</span>
                                            <span style={{ fontSize: '0.88rem', fontWeight: activeSection === item.id ? '700' : '500' }}>{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', background: '#080808' }}>
                    <div style={{ flex: 1, overflowY: 'auto', padding: '50px 60px 150px' }}>
                        <div style={{ marginBottom: '50px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                <div style={{ color: '#00E676' }}>{activeSectionData?.icon}</div>
                                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#fff' }}>{activeSectionData?.label}</h2>
                            </div>
                            <p style={{ color: '#555', fontSize: '0.95rem' }}>{activeSectionData?.description}</p>
                            <div style={{ height: '1px', background: 'linear-gradient(90deg, #222 0%, transparent 100%)', width: '100%', marginTop: '15px' }} />
                        </div>

                        {/* SECTION: GENERAL */}
                        {activeSection === 'general' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Facility Identity" subtitle="Update how your facility appears to customers and in reports.">
                                    <FormField label="Facility Name">
                                        <Input value={formData.general.name} onChange={(v) => handleInputChange('general', 'name', v)} />
                                    </FormField>
                                    <FormField label="Legal Entity Name">
                                        <Input value={formData.general.legalName} onChange={(v) => handleInputChange('general', 'legalName', v)} />
                                    </FormField>
                                    <FormField label="Public Contact" description="Displayed on e-receipts and SMS alerts">
                                        <Input value={formData.general.contact} onChange={(v) => handleInputChange('general', 'contact', v)} />
                                    </FormField>
                                    <FormField label="Support Email">
                                        <Input value={formData.general.email} onChange={(v) => handleInputChange('general', 'email', v)} />
                                    </FormField>
                                    <FormField label="Facility Address">
                                        <Input value={formData.general.address} onChange={(v) => handleInputChange('general', 'address', v)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Brand Assets">
                                    <FormField label="Primary Logo" description="Used for dashboard and receipt headers. PNG/SVG preferred.">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <div style={{ width: '70px', height: '70px', background: '#111', borderRadius: '12px', border: '1px dashed #333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Building2 size={24} color="#222" />
                                            </div>
                                            <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.04)', border: '1px solid #333', color: '#fff', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' }}>Upload Brand Logo</button>
                                        </div>
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: OPERATING HOURS */}
                        {activeSection === 'hours' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Global Availability">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '650px' }}>
                                        <div>
                                            <h4 style={{ color: '#fff', fontSize: '0.95rem' }}>Open 24/7</h4>
                                            <p style={{ color: '#444', fontSize: '0.8rem' }}>When enabled, day-specific timings are ignored.</p>
                                        </div>
                                        <Toggle active={formData.hours.is247} onClick={() => handleInputChange('hours', 'is247', !formData.hours.is247)} />
                                    </div>
                                </FormGroup>

                                {!formData.hours.is247 && (
                                    <FormGroup title="Daily Timings" subtitle="Set precise operational windows for each day of the week.">
                                        <FormField label="Weekdays (Mon-Fri)">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                <Input value={formData.hours.weekdays.open} onChange={(v) => handleNestedChange('hours', 'weekdays', 'open', v)} style={{ textAlign: 'center', maxWidth: '120px' }} />
                                                <span style={{ color: '#333', fontWeight: 'bold' }}>to</span>
                                                <Input value={formData.hours.weekdays.close} onChange={(v) => handleNestedChange('hours', 'weekdays', 'close', v)} style={{ textAlign: 'center', maxWidth: '120px' }} />
                                            </div>
                                        </FormField>
                                        <FormField label="Saturday">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                <Input value={formData.hours.saturday.open} onChange={(v) => handleNestedChange('hours', 'saturday', 'open', v)} style={{ textAlign: 'center', maxWidth: '120px' }} />
                                                <span style={{ color: '#333', fontWeight: 'bold' }}>to</span>
                                                <Input value={formData.hours.saturday.close} onChange={(v) => handleNestedChange('hours', 'saturday', 'close', v)} style={{ textAlign: 'center', maxWidth: '120px' }} />
                                            </div>
                                        </FormField>
                                        <FormField label="Sunday">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                <Input value={formData.hours.sunday.open} onChange={(v) => handleNestedChange('hours', 'sunday', 'open', v)} style={{ textAlign: 'center', maxWidth: '120px' }} />
                                                <span style={{ color: '#333', fontWeight: 'bold' }}>to</span>
                                                <Input value={formData.hours.sunday.close} onChange={(v) => handleNestedChange('hours', 'sunday', 'close', v)} style={{ textAlign: 'center', maxWidth: '120px' }} />
                                            </div>
                                        </FormField>
                                    </FormGroup>
                                )}

                                <FormGroup title="Exceptions & Peak Timing">
                                    <FormField label="Peak Hour Window">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <Input value={formData.hours.peakStart} onChange={(v) => handleInputChange('hours', 'peakStart', v)} style={{ maxWidth: '120px' }} />
                                            <span style={{ color: '#333' }}>to</span>
                                            <Input value={formData.hours.peakEnd} onChange={(v) => handleInputChange('hours', 'peakEnd', v)} style={{ maxWidth: '120px' }} />
                                        </div>
                                    </FormField>
                                    <FormField label="Public Holidays">
                                        <SelectInput options={['Follow Sunday Schedule', 'Closed', 'Always Open']} value={formData.hours.holidays} onChange={(v) => handleInputChange('hours', 'holidays', v)} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: ZONES & FLOORS */}
                        {activeSection === 'zones' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Floor List" subtitle="Manage physical levels within the facility.">
                                    <div style={{ width: '100%', overflow: 'hidden', borderRadius: '15px', border: '1px solid #222', background: 'rgba(0,0,0,0.2)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 25px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid #222' }}>
                                            <span style={{ color: '#666', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px' }}>FLOOR OVERVIEW</span>
                                            <button style={{ background: '#00E676', border: 'none', color: '#000', padding: '6px 15px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                                <Plus size={14} /> Add Floor
                                            </button>
                                        </div>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead>
                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                    {['Floor Name', 'Level', 'Slots', 'Status', 'Actions'].map(h => (
                                                        <th key={h} style={{ padding: '15px 25px', fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {floors.map(f => (
                                                    <React.Fragment key={f.id}>
                                                        <tr 
                                                            onClick={() => setExpandedFloor(expandedFloor === f.id ? null : f.id)}
                                                            style={{ borderBottom: '1px solid #111', background: expandedFloor === f.id ? 'rgba(0,230,118,0.02)' : 'transparent', cursor: 'pointer', transition: 'background 0.2s' }}
                                                        >
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#fff', fontWeight: '600' }}>{f.name}</td>
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#777' }}>{f.level}</td>
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#777' }}>{f.active} / {f.total}</td>
                                                            <td style={{ padding: '15px 25px' }}>
                                                                <span style={{ padding: '4px 10px', background: 'rgba(0,230,118,0.08)', color: '#00E676', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold' }}>{f.status}</span>
                                                            </td>
                                                            <td style={{ padding: '15px 25px' }}>
                                                                <div style={{ display: 'flex', gap: '15px' }}>
                                                                    <button style={{ background: 'transparent', border: 'none', color: '#444', cursor: 'pointer' }}><Edit2 size={16} /></button>
                                                                    <button style={{ background: 'transparent', border: 'none', color: '#f44336', cursor: 'pointer', opacity: 0.5 }}><Power size={16} /></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        {expandedFloor === f.id && (
                                                            <tr>
                                                                <td colSpan="5" style={{ padding: '0', background: 'rgba(0,0,0,0.3)' }}>
                                                                    <div style={{ padding: '25px 50px', borderBottom: '1px solid #222' }}>
                                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                                                            <h4 style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#00E676', textTransform: 'uppercase' }}>Zone Config: {f.name}</h4>
                                                                            <button style={{ background: 'transparent', border: '1px solid #333', color: '#555', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                                <Plus size={14} /> Add Zone
                                                                            </button>
                                                                        </div>
                                                                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                                                            <thead>
                                                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                                                    {['Zone Name', 'Type', 'Slots', 'Pricing Override', ''].map(h => (
                                                                                        <th key={h} style={{ padding: '10px', fontSize: '0.7rem', color: '#333', fontWeight: 'bold' }}>{h}</th>
                                                                                    ))}
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {zones[f.id]?.map(z => (
                                                                                    <tr key={z.id}>
                                                                                        <td style={{ padding: '12px 10px', fontSize: '0.85rem', color: '#ccc' }}>{z.name}</td>
                                                                                        <td style={{ padding: '12px 10px' }}>
                                                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#666' }}>
                                                                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: zoneColors[z.type] }} />
                                                                                                {z.type}
                                                                                            </div>
                                                                                        </td>
                                                                                        <td style={{ padding: '12px 10px', fontSize: '0.85rem', color: '#888' }}>{z.slots}</td>
                                                                                        <td style={{ padding: '12px 10px' }}>
                                                                                            <Toggle active={z.pricingOverride} onClick={() => handleZoneToggle(f.id, z.id)} />
                                                                                        </td>
                                                                                        <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                                                                                            <button style={{ background: 'transparent', border: 'none', color: '#333', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </React.Fragment>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 3: Slot Capacity Overrides">
                                    <div style={{ padding: '20px 25px', background: 'rgba(0,230,118,0.03)', borderRadius: '12px', border: '1px solid rgba(0,230,118,0.1)', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <InfoIcon size={18} color="#00E676" />
                                        <span style={{ color: '#fff', fontSize: '0.9rem' }}>Capacity Summary: <strong style={{ color: '#00E676' }}>450 slots</strong> operational</span>
                                    </div>
                                    <FormField label="Allow Overbooking Buffer" description="Allow booking beyond 100% capacity during peak events">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <Toggle active={formData.capacity.overbooking} onClick={() => handleInputChange('capacity', 'overbooking', !formData.capacity.overbooking)} />
                                            {formData.capacity.overbooking && <Input value={formData.capacity.buffer} onChange={(v) => handleInputChange('capacity', 'buffer', v)} style={{ maxWidth: '80px', textAlign: 'center' }} />}
                                        </div>
                                    </FormField>
                                    <FormField label="Reserved Slots for Walk-in" description="Prevent online bookings for these slots to handle drive-ins">
                                        <Input value={formData.capacity.reserved} onChange={(v) => handleInputChange('capacity', 'reserved', v)} style={{ maxWidth: '100px' }} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: PARKING RULES */}
                        {activeSection === 'rules' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Time Rules">
                                    <FormField label="Maximum Parking Duration (Hours)">
                                        <Input value={formData.rules.maxDuration} onChange={(v) => handleInputChange('rules', 'maxDuration', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Grace Period After Booking (Mins)" description="Time allowed at gate before booking expires">
                                        <Input value={formData.rules.gracePeriod} onChange={(v) => handleInputChange('rules', 'gracePeriod', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Advance Booking Window (Days)">
                                        <Input value={formData.rules.bookingWindow} onChange={(v) => handleInputChange('rules', 'bookingWindow', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Same-day Walk-in Booking">
                                        <Toggle active={formData.rules.sameDayBooking} onClick={() => handleInputChange('rules', 'sameDayBooking', !formData.rules.sameDayBooking)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 2: Overstay Rules">
                                    <FormField label="Overstay Fine Amount (₹/hr)">
                                        <Input value={formData.rules.overstayFine} onChange={(v) => handleInputChange('rules', 'overstayFine', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Overstay Detection Threshold (Mins)">
                                        <Input value={formData.rules.detectionThreshold} onChange={(v) => handleInputChange('rules', 'detectionThreshold', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Auto-notify User on Overstay">
                                        <Toggle active={formData.rules.autoNotify} onClick={() => handleInputChange('rules', 'autoNotify', !formData.rules.autoNotify)} />
                                    </FormField>
                                    <FormField label="Auto-issue Fine Threshold (Hours)">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <Toggle active={formData.rules.autoIssueFine} onClick={() => handleInputChange('rules', 'autoIssueFine', !formData.rules.autoIssueFine)} />
                                            {formData.rules.autoIssueFine && <Input value={formData.rules.fineThreshold} onChange={(v) => handleInputChange('rules', 'fineThreshold', v)} style={{ maxWidth: '80px', textAlign: 'center' }} />}
                                        </div>
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 3: Cancellation Policy">
                                    <FormField label="Free Cancellation Window (Hours)">
                                        <Input value={formData.rules.freeCancel} onChange={(v) => handleInputChange('rules', 'freeCancel', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Late Cancellation Fee (₹)">
                                        <Input value={formData.rules.cancelFee} onChange={(v) => handleInputChange('rules', 'cancelFee', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Waive for Gold/Onyx Holders">
                                        <Toggle active={formData.rules.waiveParkPass} onClick={() => handleInputChange('rules', 'waiveParkPass', !formData.rules.waiveParkPass)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 4: Special Rules">
                                    <FormField label="Allow Vehicle Swap during Session">
                                        <Toggle active={formData.rules.vehicleSwap} onClick={() => handleInputChange('rules', 'vehicleSwap', !formData.rules.vehicleSwap)} />
                                    </FormField>
                                    <FormField label="Allow Slot Transfer Between Users">
                                        <Toggle active={formData.rules.slotTransfer} onClick={() => handleInputChange('rules', 'slotTransfer', !formData.rules.slotTransfer)} />
                                    </FormField>
                                    <FormField label="Max Vehicles per Account">
                                        <Input value={formData.rules.maxVehicles} onChange={(v) => handleInputChange('rules', 'maxVehicles', v)} style={{ maxWidth: '100px' }} />
                                    </FormField>
                                    <FormField label="Block Blacklisted Plates at Gate">
                                        <Toggle active={formData.rules.blockBlacklist} onClick={() => handleInputChange('rules', 'blockBlacklist', !formData.rules.blockBlacklist)} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: PRICING */}
                        {activeSection === 'pricing' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Rate Logic">
                                    <FormField label="Base Rate (Car/hr)">
                                        <Input value={formData.pricing.carRate} onChange={(v) => handleInputChange('pricing', 'carRate', v)} style={{ maxWidth: '200px' }} />
                                    </FormField>
                                    <FormField label="Peak Multiplier">
                                        <Input value={formData.pricing.peakMultiplier} onChange={(v) => handleInputChange('pricing', 'peakMultiplier', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: SECURITY */}
                        {(activeSection === 'security' || activeSection === 'sessions' || activeSection === 'access') && (
                            <div className="animate-fade-in">
                                <FormGroup title="Administrative Security">
                                    <FormField label="Auto-Logout Policy">
                                        <SelectInput options={['15 Minutes', '30 Minutes', '1 Hour', '24 Hours']} value={formData.security.timeout} onChange={(v) => handleInputChange('security', 'timeout', v)} />
                                    </FormField>
                                    <FormField label="Two-Factor Authentication">
                                        <Toggle active={formData.security.twoFactor} onClick={() => handleInputChange('security', 'twoFactor', !formData.security.twoFactor)} />
                                    </FormField>
                                    <FormField label="Enforce ANPR Sensitivity">
                                        <SelectInput options={['Low', 'Medium', 'High (Recommended)', 'Ultra']} value={formData.security.anprSensitivity} onChange={(v) => handleInputChange('security', 'anprSensitivity', v)} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* Fallback for Dev */}
                        {!['general', 'hours', 'zones', 'rules', 'pricing', 'security', 'sessions', 'access'].includes(activeSection) && (
                            <div style={{ padding: '80px 20px', textAlign: 'center' }}>
                                <div style={{ width: '70px', height: '70px', background: 'rgba(255,255,255,0.02)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', border: '1px solid #222' }}>
                                    <Wrench size={28} color="#222" />
                                </div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>{activeSectionData?.label} Configuration</h3>
                                <p style={{ color: '#555', maxWidth: '400px', margin: '0 auto', fontSize: '0.9rem' }}>Module optimization in progress. All core protocols remain active.</p>
                            </div>
                        )}
                    </div>

                    {/* STICKY ACTION BAR */}
                    <div style={{ 
                        position: 'absolute', bottom: '0', left: '0', right: '0', padding: '25px 60px', background: '#0a0a0a', 
                        borderTop: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1000,
                        boxShadow: '0 -10px 40px rgba(0,0,0,0.8)'
                    }}>
                        <button 
                            onClick={handleResetToFactory}
                            style={{ 
                                background: 'transparent', border: '1px solid rgba(244,67,54,0.4)', color: '#f44336', 
                                padding: '10px 20px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 'bold', 
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap'
                            }}
                        >
                            <RotateCcw size={15} /> Reset Default
                        </button>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <button 
                                onClick={handleDiscard}
                                style={{ padding: '12px 28px', background: 'transparent', border: '1px solid #333', color: '#fff', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}
                            >
                                Discard Changes
                            </button>
                            <button 
                                onClick={handleSave}
                                disabled={isSaving}
                                style={{ padding: '12px 45px', background: '#00E676', color: '#000', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 8px 25px rgba(0,230,118,0.2)', fontSize: '0.9rem', opacity: isSaving ? 0.7 : 1 }}
                            >
                                {isSaving ? <Activity size={20} className="animate-spin" /> : <Save size={20} />}
                                {isSaving ? 'Updating...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
