import React, { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';

const RequestDemoModal = ({ isOpen, onClose }) => {
    const [step, setStep] = useState('form'); // 'form' | 'success'
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep('success');
        }, 1500);
    };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(5px)'
        }}>
            <div className="animate-fade-in-up" style={{
                background: '#111',
                border: '1px solid #333',
                borderRadius: '24px',
                width: '100%',
                maxWidth: '500px',
                padding: '30px',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'transparent',
                        border: 'none',
                        color: '#666',
                        cursor: 'pointer'
                    }}
                >
                    <X size={24} />
                </button>

                {step === 'form' ? (
                    <>
                        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>Let's Talk.</h2>
                        <p style={{ color: '#888', marginBottom: '30px' }}>See how Park Manager can increase your revenue by 30%.</p>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', color: '#ccc', marginBottom: '8px', fontSize: '0.9rem' }}>Full Name</label>
                                <input required type="text" placeholder="Krish Prajapati" style={{
                                    width: '100%', padding: '12px', background: '#222', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none'
                                }} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', color: '#ccc', marginBottom: '8px', fontSize: '0.9rem' }}>Company</label>
                                    <input required type="text" placeholder="TechPark Inc." style={{
                                        width: '100%', padding: '12px', background: '#222', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none'
                                    }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', color: '#ccc', marginBottom: '8px', fontSize: '0.9rem' }}>Work Email</label>
                                    <input required type="email" placeholder="krish02@gmail.com" style={{
                                        width: '100%', padding: '12px', background: '#222', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none'
                                    }} />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', color: '#ccc', marginBottom: '8px', fontSize: '0.9rem' }}>Mobile Number</label>
                                <input required type="tel" placeholder="+91 98765 43210" style={{
                                    width: '100%', padding: '12px', background: '#222', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none'
                                }} />
                            </div>

                            <button type="submit" disabled={loading} style={{
                                marginTop: '10px',
                                padding: '15px',
                                background: loading ? '#333' : '#fff',
                                color: loading ? '#888' : '#000',
                                fontWeight: 'bold',
                                borderRadius: '12px',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                transition: 'all 0.2s'
                            }}>
                                {loading ? <><Loader2 className="animate-spin" size={20} /> Sending...</> : 'Request Demo'}
                            </button>
                        </form>
                    </>
                ) : (
                    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <div style={{
                            width: '80px', height: '80px', background: 'rgba(0, 230, 118, 0.1)', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto'
                        }}>
                            <CheckCircle size={40} color="#00E676" />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>Request Received!</h3>
                        <p style={{ color: '#888', marginBottom: '30px' }}>Our team will reach out to you within 24 hours to schedule your personalized demo.</p>
                        <button onClick={onClose} style={{
                            padding: '12px 30px', background: '#00E676', color: '#000', fontWeight: 'bold', borderRadius: '50px', border: 'none', cursor: 'pointer'
                        }}>
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RequestDemoModal;
