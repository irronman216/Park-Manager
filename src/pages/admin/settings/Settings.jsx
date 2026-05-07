import React, { useState, useMemo, useEffect } from 'react';
import { useSettings } from '../../../context/SettingsContext';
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
    Wallet,
    Moon,
    Sun,
    Monitor,
    Download,
    Filter,
    X
} from 'lucide-react';

const Settings = () => {
    const { settings, updateSettings, isLoading: isSyncing } = useSettings();
    const [activeSection, setActiveSection] = useState('general');
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [expandedFloor, setExpandedFloor] = useState('floor-1');
    const [showApiKey, setShowApiKey] = useState(false);

    /**
     * DATABASE MAPPING SCHEMA (FOR POSTGRESQL INTEGRATION)
     * ---------------------------------------------------
     * @group Facility -> TABLE: facility_identity (columns: name, legal_name, contact, email, address)
     * @group Hours -> TABLE: operating_hours (columns: day_of_week, open_time, close_time, is_247)
     * @group Zones -> TABLE: facility_zones (columns: floor_id, zone_name, type_id, capacity, base_rate)
     * @group Security -> TABLE: auth_policies (columns: mfa_required, auth_ttl_seconds, lockout_threshold)
     * @group Audit -> TABLE: audit_logs (columns: timestamp, user_id, action_type, target_entity, ip_address)
     */

    // INITIAL DEFAULTS (Base Data)
    const initialData = {
        // REDUNDANT - REPLACED BY CONTEXT
        // HOURS - REPLACED
        // PRICING REPLACED
        pricing_old: {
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
        capacity: {
            overbooking: true,
            buffer: "5%",
            reserved: "25"
        },
        tax: {
            businessName: "CyberPark Global Center",
            gstNumber: "29AAAAA0000A1Z5",
            panNumber: "ABCDE1234F",
            businessType: "Pvt Ltd",
            registrationState: "Karnataka",
            displayGstOnInvoice: true,
            gstRateParking: "18",
            gstRateServices: "12",
            showTaxBreakup: true,
            applyGstOnSubscriptions: true,
            exemptDisabledTax: false,
            invoicePrefix: "PKM-INV-",
            invoiceFormat: "Sequential",
            invoiceFooter: "Thank you for parking with us",
            autoSendEmail: true,
            autoSendWhatsapp: false,
            includeItemizedBreakdown: true,
            receiptFormat: "PDF",
            sendReceiptImmediately: true,
            allowDownloadPast: true,
            receiptValidity: "365 Days"
        },
        fines: {
            overstayGrace: "15",
            fineRateAfterGrace: "100",
            maxFineCap: "500",
            escalateFine: true,
            escalatedFineRate: "200",
            unauthorizedZoneFine: "250",
            wrongVehicleFine: "150",
            vipUnauthorizedFine: "1000",
            autoIssueFineAnpr: true,
            requirePhotoEvidence: true,
            notifApp: true,
            notifSms: true,
            notifWhatsapp: false,
            paymentDeadline: "24 Hours",
            blockEntryIfUnpaid: true,
            allowDispute: true,
            disputeReviewPeriod: "72",
            reminderHours: "12",
            escalateLegalDays: "30",
            escalateLegalEnabled: false,
            notifyAdminDispute: true,
            autoWaiveGoldFirst: true
        },
        access: {
            roles: [
                { id: 1, name: 'Super Admin', permissions: [true, true, true, true, true, true, true, true], users: 2, isDefault: true },
                { id: 2, name: 'Facility Manager', permissions: [true, true, true, true, true, true, false, false], users: 5, isDefault: true },
                { id: 3, name: 'Security Staff', permissions: [false, true, true, false, true, false, false, false], users: 12, isDefault: true },
                { id: 4, name: 'Valet Supervisor', permissions: [false, false, false, true, false, false, false, false], users: 4, isDefault: true },
                { id: 5, name: 'Finance Admin', permissions: [true, false, false, false, false, true, true, false], users: 3, isDefault: true }
            ],
            admins: [
                { id: 101, name: 'Krish S.', role: 'Super Admin', lastLogin: '10 mins ago', status: 'Active', isYou: true },
                { id: 102, name: 'Ananya R.', role: 'Facility Manager', lastLogin: '2 hours ago', status: 'Active' },
                { id: 103, name: 'Rahul K.', role: 'Operator', lastLogin: '1 day ago', status: 'Suspended' }
            ],
            sessionTimeout: "30min",
            forceRelogin24h: true,
            allowMultiSession: false
        },
        security: {
            mfaRequiredAll: true,
            mfaMethod: 'Authenticator App',
            mfaSensitiveOnly: false,
            trustedDevicePeriod: '30 days',
            loginAlertNewDevice: true,
            minPasswordLength: 12,
            complexPassword: true,
            passwordExpiry: '90 days',
            preventReuse: true,
            lockoutThreshold: 5,
            lockoutDuration: '30min',
            restrictIp: false,
            ipWhitelist: "192.168.1.1, 10.0.0.5",
            blockUnrecognizedDevices: true,
            alertNewLocation: true,
            allowedCountries: ['India', 'United States', 'Singapore'],
            logAdminActions: true,
            alertSettingsChanged: true,
            alertEmergencyLockdown: true,
            auditRetention: '1 year'
        },
        audit: {
            logs: [
                { id: 1, time: '2026-05-07 14:22:10', user: 'Krish S.', action: 'Login', type: 'Login/Logout', target: 'Dashboard', ip: '192.168.1.1', status: 'Success' },
                { id: 2, time: '2026-05-07 14:25:45', user: 'Ananya R.', action: 'Edit', type: 'Edit', target: 'Pricing Engine', ip: '192.168.1.15', status: 'Success' },
                { id: 3, time: '2026-05-07 15:01:12', user: 'Krish S.', action: 'Override', type: 'Delete/Override', target: 'Gate B2 Exit', ip: '192.168.1.1', status: 'Success' },
                { id: 4, time: '2026-05-07 15:10:05', user: 'System', action: 'Failed Login', type: 'Login/Logout', target: 'Admin Portal', ip: '203.0.113.42', status: 'Failed' },
                { id: 5, time: '2026-05-07 15:30:00', user: 'Finance Admin', action: 'View', type: 'View', target: 'Tax Records', ip: '192.168.1.22', status: 'Success' }
            ],
            categories: {
                logins: true,
                settings: true,
                gates: true,
                payments: true,
                fines: true,
                staff: true,
                emergency: true,
                exports: true
            },
            retention: '90 days',
            autoDelete: true,
            archiveBeforeDelete: true,
            alertOnDeletion: true,
            alertFailedLogin: true,
            weeklySummary: false,
            alertRecipients: ['admin@cyberpark.com']
        },
        surveillance: {
            cameras: [
                { id: 'CAM-001', name: 'Main Entry Gantry', location: 'Level 0', type: 'ANPR', status: 'Online', lastPing: '2s ago' },
                { id: 'CAM-002', name: 'Basement A North', location: 'Level B1', type: 'CCTV', status: 'Online', lastPing: '15s ago' },
                { id: 'CAM-003', name: 'Loading Bay 1', location: 'Level B1', type: 'CCTV', status: 'Offline', lastPing: '2h ago' },
                { id: 'CAM-004', name: 'Exit Ramp 1', location: 'Level 0', type: 'ANPR', status: 'Online', lastPing: '5s ago' }
            ],
            anpr: {
                enableEntry: true,
                enableExit: true,
                confidence: 92,
                flagLowConfidence: true,
                stolenCheck: true,
                syncFreq: 'Every 6hrs',
                blockBlacklist: true,
                alertBlacklist: true
            },
            recording: {
                mode: 'Continuous',
                retention: '30 days',
                autoDelete: true,
                storageUsed: 742,
                storageTotal: 1024,
                alertThreshold: true,
                cloudBackup: true
            },
            threats: {
                aiDetection: true,
                sensitivity: 'Medium',
                alertSecurity: true,
                responseTimeout: '5',
                autoSaveClip: true
            }
        },
        facility: {
            floors: [
                { id: 'floor-1', name: 'Basement 1', level: 'B1', total: 150, active: 145, status: 'Active' },
                { id: 'floor-2', name: 'Basement 2', level: 'B2', total: 200, active: 190, status: 'Active' },
                { id: 'floor-3', name: 'Ground Floor', level: 'G', total: 100, active: 80, status: 'Active' },
            ],
            zones: {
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
            }
        }
    };

    // LIVE STATE - Initialized from Global Context (DB Ready)
    const [formData, setFormData] = useState(settings);
    const [baseData, setBaseData] = useState(settings);

    // SYNC WITH CONTEXT IF REMOTE DATA CHANGES
    useEffect(() => {
        setFormData(settings);
        setBaseData(settings);
    }, [settings]);

    // CSS Variable Injection for Live Theme/Accent Updates
    useEffect(() => {
        const root = document.documentElement;
        if (formData?.general?.appearance) {
            root.style.setProperty('--accent', formData.general.appearance.accentColor);
            root.style.setProperty('--accent-glow', `${formData.general.appearance.accentColor}33`); 
            root.style.setProperty('--accent-glow-strong', `${formData.general.appearance.accentColor}66`); 
            
            if (formData.general.appearance.theme === 'Light') {
                root.style.setProperty('--bg-main', '#f8f9fa');
                root.style.setProperty('--bg-panel', '#ffffff');
                root.style.setProperty('--text-main', '#1a1a1a');
                root.style.setProperty('--text-muted', '#666666');
                root.style.setProperty('--border-main', '#e0e0e0');
            } else {
                root.style.setProperty('--bg-main', '#050505');
                root.style.setProperty('--bg-panel', '#0a0a0a');
                root.style.setProperty('--text-main', '#ffffff');
                root.style.setProperty('--text-muted', '#555555');
                root.style.setProperty('--border-main', '#222222');
            }
        }
    }, [formData?.general?.appearance?.accentColor, formData?.general?.appearance?.theme]);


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

    const handleSave = async () => {
        setIsSaving(true);
        // DB SYNC: Call the context's update function
        const result = await updateSettings(formData);
        if (result.success) {
            setBaseData(JSON.parse(JSON.stringify(formData)));
            alert('Settings successfully synced to Database!');
        } else {
            alert('Database Sync Failed: ' + result.error);
        }
        setIsSaving(false);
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
        const newZones = { ...formData.facility.zones };
        newZones[floorId] = newZones[floorId].map(z => z.id === zoneId ? { ...z, override: !z.override } : z);
        handleInputChange('facility', 'zones', newZones);
    };

    const handleZoneRateChange = (floorId, zoneId, value) => {
        const newZones = { ...formData.facility.zones };
        newZones[floorId] = newZones[floorId].map(z => z.id === zoneId ? { ...z, rate: value } : z);
        handleInputChange('facility', 'zones', newZones);
    };

    // UI COMPONENTS
    const FormGroup = ({ title, children, subtitle }) => (
        <div style={{ marginBottom: '45px', background: 'rgba(255,255,255,0.01)', padding: '30px', borderRadius: '15px', border: '1px solid var(--border-main)', borderLeft: '4px solid var(--accent)' }}>
            <div style={{ marginBottom: '25px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: '6px' }}>{title}</h3>
                {subtitle && <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{subtitle}</p>}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>{children}</div>
        </div>
    );

    const FormField = ({ label, children, description }) => (
        <div style={{ width: '100%' }}>
            <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '10px', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.5px' }}>{label}</label>
            <div style={{ maxWidth: '650px' }}>{children}</div>
            {description && <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '8px', lineHeight: '1.4', opacity: 0.7 }}>{description}</p>}
        </div>
    );

    const Input = ({ value, onChange, ...props }) => (
        <input 
            {...props}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            style={{ 
                width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-main)', borderRadius: '10px', color: 'var(--text-main)', fontSize: '0.95rem', outline: 'none', transition: 'all 0.2s',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                ...props.style 
            }}
            onFocus={(e) => {
                e.target.style.borderColor = 'var(--accent)';
                e.target.style.boxShadow = '0 0 0 2px var(--accent-glow)';
            }}
            onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-main)';
                e.target.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.2)';
            }}
        />
    );

    const Toggle = ({ active, onClick }) => (
        <div 
            onClick={onClick}
            style={{ 
                width: '46px', height: '24px', background: !!active ? 'var(--accent)' : '#222', borderRadius: '13px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                border: `1px solid ${!!active ? 'var(--accent)' : '#333'}`,
                boxShadow: !!active ? '0 0 15px var(--accent-glow)' : 'none'
            }}
        >
            <div style={{ 
                width: '18px', height: '18px', background: !!active ? '#000' : '#666', borderRadius: '50%', position: 'absolute', top: '2px', left: !!active ? '25px' : '3px', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: !!active ? '0 2px 4px rgba(0,0,0,0.3)' : 'none'
            }} />
        </div>
    );

    const SelectInput = ({ options, value, onChange, style }) => (
        <div style={{ position: 'relative', ...style }}>
            <select 
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                style={{ width: '100%', padding: '12px 16px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border-main)', borderRadius: '10px', color: 'var(--text-main)', outline: 'none', cursor: 'pointer', appearance: 'none', fontSize: '0.9rem' }}
            >
                {options.map(opt => <option key={opt} value={opt} style={{ background: '#111' }}>{opt}</option>)}
            </select>
            <ChevronRight size={14} color="#555" style={{ position: 'absolute', right: '15px', top: '16px', transform: 'rotate(90deg)', pointerEvents: 'none' }} />
        </div>
    );

    const Slider = ({ value, onChange, min, max, unit }) => (
        <div style={{ width: '100%', maxWidth: '400px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <input 
                type="range" min={min} max={max} value={value} 
                onChange={(e) => onChange(parseInt(e.target.value))}
                style={{ flex: 1, accentColor: 'var(--accent)', cursor: 'pointer' }}
            />
            <span style={{ color: 'var(--accent)', fontWeight: 'bold', minWidth: '45px' }}>{value}{unit}</span>
        </div>
    );

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
            
            <div style={{ display: 'flex', flex: 1, gap: '2px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-main)', borderRadius: '24px', overflow: 'hidden' }}>
                
                {/* LEFT NAVIGATION */}
                <div style={{ width: '330px', flexShrink: 0, display: 'flex', flexDirection: 'column', background: 'var(--bg-panel)', borderRight: '1px solid var(--border-main)' }}>
                    <style>
                        {`
                            .settings-nav::-webkit-scrollbar { width: 3px; }
                            .settings-nav::-webkit-scrollbar-track { background: transparent; }
                            .settings-nav::-webkit-scrollbar-thumb { background: var(--border-main); borderRadius: 10px; }
                        `}
                    </style>
                    <div style={{ padding: '30px 25px 20px' }}>
                        <h1 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)' }}>
                            <SettingsIcon size={22} color="var(--accent)" /> Admin Settings
                        </h1>
                        <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(128,128,128,0.05)', padding: '0 15px', borderRadius: '12px', border: '1px solid var(--border-main)' }}>
                            <Search size={16} color="var(--text-muted)" />
                            <input 
                                type="text" 
                                placeholder="Find a setting..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ background: 'transparent', border: 'none', padding: '12px', color: 'var(--text-main)', width: '100%', outline: 'none', fontSize: '0.9rem' }}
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
                                                background: activeSection === item.id ? 'var(--accent-glow)' : 'transparent',
                                                color: activeSection === item.id ? 'var(--accent)' : 'var(--text-muted)',
                                                borderLeft: activeSection === item.id ? '2px solid var(--accent)' : '2px solid transparent',
                                                borderTopLeftRadius: '0', borderBottomLeftRadius: '0'
                                            }}
                                        >
                                            <span style={{ color: activeSection === item.id ? 'var(--accent)' : 'var(--text-muted)', display: 'flex' }}>{item.icon}</span>
                                            <span style={{ fontSize: '0.88rem', fontWeight: activeSection === item.id ? '700' : '500' }}>{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', position: 'relative', background: 'var(--bg-main)' }}>
                    <div style={{ flex: 1, minWidth: 0, overflowY: 'auto', padding: '50px 60px 150px' }}>
                        <div style={{ marginBottom: '50px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                <div style={{ color: 'var(--accent)' }}>{activeSectionData?.icon}</div>
                                <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{activeSectionData?.label}</h2>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{activeSectionData?.description}</p>
                            <div style={{ height: '1px', background: 'linear-gradient(90deg, var(--border-main) 0%, transparent 100%)', width: '100%', marginTop: '15px' }} />
                        </div>

                        {/* SECTION: GENERAL */}
                        {activeSection === 'general' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Appearance" subtitle="Personalize your dashboard experience.">
                                    <FormField label="Preferred Theme">
                                        <div style={{ display: 'flex', gap: '15px', maxWidth: '500px' }}>
                                            {[
                                                { id: 'Dark', icon: <Moon size={18} />, label: 'Dark' },
                                                { id: 'Light', icon: <Sun size={18} />, label: 'Light' },
                                                { id: 'System', icon: <Monitor size={18} />, label: 'System' }
                                            ].map(mode => (
                                                <button 
                                                    key={mode.id}
                                                    onClick={() => handleInputChange('general', 'appearance', { ...formData.general.appearance, theme: mode.id })}
                                                    style={{ 
                                                        flex: 1, padding: '15px', background: formData.general.appearance.theme === mode.id ? 'rgba(0,230,118,0.05)' : 'rgba(255,255,255,0.02)', 
                                                        border: `1px solid ${formData.general.appearance.theme === mode.id ? '#00E676' : '#222'}`,
                                                        borderRadius: '12px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                                                        transition: 'all 0.2s'
                                                    }}
                                                >
                                                    <span style={{ color: formData.general.appearance.theme === mode.id ? '#00E676' : '#555' }}>{mode.icon}</span>
                                                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: formData.general.appearance.theme === mode.id ? '#fff' : '#444' }}>{mode.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                        <div style={{ marginTop: '15px', padding: '10px', background: '#000', borderRadius: '8px', border: '1px solid #111', maxWidth: '500px' }}>
                                            <div style={{ height: '40px', width: '100%', borderRadius: '4px', background: formData.general.appearance.theme === 'Light' ? '#eee' : '#111', display: 'flex', alignItems: 'center', padding: '0 10px', gap: '5px' }}>
                                                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00E676' }} />
                                                <div style={{ width: '30px', height: '4px', borderRadius: '2px', background: formData.general.appearance.theme === 'Light' ? '#ccc' : '#222' }} />
                                            </div>
                                        </div>
                                    </FormField>

                                    <FormField label="Color Accent" description="Primary action and indicator colors.">
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            {['#00E676', '#2979FF', '#AA00FF', '#FFAB00'].map(color => (
                                                <button 
                                                    key={color}
                                                    onClick={() => handleInputChange('general', 'appearance', { ...formData.general.appearance, accentColor: color })}
                                                    style={{ 
                                                        width: '32px', height: '32px', borderRadius: '50%', background: color, border: formData.general.appearance.accentColor === color ? '3px solid #fff' : 'none',
                                                        cursor: 'pointer', boxShadow: formData.general.appearance.accentColor === color ? `0 0 15px ${color}` : 'none'
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </FormField>

                                    <FormField label="Apply theme to all admin sessions">
                                        <Toggle active={formData.general.appearance.applyGlobal} onClick={() => handleInputChange('general', 'appearance', { ...formData.general.appearance, applyGlobal: !formData.general.appearance.applyGlobal })} />
                                    </FormField>
                                </FormGroup>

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

                        {/* SECTION: TAX & INVOICING */}
                        {activeSection === 'tax' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Business & Tax Identity" subtitle="Core identification for fiscal compliance.">
                                    <FormField label="Legal Business Name">
                                        <Input value={formData.tax.businessName} onChange={(v) => handleInputChange('tax', 'businessName', v)} />
                                    </FormField>
                                    <FormField label="GST Registration Number">
                                        <Input value={formData.tax.gstNumber} onChange={(v) => handleInputChange('tax', 'gstNumber', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="PAN Number">
                                        <Input value={formData.tax.panNumber} onChange={(v) => handleInputChange('tax', 'panNumber', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Business Type">
                                        <SelectInput options={['Pvt Ltd', 'LLP', 'Proprietorship', 'Partnership']} value={formData.tax.businessType} onChange={(v) => handleInputChange('tax', 'businessType', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="State of Registration">
                                        <SelectInput options={['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Telangana']} value={formData.tax.registrationState} onChange={(v) => handleInputChange('tax', 'registrationState', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Display GST number on all invoices">
                                        <Toggle active={formData.tax.displayGstOnInvoice} onClick={() => handleInputChange('tax', 'displayGstOnInvoice', !formData.tax.displayGstOnInvoice)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 2: Tax Configuration" subtitle="Define applicable GST rates and rules.">
                                    <FormField label="GST Rate on Parking (%)">
                                        <Input value={formData.tax.gstRateParking} onChange={(v) => handleInputChange('tax', 'gstRateParking', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="GST Rate on Services (%)">
                                        <Input value={formData.tax.gstRateServices} onChange={(v) => handleInputChange('tax', 'gstRateServices', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Show tax breakup separately (CGST + SGST)">
                                        <Toggle active={formData.tax.showTaxBreakup} onClick={() => handleInputChange('tax', 'showTaxBreakup', !formData.tax.showTaxBreakup)} />
                                    </FormField>
                                    <FormField label="Apply GST on ParkPass subscriptions">
                                        <Toggle active={formData.tax.applyGstOnSubscriptions} onClick={() => handleInputChange('tax', 'applyGstOnSubscriptions', !formData.tax.applyGstOnSubscriptions)} />
                                    </FormField>
                                    <FormField label="Exempt disabled/accessibility slots from tax">
                                        <Toggle active={formData.tax.exemptDisabledTax} onClick={() => handleInputChange('tax', 'exemptDisabledTax', !formData.tax.exemptDisabledTax)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 3: Invoice Settings">
                                    <FormField label="Invoice Prefix">
                                        <Input value={formData.tax.invoicePrefix} onChange={(v) => handleInputChange('tax', 'invoicePrefix', v)} style={{ maxWidth: '200px' }} />
                                    </FormField>
                                    <FormField label="Invoice Number Format">
                                        <SelectInput options={['Sequential', 'Date-based', 'Randomized']} value={formData.tax.invoiceFormat} onChange={(v) => handleInputChange('tax', 'invoiceFormat', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Invoice Footer Note">
                                        <Input value={formData.tax.invoiceFooter} onChange={(v) => handleInputChange('tax', 'invoiceFooter', v)} placeholder="e.g. Thank you for parking with us" />
                                    </FormField>
                                    <div style={{ display: 'flex', gap: '30px' }}>
                                        <FormField label="Auto-send to Email">
                                            <Toggle active={formData.tax.autoSendEmail} onClick={() => handleInputChange('tax', 'autoSendEmail', !formData.tax.autoSendEmail)} />
                                        </FormField>
                                        <FormField label="Auto-send via WhatsApp">
                                            <Toggle active={formData.tax.autoSendWhatsapp} onClick={() => handleInputChange('tax', 'autoSendWhatsapp', !formData.tax.autoSendWhatsapp)} />
                                        </FormField>
                                    </div>
                                    <FormField label="Include itemized service breakdown">
                                        <Toggle active={formData.tax.includeItemizedBreakdown} onClick={() => handleInputChange('tax', 'includeItemizedBreakdown', !formData.tax.includeItemizedBreakdown)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 4: Receipt Settings">
                                    <FormField label="Receipt Format">
                                        <SelectInput options={['PDF', 'SMS', 'Both']} value={formData.tax.receiptFormat} onChange={(v) => handleInputChange('tax', 'receiptFormat', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Send immediately on payment">
                                        <Toggle active={formData.tax.sendReceiptImmediately} onClick={() => handleInputChange('tax', 'sendReceiptImmediately', !formData.tax.sendReceiptImmediately)} />
                                    </FormField>
                                    <FormField label="Allow download of past receipts from app">
                                        <Toggle active={formData.tax.allowDownloadPast} onClick={() => handleInputChange('tax', 'allowDownloadPast', !formData.tax.allowDownloadPast)} />
                                    </FormField>
                                    <FormField label="Receipt Storage Validity">
                                        <Input value={formData.tax.receiptValidity} onChange={(v) => handleInputChange('tax', 'receiptValidity', v)} style={{ maxWidth: '200px' }} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: FINE MANAGEMENT */}
                        {activeSection === 'fines' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Overstay Fines" subtitle="Automated penalties for duration violations.">
                                    <FormField label="Overstay Grace Period (Mins)">
                                        <Input value={formData.fines.overstayGrace} onChange={(v) => handleInputChange('fines', 'overstayGrace', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Fine Rate after Grace Period (₹/hr)">
                                        <Input value={formData.fines.fineRateAfterGrace} onChange={(v) => handleInputChange('fines', 'fineRateAfterGrace', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Maximum Overstay Fine Cap (₹)">
                                        <Input value={formData.fines.maxFineCap} onChange={(v) => handleInputChange('fines', 'maxFineCap', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <FormField label="Escalate fine if overstay exceeds 4 hours">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <Toggle active={formData.fines.escalateFine} onClick={() => handleInputChange('fines', 'escalateFine', !formData.fines.escalateFine)} />
                                            {formData.fines.escalateFine && <Input value={formData.fines.escalatedFineRate} onChange={(v) => handleInputChange('fines', 'escalatedFineRate', v)} style={{ maxWidth: '120px', textAlign: 'center' }} />}
                                            {formData.fines.escalateFine && <span style={{ color: '#333', fontSize: '0.8rem' }}>₹/hr (Escalated)</span>}
                                        </div>
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 2: Unauthorized Parking Fines">
                                    <FormField label="Unauthorized Zone Fine (Flat ₹)" description="e.g. Petrol car in EV slot">
                                        <Input value={formData.fines.unauthorizedZoneFine} onChange={(v) => handleInputChange('fines', 'unauthorizedZoneFine', v)} style={{ maxWidth: '200px' }} />
                                    </FormField>
                                    <FormField label="Wrong Vehicle Type Fine (Flat ₹)" description="e.g. Truck in car slot">
                                        <Input value={formData.fines.wrongVehicleFine} onChange={(v) => handleInputChange('fines', 'wrongVehicleFine', v)} style={{ maxWidth: '200px' }} />
                                    </FormField>
                                    <FormField label="VIP Slot Unauthorized Use (Flat ₹)">
                                        <Input value={formData.fines.vipUnauthorizedFine} onChange={(v) => handleInputChange('fines', 'vipUnauthorizedFine', v)} style={{ maxWidth: '200px' }} />
                                    </FormField>
                                    <div style={{ display: 'flex', gap: '30px' }}>
                                        <FormField label="Auto-issue via ANPR">
                                            <Toggle active={formData.fines.autoIssueFineAnpr} onClick={() => handleInputChange('fines', 'autoIssueFineAnpr', !formData.fines.autoIssueFineAnpr)} />
                                        </FormField>
                                        <FormField label="Require Photo Evidence">
                                            <Toggle active={formData.fines.requirePhotoEvidence} onClick={() => handleInputChange('fines', 'requirePhotoEvidence', !formData.fines.requirePhotoEvidence)} />
                                        </FormField>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 3: Fine Delivery">
                                    <FormField label="Fine Notification Channels">
                                        <div style={{ display: 'flex', gap: '25px' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#fff', fontSize: '0.85rem' }}>
                                                <input type="checkbox" checked={formData.fines.notifApp} onChange={(e) => handleInputChange('fines', 'notifApp', e.target.checked)} /> App
                                            </label>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#fff', fontSize: '0.85rem' }}>
                                                <input type="checkbox" checked={formData.fines.notifSms} onChange={(e) => handleInputChange('fines', 'notifSms', e.target.checked)} /> SMS
                                            </label>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#fff', fontSize: '0.85rem' }}>
                                                <input type="checkbox" checked={formData.fines.notifWhatsapp} onChange={(e) => handleInputChange('fines', 'notifWhatsapp', e.target.checked)} /> WhatsApp
                                            </label>
                                        </div>
                                    </FormField>
                                    <FormField label="Payment Deadline">
                                        <SelectInput options={['Immediate', '24 Hours', '48 Hours', '7 Days']} value={formData.fines.paymentDeadline} onChange={(v) => handleInputChange('fines', 'paymentDeadline', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Block vehicle entry if unpaid fine exists">
                                        <Toggle active={formData.fines.blockEntryIfUnpaid} onClick={() => handleInputChange('fines', 'blockEntryIfUnpaid', !formData.fines.blockEntryIfUnpaid)} />
                                    </FormField>
                                    <FormField label="Allow fine dispute submission from app">
                                        <Toggle active={formData.fines.allowDispute} onClick={() => handleInputChange('fines', 'allowDispute', !formData.fines.allowDispute)} />
                                    </FormField>
                                    {formData.fines.allowDispute && (
                                        <FormField label="Dispute Review Period (Hours)">
                                            <Input value={formData.fines.disputeReviewPeriod} onChange={(v) => handleInputChange('fines', 'disputeReviewPeriod', v)} style={{ maxWidth: '100px' }} />
                                        </FormField>
                                    )}
                                </FormGroup>

                                <FormGroup title="Section 4: Fine Escalation">
                                    <FormField label="Reminder after X hours if unpaid">
                                        <Input value={formData.fines.reminderHours} onChange={(v) => handleInputChange('fines', 'reminderHours', v)} style={{ maxWidth: '100px' }} />
                                    </FormField>
                                    <FormField label="Escalate to legal after X days">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <Toggle active={formData.fines.escalateLegalEnabled} onClick={() => handleInputChange('fines', 'escalateLegalEnabled', !formData.fines.escalateLegalEnabled)} />
                                            {formData.fines.escalateLegalEnabled && <Input value={formData.fines.escalateLegalDays} onChange={(v) => handleInputChange('fines', 'escalateLegalDays', v)} style={{ maxWidth: '80px', textAlign: 'center' }} />}
                                            {formData.fines.escalateLegalEnabled && <span style={{ color: '#333', fontSize: '0.8rem' }}>Days</span>}
                                        </div>
                                    </FormField>
                                    <FormField label="Notify admin when fine dispute is raised">
                                        <Toggle active={formData.fines.notifyAdminDispute} onClick={() => handleInputChange('fines', 'notifyAdminDispute', !formData.fines.notifyAdminDispute)} />
                                    </FormField>
                                    <FormField label="Auto-waive for Gold/Onyx (First offense)">
                                        <Toggle active={formData.fines.autoWaiveGoldFirst} onClick={() => handleInputChange('fines', 'autoWaiveGoldFirst', !formData.fines.autoWaiveGoldFirst)} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: FLOORS & ZONES */}
                        {activeSection === 'zones' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Floor List" subtitle="Manage vertical structural layout.">
                                    <div style={{ width: '100%', borderRadius: '15px', border: '1px solid #222', overflow: 'hidden' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 25px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid #222' }}>
                                            <span style={{ color: '#666', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px' }}>FLOOR INVENTORY</span>
                                            <button 
                                                onClick={() => {
                                                    const newFloor = { id: `floor-${Date.now()}`, name: 'New Floor', level: '?', total: 100, active: 0, status: 'Active' };
                                                    const newFloors = [...formData.facility.floors, newFloor];
                                                    const newZones = { ...formData.facility.zones, [newFloor.id]: [] };
                                                    handleInputChange('facility', 'floors', newFloors);
                                                    handleInputChange('facility', 'zones', newZones);
                                                }}
                                                style={{ background: '#00E676', border: 'none', color: '#000', padding: '6px 15px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                                            >
                                                <Plus size={14} /> Add Floor
                                            </button>
                                        </div>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead style={{ background: 'rgba(255,255,255,0.01)' }}>
                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                    {['Floor Name', 'Level', 'Total Slots', 'Active Slots', 'Status', 'Actions'].map(h => (
                                                        <th key={h} style={{ padding: '15px 25px', fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.facility.floors.map(floor => (
                                                    <React.Fragment key={floor.id}>
                                                        <tr 
                                                            onClick={() => setExpandedFloor(expandedFloor === floor.id ? null : floor.id)}
                                                            style={{ borderBottom: '1px solid #111', cursor: 'pointer', background: expandedFloor === floor.id ? 'rgba(0,230,118,0.02)' : 'transparent' }}
                                                        >
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#fff', fontWeight: 'bold' }}>{floor.name}</td>
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#777' }}>{floor.level}</td>
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#777' }}>{floor.total}</td>
                                                            <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#00E676' }}>{floor.active}</td>
                                                            <td style={{ padding: '15px 25px' }}>
                                                                <span style={{ padding: '4px 10px', background: floor.status === 'Active' ? 'rgba(0,230,118,0.1)' : 'rgba(244,67,54,0.1)', color: floor.status === 'Active' ? '#00E676' : '#f44336', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold' }}>{floor.status}</span>
                                                            </td>
                                                            <td style={{ padding: '15px 25px' }}>
                                                                <div style={{ display: 'flex', gap: '15px' }}>
                                                                    <button 
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            const name = prompt('Enter floor name:', floor.name);
                                                                            if (name) {
                                                                                const newFloors = formData.facility.floors.map(f => f.id === floor.id ? { ...f, name } : f);
                                                                                handleInputChange('facility', 'floors', newFloors);
                                                                            }
                                                                        }}
                                                                        style={{ background: 'transparent', border: 'none', color: '#444', cursor: 'pointer' }}
                                                                    ><Edit2 size={16} /></button>
                                                                    <button 
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            const newFloors = formData.facility.floors.map(f => f.id === floor.id ? { ...f, status: f.status === 'Active' ? 'Inactive' : 'Active' } : f);
                                                                            handleInputChange('facility', 'floors', newFloors);
                                                                        }}
                                                                        style={{ background: 'transparent', border: 'none', color: floor.status === 'Active' ? '#444' : '#00E676', cursor: 'pointer' }}
                                                                    ><Power size={16} /></button>
                                                                    <button 
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            if (confirm('Delete floor and all its zones?')) {
                                                                                const newFloors = formData.facility.floors.filter(f => f.id !== floor.id);
                                                                                const newZones = { ...formData.facility.zones };
                                                                                delete newZones[floor.id];
                                                                                handleInputChange('facility', 'floors', newFloors);
                                                                                handleInputChange('facility', 'zones', newZones);
                                                                            }
                                                                        }}
                                                                        style={{ background: 'transparent', border: 'none', color: '#f44336', cursor: 'pointer', opacity: 0.5 }}
                                                                    ><Trash2 size={16} /></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        {expandedFloor === floor.id && (
                                                            <tr>
                                                                <td colSpan={6} style={{ padding: '0 0 20px 0', background: 'rgba(0,0,0,0.1)' }}>
                                                                    <div style={{ padding: '25px', background: 'rgba(255,255,255,0.01)', border: '1px solid #222', borderRadius: '0 0 15px 15px', margin: '0 25px' }}>
                                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                                                            <h4 style={{ color: '#00E676', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Zone Configuration - {floor.name}</h4>
                                                                            <button 
                                                                                onClick={() => {
                                                                                    const newZone = { id: `z${Date.now()}`, name: 'New Zone', type: 'General', rate: '40', override: false };
                                                                                    const newZones = { ...formData.facility.zones };
                                                                                    newZones[floor.id] = [...(newZones[floor.id] || []), newZone];
                                                                                    handleInputChange('facility', 'zones', newZones);
                                                                                }}
                                                                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#aaa', padding: '5px 12px', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer' }}
                                                                            >+ Add Zone</button>
                                                                        </div>
                                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                                            {(formData.facility.zones[floor.id] || []).map(zone => (
                                                                                <div key={zone.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px', border: '1px solid #222' }}>
                                                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                                                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: zoneColors[zone.type] || '#fff' }} />
                                                                                        <div>
                                                                                            <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold' }}>{zone.name}</div>
                                                                                            <div style={{ color: '#444', fontSize: '0.7rem' }}>Type: {zone.type}</div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                                                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                                            <span style={{ color: '#444', fontSize: '0.75rem' }}>Override</span>
                                                                                            <Toggle active={zone.override} onClick={() => handleZoneToggle(floor.id, zone.id)} />
                                                                                        </div>
                                                                                        {zone.override && (
                                                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                                                <span style={{ color: '#fff', fontSize: '0.8rem' }}>₹</span>
                                                                                                <Input value={zone.rate} onChange={(v) => handleZoneRateChange(floor.id, zone.id, v)} style={{ maxWidth: '60px', padding: '6px 10px', fontSize: '0.8rem' }} />
                                                                                            </div>
                                                                                        )}
                                                                                        <button 
                                                                                            onClick={() => {
                                                                                                const newZones = { ...formData.facility.zones };
                                                                                                newZones[floor.id] = newZones[floor.id].filter(z => z.id !== zone.id);
                                                                                                handleInputChange('facility', 'zones', newZones);
                                                                                            }}
                                                                                            style={{ color: '#f44336', background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0.5 }}
                                                                                        ><Trash2 size={14} /></button>
                                                                                    </div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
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
                                        <span style={{ color: '#fff', fontSize: '0.9rem' }}>Capacity Summary: <strong style={{ color: '#00E676' }}>{formData.facility.floors.reduce((acc, f) => acc + (parseInt(f.total) || 0), 0)} slots</strong> operational</span>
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

                        {/* SECTION: ADMIN ACCESS */}
                        {activeSection === 'access' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Admin Roles" subtitle="Define and manage structural access levels.">
                                    <div style={{ width: '100%', borderRadius: '15px', border: '1px solid #222', overflow: 'hidden', background: 'rgba(0,0,0,0.2)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 25px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid #222' }}>
                                            <span style={{ color: '#666', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px' }}>ROLE HIERARCHY</span>
                                            <button 
                                                onClick={() => {
                                                    const name = prompt('Enter role name:');
                                                    if (name) {
                                                        const newRole = { id: Date.now(), name, permissions: [false, false, false, false, false, false, false, false], users: 0, isDefault: false };
                                                        const newRoles = [...formData.access.roles, newRole];
                                                        handleInputChange('access', 'roles', newRoles);
                                                    }
                                                }}
                                                style={{ background: '#00E676', border: 'none', color: '#000', padding: '6px 15px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                                            >
                                                <Plus size={14} /> Create New Role
                                            </button>
                                        </div>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead style={{ background: 'rgba(255,255,255,0.01)' }}>
                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                    {['Role Name', 'Permissions', 'Assigned Users', 'Actions'].map(h => (
                                                        <th key={h} style={{ padding: '15px 25px', fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.access.roles.map(role => (
                                                    <tr key={role.id} style={{ borderBottom: '1px solid #111', transition: 'background 0.2s' }}>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#fff', fontWeight: '600' }}>{role.name}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#777' }}>{role.permissions.filter(Boolean).length} Capabilities</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.9rem', color: '#777' }}>{role.users} Users</td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <div style={{ display: 'flex', gap: '15px' }}>
                                                                <button 
                                                                    onClick={() => {
                                                                        const name = prompt('Edit role name:', role.name);
                                                                        if (name) {
                                                                            const newRoles = formData.access.roles.map(r => r.id === role.id ? { ...r, name } : r);
                                                                            handleInputChange('access', 'roles', newRoles);
                                                                        }
                                                                    }}
                                                                    style={{ background: 'transparent', border: 'none', color: '#444', cursor: 'pointer' }} title="Edit Role"
                                                                ><Edit2 size={16} /></button>
                                                                {!role.isDefault && (
                                                                    <button 
                                                                        onClick={() => {
                                                                            if (confirm('Delete this role?')) {
                                                                                const newRoles = formData.access.roles.filter(r => r.id !== role.id);
                                                                                handleInputChange('access', 'roles', newRoles);
                                                                            }
                                                                        }}
                                                                        style={{ background: 'transparent', border: 'none', color: '#f44336', cursor: 'pointer', opacity: 0.5 }} title="Delete Role"
                                                                    ><Trash2 size={16} /></button>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 2: Permission Matrix" subtitle="Granular control over specific module capabilities per role.">
                                    <div style={{ width: '100%', borderRadius: '15px', border: '1px solid #222', overflowX: 'auto', background: 'rgba(0,0,0,0.2)', position: 'relative' }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
                                            <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                    <th style={{ padding: '15px 25px', fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>Module Permissions</th>
                                                    {formData.access.roles.map(role => (
                                                        <th key={role.id} style={{ padding: '15px 25px', fontSize: '0.7rem', color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>{role.name.split(' ')[0]}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    { category: 'Dashboard', sub: 'View Analytics / Operations' },
                                                    { category: 'Tickets', sub: 'Issue / Manage / Override' },
                                                    { category: 'Gate Control', sub: 'Manual Open / Emergency' },
                                                    { category: 'Service Hub', sub: 'Car Wash / Valet Ops' },
                                                    { category: 'Security', sub: 'ANPR / CCTV / Lockdown' },
                                                    { category: 'Analytics', sub: 'Export Reports' },
                                                    { category: 'Staff Management', sub: 'Payroll / Attendance' },
                                                    { category: 'Settings', sub: 'Full System Config' }
                                                ].map((perm, pIdx) => (
                                                    <tr key={pIdx} style={{ borderBottom: '1px solid #111' }}>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: '600' }}>{perm.category}</div>
                                                            <div style={{ color: '#444', fontSize: '0.7rem' }}>{perm.sub}</div>
                                                        </td>
                                                        {formData.access.roles.map(role => (
                                                            <td key={role.id} style={{ padding: '15px 25px', textAlign: 'center' }}>
                                                                <input 
                                                                    type="checkbox" 
                                                                    checked={role.permissions[pIdx]} 
                                                                    onChange={() => {
                                                                        const newRoles = formData.access.roles.map(r => {
                                                                            if (r.id === role.id) {
                                                                                const newPerms = [...r.permissions];
                                                                                newPerms[pIdx] = !newPerms[pIdx];
                                                                                return { ...r, permissions: newPerms };
                                                                            }
                                                                            return r;
                                                                        });
                                                                        handleInputChange('access', 'roles', newRoles);
                                                                    }}
                                                                    style={{ accentColor: '#00E676', cursor: 'pointer', width: '18px', height: '18px' }} 
                                                                />
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 3: Admin User List" subtitle="Invite and manage individual administrative accounts.">
                                    <div style={{ width: '100%', borderRadius: '15px', border: '1px solid #222', overflow: 'hidden', background: 'rgba(0,0,0,0.2)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 25px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid #222' }}>
                                            <span style={{ color: '#666', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px' }}>ACTIVE ADMINISTRATORS</span>
                                            <button style={{ background: '#fff', border: 'none', color: '#000', padding: '6px 15px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                                <Plus size={14} /> Invite Admin
                                            </button>
                                        </div>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead>
                                                <tr style={{ borderBottom: '1px solid #222' }}>
                                                    {['Name', 'Role', 'Last Login', 'Status', 'Actions'].map(h => (
                                                        <th key={h} style={{ padding: '15px 25px', fontSize: '0.7rem', color: '#444', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.access.admins.map(admin => (
                                                    <tr key={admin.id} style={{ borderBottom: '1px solid #111' }}>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                                <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600' }}>{admin.name}</span>
                                                                {admin.isYou && <span style={{ padding: '2px 8px', background: '#00E676', color: '#000', borderRadius: '100px', fontSize: '0.6rem', fontWeight: '900' }}>YOU</span>}
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.85rem', color: '#777' }}>{admin.role}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.85rem', color: '#777' }}>{admin.lastLogin}</td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <span 
                                                                onClick={() => {
                                                                    const newAdmins = formData.access.admins.map(a => a.id === admin.id ? { ...a, status: a.status === 'Active' ? 'Suspended' : 'Active' } : a);
                                                                    handleInputChange('access', 'admins', newAdmins);
                                                                }}
                                                                style={{ 
                                                                    padding: '4px 10px', 
                                                                    background: admin.status === 'Active' ? 'rgba(0,230,118,0.1)' : 'rgba(244,67,54,0.1)', 
                                                                    color: admin.status === 'Active' ? '#00E676' : '#f44336', 
                                                                    borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer' 
                                                                }}
                                                            >{admin.status}</span>
                                                        </td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <div style={{ display: 'flex', gap: '15px' }}>
                                                                <button style={{ background: 'transparent', border: 'none', color: '#444', cursor: 'pointer' }} title="Edit Role"><UserCheck size={16} /></button>
                                                                <button 
                                                                    onClick={() => {
                                                                        const newAdmins = formData.access.admins.map(a => a.id === admin.id ? { ...a, status: a.status === 'Active' ? 'Suspended' : 'Active' } : a);
                                                                        handleInputChange('access', 'admins', newAdmins);
                                                                    }}
                                                                    style={{ background: 'transparent', border: 'none', color: admin.status === 'Active' ? '#444' : '#00E676', cursor: 'pointer' }} title="Toggle Status"
                                                                >
                                                                    <Power size={16} />
                                                                </button>
                                                                <button 
                                                                    onClick={() => {
                                                                        const newAdmins = formData.access.admins.filter(a => a.id !== admin.id);
                                                                        handleInputChange('access', 'admins', newAdmins);
                                                                    }}
                                                                    style={{ background: 'transparent', border: 'none', color: '#f44336', cursor: 'pointer', opacity: 0.5 }} title="Remove"
                                                                >
                                                                    <Trash2 size={16} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 4: Session Management">
                                    <FormField label="Auto Logout After Inactivity">
                                        <SelectInput options={['15min', '30min', '1hr', 'Never']} value={formData.access.sessionTimeout} onChange={(v) => handleInputChange('access', 'sessionTimeout', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Force re-login after 24 hours regardless of activity">
                                        <Toggle active={formData.access.forceRelogin24h} onClick={() => handleInputChange('access', 'forceRelogin24h', !formData.access.forceRelogin24h)} />
                                    </FormField>
                                    <FormField label="Allow multiple simultaneous sessions per admin">
                                        <Toggle active={formData.access.allowMultiSession} onClick={() => handleInputChange('access', 'allowMultiSession', !formData.access.allowMultiSession)} />
                                    </FormField>
                                    <div style={{ marginTop: '10px' }}>
                                        <button style={{ padding: '12px 25px', background: 'transparent', border: '1px solid #f44336', color: '#f44336', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <Lock size={18} /> Log Out All Active Sessions
                                        </button>
                                    </div>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: SECURITY AUTH */}
                        {activeSection === 'security' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Authentication" subtitle="Control how administrators access the facility dashboard.">
                                    <FormField label="Require Two-Factor Authentication (2FA) for all admins">
                                        <Toggle active={formData.security.mfaRequiredAll} onClick={() => handleInputChange('security', 'mfaRequiredAll', !formData.security.mfaRequiredAll)} />
                                    </FormField>
                                    <FormField label="2FA Verification Method">
                                        <div style={{ display: 'flex', gap: '25px', marginTop: '5px' }}>
                                            {['SMS OTP', 'Authenticator App', 'Both'].map(method => (
                                                <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#fff', fontSize: '0.85rem' }}>
                                                    <input 
                                                        type="radio" 
                                                        name="mfaMethod" 
                                                        checked={formData.security.mfaMethod === method} 
                                                        onChange={() => handleInputChange('security', 'mfaMethod', method)}
                                                        style={{ accentColor: '#00E676' }}
                                                    /> {method}
                                                </label>
                                            ))}
                                        </div>
                                    </FormField>
                                    <FormField label="Require 2FA for sensitive actions only" description="Applies to payments, lockdown, and record deletion">
                                        <Toggle active={formData.security.mfaSensitiveOnly} onClick={() => handleInputChange('security', 'mfaSensitiveOnly', !formData.security.mfaSensitiveOnly)} />
                                    </FormField>
                                    <FormField label="Trusted Device Period">
                                        <SelectInput options={['7 days', '30 days', 'Always ask']} value={formData.security.trustedDevicePeriod} onChange={(v) => handleInputChange('security', 'trustedDevicePeriod', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Send login alert email on new device">
                                        <Toggle active={formData.security.loginAlertNewDevice} onClick={() => handleInputChange('security', 'loginAlertNewDevice', !formData.security.loginAlertNewDevice)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 2: Password Policy" subtitle="Enforce strong credential standards across the staff.">
                                    <FormField label="Minimum Password Length">
                                        <Input type="number" value={formData.security.minPasswordLength} onChange={(v) => handleInputChange('security', 'minPasswordLength', v)} style={{ maxWidth: '120px' }} />
                                    </FormField>
                                    <FormField label="Require complex characters (Uppercase + Number + Special)">
                                        <Toggle active={formData.security.complexPassword} onClick={() => handleInputChange('security', 'complexPassword', !formData.security.complexPassword)} />
                                    </FormField>
                                    <FormField label="Password Expiry Window">
                                        <SelectInput options={['Never', '30 days', '60 days', '90 days']} value={formData.security.passwordExpiry} onChange={(v) => handleInputChange('security', 'passwordExpiry', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Prevent reuse of last 5 passwords">
                                        <Toggle active={formData.security.preventReuse} onClick={() => handleInputChange('security', 'preventReuse', !formData.security.preventReuse)} />
                                    </FormField>
                                    <FormField label="Lock account after failed attempts">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <Input type="number" value={formData.security.lockoutThreshold} onChange={(v) => handleInputChange('security', 'lockoutThreshold', v)} style={{ maxWidth: '80px', textAlign: 'center' }} />
                                            <span style={{ color: '#444', fontSize: '0.8rem' }}>Attempts before lockout</span>
                                        </div>
                                    </FormField>
                                    <FormField label="Lockout Duration">
                                        <SelectInput options={['15min', '30min', '1hr', 'Manual unlock only']} value={formData.security.lockoutDuration} onChange={(v) => handleInputChange('security', 'lockoutDuration', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 3: IP & Device Restrictions">
                                    <FormField label="Restrict admin login to whitelisted IPs only">
                                        <Toggle active={formData.security.restrictIp} onClick={() => handleInputChange('security', 'restrictIp', !formData.security.restrictIp)} />
                                    </FormField>
                                    {formData.security.restrictIp && (
                                        <FormField label="IP Whitelist (Comma separated)">
                                            <textarea 
                                                value={formData.security.ipWhitelist} 
                                                onChange={(e) => handleInputChange('security', 'ipWhitelist', e.target.value)}
                                                style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.4)', border: '1px solid #222', borderRadius: '10px', color: '#fff', fontSize: '0.9rem', outline: 'none', minHeight: '80px' }}
                                            />
                                        </FormField>
                                    )}
                                    <FormField label="Block login from unrecognized devices">
                                        <Toggle active={formData.security.blockUnrecognizedDevices} onClick={() => handleInputChange('security', 'blockUnrecognizedDevices', !formData.security.blockUnrecognizedDevices)} />
                                    </FormField>
                                    <FormField label="Alert on login from new location">
                                        <Toggle active={formData.security.alertNewLocation} onClick={() => handleInputChange('security', 'alertNewLocation', !formData.security.alertNewLocation)} />
                                    </FormField>
                                    <FormField label="Allowed Countries (Multi-select simulation)">
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                            {formData.security.allowedCountries.map(c => (
                                                <span key={c} style={{ padding: '4px 12px', background: 'rgba(0,230,118,0.1)', color: '#00E676', border: '1px solid #00E676', borderRadius: '100px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    {c} <XCircle size={14} style={{ cursor: 'pointer' }} />
                                                </span>
                                            ))}
                                            <button style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid #333', color: '#aaa', borderRadius: '100px', fontSize: '0.75rem', cursor: 'pointer' }}>+ Add</button>
                                        </div>
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 4: Audit & Monitoring">
                                    <FormField label="Log all admin actions to audit trail">
                                        <Toggle active={formData.security.logAdminActions} onClick={() => handleInputChange('security', 'logAdminActions', !formData.security.logAdminActions)} />
                                    </FormField>
                                    <FormField label="Alert super admin when Settings are changed">
                                        <Toggle active={formData.security.alertSettingsChanged} onClick={() => handleInputChange('security', 'alertSettingsChanged', !formData.security.alertSettingsChanged)} />
                                    </FormField>
                                    <FormField label="Alert on Emergency Open / Lockdown activation">
                                        <Toggle active={formData.security.alertEmergencyLockdown} onClick={() => handleInputChange('security', 'alertEmergencyLockdown', !formData.security.alertEmergencyLockdown)} />
                                    </FormField>
                                    <FormField label="Audit log retention period">
                                        <SelectInput options={['30 days', '90 days', '1 year', 'Forever']} value={formData.security.auditRetention} onChange={(v) => handleInputChange('security', 'auditRetention', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <div style={{ marginTop: '20px' }}>
                                        <button style={{ padding: '12px 25px', background: '#00E676', color: '#000', borderRadius: '10px', fontWeight: 'bold', border: 'none', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <ShieldCheck size={18} /> View Full Audit Log
                                        </button>
                                    </div>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: AUDIT LOGS */}
                        {activeSection === 'audit' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Log Retention" subtitle="Compliance and data storage policies.">
                                    <FormField label="Log Retention Period (Days)">
                                        <Input value={formData.audit.logRetention} onChange={(v) => handleInputChange('audit', 'logRetention', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <div style={{ display: 'flex', gap: '30px' }}>
                                        <FormField label="Track Client IP">
                                            <Toggle active={formData.audit.trackIp} onClick={() => handleInputChange('audit', 'trackIp', !formData.audit.trackIp)} />
                                        </FormField>
                                        <FormField label="Track Device Identity">
                                            <Toggle active={formData.audit.trackDevice} onClick={() => handleInputChange('audit', 'trackDevice', !formData.audit.trackDevice)} />
                                        </FormField>
                                    </div>
                                    <FormField label="Notify Admin on critical policy changes">
                                        <Toggle active={formData.audit.notifyCriticalChanges} onClick={() => handleInputChange('audit', 'notifyCriticalChanges', !formData.audit.notifyCriticalChanges)} />
                                    </FormField>
                                </FormGroup>

                                <FormGroup title="Section 2: Automated Exports">
                                    <FormField label="Enable Cloud Backup of Logs">
                                        <Toggle active={formData.audit.autoExportLogs} onClick={() => handleInputChange('audit', 'autoExportLogs', !formData.audit.autoExportLogs)} />
                                    </FormField>
                                    <FormField label="Export Frequency">
                                        <SelectInput options={['Daily', 'Weekly', 'Monthly']} value={formData.audit.exportFrequency} onChange={(v) => handleInputChange('audit', 'exportFrequency', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <button style={{ marginTop: '20px', padding: '12px 25px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Database size={18} /> Export Current Audit Logs (CSV)
                                    </button>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: SURVEILLANCE */}
                        {activeSection === 'surveillance' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Hardware Status" subtitle="Live connectivity of gantry and floor cameras.">
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                                        {formData.surveillance.cameraFeeds.map(cam => (
                                            <div key={cam.id} style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '15px', border: '1px solid #222' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                                    <Video size={20} color={cam.status === 'Online' ? '#00E676' : '#f44336'} />
                                                    <span style={{ fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 8px', background: cam.status === 'Online' ? 'rgba(0,230,118,0.1)' : 'rgba(244,67,54,0.1)', color: cam.status === 'Online' ? '#00E676' : '#f44336', borderRadius: '4px' }}>{cam.status}</span>
                                                </div>
                                                <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '5px' }}>{cam.name}</h4>
                                                <p style={{ color: '#444', fontSize: '0.75rem' }}>IP: {cam.ip}</p>
                                                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                                                    <button style={{ flex: 1, padding: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid #333', color: '#aaa', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer' }}>View Feed</button>
                                                    <button style={{ padding: '6px', background: 'transparent', border: '1px solid #333', color: '#444', borderRadius: '6px', cursor: 'pointer' }}><RotateCcw size={14} /></button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 2: AI Sensitivity" subtitle="Fine-tune ANPR and violation detection.">
                                    <FormField label="ANPR Detection Sensitivity">
                                        <SelectInput options={['Low', 'Medium', 'High (Recommended)', 'Ultra']} value={formData.security.anprSensitivity} onChange={(v) => handleInputChange('security', 'anprSensitivity', v)} />
                                    </FormField>
                                    <FormField label="CCTV Video Retention (Days)">
                                        <Input value={formData.security.cctvRetention} onChange={(v) => handleInputChange('security', 'cctvRetention', v)} style={{ maxWidth: '150px' }} />
                                    </FormField>
                                    <div style={{ display: 'flex', gap: '30px' }}>
                                        <FormField label="Enable ANPR Engine">
                                            <Toggle active={formData.surveillance.anprEnabled} onClick={() => handleInputChange('surveillance', 'anprEnabled', !formData.surveillance.anprEnabled)} />
                                        </FormField>
                                        <FormField label="Enable Face Detection (Beta)">
                                            <Toggle active={formData.surveillance.faceDetection} onClick={() => handleInputChange('surveillance', 'faceDetection', !formData.surveillance.faceDetection)} />
                                        </FormField>
                                    </div>
                                    <FormField label="Cloud Backup of Event Clips">
                                        <Toggle active={formData.surveillance.cloudBackup} onClick={() => handleInputChange('surveillance', 'cloudBackup', !formData.surveillance.cloudBackup)} />
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: AUDIT LOGS */}
                        {activeSection === 'audit' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Log Viewer" subtitle="Monitor all administrative activity across the platform.">
                                    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                        <div style={{ flex: 1, position: 'relative' }}>
                                            <Search size={16} color="#444" style={{ position: 'absolute', left: '15px', top: '14px' }} />
                                            <input placeholder="Search admin, action or date..." style={{ width: '100%', padding: '12px 15px 12px 45px', background: 'rgba(255,255,255,0.02)', border: '1px solid #222', borderRadius: '10px', color: '#fff', outline: 'none' }} />
                                        </div>
                                        <SelectInput options={['All Types', 'Login/Logout', 'Edit', 'Delete/Override', 'View']} style={{ width: '200px' }} />
                                        <button style={{ padding: '12px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid #222', color: '#777', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Filter size={16} /> Filters
                                        </button>
                                    </div>

                                    <div style={{ width: '100%', borderRadius: '15px', border: '1px solid var(--border-main)', overflow: 'hidden', background: 'rgba(128,128,128,0.03)' }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead style={{ background: 'rgba(128,128,128,0.05)' }}>
                                                <tr style={{ borderBottom: '1px solid var(--border-main)' }}>
                                                    {['Timestamp', 'Admin User', 'Action', 'Target', 'IP Address', 'Status'].map(h => (
                                                        <th key={h} style={{ padding: '15px 25px', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.audit.logs.map(log => (
                                                    <tr key={log.id} style={{ borderBottom: '1px solid var(--border-main)', opacity: 0.9 }}>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{log.time}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: '600' }}>{log.user}</td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <span style={{ 
                                                                padding: '4px 10px', borderRadius: '6px', fontSize: '0.65rem', fontWeight: 'bold', textTransform: 'uppercase',
                                                                background: log.type === 'Login/Logout' ? 'rgba(41,121,255,0.1)' : log.type === 'Edit' ? 'rgba(255,171,0,0.1)' : log.type === 'Delete/Override' ? 'rgba(244,67,54,0.1)' : 'rgba(0,230,118,0.1)',
                                                                color: log.type === 'Login/Logout' ? '#2979FF' : log.type === 'Edit' ? '#FFAB00' : log.type === 'Delete/Override' ? '#f44336' : '#00E676'
                                                            }}>{log.action}</span>
                                                        </td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{log.target}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{log.ip}</td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <span style={{ color: log.status === 'Success' ? '#00E676' : '#f44336', fontSize: '0.8rem' }}>{log.status}</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 2: Log Categories Toggle" subtitle="Select which system activities should be recorded in the audit trail.">
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', maxWidth: '650px' }}>
                                        {Object.keys(formData.audit.categories).map(cat => (
                                            <div key={cat} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: 'rgba(255,255,255,0.01)', border: '1px solid #222', borderRadius: '10px' }}>
                                                <span style={{ fontSize: '0.85rem', color: '#ccc', textTransform: 'capitalize' }}>{cat.replace(/([A-Z])/g, ' $1')}</span>
                                                <Toggle active={formData.audit.categories[cat]} onClick={() => handleInputChange('audit', 'categories', { ...formData.audit.categories, [cat]: !formData.audit.categories[cat] })} />
                                            </div>
                                        ))}
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 3: Retention & Export">
                                    <FormField label="Log Retention Period">
                                        <SelectInput options={['30 days', '90 days', '1 year', 'Forever']} value={formData.audit.retention} onChange={(v) => handleInputChange('audit', 'retention', v)} style={{ maxWidth: '300px' }} />
                                    </FormField>
                                    <FormField label="Auto-delete logs after retention period">
                                        <Toggle active={formData.audit.autoDelete} onClick={() => handleInputChange('audit', 'autoDelete', !formData.audit.autoDelete)} />
                                    </FormField>
                                    <FormField label="Archive logs to external storage before deletion">
                                        <Toggle active={formData.audit.archiveBeforeDelete} onClick={() => handleInputChange('audit', 'archiveBeforeDelete', !formData.audit.archiveBeforeDelete)} />
                                    </FormField>
                                    <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                                        <button 
                                            onClick={() => alert('Preparing Log Export Package (CSV/PDF)... Check your downloads folder in 5 seconds.')}
                                            style={{ padding: '12px 25px', background: '#fff', color: '#000', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                                        >
                                            <Download size={18} /> Export Logs (CSV/PDF)
                                        </button>
                                        <button 
                                            onClick={() => { if(confirm('Are you sure? This will permanently wipe all system logs.')) { const reason = prompt('Reason for log deletion:'); if(reason) alert('Logs cleared successfully. Action logged.'); } }}
                                            style={{ padding: '12px 25px', background: 'transparent', border: '1px solid #f44336', color: '#f44336', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                                        >
                                            Clear All Logs
                                        </button>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 4: Alerts">
                                    <FormField label="Alert Super Admin when a log deletion occurs">
                                        <Toggle active={formData.audit.alertOnDeletion} onClick={() => handleInputChange('audit', 'alertOnDeletion', !formData.audit.alertOnDeletion)} />
                                    </FormField>
                                    <FormField label="Alert on consecutive failed login attempts">
                                        <Toggle active={formData.audit.alertFailedLogin} onClick={() => handleInputChange('audit', 'alertFailedLogin', !formData.audit.alertFailedLogin)} />
                                    </FormField>
                                    <FormField label="Weekly audit summary email to Super Admin">
                                        <Toggle active={formData.audit.weeklySummary} onClick={() => handleInputChange('audit', 'weeklySummary', !formData.audit.weeklySummary)} />
                                    </FormField>
                                    <FormField label="Alert Email Recipients">
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            {formData.audit.alertRecipients.map(email => (
                                                <div key={email} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 15px', background: 'rgba(128,128,128,0.05)', borderRadius: '8px', border: '1px solid var(--border-main)', maxWidth: '400px' }}>
                                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>{email}</span>
                                                    <button onClick={() => handleInputChange('audit', 'alertRecipients', formData.audit.alertRecipients.filter(e => e !== email))} style={{ color: '#f44336', background: 'transparent', border: 'none', cursor: 'pointer' }}><X size={14} /></button>
                                                </div>
                                            ))}
                                            <button style={{ alignSelf: 'flex-start', color: 'var(--accent)', fontSize: '0.8rem', background: 'transparent', border: 'none', cursor: 'pointer' }}>+ Add Email Address</button>
                                        </div>
                                    </FormField>
                                </FormGroup>
                            </div>
                        )}

                        {/* SECTION: CCTV & ANPR */}
                        {activeSection === 'surveillance' && (
                            <div className="animate-fade-in">
                                <FormGroup title="Section 1: Camera Management" subtitle="Configure and monitor optical hardware health.">
                                    <div style={{ width: '100%', borderRadius: '15px', border: '1px solid var(--border-main)', overflow: 'hidden', background: 'rgba(128,128,128,0.03)' }}>
                                        <div style={{ padding: '15px 25px', borderBottom: '1px solid var(--border-main)', display: 'flex', justifyContent: 'space-between', background: 'rgba(128,128,128,0.05)' }}>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1px' }}>HARDWARE STATUS</span>
                                            <button 
                                                onClick={() => { const name = prompt('New Camera Name:'); if(name) alert('Camera registered to DHCP. Finalizing encryption...'); }}
                                                style={{ background: 'var(--accent)', border: 'none', color: '#000', padding: '6px 15px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold' }}
                                            >+ Add Camera</button>
                                        </div>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                            <thead style={{ background: 'rgba(128,128,128,0.05)' }}>
                                                <tr style={{ borderBottom: '1px solid var(--border-main)' }}>
                                                    {['Camera ID', 'Name', 'Location', 'Type', 'Status', 'Actions'].map(h => (
                                                        <th key={h} style={{ padding: '15px 25px', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>{h}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {formData.surveillance.cameras.map(cam => (
                                                    <tr key={cam.id} style={{ borderBottom: '1px solid var(--border-main)' }}>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{cam.id}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: '600' }}>{cam.name}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{cam.location}</td>
                                                        <td style={{ padding: '15px 25px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{cam.type}</td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#f44336' : '#FFAB00' }} />
                                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>{cam.status}</span>
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '15px 25px' }}>
                                                            <div style={{ display: 'flex', gap: '15px' }}>
                                                                <button 
                                                                    onClick={() => alert(`Connecting to ${cam.name} stream... Buffer success. [Status: ${cam.status}]`)}
                                                                    style={{ color: 'var(--accent)', background: 'transparent', border: 'none', cursor: 'pointer' }}
                                                                ><Video size={16} /></button>
                                                                <button 
                                                                    onClick={() => alert(`Configuring hardware parameters for ${cam.id}...`)}
                                                                    style={{ color: 'var(--text-muted)', background: 'transparent', border: 'none', cursor: 'pointer' }}
                                                                ><Edit2 size={16} /></button>
                                                                <button 
                                                                    onClick={() => { if(confirm(`Power cycle ${cam.name}?`)) alert('Hardware rebooting...'); }}
                                                                    style={{ color: '#f44336', background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0.5 }}
                                                                ><Power size={16} /></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 2: ANPR Configuration" subtitle="Fine-tune Automated Number Plate Recognition protocols.">
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', maxWidth: '900px' }}>
                                        <div>
                                            <FormField label="Enable ANPR at Entry Gates">
                                                <Toggle active={formData.surveillance.anpr.enableEntry} onClick={() => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, enableEntry: !formData.surveillance.anpr.enableEntry })} />
                                            </FormField>
                                            <FormField label="Enable ANPR at Exit Gates">
                                                <Toggle active={formData.surveillance.anpr.enableExit} onClick={() => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, enableExit: !formData.surveillance.anpr.enableExit })} />
                                            </FormField>
                                            <FormField label="Match Confidence Threshold" description="Plates identified below this score trigger manual review.">
                                                <Slider value={formData.surveillance.anpr.confidence} min={85} max={99} unit="%" onChange={(v) => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, confidence: v })} />
                                            </FormField>
                                        </div>
                                        <div>
                                            <FormField label="Auto-flag low confidence plates">
                                                <Toggle active={formData.surveillance.anpr.flagLowConfidence} onClick={() => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, flagLowConfidence: !formData.surveillance.anpr.flagLowConfidence })} />
                                            </FormField>
                                            <FormField label="Cross-check National Database">
                                                <Toggle active={formData.surveillance.anpr.stolenCheck} onClick={() => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, stolenCheck: !formData.surveillance.anpr.stolenCheck })} />
                                            </FormField>
                                            <FormField label="Database Sync Frequency">
                                                <SelectInput options={['Real-time', 'Every 6hrs', 'Daily']} value={formData.surveillance.anpr.syncFreq} onChange={(v) => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, syncFreq: v })} />
                                            </FormField>
                                            <FormField label="Block Blacklisted Plates automatically">
                                                <Toggle active={formData.surveillance.anpr.blockBlacklist} onClick={() => handleInputChange('surveillance', 'anpr', { ...formData.surveillance.anpr, blockBlacklist: !formData.surveillance.anpr.blockBlacklist })} />
                                            </FormField>
                                        </div>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 3: Recording Settings">
                                    <div style={{ maxWidth: '650px' }}>
                                        <FormField label="Recording Mode">
                                            <SelectInput options={['Continuous', 'Motion-triggered', 'Schedule-based']} value={formData.surveillance.recording.mode} onChange={(v) => handleInputChange('surveillance', 'recording', { ...formData.surveillance.recording, mode: v })} />
                                        </FormField>
                                        <FormField label="Video Retention Period">
                                            <SelectInput options={['7 days', '14 days', '30 days', '90 days']} value={formData.surveillance.recording.retention} onChange={(v) => handleInputChange('surveillance', 'recording', { ...formData.surveillance.recording, retention: v })} />
                                        </FormField>
                                        <FormField label="Auto-delete footage after retention">
                                            <Toggle active={formData.surveillance.recording.autoDelete} onClick={() => handleInputChange('surveillance', 'recording', { ...formData.surveillance.recording, autoDelete: !formData.surveillance.recording.autoDelete })} />
                                        </FormField>
                                        <FormField label="Storage Consumption">
                                            <div style={{ marginTop: '10px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8rem' }}>
                                                    <span style={{ color: '#444' }}>{formData.surveillance.recording.storageUsed} GB used</span>
                                                    <span style={{ color: '#777' }}>Total: {formData.surveillance.recording.storageTotal} GB</span>
                                                </div>
                                                <div style={{ height: '6px', background: '#111', borderRadius: '3px', overflow: 'hidden' }}>
                                                    <div style={{ height: '100%', background: '#00E676', width: `${(formData.surveillance.recording.storageUsed / formData.surveillance.recording.storageTotal) * 100}%`, boxShadow: '0 0 10px rgba(0,230,118,0.3)' }} />
                                                </div>
                                            </div>
                                        </FormField>
                                        <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
                                            <FormField label="Alert on >80% usage">
                                                <Toggle active={formData.surveillance.recording.alertThreshold} onClick={() => handleInputChange('surveillance', 'recording', { ...formData.surveillance.recording, alertThreshold: !formData.surveillance.recording.alertThreshold })} />
                                            </FormField>
                                            <FormField label="Backup to Cloud">
                                                <Toggle active={formData.surveillance.recording.cloudBackup} onClick={() => handleInputChange('surveillance', 'recording', { ...formData.surveillance.recording, cloudBackup: !formData.surveillance.recording.cloudBackup })} />
                                            </FormField>
                                        </div>
                                    </div>
                                </FormGroup>

                                <FormGroup title="Section 4: Surveillance Alerts">
                                    <div style={{ maxWidth: '650px' }}>
                                        <FormField label="AI Threat Detection (Tailgating/Loitering)">
                                            <Toggle active={formData.surveillance.threats.aiDetection} onClick={() => handleInputChange('surveillance', 'threats', { ...formData.surveillance.threats, aiDetection: !formData.surveillance.threats.aiDetection })} />
                                        </FormField>
                                        <FormField label="Detection Sensitivity">
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                {['Low', 'Medium', 'High'].map(level => (
                                                    <button 
                                                        key={level}
                                                        onClick={() => handleInputChange('surveillance', 'threats', { ...formData.surveillance.threats, sensitivity: level })}
                                                        style={{ 
                                                            padding: '8px 20px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer',
                                                            background: formData.surveillance.threats.sensitivity === level ? 'rgba(0,230,118,0.1)' : 'rgba(255,255,255,0.02)',
                                                            border: `1px solid ${formData.surveillance.threats.sensitivity === level ? '#00E676' : '#222'}`,
                                                            color: formData.surveillance.threats.sensitivity === level ? '#00E676' : '#444'
                                                        }}
                                                    >{level}</button>
                                                ))}
                                            </div>
                                        </FormField>
                                        <FormField label="Alert security staff on detection">
                                            <Toggle active={formData.surveillance.threats.alertSecurity} onClick={() => handleInputChange('surveillance', 'threats', { ...formData.surveillance.threats, alertSecurity: !formData.surveillance.threats.alertSecurity })} />
                                        </FormField>
                                        <FormField label="Alert Response Timeout (Mins)" description="Escalate if unacknowledged after this time.">
                                            <Input value={formData.surveillance.threats.responseTimeout} onChange={(v) => handleInputChange('surveillance', 'threats', { ...formData.surveillance.threats, responseTimeout: v })} style={{ maxWidth: '100px' }} />
                                        </FormField>
                                        <FormField label="Auto-save clip when threat detected">
                                            <Toggle active={formData.surveillance.threats.autoSaveClip} onClick={() => handleInputChange('surveillance', 'threats', { ...formData.surveillance.threats, autoSaveClip: !formData.surveillance.threats.autoSaveClip })} />
                                        </FormField>
                                    </div>
                                </FormGroup>
                            </div>
                        )}
                    </div>

                    {/* STICKY ACTION BAR */}
                    <div style={{ 
                        position: 'absolute', bottom: '0', left: '0', right: '0', padding: '30px 60px', background: 'var(--bg-panel)', 
                        backdropFilter: 'blur(20px)', borderTop: '1px solid var(--border-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1000,
                        boxShadow: '0 -20px 50px rgba(0,0,0,0.3)'
                    }}>
                        <button 
                            onClick={handleResetToFactory}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(244,67,54,0.08)'; e.currentTarget.style.borderColor = '#f44336'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(244,67,54,0.3)'; }}
                            style={{ 
                                background: 'transparent', border: '1px solid rgba(244,67,54,0.3)', color: '#f44336', 
                                padding: '12px 24px', borderRadius: '14px', fontSize: '0.8rem', fontWeight: '800', 
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', letterSpacing: '0.5px', textTransform: 'uppercase'
                            }}
                        >
                            <RotateCcw size={16} /> Reset Default
                        </button>
                        
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <button 
                                onClick={handleDiscard}
                                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = '#555'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.transform = 'translateY(0)'; }}
                                style={{ 
                                    padding: '14px 32px', background: 'rgba(255,255,255,0.02)', border: '1px solid #333', color: '#ccc', borderRadius: '14px', 
                                    fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    display: 'flex', alignItems: 'center', gap: '10px'
                                }}
                            >
                                Discard Changes
                            </button>
                            
                            <button 
                                onClick={handleSave}
                                disabled={isSaving}
                                onMouseEnter={(e) => { if(!isSaving) { e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'; e.currentTarget.style.boxShadow = `0 12px 35px var(--accent-glow-strong)`; } }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = `0 8px 25px var(--accent-glow)`; }}
                                style={{ 
                                    padding: '14px 50px', background: `linear-gradient(135deg, var(--accent) 0%, var(--accent) 100%)`, color: '#000', border: 'none', borderRadius: '14px', 
                                    fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', 
                                    boxShadow: `0 8px 25px var(--accent-glow)`, fontSize: '0.95rem', opacity: isSaving ? 0.7 : 1,
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', letterSpacing: '0.3px'
                                }}
                            >
                                {isSaving ? <Activity size={20} className="animate-spin" /> : <Save size={20} />}
                                {isSaving ? 'UPDATING...' : 'SAVE CHANGES'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
