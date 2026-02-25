import { useState, useCallback } from 'react';
import { api } from '../services/api';
import type { Product, ProductResponse } from '../services/api';

interface UseProductsResult {
    products: Product[];
    total: number;
    loading: boolean;
    error: string | null;
    fetchProducts: (page: number, search?: string) => Promise<void>;
}

export const useProducts = (limit = 10): UseProductsResult => {
    const [products, setProducts] = useState<Product[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = useCallback(async (page: number, search = '') => {
        setLoading(true);
        setError(null);
        try {
            const skip = (page - 1) * limit;
            const data: ProductResponse = await api.getProducts(limit, skip, search);
            setProducts(data.products);
            setTotal(data.total);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, [limit]);

    return { products, total, loading, error, fetchProducts };
};
