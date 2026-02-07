
import React from 'react';
import { CloudRain, User, Zap, ShoppingBag, Lock, Unlock, Lightbulb, Navigation } from 'lucide-react';

const ActionDock = ({ onAction }) => {
    const actions = [
        { id: 'wash', icon: <CloudRain size={20} />, label: 'Car Wash', color: '#2979FF' },
        { id: 'valet', icon: <User size={20} />, label: 'Retrieval', color: '#FF9100' },
        { id: 'lights', icon: <Lightbulb size={20} />, label: 'Flash Lights', color: '#FFEA00' },
        { id: 'porter', icon: <ShoppingBag size={20} />, label: 'Drop Bags', color: '#00E676' },
        { id: 'unlock', icon: <Unlock size={20} />, label: 'Unlock', color: '#FF5252' },
    ];

    return (
        <div className="glass-panel" style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            overflowX: 'auto',
            padding: '0 20px',
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
            {actions.map(action => (
                <button
                    key={action.id}
                    onClick={() => onAction(action.id)}
                    style={{
                        minWidth: '80px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#fff',
                        transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '16px',
                        background: `linear-gradient(135deg, ${action.color}22 0%, ${action.color}11 100%)`,
                        border: `1px solid ${action.color}44`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: action.color,
                        boxShadow: `0 0 15px ${action.color}22`
                    }}>
                        {action.icon}
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '500', whiteSpace: 'nowrap' }}>{action.label}</span>
                </button>
            ))}
        </div>
    );
};

export default ActionDock;
