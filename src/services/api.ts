const BASE_URL = 'https://dummyjson.com';

export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    category: string;
    thumbnail: string;
    images: string[];
}

export interface ProductResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export const api = {
    async getProducts(limit = 10, skip = 0, search = ''): Promise<ProductResponse> {
        let url = `${BASE_URL}/products`;
        if (search) {
            url = `${BASE_URL}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
        } else {
            url = `${url}?limit=${limit}&skip=${skip}`;
        }

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        return response.json();
    }
};
