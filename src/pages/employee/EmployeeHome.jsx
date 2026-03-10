import React from 'react';
import { HardHat, Sparkles } from 'lucide-react';

const EmployeeHome = () => {
    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div className="glass-card" style={{ padding: '60px', maxWidth: '600px', border: '1px solid rgba(0, 230, 118, 0.2)', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>

                {/* Background Glow */}
                <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle at 50% 50%, rgba(0, 230, 118, 0.05) 0%, transparent 50%)', zIndex: 0 }}></div>

                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ width: '80px', height: '80px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid rgba(0, 230, 118, 0.3)' }}>
                        <HardHat size={40} color="#00E676" />
                    </div>

                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', marginBottom: '15px' }}>Staff Portal</h1>
                    <h3 style={{ color: '#00E676', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                        <Sparkles size={16} /> Work In Progress <Sparkles size={16} />
                    </h3>

                    <p style={{ color: '#888', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '40px' }}>
                        We are currently assembling your new workspace. Soon, this dashboard will provide all the tools you need for facility operations, valet dispatch, and incident response.
                    </p>

                    <div style={{ display: 'inline-block', padding: '15px 30px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <p style={{ color: '#aaa', margin: 0, fontSize: '0.9rem' }}>Awaiting further instructions...</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default EmployeeHome;
