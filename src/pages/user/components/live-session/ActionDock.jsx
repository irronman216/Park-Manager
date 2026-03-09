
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
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            padding: '12px 25px',
            background: 'rgba(10, 10, 10, 0.8)',
            backdropFilter: 'blur(20px)',
            borderRadius: '50px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.05)',
            width: 'fit-content',
            margin: '0 auto'
        }}>
            {actions.map(action => (
                <button
                    key={action.id}
                    onClick={() => onAction(action.id)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${action.color}22 0%, ${action.color}05 100%)`,
                        border: `1px solid ${action.color}44`,
                        cursor: 'pointer',
                        color: action.color,
                        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        boxShadow: `0 0 15px ${action.color}00` // Starts invisible
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-10px) scale(1.1)';
                        e.currentTarget.style.boxShadow = `0 10px 20px ${action.color}44`;
                        e.currentTarget.style.background = `linear-gradient(135deg, ${action.color}44 0%, ${action.color}11 100%)`;
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = `0 0 15px ${action.color}00`;
                        e.currentTarget.style.background = `linear-gradient(135deg, ${action.color}22 0%, ${action.color}05 100%)`;
                    }}
                    title={action.label} // Tooltip on hover
                >
                    {action.icon}
                </button>
            ))}
        </div>
    );
};

export default ActionDock;
