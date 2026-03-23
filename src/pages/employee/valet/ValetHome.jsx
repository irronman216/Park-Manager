import React, { useState } from 'react';
import ValetLiveQueue from '../components/valet/ValetLiveQueue';
import ValetStats from '../components/valet/ValetStats';
import ValetIntakeModal from '../components/valet/ValetIntakeModal';
import { Plus } from 'lucide-react';

const ValetHome = () => {
    const [isIntakeOpen, setIsIntakeOpen] = useState(false);

    const handleIntakeSubmit = (data) => {
        console.log("Valet Intake Logged:", data);
        // In a real app, this would send to API and add to ValetStats
        setIsIntakeOpen(false);
    };

    return (
        <div className="animate-fade-in" style={{ height: 'calc(100vh - 40px)', padding: '20px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexShrink: 0 }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '5px' }}>Valet Command Center</h1>
                    <p style={{ color: '#00E676', fontSize: '0.9rem' }}>Live queues and active shift metrics.</p>
                </div>

                <div style={{ background: 'rgba(0, 230, 118, 0.1)', padding: '10px 20px', borderRadius: '50px', border: '1px solid rgba(0, 230, 118, 0.3)', color: '#00E676', fontWeight: 'bold' }}>
                    Shift System: Online
                </div>
            </div>

            {/* Split Panel Layout */}
            <div style={{ display: 'flex', gap: '20px', flex: 1, minHeight: 0 }}>

                {/* Left Panel - 2/3 Width - Live Queue */}
                <div style={{ flex: '2', display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.2)', borderRadius: '20px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <ValetLiveQueue />
                </div>

                {/* Right Panel - 1/3 Width - Actions & Stats */}
                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Massive Action Button */}
                    <button
                        onClick={() => setIsIntakeOpen(true)}
                        className="hover-glow hover-scale"
                        style={{
                            width: '100%',
                            padding: '25px',
                            background: '#00E676',
                            borderRadius: '15px',
                            border: 'none',
                            color: '#000',
                            fontSize: '1.2rem',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            cursor: 'pointer',
                            boxShadow: '0 10px 30px rgba(0, 230, 118, 0.3)',
                            flexShrink: 0
                        }}>
                        <Plus size={24} /> Park New Vehicle
                    </button>

                    <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', borderRadius: '20px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                        <ValetStats />
                    </div>
                </div>

            </div>

            <ValetIntakeModal
                isOpen={isIntakeOpen}
                onClose={() => setIsIntakeOpen(false)}
                onSubmit={handleIntakeSubmit}
            />
        </div>
    );
};

export default ValetHome;
