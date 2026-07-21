import React, { useState, useEffect } from 'react';
import { useSecurity } from '../../../context/EMPLOYEE/SECURITY/SecurityContext';
import * as securityAPI from '../../../services/securityAPI';
import { 
    MonitorPlay, Camera, AlertTriangle, Activity,
    Video, Clock, LayoutGrid, List, Plus, ShieldAlert,
    FastForward, Rewind, Pause, Play, Volume2, VolumeX, Maximize, Minimize, Navigation, MapPin, CheckCircle, Eye, Pin, Flag, X, Settings
} from 'lucide-react';

const LiveCameras = () => {

    // --- PostgreSQL DB Integration Hook ---
    const { fetchFromDB } = useSecurity();
    useEffect(() => {
        // This simulates a DB call on mount. Replace mock inside securityAPI with actual axios call.
        fetchFromDB(securityAPI.fetchCameras).then(data => {
            if (data) {
                // e.g. setData(data); 
                // Currently logs mock data to console to verify DB integration works without breaking UI
                console.log("PostgreSQL Initial Sync [LiveCameras]:", data);
            }
        });
    }, []);

    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: true }));
    const [systemPulse, setSystemPulse] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: true }));
            setSystemPulse(p => !p);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // MOCK DATA
    const initialCameras = [
        { id: 'CAM-01', name: 'North Entry Gate', zone: 'Zone A', status: 'Online', recording: true, motion: false },
        { id: 'CAM-02', name: 'Lobby Main', zone: 'Zone A', status: 'Online', recording: true, motion: true },
        { id: 'CAM-03', name: 'Parking B1 Ramp', zone: 'Zone B', status: 'Online', recording: true, motion: false },
        { id: 'CAM-04', name: 'South VIP Exit', zone: 'Zone A', status: 'Online', recording: true, motion: false },
        { id: 'CAM-05', name: 'Perimeter West', zone: 'Zone C', status: 'Online', recording: true, motion: false },
        { id: 'CAM-06', name: 'Elevator Bank A', zone: 'Zone A', status: 'Online', recording: true, motion: true },
        { id: 'CAM-07', name: 'Level B2 Stairwell', zone: 'Zone B', status: 'Offline', recording: false, motion: false },
        { id: 'CAM-08', name: 'Loading Dock', zone: 'Zone C', status: 'Online', recording: true, motion: false },
        { id: 'CAM-09', name: 'Server Room', zone: 'Zone D', status: 'Online', recording: true, motion: false },
        { id: 'CAM-10', name: 'Rooftop East', zone: 'Zone E', status: 'Online', recording: true, motion: false },
        { id: 'CAM-11', name: 'VIP Lounge', zone: 'Zone A', status: 'Degraded', recording: true, motion: false },
        { id: 'CAM-12', name: 'Service Elevators', zone: 'Zone B', status: 'Online', recording: true, motion: false },
    ];

    const [cameras, setCameras] = useState(initialCameras);
    const [viewMode, setViewMode] = useState('grid');
    const [pinnedCamId, setPinnedCamId] = useState('CAM-01');
    const [reviewedAlerts, setReviewedAlerts] = useState([]);

    const pinnedCam = cameras.find(c => c.id === pinnedCamId) || cameras[0];

    const statChips = [
        { icon: <Camera size={18} />, label: 'Total Cameras', value: cameras.length, color: '#fff' },
        { icon: <CheckCircle size={18} />, label: 'Online', value: cameras.filter(c => c.status === 'Online').length, color: '#00E676' },
        { icon: <ShieldAlert size={18} />, label: 'Offline', value: cameras.filter(c => c.status === 'Offline').length, color: '#ef4444' },
        { icon: <AlertTriangle size={18} />, label: 'Motion Alerts', value: cameras.filter(c => c.motion).length + 3, color: '#FF9100' },
        { icon: <Video size={18} />, label: 'Recording', value: cameras.filter(c => c.recording).length, color: '#2979FF' },
        { icon: <Eye size={18} />, label: 'Live Views', value: 3, color: '#9C27B0' },
    ];

    const motionAlerts = [
        { id: 1, camId: 'CAM-02', name: 'Lobby Main', zone: 'Zone A', time: 'Just now' },
        { id: 2, camId: 'CAM-06', name: 'Elevator Bank A', zone: 'Zone A', time: '2m ago' },
        { id: 3, camId: 'CAM-14', name: 'Parking B2', zone: 'Zone B', time: '12m ago' },
        { id: 4, camId: 'CAM-22', name: 'Service Corridor', zone: 'Zone C', time: '15m ago' },
    ];

    const [recordingSchedule, setRecordingSchedule] = useState([
        { cam: 'All Entry Gates', start: '12:00 AM', end: '11:59 PM', status: 'Active' },
        { cam: 'Lobby Areas', start: '12:00 AM', end: '11:59 PM', status: 'Active' },
        { cam: 'Parking Ramps', start: '06:00 AM', end: '10:00 PM', status: 'Scheduled' },
    ]);

    const incidentFootage = [
        { id: 'INC-0042', cam: 'CAM-03 Parking B1', time: '02:05:22 PM', severity: 'critical' },
        { id: 'INC-0043', cam: 'CAM-02 Lobby Main', time: '01:42:10 PM', severity: 'medium' },
        { id: 'INC-0044', cam: 'CAM-08 Loading Dock', time: '12:15:00 PM', severity: 'medium' },
    ];

    const sortedCamerasForList = [...cameras].sort((a, b) => {
        if (a.status === 'Offline' && b.status !== 'Offline') return -1;
        if (b.status === 'Offline' && a.status !== 'Offline') return 1;
        if (a.status === 'Degraded' && b.status !== 'Degraded') return -1;
        if (b.status === 'Degraded' && a.status !== 'Degraded') return 1;
        return 0;
    });

    // --- MODAL STATES ---
    const [isAddCamModalOpen, setIsAddCamModalOpen] = useState(false);
    const [newCam, setNewCam] = useState({ name: '', zone: 'Zone A' });

    const [isFlagModalOpen, setIsFlagModalOpen] = useState(false);
    const [flagCamId, setFlagCamId] = useState(null);
    const [flagReason, setFlagReason] = useState('');

    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [reviewTitle, setReviewTitle] = useState('');

    const [isViewAllModalOpen, setIsViewAllModalOpen] = useState(false);
    
    const [isManualRecordOpen, setIsManualRecordOpen] = useState(false);
    const [manualRecData, setManualRecData] = useState({ cam: 'All Entry Gates', duration: '1h' });

    // Video Control States
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // --- HANDLERS ---
    const handlePin = (id, e) => {
        if (e) e.stopPropagation();
        setPinnedCamId(id);
        setIsPlaying(true);
        showToast(`Pinned Camera: ${id}`, 'success');
    };

    const handleFlagClick = (id, e) => {
        if (e) e.stopPropagation();
        setFlagCamId(id);
        setIsFlagModalOpen(true);
    };

    const submitFlag = () => {
        const reason = flagReason || 'Suspicious Activity Detected';
        showToast(`Camera ${flagCamId} Flagged: ${reason}`, 'warning');
        setIsFlagModalOpen(false);
        setFlagReason('');
    };

    const handleReviewAlert = (alertId, camId) => {
        setReviewedAlerts([...reviewedAlerts, alertId]);
        setPinnedCamId(camId);
        showToast(`Reviewing Feed: ${camId}`, 'success');
    };

    const handleAddCamera = () => {
        const name = newCam.name || 'New Camera Unit';
        const newIdNum = cameras.length + 1;
        const id = `CAM-${newIdNum < 10 ? '0' + newIdNum : newIdNum}`;
        setCameras([{ id, name, zone: newCam.zone, status: 'Online', recording: true, motion: false }, ...cameras]);
        setIsAddCamModalOpen(false);
        setNewCam({ name: '', zone: 'Zone A' });
        showToast(`Camera Added: ${id}`, 'success');
    };

    const handleReviewIncident = (incId, camInfo) => {
        setReviewTitle(`Reviewing Incident: ${incId} (${camInfo})`);
        setIsReviewModalOpen(true);
    };

    const submitManualRecord = () => {
        const duration = manualRecData.duration || '1h';
        const cam = manualRecData.cam || 'Unknown Target';
        setRecordingSchedule([{ cam, start: currentTime, end: `+${duration}`, status: 'Active' }, ...recordingSchedule]);
        setIsManualRecordOpen(false);
        setManualRecData({ cam: 'All Entry Gates', duration: '1h' });
        showToast(`Manual Recording Started for ${cam}`, 'success');
    };

    // Video Handlers
    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        showToast(isPlaying ? 'Feed Paused' : 'Feed Resumed', 'success');
    };
    const toggleMute = () => {
        setIsMuted(!isMuted);
        showToast(!isMuted ? 'Feed Muted' : 'Audio Enabled', 'success');
    };
    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
        showToast(isFullscreen ? 'Exited Fullscreen' : 'Entered Fullscreen', 'success');
    };
    const skipFeed = (dir) => {
        showToast(dir === 'fwd' ? 'Skipped Forward 10s' : 'Rewound 10s', 'success');
    };

    return (
        <div className="security-dashboard fade-in custom-scroll" style={{ 
            display: 'flex', flexDirection: 'column', gap: '24px', 
            height: 'calc(100vh - 80px)', overflowY: 'auto', paddingRight: '8px', color: '#fff', fontFamily: '"Inter", sans-serif' 
        }}>
            
            {/* TOP BAR: HUD METRICS (Identical to Security Desk) */}
            <div className="glass-panel" style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                padding: '16px 24px', borderRadius: '16px', flexShrink: 0,
                borderTop: '2px solid rgba(41,121,255,0.5)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ 
                            width: '12px', height: '12px', borderRadius: '50%', 
                            background: '#00E676', boxShadow: systemPulse ? '0 0 15px #00E676' : '0 0 5px #00E676',
                            transition: 'all 0.5s ease'
                        }}></div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>SYSTEM STATUS</div>
                            <div style={{ fontSize: '1rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>ALL CLEAR / SECURE</div>
                        </div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ACTIVE PATROLS</div>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2979FF', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Navigation size={16}/> 3 Guards Active
                        </div>
                    </div>
                    <div style={{ height: '30px', width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div>
                        <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold', letterSpacing: '2px' }}>ZONE B1 CAP</div>
                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#FF3D00', textShadow: '0 0 10px rgba(255,61,0,0.5)' }}>
                            B1: 98% (Diverting)
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                        ON DUTY: SECURITY
                    </div>
                    <div style={{ 
                        fontSize: '2rem', fontWeight: '900', fontFamily: '"JetBrains Mono", monospace', 
                        color: '#2979FF', textShadow: '0 0 20px rgba(41,121,255,0.4)', letterSpacing: '2px'
                    }}>
                        {currentTime}
                    </div>
                </div>
            </div>

            {/* STAT CHIPS ROW */}
            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '8px 0', flexShrink: 0 }} className="custom-scroll">
                {statChips.map(chip => (
                    <div key={chip.label} className="glass-panel" style={{ 
                        padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px', 
                        border: `1px solid ${chip.color}33`, background: `linear-gradient(90deg, ${chip.color}11, transparent)`,
                        flexShrink: 0, minWidth: '180px'
                    }}>
                        <div style={{ 
                            width: '40px', height: '40px', borderRadius: '10px', background: `${chip.color}22`, 
                            color: chip.color, display: 'flex', alignItems: 'center', justifyContent: 'center' 
                        }}>
                            {chip.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: '0.7rem', color: '#aaa', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>{chip.label}</div>
                            <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#fff' }}>{chip.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* PAGE HEADER ROW */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MonitorPlay size={28} color="#2979FF" /> LIVE CAMERAS
                </h1>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <button 
                            onClick={() => setViewMode('grid')}
                            style={{ 
                                padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                                background: viewMode === 'grid' ? '#2979FF' : 'transparent',
                                color: viewMode === 'grid' ? '#fff' : '#888',
                                fontWeight: 'bold', transition: 'all 0.2s'
                            }}
                        >
                            <LayoutGrid size={16} /> Grid
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            style={{ 
                                padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                                background: viewMode === 'list' ? '#2979FF' : 'transparent',
                                color: viewMode === 'list' ? '#fff' : '#888',
                                fontWeight: 'bold', transition: 'all 0.2s'
                            }}
                        >
                            <List size={16} /> List
                        </button>
                    </div>
                    <button onClick={() => setIsAddCamModalOpen(true)} className="btn-cyber" style={{ padding: '10px 16px', borderRadius: '12px', fontSize: '0.9rem', background: 'transparent', color: '#888', border: '1px dashed rgba(255,255,255,0.2)' }}>
                        <Plus size={18} /> ADD CAMERA
                    </button>
                </div>
            </div>

            {/* MAIN LAYOUT */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '24px' }}>
                
                {/* LEFT / CENTER (3/4) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* PINNED FEATURED FEED */}
                    {pinnedCam && (
                        <div className={`glass-panel ${isFullscreen ? 'fullscreen-mode' : ''}`} style={{ 
                            borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)',
                            borderTop: `4px solid ${pinnedCam.motion ? '#FF9100' : '#2979FF'}`,
                            position: isFullscreen ? 'fixed' : 'relative',
                            inset: isFullscreen ? '40px' : 'auto', zIndex: isFullscreen ? 1000 : 1,
                            display: 'flex', flexDirection: 'column',
                            boxShadow: pinnedCam.motion ? '0 0 30px rgba(255,145,0,0.2)' : 'none'
                        }}>
                            {/* Camera Feed Simulation */}
                            <div className="camera-feed-bg" style={{ flex: isFullscreen ? 1 : 'none', position: 'relative', height: isFullscreen ? 'auto' : '320px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {pinnedCam.status === 'Offline' ? (
                                    <div style={{ background: 'rgba(239, 68, 68, 0.2)', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
                                        <ShieldAlert size={48} color="#ef4444" />
                                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#ef4444', letterSpacing: '4px' }}>FEED LOST</div>
                                    </div>
                                ) : (
                                    <>
                                        <Camera size={64} color="rgba(255,255,255,0.1)" />
                                        {!isPlaying && (
                                            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Play size={48} color="rgba(255,255,255,0.5)" />
                                            </div>
                                        )}
                                    </>
                                )}

                                {/* Overlays */}
                                <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    <div style={{ padding: '6px 12px', background: 'rgba(0,0,0,0.6)', borderRadius: '8px', color: '#00E5FF', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px', border: '1px solid rgba(0, 229, 255, 0.3)' }}>
                                        {pinnedCam.id} · {pinnedCam.zone.toUpperCase()}
                                    </div>
                                </div>
                                <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    {isPlaying && <div className="live-badge">LIVE</div>}
                                    {pinnedCam.recording && <div className="rec-dot">REC</div>}
                                </div>
                            </div>

                            {/* Scrubber & Controls */}
                            <div style={{ padding: '16px 24px', background: 'rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff', letterSpacing: '1px' }}>{pinnedCam.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#aaa', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', marginTop: '4px' }}>
                                            <MapPin size={14}/> {pinnedCam.zone}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <button className="cam-ctrl-btn" onClick={() => skipFeed('rev')}><Rewind size={18} /></button>
                                        <button className="cam-ctrl-btn" onClick={togglePlay}>{isPlaying ? <Pause size={18} /> : <Play size={18} />}</button>
                                        <button className="cam-ctrl-btn" onClick={() => skipFeed('fwd')}><FastForward size={18} /></button>
                                        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', margin: '0 8px' }}></div>
                                        <button className="cam-ctrl-btn" onClick={toggleMute}>{isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
                                        <button className="cam-ctrl-btn" onClick={toggleFullscreen}>{isFullscreen ? <Minimize size={18}/> : <Maximize size={18} />}</button>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '0.75rem', fontFamily: '"JetBrains Mono", monospace', color: '#888' }}>01:42:00 PM</span>
                                    <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', position: 'relative', cursor: 'pointer' }}>
                                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '100%', background: 'rgba(0, 230, 118, 0.3)', borderRadius: '3px', transition: 'width 0.2s' }}></div>
                                        <div style={{ position: 'absolute', right: 0, top: '-3px', bottom: '-3px', width: '4px', background: '#fff', borderRadius: '2px', boxShadow: '0 0 10px #fff' }}></div>
                                    </div>
                                    <span style={{ fontSize: '0.75rem', fontFamily: '"JetBrains Mono", monospace', color: '#888' }}>{isPlaying ? 'LIVE' : '-00:15'}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CAMERA GRID / LIST */}
                    {viewMode === 'grid' && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                            {cameras.map(cam => (
                                <div 
                                    key={cam.id} 
                                    className={`cam-card ${cam.motion ? 'motion-alert' : ''}`}
                                    onClick={(e) => handlePin(cam.id, e)}
                                >
                                    <div className="cam-feed-mini">
                                        {cam.status === 'Offline' ? (
                                            <div style={{ width: '100%', height: '100%', background: 'rgba(239, 68, 68, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#ef4444', letterSpacing: '1px' }}>FEED LOST</span>
                                            </div>
                                        ) : (
                                            <Camera size={24} color="rgba(255,255,255,0.05)" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
                                        )}
                                        
                                        <div className="cam-overlay-top">
                                            <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF', fontSize: '0.75rem', fontWeight: 'bold' }}>{cam.id}</span>
                                            {cam.recording && <div className="rec-dot-mini"></div>}
                                        </div>

                                        <div className="cam-hover-actions">
                                            <button className="cam-action-btn" title="View Full" onClick={(e) => { handlePin(cam.id, e); toggleFullscreen(); }}><Maximize size={16}/></button>
                                            <button className="cam-action-btn" title="Pin" onClick={(e) => handlePin(cam.id, e)}><Pin size={16}/></button>
                                            <button className="cam-action-btn danger" title="Flag" onClick={(e) => handleFlagClick(cam.id, e)}><Flag size={16}/></button>
                                        </div>
                                    </div>
                                    <div className="cam-info-bar">
                                        <div style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cam.name}</div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                                            <span style={{ fontSize: '0.7rem', color: '#888' }}>{cam.zone}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', fontWeight: 'bold', color: cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#ef4444' : '#FF9100' }}>
                                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#ef4444' : '#FF9100' }}></div>
                                                {cam.status.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {viewMode === 'list' && (
                        <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888', fontSize: '0.8rem' }}>
                                        <th style={{ padding: '16px' }}>ID</th>
                                        <th style={{ padding: '16px' }}>NAME</th>
                                        <th style={{ padding: '16px' }}>ZONE</th>
                                        <th style={{ padding: '16px' }}>STATUS</th>
                                        <th style={{ padding: '16px', textAlign: 'right' }}>ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cameras.map(cam => (
                                        <tr key={cam.id} className="list-row" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#fff', fontSize: '0.9rem', transition: 'background 0.2s' }}>
                                            <td style={{ padding: '16px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>{cam.id}</td>
                                            <td style={{ padding: '16px', fontWeight: 'bold' }}>{cam.name}</td>
                                            <td style={{ padding: '16px', color: '#ccc' }}>{cam.zone}</td>
                                            <td style={{ padding: '16px' }}>
                                                <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', background: cam.status === 'Online' ? 'rgba(0, 230, 118, 0.1)' : cam.status === 'Offline' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255, 145, 0, 0.1)', color: cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#ef4444' : '#FF9100' }}>
                                                    {cam.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                <button onClick={(e) => handlePin(cam.id, e)} className="btn-cyber btn-outline" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>PIN</button>
                                                <button onClick={(e) => handleFlagClick(cam.id, e)} className="btn-cyber btn-outline-danger" style={{ padding: '6px 12px', fontSize: '0.75rem' }}><Flag size={14}/></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* RIGHT PANEL (1/4) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* MOTION ALERTS */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255, 145, 0, 0.2)', display: 'flex', flexDirection: 'column', maxHeight: '350px' }}>
                        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255, 145, 0, 0.2)', background: 'linear-gradient(90deg, rgba(255,145,0,0.1) 0%, transparent 100%)' }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '900', color: '#FF9100', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
                                <AlertTriangle size={18} className="pulse-icon" /> MOTION ALERTS
                            </h3>
                        </div>
                        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {motionAlerts.map(alert => {
                                const isReviewed = reviewedAlerts.includes(alert.id);
                                return (
                                    <div key={alert.id} style={{ 
                                        padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px',
                                        borderLeft: `3px solid ${isReviewed ? '#444' : '#FF9100'}`,
                                        opacity: isReviewed ? 0.6 : 1
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#fff', fontFamily: '"JetBrains Mono", monospace' }}>{alert.camId}</div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 'bold' }}>{alert.time}</div>
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: '#ccc', marginBottom: '12px' }}>{alert.name} ({alert.zone})</div>
                                        {!isReviewed ? (
                                            <button onClick={() => handleReviewAlert(alert.id, alert.camId)} className="btn-cyber" style={{ width: '100%', padding: '8px', fontSize: '0.75rem', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)' }}>
                                                REVIEW FOOTAGE
                                            </button>
                                        ) : (
                                            <div style={{ fontSize: '0.75rem', color: '#00E676', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <CheckCircle size={12}/> REVIEWED
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* CAMERA STATUS LIST */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>SYSTEM STATUS</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {sortedCamerasForList.slice(0, 5).map(cam => (
                                <div key={cam.id} style={{ 
                                    display: 'grid', gridTemplateColumns: '60px 1fr auto', alignItems: 'center', gap: '12px',
                                    padding: '8px 12px', background: cam.status === 'Offline' ? 'rgba(239, 68, 68, 0.1)' : cam.status === 'Degraded' ? 'rgba(255, 145, 0, 0.1)' : 'rgba(255,255,255,0.02)',
                                    borderRadius: '6px', borderLeft: `2px solid ${cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#ef4444' : '#FF9100'}`
                                }}>
                                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: '#aaa' }}>{cam.id}</span>
                                    <span style={{ fontSize: '0.8rem', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cam.name}</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', fontWeight: 'bold', color: cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#ef4444' : '#FF9100' }}>
                                        {cam.status.toUpperCase()}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setIsViewAllModalOpen(true)} style={{ background: 'none', border: 'none', color: '#2979FF', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '16px', width: '100%', textAlign: 'center' }}>
                            View All Cameras
                        </button>
                    </div>

                    {/* RECORDING SCHEDULE */}
                    <div className="glass-panel" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', padding: '20px' }}>
                        <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', fontWeight: '900', letterSpacing: '1px', color: '#fff' }}>RECORDING SCHEDULE</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                            {recordingSchedule.map((rec, idx) => (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', borderLeft: `2px solid ${rec.status === 'Active' ? '#2979FF' : '#444'}` }}>
                                    <div>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#fff' }}>{rec.cam}</div>
                                        <div style={{ fontSize: '0.7rem', color: '#888', fontFamily: '"JetBrains Mono", monospace', marginTop: '4px' }}>{rec.start} - {rec.end}</div>
                                    </div>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: rec.status === 'Active' ? '#2979FF' : '#888', padding: '4px 8px', background: rec.status === 'Active' ? 'rgba(41, 121, 255, 0.1)' : 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                        {rec.status.toUpperCase()}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setIsManualRecordOpen(true)} className="btn-cyber" style={{ width: '100%', padding: '12px', background: 'rgba(41, 121, 255, 0.1)', color: '#2979FF', border: '1px solid rgba(41, 121, 255, 0.3)' }}>
                            <Video size={16}/> MANUAL RECORD
                        </button>
                    </div>

                </div>
            </div>

            {/* BOTTOM SECTION: INCIDENT FOOTAGE */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '900', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShieldAlert size={18} color="#ef4444" /> INCIDENT-LINKED FOOTAGE
                </h3>
                <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '12px' }} className="custom-scroll">
                    {incidentFootage.map(inc => (
                        <div key={inc.id} className="glass-panel" style={{ 
                            minWidth: '300px', padding: '16px', borderRadius: '16px', flexShrink: 0,
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderLeft: `4px solid ${inc.severity === 'critical' ? '#ef4444' : '#FF9100'}`,
                            display: 'flex', flexDirection: 'column'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: '900', color: '#00E5FF', fontSize: '0.9rem' }}>{inc.id}</span>
                                <span style={{ fontSize: '0.75rem', color: '#888', fontFamily: '"JetBrains Mono", monospace' }}>{inc.time}</span>
                            </div>
                            <div style={{ fontSize: '0.95rem', fontWeight: 'bold', color: '#fff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Camera size={14} color="#888" /> {inc.cam}
                            </div>
                            <button onClick={() => handleReviewIncident(inc.id, inc.cam)} className="btn-cyber btn-outline" style={{ width: '100%', padding: '10px', fontSize: '0.8rem', marginTop: 'auto' }}>
                                <Play size={14} /> REVIEW FOOTAGE
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* MODALS */}
            
            {/* ADD CAMERA MODAL */}
            {isAddCamModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Camera size={24} /> ADD NEW CAMERA
                            </h3>
                            <button onClick={() => setIsAddCamModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input 
                                autoFocus placeholder="Camera Name (e.g. Lobby Entrance)" 
                                value={newCam.name} onChange={(e) => setNewCam({...newCam, name: e.target.value})}
                                className="cyber-input-small"
                            />
                            <select className="cyber-select" value={newCam.zone} onChange={(e) => setNewCam({...newCam, zone: e.target.value})}>
                                <option value="Zone A">Zone A (Main Lobby & Entry)</option>
                                <option value="Zone B">Zone B (Parking Levels)</option>
                                <option value="Zone C">Zone C (Perimeter & Docks)</option>
                                <option value="Zone D">Zone D (Secure Areas)</option>
                            </select>
                            <button onClick={handleAddCamera} className="btn-cyber" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: '#2979FF', color: '#fff' }}>
                                PROVISION CAMERA
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* FLAG CAMERA MODAL */}
            {isFlagModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Flag size={24} /> FLAG CAMERA: {flagCamId}
                            </h3>
                            <button onClick={() => setIsFlagModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input 
                                autoFocus placeholder="Reason for flagging (e.g. Tampering, Obscured)" 
                                value={flagReason} onChange={(e) => setFlagReason(e.target.value)}
                                className="cyber-input-small"
                            />
                            <button onClick={submitFlag} className="btn-cyber btn-danger" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}>
                                SUBMIT FLAG REPORT
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* REVIEW INCIDENT MODAL */}
            {isReviewModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '700px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '900', margin: 0, color: '#00E5FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Video size={24} /> {reviewTitle}
                            </h3>
                            <button onClick={() => setIsReviewModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <div className="camera-feed-bg" style={{ height: '350px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                            <Play size={48} color="rgba(255,255,255,0.5)" />
                            <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px' }}>
                                <div style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px' }}>
                                    <div style={{ width: '30%', height: '100%', background: '#00E5FF', borderRadius: '3px' }}></div>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px', gap: '12px' }}>
                            <button className="btn-cyber btn-outline" onClick={() => setIsReviewModalOpen(false)}>CLOSE</button>
                            <button className="btn-cyber" style={{ background: '#2979FF', color: '#fff' }}>EXPORT FOOTAGE</button>
                        </div>
                    </div>
                </div>
            )}

            {/* MANUAL RECORD MODAL */}
            {isManualRecordOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#2979FF', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Video size={24} /> SCHEDULE MANUAL RECORD
                            </h3>
                            <button onClick={() => setIsManualRecordOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <select className="cyber-select" value={manualRecData.cam} onChange={(e) => setManualRecData({...manualRecData, cam: e.target.value})}>
                                <option value="All Entry Gates">All Entry Gates</option>
                                {cameras.map(c => <option key={c.id} value={`${c.id} ${c.name}`}>{c.id} - {c.name}</option>)}
                            </select>
                            <select className="cyber-select" value={manualRecData.duration} onChange={(e) => setManualRecData({...manualRecData, duration: e.target.value})}>
                                <option value="30m">30 Minutes</option>
                                <option value="1h">1 Hour</option>
                                <option value="4h">4 Hours</option>
                                <option value="12h">12 Hours</option>
                            </select>
                            <button onClick={submitManualRecord} className="btn-cyber" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: '#2979FF', color: '#fff' }}>
                                START RECORDING
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW ALL CAMERAS MODAL */}
            {isViewAllModalOpen && (
                <div className="modal-backdrop">
                    <div className="modal-content glass-panel" style={{ width: '800px', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: '900', margin: 0, color: '#fff', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Settings size={24} color="#2979FF" /> ALL CAMERAS ({cameras.length})
                            </h3>
                            <button onClick={() => setIsViewAllModalOpen(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}><X size={24}/></button>
                        </div>
                        <div className="custom-scroll" style={{ overflowY: 'auto', flex: 1 }}>
                            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                                <tbody>
                                    {sortedCamerasForList.map(cam => (
                                        <tr key={cam.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#fff' }}>
                                            <td style={{ padding: '12px', fontFamily: '"JetBrains Mono", monospace', color: '#00E5FF' }}>{cam.id}</td>
                                            <td style={{ padding: '12px', fontWeight: 'bold' }}>{cam.name}</td>
                                            <td style={{ padding: '12px', color: '#ccc' }}>{cam.zone}</td>
                                            <td style={{ padding: '12px' }}>
                                                <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', background: cam.status === 'Online' ? 'rgba(0, 230, 118, 0.1)' : cam.status === 'Offline' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255, 145, 0, 0.1)', color: cam.status === 'Online' ? '#00E676' : cam.status === 'Offline' ? '#ef4444' : '#FF9100' }}>
                                                    {cam.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '12px' }}>
                                                <button onClick={() => { handlePin(cam.id); setIsViewAllModalOpen(false); }} className="btn-cyber btn-outline" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>PIN</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* TOAST NOTIFICATION */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
                    background: toast.type === 'success' ? 'rgba(0, 230, 118, 0.2)' : 'rgba(255, 145, 0, 0.2)',
                    border: `1px solid ${toast.type === 'success' ? '#00E676' : '#FF9100'}`,
                    backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px',
                    color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)', animation: 'slideInRight 0.3s ease-out'
                }}>
                    <CheckCircle size={20} color={toast.type === 'success' ? '#00E676' : '#FF9100'} />
                    {toast.message}
                </div>
            )}

            <style>{`
                .glass-panel {
                    background: rgba(15, 15, 20, 0.7);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                }
                
                .custom-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
                .custom-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }

                .fade-in { animation: fadeIn 0.4s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                
                @keyframes slideInRight { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }

                .pulse-icon { animation: pulseOpacity 2s infinite alternate; }
                @keyframes pulseOpacity { from { opacity: 0.4; } to { opacity: 1; } }

                .btn-cyber {
                    display: flex; align-items: center; justify-content: center; gap: 8px;
                    border-radius: 8px; font-weight: 900; letter-spacing: 1px;
                    cursor: pointer; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    text-transform: uppercase; outline: none; border: none;
                }
                .btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #fff; }
                .btn-outline:hover { background: rgba(255,255,255,0.1) !important; border-color: rgba(255,255,255,0.4) !important; }
                .btn-outline-danger { background: transparent; border: 1px solid rgba(239, 68, 68, 0.3); color: #ef4444; }
                .btn-outline-danger:hover { background: rgba(239, 68, 68, 0.15); border-color: #ef4444; }
                .btn-danger { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.4); color: #ef4444; }
                .btn-danger:hover { background: rgba(239, 68, 68, 0.2); box-shadow: 0 0 20px rgba(239, 68, 68, 0.2); transform: translateY(-2px); }

                /* Live Camera Specific Styles */
                .camera-feed-bg {
                    background-color: #050505;
                    background-image: 
                        linear-gradient(rgba(0, 230, 118, 0.03) 50%, rgba(0,0,0,0.3) 50%),
                        url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E");
                    background-size: 100% 4px, 150px 150px;
                }
                
                .live-badge {
                    background: #ef4444; color: #fff; font-size: 0.75rem; font-weight: 900; letter-spacing: 2px;
                    padding: 4px 10px; border-radius: 4px; animation: blink 2s infinite;
                }
                
                .rec-dot {
                    display: flex; align-items: center; gap: 6px; font-size: 0.75rem; font-weight: bold; color: #ef4444;
                }
                .rec-dot::before {
                    content: ''; display: inline-block; width: 8px; height: 8px; background: #ef4444; border-radius: 50%;
                    box-shadow: 0 0 8px #ef4444; animation: blink 1s infinite;
                }
                
                .rec-dot-mini {
                    width: 8px; height: 8px; background: #ef4444; border-radius: 50%;
                    box-shadow: 0 0 8px #ef4444; animation: blink 1s infinite;
                }

                @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }

                .cam-ctrl-btn {
                    background: rgba(255,255,255,0.05); border: none; color: #fff; border-radius: 6px;
                    width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;
                    cursor: pointer; transition: all 0.2s;
                }
                .cam-ctrl-btn:hover { background: rgba(255,255,255,0.15); }

                .cam-card {
                    background: rgba(15,15,20,0.6); border-radius: 12px; overflow: hidden;
                    border: 1px solid rgba(255,255,255,0.05); cursor: pointer; transition: all 0.2s;
                    display: flex; flex-direction: column;
                }
                .cam-card:hover { transform: translateY(-4px); box-shadow: 0 10px 20px rgba(0,0,0,0.4); border-color: rgba(41, 121, 255, 0.4); }
                .cam-card.motion-alert { border-color: #FF9100; box-shadow: 0 0 15px rgba(255, 145, 0, 0.2); animation: motionPulse 1.5s infinite; }
                
                @keyframes motionPulse { 
                    0%, 100% { border-color: #FF9100; box-shadow: 0 0 20px rgba(255, 145, 0, 0.4); } 
                    50% { border-color: rgba(255, 145, 0, 0.2); box-shadow: 0 0 5px rgba(255, 145, 0, 0.1); } 
                }

                .cam-feed-mini {
                    height: 120px; background-color: #050505; position: relative;
                    background-image: 
                        linear-gradient(rgba(0, 230, 118, 0.02) 50%, rgba(0,0,0,0.2) 50%),
                        url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E");
                    background-size: 100% 4px, 100px 100px;
                }
                
                .cam-overlay-top {
                    position: absolute; top: 8px; left: 8px; right: 8px; display: flex; justify-content: space-between; align-items: center;
                }

                .cam-hover-actions {
                    position: absolute; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; gap: 12px;
                    opacity: 0; transition: opacity 0.2s; backdrop-filter: blur(2px);
                }
                .cam-card:hover .cam-hover-actions { opacity: 1; }
                
                .cam-action-btn {
                    width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
                    color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;
                }
                .cam-action-btn:hover { background: #2979FF; border-color: #2979FF; transform: scale(1.1); }
                .cam-action-btn.danger:hover { background: #ef4444; border-color: #ef4444; }

                .cam-info-bar { padding: 12px; background: rgba(0,0,0,0.4); flex: 1; }

                .list-row:hover { background: rgba(255,255,255,0.05); }

                /* Modals & Inputs */
                .modal-backdrop {
                    position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
                    display: flex; align-items: center; justify-content: center; z-index: 2000;
                    animation: fadeIn 0.2s ease-out;
                }
                .modal-content {
                    width: 500px; padding: 32px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.1);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                }
                .cyber-input-small {
                    width: 100%; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
                    padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem;
                    font-family: "JetBrains Mono", monospace; transition: all 0.3s;
                }
                .cyber-input-small:focus { outline: none; border-color: #2979FF; box-shadow: 0 0 10px rgba(41,121,255,0.2); }
                
                .cyber-select {
                    width: 100%; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
                    padding: 12px 16px; border-radius: 8px; color: #fff; font-size: 1rem;
                    font-family: "JetBrains Mono", monospace;
                }
                .cyber-select option { background: #111; }
            `}</style>
        </div>
    );
};

export default LiveCameras;
