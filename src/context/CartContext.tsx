import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Product } from '../services/api';

interface CartItem extends Product {
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: 'ADD_TO_CART'; payload: Product }
    | { type: 'REMOVE_FROM_CART'; payload: number }
    | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
    | { type: 'CLEAR_CART' };

interface CartContextType {
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
    totalItems: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'ecommerce_cart';

const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id);
            if (existingItemIndex > -1) {
                const newItems = [...state.items];
                // Respect stock limit if we wanted to (assuming payload.stock exists)
                const currentQty = newItems[existingItemIndex].quantity;
                if (currentQty < action.payload.stock) {
                    newItems[existingItemIndex].quantity += 1;
                }
                return { ...state, items: newItems };
            }
            return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
        }
        case 'REMOVE_FROM_CART':
            return { ...state, items: state.items.filter(item => item.id !== action.payload) };
        case 'UPDATE_QUANTITY': {
            const { id, quantity } = action.payload;
            if (quantity <= 0) return { ...state, items: state.items.filter(item => item.id !== id) };

            return {
                ...state,
                items: state.items.map(item => {
                    if (item.id === id) {
                        // Respect stock limit
                        const finalQty = Math.min(quantity, item.stock);
                        return { ...item, quantity: finalQty };
                    }
                    return item;
                })
            };
        }
        case 'CLEAR_CART':
            return { ...state, items: [] };
        default:
            return state;
    }
};

const getInitialState = (): CartState => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
        try {
            return { items: JSON.parse(saved) };
        } catch (e) {
            console.error('Failed to parse cart from localStorage', e);
            return { items: [] };
        }
    }
    return { items: [] };
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, null, getInitialState);

    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    }, [state.items]);

    // Derived state
    const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ state, dispatch, totalItems, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
