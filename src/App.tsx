import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Pagination from './components/Pagination';
import Cart from './components/Cart';
import SkeletonLoader from './components/SkeletonLoader';
import { useProducts } from './hooks/useProducts';
import { useDebounce } from './hooks/useDebounce';
import { CartProvider } from './context/CartContext';

function AppContent() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 500);
  const { products, total, loading, error, fetchProducts } = useProducts(8);

  useEffect(() => {
    fetchProducts(page, debouncedSearch);
  }, [page, debouncedSearch, fetchProducts]);

  useEffect(() => {
    // Reset to page 1 when search changes
    setPage(1);
  }, [debouncedSearch]);

  return (
    <div className="app">
      <Navbar
        searchValue={search}
        onSearch={setSearch}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="container" style={{ paddingBottom: '5rem' }}>
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
            {debouncedSearch ? `Search results for "${debouncedSearch}"` : 'All Products'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>{total} products found</p>
        </header>

        {error && (
          <div style={{
            padding: '2rem',
            background: '#fee2e2',
            color: 'var(--error)',
            borderRadius: 'var(--radius)',
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            <p style={{ fontWeight: 'bold' }}>Error Loading Products</p>
            <p>{error}</p>
            <button
              onClick={() => fetchProducts(page, debouncedSearch)}
              style={{ marginTop: '1rem', textDecoration: 'underline', fontWeight: '500' }}
            >
              Try Again
            </button>
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {loading ? (
            <SkeletonLoader />
          ) : products.length > 0 ? (
            products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : !error && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem 0' }}>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>No products found matching your search.</p>
            </div>
          )}
        </div>

        {total > 0 && !loading && (
          <Pagination
            currentPage={page}
            totalItems={total}
            itemsPerPage={8}
            onPageChange={setPage}
          />
        )}
      </main>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ErrorBoundary>
  );
}

export default App;
