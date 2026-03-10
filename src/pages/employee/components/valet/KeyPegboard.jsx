import React, { useState } from 'react';
import { Key } from 'lucide-react';

const KeyPegboard = () => {
    // Generate 30 fake hooks (3 rows of 10)
    const initialHooks = Array.from({ length: 30 }, (_, i) => ({
        id: i + 1,
        status: 'empty', // empty, present, out
        plate: '',
        employee: ''
    }));

    // Populate some mock data into the hooks
    initialHooks[13].status = 'present';
    initialHooks[13].plate = 'GJ-01-AB-1234';

    initialHooks[14].status = 'out';
    initialHooks[14].plate = 'MH-04-AB-1234';
    initialHooks[14].employee = 'Karan'; // Outbound retrieval in progress

    initialHooks[7].status = 'present';
    initialHooks[7].plate = 'DL-8C-AA-5555';

    const [hooks, setHooks] = useState(initialHooks);

    return (
        <div className="animate-fade-in" style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '5px' }}>Key Tracking Pegboard</h1>
            <p style={{ color: '#888', marginBottom: '20px' }}>Visual representation of the physical valet key cabinet.</p>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', color: '#888' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#333' }}></div> Empty
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', color: '#888' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(0, 230, 118, 0.2)', border: '1px solid #00E676' }}></div> Key Present
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', color: '#888' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(255, 193, 7, 0.2)', border: '1px solid #FFC107' }}></div> Out with Valet
                </div>
            </div>

            <div style={{
                flex: 1,
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '20px',
                padding: '30px',
                display: 'grid',
                gridTemplateColumns: 'repeat(10, 1fr)',
                gap: '15px',
                overflowY: 'auto'
            }}>
                {hooks.map(hook => {
                    let bgColor = '#111';
                    let borderColor = 'rgba(255,255,255,0.05)';
                    let iconColor = '#333';

                    if (hook.status === 'present') {
                        bgColor = 'rgba(0, 230, 118, 0.1)';
                        borderColor = '#00E676';
                        iconColor = '#00E676';
                    } else if (hook.status === 'out') {
                        bgColor = 'rgba(255, 193, 7, 0.1)';
                        borderColor = '#FFC107';
                        iconColor = '#FFC107';
                    }

                    return (
                        <div key={hook.id} style={{
                            aspectRatio: '1/1.2',
                            background: bgColor,
                            border: `1px solid ${borderColor}`,
                            borderRadius: '10px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '10px',
                            position: 'relative',
                            transition: 'all 0.2s',
                            cursor: 'pointer'
                        }} className="hover-glow">
                            <span style={{ position: 'absolute', top: '5px', left: '8px', fontSize: '0.7rem', color: '#888', fontWeight: 'bold' }}>
                                #{hook.id}
                            </span>

                            <Key size={32} color={iconColor} style={{ marginBottom: '10px' }} />

                            {hook.status === 'present' && (
                                <span style={{ fontSize: '0.65rem', color: '#fff', fontWeight: 'bold', background: '#000', padding: '2px 4px', borderRadius: '4px' }}>
                                    {hook.plate}
                                </span>
                            )}

                            {hook.status === 'out' && (
                                <div style={{ textAlign: 'center' }}>
                                    <span style={{ fontSize: '0.65rem', color: '#FFC107', fontWeight: 'bold', display: 'block' }}>
                                        {hook.plate}
                                    </span>
                                    <span style={{ fontSize: '0.6rem', color: '#888' }}>
                                        with {hook.employee}
                                    </span>
                                </div>
                            )}

                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default KeyPegboard;
