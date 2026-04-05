import React from 'react';
import { User, Lock, Bell, LogOut, ShieldAlert, MonitorSmartphone, Key, Smartphone, FileText, Database, Phone, MessageSquare, CreditCard, MapPin, ParkingCircle, CarFront, DownloadCloud, Trash2, HelpCircle, Settings } from 'lucide-react';
import { useUser } from '../../../context/UserContext';

const UserProfile = () => {
    const { 
        user, 
        preferences, 
        notifications, 
        updateProfile, 
        updatePreferences, 
        toggleBusinessMode,
        updateNotificationChannel,
        toggleNotificationSetting
    } = useUser();

    const inputStyle = {
        width: '100%',
        padding: '12px',
        background: 'rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        color: '#fff',
        outline: 'none',
        marginTop: '8px',
        transition: 'border-color 0.3s'
    };

    const labelStyle = { color: '#888', fontSize: '0.85rem' };
    const sectionTitleStyle = { color: '#fff', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' };

    // Custom Generic Toggle Component
    const CyberToggle = ({ checked, onChange }) => (
        <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px', cursor: 'pointer' }}>
            <input type="checkbox" checked={checked} onChange={onChange} style={{ opacity: 0, width: 0, height: 0 }} />
            <span style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: checked ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                borderRadius: '34px', transition: '0.4s'
            }}>
                <span style={{
                    position: 'absolute', height: '18px', width: '18px', left: checked ? '22px' : '3px', bottom: '3px',
                    backgroundColor: 'white', borderRadius: '50%', transition: '0.4s'
                }}></span>
            </span>
        </label>
    );

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '4rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem' }}>User Command Center</h1>
            <p style={{ color: '#888', marginBottom: '2rem' }}>Manage your identity, security, and global parking preferences.</p>

            {/* 1. Identity & Account Details */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{
                        position: 'relative', width: '100px', height: '100px', borderRadius: '50%',
                        background: `url(${user.avatar}) center/cover`,
                        border: `3px solid ${user.tier === 'Gold' ? '#FFD700' : '#3b82f6'}`,
                        boxShadow: `0 0 20px ${user.tier === 'Gold' ? '#FFD70080' : '#3b82f680'}`
                    }}>
                        <div style={{ position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', background: user.tier === 'Gold' ? '#FFD700' : '#3b82f6', color: '#000', padding: '2px 10px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                            {user.tier} Tier
                        </div>
                    </div>
                    <div style={{ flex: 1 }}>
                        <h2 style={{ fontSize: '1.8rem', color: '#fff', margin: '0 0 5px 0' }}>{user.name}</h2>
                        <p style={{ color: '#888', margin: 0 }}>{user.email}</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={labelStyle}>Full Name</label>
                        <input 
                            type="text" 
                            value={user.name} 
                            onChange={(e) => updateProfile({ name: e.target.value })}
                            style={inputStyle} 
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Phone Number</label>
                        <input 
                            type="tel" 
                            value={user.phone} 
                            onChange={(e) => updateProfile({ phone: e.target.value })}
                            style={inputStyle} 
                        />
                    </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: user.isBusiness ? '1rem' : 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><CreditCard color="#a855f7" /> <div style={{ color: '#fff' }}>Enable Business Profile</div></div>
                        <CyberToggle checked={user.isBusiness} onChange={toggleBusinessMode} />
                    </div>
                    {user.isBusiness && (
                        <div className="animate-slide-down" style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ flex: 1 }}>
                                <input 
                                    type="text" 
                                    placeholder="Company Name" 
                                    value={user.businessDetails?.company || ''}
                                    onChange={(e) => updateProfile({ businessDetails: { ...user.businessDetails, company: e.target.value } })}
                                    style={inputStyle} 
                                />
                            </div>
                            <div style={{ flex: 1 }}>
                                <input 
                                    type="text" 
                                    placeholder="GSTIN (Optional)" 
                                    value={user.businessDetails?.gstin || ''}
                                    onChange={(e) => updateProfile({ businessDetails: { ...user.businessDetails, gstin: e.target.value } })}
                                    style={inputStyle} 
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 2. System & Parking Preferences */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={sectionTitleStyle}><Settings color="#60a5fa" /> System Preferences</h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                        <label style={labelStyle}>Default Base Location</label>
                        <select 
                            value={preferences.defaultLocation}
                            onChange={(e) => updatePreferences('defaultLocation', e.target.value)}
                            style={{ ...inputStyle, appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23FFFFFF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right .7em top 50%', backgroundSize: '.65em auto' }}
                        >
                            <option value="TRP MALL">Phoenix Palladium Mall</option>
                            <option value="ALPHA-TECH">Tech Park Alpha</option>
                        </select>
                    </div>
                    <div>
                        <label style={labelStyle}>Default Vehicle Link</label>
                        <select 
                            value={preferences.defaultVehicle}
                            onChange={(e) => updatePreferences('defaultVehicle', e.target.value)}
                            style={{ ...inputStyle, appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23FFFFFF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right .7em top 50%', backgroundSize: '.65em auto' }}
                        >
                            <option value="GJ-01-AB-1234">GJ-01-AB-1234 (Tesla)</option>
                            <option value="MH-02-CP-9999">MH-02-CP-9999 (Honda)</option>
                        </select>
                    </div>
                </div>

                <div style={{ background: preferences.accessibility ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.02)', border: preferences.accessibility ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.3s' }}>
                    <div>
                        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1rem' }}>Require Accessible Parking</div>
                        <div style={{ color: '#888', fontSize: '0.85rem' }}>Algorithm will prioritize Blue slots near elevators</div>
                    </div>
                    <CyberToggle checked={preferences.accessibility} onChange={() => updatePreferences('accessibility', !preferences.accessibility)} />
                </div>
            </div>

            {/* 3. Notification Matrix */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={sectionTitleStyle}><Bell color="#f59e0b" /> Notification Matrix</h3>

                <div style={{ marginBottom: '2rem' }}>
                    <p style={labelStyle}>Channel Preferences</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {['Push', 'SMS', 'WhatsApp'].map((ch) => (
                            <button 
                                key={ch} 
                                onClick={() => updateNotificationChannel(ch)}
                                style={{ 
                                    padding: '6px 16px', 
                                    borderRadius: '20px', 
                                    background: notifications.channels.includes(ch) ? '#f59e0b' : 'rgba(255,255,255,0.05)', 
                                    color: notifications.channels.includes(ch) ? '#000' : '#888', 
                                    border: 'none', 
                                    fontWeight: 'bold', 
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {ch}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {[
                        { id: 'timeWarnings', label: 'Time Warnings', desc: 'Alert me 15 minutes before session expiry' },
                        { id: 'walletHealth', label: 'Wallet Health', desc: 'Notify when balance drops below ₹100' },
                        { id: 'serviceHub', label: 'Service Hub', desc: 'Ping when Car Wash is finished or EV is charged' },
                        { id: 'securityAlerts', label: 'Security Alerts', desc: 'Notify if vehicle exits the lot unexpectedly' }
                    ].map((item) => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ color: '#fff', fontWeight: 'bold' }}>{item.label}</div>
                                <div style={{ color: '#888', fontSize: '0.85rem' }}>{item.desc}</div>
                            </div>
                            <CyberToggle checked={notifications.settings[item.id]} onChange={() => toggleNotificationSetting(item.id)} />
                        </div>
                    ))}
                </div>
            </div>

            {/* 4. Security & Access */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={sectionTitleStyle}><ShieldAlert color="#ef4444" /> Security & Access</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div><div style={{ color: '#fff', fontWeight: 'bold' }}>Biometric Lock</div><div style={{ color: '#888', fontSize: '0.85rem' }}>Require Face ID / Fingerprint for app entry</div></div>
                        <CyberToggle checked={preferences.biometrics} onChange={() => updatePreferences('biometrics', !preferences.biometrics)} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div><div style={{ color: '#fff', fontWeight: 'bold' }}>Two-Factor Authentication (2FA)</div><div style={{ color: '#888', fontSize: '0.85rem' }}>Require OTP for wallet changes</div></div>
                        <CyberToggle checked={preferences.twoFactor} onChange={() => updatePreferences('twoFactor', !preferences.twoFactor)} />
                    </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <p style={{ color: '#fff', fontWeight: 'bold', marginBottom: '1rem' }}>Active Devices</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1rem' }}>
                        <Smartphone color="#10b981" />
                        <div style={{ flex: 1 }}>
                            <div style={{ color: '#fff' }}>iPhone 12 Pro (iOS 18)</div>
                            <div style={{ color: '#10b981', fontSize: '0.75rem' }}>Active Now • Mumbai, India</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1.5rem', opacity: 0.6 }}>
                        <MonitorSmartphone color="#888" />
                        <div style={{ flex: 1 }}>
                            <div style={{ color: '#fff' }}>Windows 11 HP Envy</div>
                            <div style={{ color: '#888', fontSize: '0.75rem' }}>Last seen 2 hours ago</div>
                        </div>
                    </div>
                    <button style={{ width: '100%', padding: '10px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Log Out of All Other Devices
                    </button>
                </div>
            </div>

            {/* 5. Privacy & Data Control */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 style={sectionTitleStyle}><Database color="#a855f7" /> Privacy & Data Control</h3>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                        <div style={{ color: '#fff', fontWeight: 'bold' }}>ANPR Data Consent</div>
                        <div style={{ color: '#888', fontSize: '0.85rem', maxWidth: '400px' }}>Allow cameras to store license plate data for 30 days for faster barrier entry.</div>
                    </div>
                    <CyberToggle checked={preferences.anprConsent} onChange={() => updatePreferences('anprConsent', !preferences.anprConsent)} />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid #60a5fa', color: '#60a5fa', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                        <DownloadCloud size={18} /> Download My Data
                    </button>
                    <button style={{ flex: 1, padding: '12px', background: '#ef4444', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontWeight: 'bold', boxShadow: '0 0 15px rgba(239, 68, 68, 0.4)' }}>
                        <Trash2 size={18} /> Delete Account
                    </button>
                </div>
            </div>

            {/* 6. Support & App Info */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MessageSquare size={16} /> Chat with Support
                    </button>
                    <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Phone size={16} /> Call Mall Security
                    </button>
                </div>
                <div style={{ color: '#666', fontSize: '0.8rem', fontFamily: 'monospace', letterSpacing: '1px' }}>
                    PARK MANAGER V1.0.4 (BUILD 2026)
                </div>
            </div>

        </div>
    );
};

export default UserProfile;
ile;
