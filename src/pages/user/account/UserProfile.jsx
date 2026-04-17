import React, { useState } from 'react';
import { 
    Settings, Bell, CreditCard, Smartphone, MonitorSmartphone, 
    ShieldAlert, Database, DownloadCloud, Trash2, MessageSquare, 
    Phone, User, ShieldCheck, ChevronRight, Camera, LogOut,
    Moon, Sun, Monitor
} from 'lucide-react';
import { useUser } from '../../../context/UserContext';

const UserProfile = () => {
    const { 
        user, 
        preferences, 
        notifications, 
        isLoading,
        updateProfile, 
        updateAvatar,
        updatePreferences, 
        toggleBusinessMode, 
        toggleNotificationSetting,
        updateNotificationChannel,
        logout,
        deleteAccount
    } = useUser();

    const [activeSection, setActiveSection] = useState('account');

    // MOCK DATA FOR SELECTS
    const LOCATIONS = [
        { id: 'TRP MALL', label: 'Phoenix Palladium' },
        { id: 'ALPHA-TECH', label: 'Tech Park Alpha' },
        { id: 'WEST-END', label: 'West End Square' }
    ];

    const VEHICLES = [
        { id: 'GJ-01-AB-1234', label: 'Tesla Model 3' },
        { id: 'MH-02-CP-9999', label: 'Honda City' }
    ];

    // UI Utility Styles
    const inputStyle = {
        width: '100%',
        padding: '12px',
        background: 'var(--input-bg)',
        border: '1px solid var(--input-border)',
        borderRadius: '8px',
        color: 'var(--text-primary)',
        outline: 'none',
        marginTop: '8px',
        fontSize: '0.9rem',
        transition: '0.3s'
    };

    const sectionLinkStyle = (id) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: '0.2s',
        color: activeSection === id ? '#00E676' : 'var(--text-secondary)',
        background: activeSection === id ? 'rgba(0, 230, 118, 0.05)' : 'transparent',
        fontWeight: activeSection === id ? 'bold' : '500',
        borderLeft: activeSection === id ? '3px solid #00E676' : '3px solid transparent',
        marginBottom: '4px'
    });

    // Custom Brand Toggle
    const CyberToggle = ({ checked, onChange }) => (
        <label style={{ position: 'relative', display: 'inline-block', width: '40px', height: '22px', cursor: 'pointer' }}>
            <input type="checkbox" checked={checked} onChange={onChange} style={{ opacity: 0, width: 0, height: 0 }} />
            <span style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: checked ? '#00E676' : 'var(--glass-border)',
                borderRadius: '34px', transition: '0.4s'
            }}>
                <span style={{
                    position: 'absolute', height: '16px', width: '16px', left: checked ? '21px' : '3px', bottom: '3px',
                    backgroundColor: 'white', borderRadius: '50%', transition: '0.4s'
                }}></span>
            </span>
        </label>
    );

    const SettingsRow = ({ title, subtitle, action }) => (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '1.25rem 0',
            borderBottom: '1px solid var(--glass-border)'
        }}>
            <div style={{ flex: 1 }}>
                <div style={{ color: 'var(--text-primary)', fontWeight: '500', fontSize: '0.95rem' }}>{title}</div>
                {subtitle && <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '2px' }}>{subtitle}</div>}
            </div>
            <div>{action}</div>
        </div>
    );

    const handleAvatarClick = () => {
        const url = window.prompt("Enter new avatar URL:", user.avatar);
        if (url) updateAvatar(url);
    };

    if (isLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', flexDirection: 'column', gap: '20px' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid rgba(0, 230, 118, 0.2)', borderTop: '3px solid #00E676', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                <h2 style={{ color: '#00E676', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: 'bold' }}>INITIALIZING COMMAND CENTER...</h2>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '3rem', paddingBottom: '4rem' }}>
            
            {/* --- LEFT SIDEBAR NAV --- */}
            <div style={{ width: '280px', flexShrink: 0 }}>
                {/* Profile Identity Card */}
                <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
                    <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 1.5rem auto' }} onClick={handleAvatarClick}>
                        <div style={{
                            width: '100%', height: '100%', borderRadius: '50%',
                            background: `url(${user.avatar}) center/cover`,
                            border: `3px solid ${user.tier === 'Gold' ? '#FFD700' : '#00E676'}`,
                            boxShadow: `0 0 20px ${user.tier === 'Gold' ? '#FFD70040' : '#00E67640'}`
                        }} />
                        <div style={{
                            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                            borderRadius: '50%', background: 'rgba(0,0,0,0.5)', display: 'flex', 
                            alignItems: 'center', justifyContent: 'center', opacity: 0, transition: '0.3s',
                            cursor: 'pointer'
                        }} onMouseEnter={e => e.currentTarget.style.opacity = 1} onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                            <Camera color="#fff" size={24} />
                        </div>
                    </div>
                    <h2 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: '800', margin: '0 0 4px 0' }}>{user.name}</h2>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <span style={{ 
                            background: user.tier === 'Gold' ? '#FFD700' : '#00E676', 
                            color: '#000', padding: '2px 10px', borderRadius: '12px', 
                            fontSize: '0.65rem', fontWeight: '900', letterSpacing: '1px' 
                        }}>
                             {user.tier.toUpperCase()} MEMBER
                        </span>
                    </div>
                </div>

                {/* Nav Links */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={sectionLinkStyle('account')} onClick={() => setActiveSection('account')}>
                        <User size={18} /> Account
                    </div>
                    <div style={sectionLinkStyle('preferences')} onClick={() => setActiveSection('preferences')}>
                        <Settings size={18} /> Preferences
                    </div>
                    <div style={sectionLinkStyle('notifications')} onClick={() => setActiveSection('notifications')}>
                        <Bell size={18} /> Notifications
                    </div>
                    <div style={sectionLinkStyle('security')} onClick={() => setActiveSection('security')}>
                        <ShieldCheck size={18} /> Security & Privacy
                    </div>
                </div>
            </div>

            {/* --- RIGHT CONTENT AREA --- */}
            <div style={{ flex: 1 }}>
                <header style={{ marginBottom: '2.5rem' }}>
                    <h1 style={{ color: 'var(--text-primary)', fontSize: '2.2rem', fontWeight: 'bold', margin: '0 0 4px 0' }}>
                        {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} Settings
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Manage your account security and global parking preferences.</p>
                </header>

                <div className="glass-card" style={{ padding: '2.5rem', minHeight: '500px' }}>
                    {/* SECTION: ACCOUNT */}
                    {activeSection === 'account' && (
                        <div className="animate-fade-in">
                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>CORE IDENTITY</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div><label style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>FULL NAME</label><input type="text" value={user.name} onChange={(e) => updateProfile({ name: e.target.value })} style={inputStyle} /></div>
                                <div><label style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>PHONE NUMBER</label><input type="text" value={user.phone} onChange={(e) => updateProfile({ phone: e.target.value })} style={inputStyle} /></div>
                            </div>
                            
                            <SettingsRow 
                                title="Business Profile" 
                                subtitle="Switch to GST-enabled invoicing" 
                                action={<CyberToggle checked={user.isBusiness} onChange={toggleBusinessMode} />} 
                            />
                            {user.isBusiness && (
                                <div style={{ background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px', marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                                    <input 
                                        placeholder="Company Name" 
                                        value={user.businessDetails?.company} 
                                        onChange={(e) => updateProfile({ businessDetails: { company: e.target.value } })}
                                        style={{ ...inputStyle, marginTop: 0 }} 
                                    />
                                    <input 
                                        placeholder="GSTIN" 
                                        value={user.businessDetails?.gstin} 
                                        onChange={(e) => updateProfile({ businessDetails: { gstin: e.target.value } })}
                                        style={{ ...inputStyle, marginTop: 0 }} 
                                    />
                                </div>
                            )}
                            <SettingsRow title="Primary Email" subtitle={user.email} action={<ChevronRight color="#444" />} />
                        </div>
                    )}

                    {/* SECTION: PREFERENCES */}
                    {activeSection === 'preferences' && (
                        <div className="animate-fade-in">
                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>SYSTEM THEME</h4>
                            
                            {/* Theme Selector Pills */}
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                                {[
                                    { id: 'dark', label: 'Dark', icon: Moon },
                                    { id: 'light', label: 'Light', icon: Sun },
                                    { id: 'system', label: 'System', icon: Monitor }
                                ].map(t => (
                                    <div 
                                        key={t.id}
                                        onClick={() => updatePreferences('theme', t.id)}
                                        style={{
                                            flex: 1,
                                            padding: '12px',
                                            borderRadius: '12px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '6px',
                                            transition: '0.2s',
                                            border: preferences.theme === t.id ? '1px solid #00E676' : '1px solid var(--glass-border)',
                                            background: preferences.theme === t.id ? 'rgba(0, 230, 118, 0.05)' : 'var(--sidebar-active-bg)',
                                            color: preferences.theme === t.id ? '#00E676' : 'var(--text-secondary)'
                                        }}
                                        onMouseEnter={e => !preferences.theme === t.id && (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
                                        onMouseLeave={e => !preferences.theme === t.id && (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)')}
                                    >
                                        <t.icon size={18} />
                                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{t.id.toUpperCase()}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Live Preview Strip */}
                            <div style={{ 
                                width: '100%', 
                                height: '24px', 
                                background: preferences.theme === 'light' ? '#eee' : '#111', 
                                borderRadius: '6px', 
                                marginBottom: '2.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 8px',
                                gap: '8px',
                                border: '1px solid rgba(255,255,255,0.05)',
                                transition: '0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                            }}>
                                <div style={{ width: '12px', height: '4px', background: '#00E676', borderRadius: '2px' }} />
                                <div style={{ width: '40px', height: '4px', background: preferences.theme === 'light' ? '#ccc' : '#333', borderRadius: '2px' }} />
                                <div style={{ marginLeft: 'auto', width: '8px', height: '8px', borderRadius: '50%', background: '#00E676' }} />
                            </div>

                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>AUTOPILOT & ALGORITHMS</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div>
                                    <label style={{ color: '#666', fontSize: '0.75rem' }}>BASE LOCATION</label>
                                    <select 
                                        value={preferences.defaultLocation} 
                                        onChange={(e) => updatePreferences('defaultLocation', e.target.value)}
                                        style={inputStyle}
                                    >
                                        {LOCATIONS.map(loc => <option key={loc.id} value={loc.id} style={{ background: '#1a1a1a' }}>{loc.label}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label style={{ color: '#666', fontSize: '0.75rem' }}>DEFAULT VEHICLE</label>
                                    <select 
                                        value={preferences.defaultVehicle} 
                                        onChange={(e) => updatePreferences('defaultVehicle', e.target.value)}
                                        style={inputStyle}
                                    >
                                        {VEHICLES.map(v => <option key={v.id} value={v.id} style={{ background: '#1a1a1a' }}>{v.label}</option>)}
                                    </select>
                                </div>
                            </div>
                            <SettingsRow title="Accessible Parking" subtitle="Prioritize Blue slots near elevators" action={<CyberToggle checked={preferences.accessibility} onChange={() => updatePreferences('accessibility', !preferences.accessibility)} />} />
                            <SettingsRow title="ANPR Direct Entry" subtitle="Speed up entry via camera recognition" action={<CyberToggle checked={preferences.anprConsent} onChange={() => updatePreferences('anprConsent', !preferences.anprConsent)} />} />
                        </div>
                    )}

                    {/* SECTION: NOTIFICATIONS */}
                    {activeSection === 'notifications' && (
                        <div className="animate-fade-in">
                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1rem' }}>CHANNELS</h4>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '2.5rem' }}>
                                {['Push', 'SMS', 'WhatsApp'].map(ch => (
                                    <button 
                                        key={ch} 
                                        onClick={() => updateNotificationChannel(ch)}
                                        style={{ 
                                            padding: '8px 20px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'BOLD',
                                            background: notifications.channels.includes(ch) ? '#00E676' : 'rgba(255,255,255,0.05)',
                                            color: notifications.channels.includes(ch) ? '#000' : '#888', border: 'none', cursor: 'pointer'
                                        }}
                                    >
                                        {ch}
                                    </button>
                                ))}
                            </div>
                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1rem' }}>ALERTS</h4>
                            <SettingsRow title="Session Expiry" subtitle="15-min warning before expiry" action={<CyberToggle checked={notifications.settings.timeWarnings} onChange={() => toggleNotificationSetting('timeWarnings')} />} />
                            <SettingsRow title="Wallet Threshold" subtitle="Alert when balance drops below ₹100" action={<CyberToggle checked={notifications.settings.walletHealth} onChange={() => toggleNotificationSetting('walletHealth')} />} />
                            <SettingsRow title="Gate Events" subtitle="Notify on Entry/Exit events" action={<CyberToggle checked={notifications.settings.securityAlerts} onChange={() => toggleNotificationSetting('securityAlerts')} />} />
                        </div>
                    )}

                    {/* SECTION: SECURITY */}
                    {activeSection === 'security' && (
                        <div className="animate-fade-in">
                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>BIOMETRIC & FA</h4>
                            <SettingsRow title="Biometric Lock" subtitle="Require FaceID for app entry" action={<CyberToggle checked={preferences.biometrics} onChange={() => updatePreferences('biometrics', !preferences.biometrics)} />} />
                            <SettingsRow title="Two-Factor (2FA)" subtitle="OTP required for wallet deductions" action={<CyberToggle checked={preferences.twoFactor} onChange={() => updatePreferences('twoFactor', !preferences.twoFactor)} />} />
                            
                            <h4 style={{ color: '#00E676', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', margin: '2rem 0 1rem 0' }}>SESSIONS</h4>
                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: '12px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                                    <Smartphone size={20} color="#00E676" />
                                    <div>
                                        <div style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>iPhone 12 Pro (iOS 18)</div>
                                        <div style={{ color: '#444', fontSize: '0.7rem' }}>Active Now • Mumbai, India</div>
                                    </div>
                                </div>
                                <button style={{ width: '100%', padding: '10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#888', borderRadius: '8px', fontSize: '0.8rem', cursor: 'pointer' }}>
                                    Session Management <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* --- DANGER ZONE (DETERMINISTIC AT BOTTOM) --- */}
                <div style={{ marginTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2.5rem' }}>
                     <h4 style={{ color: '#ff5252', fontSize: '0.75rem', fontWeight: '900', letterSpacing: '1.5px', marginBottom: '1.5rem' }}>DANGER ZONE</h4>
                     <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <div 
                            style={{ flex: 1, padding: '1.25rem', background: 'rgba(239, 68, 68, 0.03)', border: '1px solid rgba(239, 68, 68, 0.1)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                            onClick={() => deleteAccount()}
                        >
                            <div>
                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>Delete Account</div>
                                <div style={{ color: '#666', fontSize: '0.75rem' }}>Permanently erase all data</div>
                            </div>
                            <Trash2 color="#ff5252" size={20} />
                        </div>
                        <div 
                            style={{ flex: 1, padding: '1.25rem', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                            onClick={() => logout()}
                        >
                            <div>
                                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '0.95rem' }}>Account Logout</div>
                                <div style={{ color: '#666', fontSize: '0.75rem' }}>Sign out of this session</div>
                            </div>
                            <LogOut color="#888" size={20} />
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
