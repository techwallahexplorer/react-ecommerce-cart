import React from 'react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
    onCartClick: () => void;
    onSearch: (value: string) => void;
    searchValue: string;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, onSearch, searchValue }) => {
    const { totalItems } = useCart();

    return (
        <nav className="glass" style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            padding: '1rem 0',
            marginBottom: '2rem',
            borderBottom: '1px solid var(--border)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>SmartShop</h1>

                <div style={{ flex: 1, margin: '0 2rem', maxWidth: '500px' }}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchValue}
                        onChange={(e) => onSearch(e.target.value)}
                        style={{ width: '100%', padding: '0.6rem 1rem' }}
                    />
                </div>

                <button
                    onClick={onCartClick}
                    style={{
                        position: 'relative',
                        padding: '0.5rem',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    {totalItems > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: 'var(--error)',
                            color: 'white',
                            fontSize: '0.75rem',
                            fontWeight: 'bold',
                            minWidth: '20px',
                            height: '20px',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '0 4px'
                        }}>
                            {totalItems}
                        </span>
                    )}
                    <span style={{ fontWeight: '600' }}>Cart</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
