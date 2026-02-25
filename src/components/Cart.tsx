import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
    const { state, dispatch, totalPrice } = useCart();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCheckout = () => {
        if (state.items.length === 0) return;
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setIsCheckoutOpen(true);
            dispatch({ type: 'CLEAR_CART' });
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <>
            <div
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    zIndex: 2000,
                    backdropFilter: 'blur(4px)'
                }}
            />
            <div style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '100%',
                maxWidth: '450px',
                height: '100%',
                background: 'var(--surface)',
                zIndex: 2001,
                boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideIn 0.3s ease-out'
            }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Your Cart</h2>
                    <button onClick={onClose} style={{ padding: '0.5rem' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                    {state.items.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {state.items.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <img src={item.thumbnail} alt={item.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius)' }} />
                                    <div style={{ flex: 1 }}>
                                        <h4 style={{ fontSize: '0.9375rem', fontWeight: '600', marginBottom: '0.25rem' }}>{item.title}</h4>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>${item.price} each</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>
                                                <button
                                                    onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 } })}
                                                    style={{ padding: '0.25rem 0.5rem', fontSize: '1.25rem' }}
                                                >-</button>
                                                <span style={{ padding: '0 0.5rem', fontWeight: 'bold', minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                                                <button
                                                    onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })}
                                                    disabled={item.quantity >= item.stock}
                                                    style={{ padding: '0.25rem 0.5rem', fontSize: '1.25rem', opacity: item.quantity >= item.stock ? 0.3 : 1 }}
                                                >+</button>
                                            </div>
                                            <button
                                                onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                                                style={{ color: 'var(--error)', fontSize: '0.8125rem', fontWeight: '500' }}
                                            >Remove</button>
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {state.items.length > 0 && (
                    <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)', background: 'var(--background)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 'bold' }}>
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            disabled={isProcessing}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'var(--text)',
                                color: 'white',
                                borderRadius: 'var(--radius)',
                                fontWeight: 'bold',
                                fontSize: '1rem',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '0.5rem',
                                opacity: isProcessing ? 0.7 : 1
                            }}
                        >
                            {isProcessing ? 'Processing...' : 'Checkout Now'}
                        </button>
                    </div>
                )}
            </div>

            {isCheckoutOpen && (
                <div style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'white',
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    zIndex: 3000,
                    textAlign: 'center',
                    boxShadow: 'var(--shadow-lg)',
                    maxWidth: '400px',
                    width: '90%'
                }}>
                    <div style={{ color: 'var(--success)', marginBottom: '1rem' }}>
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                    </div>
                    <h2 style={{ marginBottom: '1rem' }}>Order Confirmed!</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Thank you for your purchase. Your order has been placed successfully.</p>
                    <button
                        onClick={() => { setIsCheckoutOpen(false); onClose(); }}
                        style={{ width: '100%', padding: '0.75rem', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius)', fontWeight: 'bold' }}
                    >
                        Keep Shopping
                    </button>
                </div>
            )}

            <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
        </>
    );
};

export default Cart;
