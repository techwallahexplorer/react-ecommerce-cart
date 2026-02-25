import React from 'react';
import type { Product } from '../services/api';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { dispatch } = useCart();

    const handleAddToCart = () => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
    };

    const isOutOfStock = product.stock <= 0;

    return (
        <div className="product-card" style={{
            background: 'var(--surface)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow)',
            display: 'flex',
            flexDirection: 'column',
            transition: 'transform 0.2s, box-shadow 0.2s',
            border: '1px solid var(--border)'
        }}>
            <div style={{ position: 'relative', paddingTop: '75%', overflow: 'hidden' }}>
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
                {product.discountPercentage > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        background: 'var(--accent)',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 'bold'
                    }}>
                        -{Math.round(product.discountPercentage)}%
                    </span>
                )}
            </div>

            <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{product.category}</span>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', margin: '0.25rem 0' }}>{product.title}</h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text)' }}>${product.price}</span>
                    {product.discountPercentage > 0 && (
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                            ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                        </span>
                    )}
                </div>

                <div style={{ marginTop: 'auto' }}>
                    <p style={{
                        fontSize: '0.875rem',
                        marginBottom: '1rem',
                        color: isOutOfStock ? 'var(--error)' : 'var(--success)',
                        fontWeight: '500'
                    }}>
                        {isOutOfStock ? 'Out of Stock' : `In Stock: ${product.stock}`}
                    </p>

                    <button
                        onClick={handleAddToCart}
                        disabled={isOutOfStock}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            background: isOutOfStock ? 'var(--border)' : 'var(--primary)',
                            color: 'white',
                            borderRadius: 'var(--radius)',
                            fontWeight: '600',
                            transition: 'background 0.2s',
                            opacity: isOutOfStock ? 0.6 : 1
                        }}
                    >
                        {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
