import React from 'react';
import { TrendingUp, Construction, Zap } from 'lucide-react';

const ValetPerformance = () => {
    return (
        <div style={{ 
            height: 'calc(100vh - 100px)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            color: '#fff',
            textAlign: 'center',
            gap: '20px'
        }}>
            <div style={{ 
                width: '100px', 
                height: '100px', 
                background: 'rgba(41, 121, 255, 0.1)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: '1px solid rgba(41, 121, 255, 0.3)',
                position: 'relative',
                animation: 'float 3s ease-in-out infinite'
            }}>
                <Construction size={48} color="#2979FF" />
                <div style={{ position: 'absolute', top: -5, right: -5 }}>
                    <TrendingUp size={24} color="#2979FF" />
                </div>
            </div>
            
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>My Shift & Performance</h1>
            <p style={{ color: '#888', maxWidth: '400px', lineHeight: '1.6' }}>
                Personal analytics and shift tracking are being optimized. 
                <br />Real-time motivation metrics and tips coming soon.
            </p>
            
            <div style={{ 
                padding: '10px 20px', 
                background: 'rgba(255, 255, 255, 0.05)', 
                borderRadius: '50px', 
                fontSize: '0.8rem', 
                color: '#555',
                border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                DEVELOPER NOTE: Update content in ValetPerformance.jsx
            </div>

            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
            `}</style>
        </div>
    );
};

export default ValetPerformance;
