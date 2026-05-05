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
    Layout,
    Eye,
    EyeOff,
    CheckCircle2,
    XCircle,
    Wifi,
    Wallet
} from 'lucide-react';

const Settings = () => {
    const [activeSection, setActiveSection] = useState('general');
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [expandedFloor, setExpandedFloor] = useState('floor-1');
    const [showApiKey, setShowApiKey] = useState(false);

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
            peakRange: "09:00 - 11:00, 17:00 - 20:00",
            dynamicPricing: true,
            minCharge: "Minimum 1 Hour",
            evKwh: "15",
            evIdle: "5",
            evSeparate: true,
            valetFee: "100",
            washBasic: "250",
            washHybrid: "500",
            washDeep: "1200",
            allowServiceOverride: true,
            goldDiscount: "10",
            onyxDiscount: "25",
            firstTimeDiscount: true,
            firstTimePercent: "15",
            promoCodes: true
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
        payments: {
            fastag: true,
            fastagKey: "pk_live_51MhX8SJ...",
            wallet: true,
            minTopup: "500",
            upi: true,
            merchantId: "cyberpark@ybl",
            cash: true,
            card: true,
            minWalletAlert: "100",
            maxWalletLimit: "10000",
            allowRefunds: true,
            refundTime: "24 Hours",
            apiEndpoint: "https://api.netc.org.in/v2/deduct",
            autoDeductExit: true,
            allowFastagBooking: true,
            retryAttempts: "3",
            fallbackMethod: "UPI / QR",
            allowFailExit: false,
            notifyFail: true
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

    // Floor & Zone State
    const [floors, setFloors] = useState([
        { id: 'floor-1', name: 'Basement 1', level: 'B1', total: 150, active: 145, status: 'Active' },
        { id: 'floor-2', name: 'Basement 2', level: 'B2', total: 200, active: 190, status: 'Active' },
        { id: 'floor-3', name: 'Ground Floor', level: 'G', total: 100, active: 80, status: 'Active' },
    ]);

    const [zones, setZones] = useState({
        'floor-1': [
            { id: 'z1', name: 'Zone A', type: 'General', rate: '40', override: false },
            { id: 'z2', name: 'Zone B', type: 'EV', rate: '50', override: true },
        ],
        'floor-2': [
            { id: 'z3', name: 'Zone C', type: 'Premium', rate: '80', override: true },
            { id: 'z4', name: 'Zone D', type: 'Disabled', rate: '40', override: false },
            { id: 'z5', name: 'Zone E', type: 'VIP', rate: '150', override: true },
        ],
        'floor-3': [
            { id: 'z6', name: 'Public G', type: 'General', rate: '40', override: false },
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
            const defaultSection = initialData[activeSection] || {};
            setFormData(prev => ({
                ...prev,
                [activeSection]: JSON.parse(JSON.stringify(defaultSection))
            }));
            alert('Section reset to default.');
        }
    };

    const handleZoneToggle = (floorId, zoneId) => {
        setZones(prev => {
            const newZones = { ...prev };
            if (floorId) {
                newZones[floorId] = prev[floorId].map(z => z.id === zoneId ? { ...z, override: !z.override } : z);
            } else {
                // Search all floors if floorId not provided
                Object.keys(newZones).forEach(f => {
                    newZones[f] = newZones[f].map(z => z.id === zoneId ? { ...z, override: !z.override } : z);
                });
            }
            return newZones;
        });
    };

    const handleZoneRateChange = (floorId, zoneId, value) => {
        setZones(prev => {
            const newZones = { ...prev };
            if (floorId) {
                newZones[floorId] = prev[floorId].map(z => z.id === zoneId ? { ...z, rate: value } : z);
            } else {
                Object.keys(newZones).forEach(f => {
                    newZones[f] = newZones[f].map(z => z.id === zoneId ? { ...z, rate: value } : z);
                });
            }
            return newZones;
        });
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
            value={value || ''}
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
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.4)', border: '1px solid #222', borderRadius: '10px', color: '#fff', outline: 'none', cursor: 'pointer', appearance: 'none', fontSize: '0.9rem' }}
            >
                {options.map(opt => <option key={opt} value={opt} style={{ background: '#111' }}>{opt}</option>)}
            </select>
            <ChevronRight size={14} color="#555" style={{ position: 'absolute', right: '15px', top: '16px', transform: 'rotate(90deg)', pointerEvents: 'none' }} />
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

                        {/* SECTION: PRICING ENGINE */}
                        {activeSection === 'pricing' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Rate Logic" subtitle="Core hourly billing parameters.">
                                    <FormField label="Base Rate (Car/hr)">
                                        <div style={{ position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: '15px', top: '14px', color: '#444', fontSize: '0.9rem' }}>₹</span>
                                            <Input value={formData.pricing.carRate} onChange={(v) => handleInputChange('pricing', 'carRate', v)} style={{ paddingLeft: '30px', maxWidth: '250px' }} />
                                        </div>
                                    </FormField>
                                    <FormField label="Base Rate (Bike/hr)">
                                        <div style={{ position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: '15px', top: '14px', color: '#444', fontSize: '0.9rem' }}>₹</span>
                                            <Input value={formData.pricing.bikeRate} onChange={(v) => handleInputChange('pricing', 'bikeRate', v)} style={{ paddingLeft: '30px', maxWidth: '250px' }} />
                                        </div>
                                    </FormField>
                                    <FormField label="Peak Hour Time Range Picker" description="Define custom windows for multiplier applications">
                                        <Input value={formData.pricing.peakRange} onChange={(v) => handleInputChange('pricing', 'peakRange', v)} />
                                    </FormField>
                                    <FormField label="Peak Multiplier">
                                        <Input value={formData.pricing.peakMultiplier} onChange={(v) => handleInputChange('pricing', 'peakMultiplier', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Enable Dynamic/Surge Pricing" description="System automatically adjusts rates based on occupancy">
                                        <Toggle active={formData.pricing.dynamicPricing} onClick={() => handleInputChange('pricing', 'dynamicPricing', !formData.pricing.dynamicPricing)} />
                                    </FormField>
                                    <FormField label="Minimum Charge Policy" description="e.g. Charge minimum 1 hour even if parked less">
                                        <SelectInput options={['No Minimum', 'Minimum 1 Hour', 'Minimum 2 Hours']} value={formData.pricing.minCharge} onChange={(v) => handleInputChange('pricing', 'minCharge', v)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 2: Zone-Based Pricing" subtitle="Custom overrides for specific physical areas.">
                                    <div style={{ width: '100%', borderRadius: '12px', border: '1px solid #222', overflow: 'hidden' }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                    {['Zone Name', 'Rate Override', 'Premium Surcharge', 'Logic'].map(h => (
                                                        <th key={h} style={{ padding: '12px 20px', fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {Object.keys(zones).flatMap(fId => zones[fId].map(z => ({...z, floorId: fId}))).map(z => (
                                                    <tr key={z.id} style={{ borderBottom: '1px solid #111' }}>
                                                        <td style={{ padding: '12px 20px', fontSize: '0.85rem', color: '#fff' }}>{z.name} <span style={{ fontSize: '0.7rem', color: '#333' }}>({z.type})</span></td>
                                                        <td style={{ padding: '12px 20px' }}>
                                                            <div style={{ position: 'relative' }}>
                                                                <span style={{ position: 'absolute', left: '10px', top: '10px', color: '#333', fontSize: '0.8rem' }}>₹</span>
                                                                <Input 
                                                                    value={z.rate} 
                                                                    onChange={(v) => handleZoneRateChange(z.floorId, z.id, v)} 
                                                                    disabled={!z.override}
                                                                    style={{ padding: '8px 10px 8px 25px', fontSize: '0.8rem', maxWidth: '100px', opacity: z.override ? 1 : 0.3 }} 
                                                                />
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '12px 20px', fontSize: '0.8rem', color: '#444' }}>{z.type === 'Premium' ? '₹40' : '—'}</td>
                                                        <td style={{ padding: '12px 20px' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                <span style={{ fontSize: '0.7rem', color: z.override ? '#444' : '#00E676' }}>Base</span>
                                                                <Toggle active={z.override} onClick={() => handleZoneToggle(z.floorId, z.id)} />
                                                                <span style={{ fontSize: '0.7rem', color: z.override ? '#00E676' : '#444' }}>Custom</span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 3: EV Charging Rates">
                                    <FormField label="Rate per kWh (₹)">
                                        <Input value={formData.pricing.evKwh} onChange={(v) => handleInputChange('pricing', 'evKwh', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Idle Penalty (₹/min)" description="Applied after charging is 100% complete">
                                        <Input value={formData.pricing.evIdle} onChange={(v) => handleInputChange('pricing', 'evIdle', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Charge Parking Fee Separately">
                                        <Toggle active={formData.pricing.evSeparate} onClick={() => handleInputChange('pricing', 'evSeparate', !formData.pricing.evSeparate)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 4: Service Pricing">
                                    <FormField label="Valet Base Fee (₹)">
                                        <Input value={formData.pricing.valetFee} onChange={(v) => handleInputChange('pricing', 'valetFee', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Car Wash Tiers (₹)">
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                                            <div style={{ position: 'relative' }}>
                                                <span style={{ position: 'absolute', left: '10px', top: '12px', color: '#333', fontSize: '0.8rem' }}>B:</span>
                                                <Input value={formData.pricing.washBasic} onChange={(v) => handleInputChange('pricing', 'washBasic', v)} style={{ paddingLeft: '30px' }} />
                                            </div>
                                            <div style={{ position: 'relative' }}>
                                                <span style={{ position: 'absolute', left: '10px', top: '12px', color: '#333', fontSize: '0.8rem' }}>H:</span>
                                                <Input value={formData.pricing.washHybrid} onChange={(v) => handleInputChange('pricing', 'washHybrid', v)} style={{ paddingLeft: '30px' }} />
                                            </div>
                                            <div style={{ position: 'relative' }}>
                                                <span style={{ position: 'absolute', left: '10px', top: '12px', color: '#333', fontSize: '0.8rem' }}>D:</span>
                                                <Input value={formData.pricing.washDeep} onChange={(v) => handleInputChange('pricing', 'washDeep', v)} style={{ paddingLeft: '30px' }} />
                                            </div>
                                        </div>
                                    </FormField>
                                    <FormField label="Allow Admin Override per Booking">
                                        <Toggle active={formData.pricing.allowServiceOverride} onClick={() => handleInputChange('pricing', 'allowServiceOverride', !formData.pricing.allowServiceOverride)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 5: Discount Rules">
                                    <FormField label="ParkPass Gold Discount (%)">
                                        <Input value={formData.pricing.goldDiscount} onChange={(v) => handleInputChange('pricing', 'goldDiscount', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="ParkPass Onyx Discount (%)">
                                        <Input value={formData.pricing.onyxDiscount} onChange={(v) => handleInputChange('pricing', 'onyxDiscount', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="First-time User Discount">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <Toggle active={formData.pricing.firstTimeDiscount} onClick={() => handleInputChange('pricing', 'firstTimeDiscount', !formData.pricing.firstTimeDiscount)} />
                                            {formData.pricing.firstTimeDiscount && <Input value={formData.pricing.firstTimePercent} onChange={(v) => handleInputChange('pricing', 'firstTimePercent', v)} style={{ maxWidth: '80px', textAlign: 'center' }} />}
                                            {formData.pricing.firstTimeDiscount && <span style={{ color: '#333' }}>%</span>}
                                        </div>
                                    </FormField>
                                    <FormField label="Enable Promo Code Engine">
                                        <Toggle active={formData.pricing.promoCodes} onClick={() => handleInputChange('pricing', 'promoCodes', !formData.pricing.promoCodes)} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: PAYMENT METHODS */}
                        {activeSection === 'payments' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Accepted Methods" subtitle="Enable or disable customer payment options.">
                                    {[
                                        { id: 'fastag', label: 'FASTag Integration', icon: <Wifi size={18} color="#00E676" />, detail: 'Auto-deduction at gantry' },
                                        { id: 'wallet', label: 'In-App Wallet', icon: <Wallet size={18} color="#2979FF" />, detail: 'Virtual credits' },
                                        { id: 'upi', label: 'UPI / Static QR', icon: <DollarSign size={18} color="#FFD600" />, detail: 'Direct transfers' },
                                        { id: 'cash', label: 'Cash Payments', icon: <DollarSign size={18} color="#666" />, detail: 'Manual gate entry' },
                                        { id: 'card', label: 'Card (POS)', icon: <CreditCard size={18} color="#f44336" />, detail: 'Physical terminal' },
                                    ].map(method => (
                                        <div key={method.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '650px', padding: '15px 20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid #222', marginBottom: '10px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                <div style={{ padding: '8px', background: '#000', borderRadius: '8px', border: '1px solid #222' }}>{method.icon}</div>
                                                <div>
                                                    <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>{method.label}</h4>
                                                    <p style={{ color: '#444', fontSize: '0.75rem' }}>{method.detail}</p>
                                                </div>
                                            </div>
                                            <Toggle active={formData.payments[method.id]} onClick={() => handleInputChange('payments', method.id, !formData.payments[method.id])} />
                                        </div>
                                    ))}
                                </FormGroup>

                                <FormGroup title="Section 2: Wallet Settings">
                                    <FormField label="Min Balance Alert (₹)" description="Notify user when balance drops below this">
                                        <Input value={formData.payments.minWalletAlert} onChange={(v) => handleInputChange('payments', 'minWalletAlert', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Max Top-up Limit (₹)">
                                        <Input value={formData.payments.maxWalletLimit} onChange={(v) => handleInputChange('payments', 'maxWalletLimit', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Allow Wallet Refunds">
                                        <Toggle active={formData.payments.allowRefunds} onClick={() => handleInputChange('payments', 'allowRefunds', !formData.payments.allowRefunds)} />
                                    </FormField>
                                    <FormField label="Refund Processing Time">
                                        <SelectInput options={['Instant', '24 Hours', '3-5 Working Days']} value={formData.payments.refundTime} onChange={(v) => handleInputChange('payments', 'refundTime', v)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 3: FASTag Integration">
                                    <FormField label="API Gateway URL">
                                        <Input value={formData.payments.apiEndpoint} onChange={(v) => handleInputChange('payments', 'apiEndpoint', v)} />
                                    </FormField>
                                    <FormField label="Secret API Key">
                                        <div style={{ position: 'relative' }}>
                                            <Input 
                                                type={showApiKey ? "text" : "password"} 
                                                value={formData.payments.fastagKey} 
                                                onChange={(v) => handleInputChange('payments', 'fastagKey', v)} 
                                                style={{ paddingRight: '45px' }}
                                            />
                                            <button onClick={() => setShowApiKey(!showApiKey)} style={{ position: 'absolute', right: '15px', top: '12px', background: 'none', border: 'none', color: '#444', cursor: 'pointer' }}>
                                                {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </FormField>
                                    <div style={{ display: 'flex', gap: '30px', marginTop: '10px' }}>
                                        <FormField label="Auto-deduct on Exit">
                                            <Toggle active={formData.payments.autoDeductExit} onClick={() => handleInputChange('payments', 'autoDeductExit', !formData.payments.autoDeductExit)} />
                                        </FormField>
                                        <FormField label="Allow for Advance Bookings">
                                            <Toggle active={formData.payments.allowFastagBooking} onClick={() => handleInputChange('payments', 'allowFastagBooking', !formData.payments.allowFastagBooking)} />
                                        </FormField>
                                    </div>
                                    <div style={{ marginTop: '20px', padding: '12px 20px', background: 'rgba(0,230,118,0.03)', borderRadius: '10px', border: '1px solid rgba(0,230,118,0.1)', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                                        <CheckCircle2 size={16} color="#00E676" />
                                        <span style={{ fontSize: '0.8rem', color: '#00E676', fontWeight: 'bold' }}>Gateway Connected: Production Mode</span>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 4: Failure Handling">
                                    <FormField label="Max Retry Attempts">
                                        <Input value={formData.payments.retryAttempts} onChange={(v) => handleInputChange('payments', 'retryAttempts', v)} style={{ maxWidth: '100px' }} />
                                    </FormField>
                                    <FormField label="Fallback Method">
                                        <SelectInput options={['Manual Cash', 'UPI / QR', 'Decline Exit']} value={formData.payments.fallbackMethod} onChange={(v) => handleInputChange('payments', 'fallbackMethod', v)} />
                                    </FormField>
                                    <FormField label="Allow Exit on System Failure" description="Log for manual recovery later">
                                        <Toggle active={formData.payments.allowFailExit} onClick={() => handleInputChange('payments', 'allowFailExit', !formData.payments.allowFailExit)} />
                                    </FormField>
                                    <FormField label="Failure Alert to Admin">
                                        <Toggle active={formData.payments.notifyFail} onClick={() => handleInputChange('payments', 'notifyFail', !formData.payments.notifyFail)} />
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
                                                                                            <Toggle active={z.override} onClick={() => handleZoneToggle(f.id, z.id)} />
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

                        {/* Fallback Section */}
                        {!['general', 'hours', 'pricing', 'payments', 'zones', 'rules', 'security', 'access', 'sessions'].includes(activeSection) && (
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
