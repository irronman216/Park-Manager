
import React from 'react';
import { CloudRain, User, Zap, ShoppingBag, Lock, Unlock, Lightbulb, Navigation } from 'lucide-react';

const ActionDock = ({ onAction }) => {
    const actions = [
        { id: 'wash', icon: <CloudRain size={20} />, label: 'Climate', color: '#2979FF' },
        { id: 'valet', icon: <User size={20} />, label: 'Profile', color: '#FF9100' },
        { id: 'lights', icon: <Lightbulb size={20} />, label: 'Lights', color: '#FFEA00' },
        { id: 'porter', icon: <ShoppingBag size={20} />, label: 'Booking', color: '#00E676' },
        { id: 'unlock', icon: <Unlock size={20} />, label: 'Lock', color: '#FF5252' },
    ];

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '25px',
            padding: '16px 35px',
            background: 'rgba(10, 10, 10, 0.85)',
            backdropFilter: 'blur(30px)',
            borderRadius: '100px', // Dock shape stays pill-like
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.05)',
            width: 'fit-content',
            margin: '0 auto'
        }}>
            {actions.map(action => (
                <div key={action.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <button
                        onClick={() => onAction(action.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '48px',
                            height: '48px',
                            borderRadius: '16px', // Standardized corner radius
                            background: `linear-gradient(135deg, ${action.color}22 0%, ${action.color}05 100%)`,
                            border: `1px solid ${action.color}33`,
                            cursor: 'pointer',
                            color: action.color,
                            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.background = `linear-gradient(135deg, ${action.color}44 0%, ${action.color}11 100%)`;
                            e.currentTarget.style.boxShadow = `0 10px 20px ${action.color}22`;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.background = `linear-gradient(135deg, ${action.color}22 0%, ${action.color}05 100%)`;
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {action.icon}
                    </button>
                    <span style={{ fontSize: '0.65rem', color: '#888', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {action.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default ActionDock;
