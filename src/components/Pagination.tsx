import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalItems,
    itemsPerPage,
    onPageChange
}) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (totalPages <= 1) return null;

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            marginTop: '3rem',
            flexWrap: 'wrap'
        }}>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    opacity: currentPage === 1 ? 0.5 : 1
                }}
            >
                Previous
            </button>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    // Simple pagination: show first few, current, and last few
                    if (
                        pageNum === 1 ||
                        pageNum === totalPages ||
                        (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                    ) {
                        return (
                            <button
                                key={pageNum}
                                onClick={() => onPageChange(pageNum)}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: 'var(--radius)',
                                    border: '1px solid var(--border)',
                                    background: currentPage === pageNum ? 'var(--primary)' : 'var(--surface)',
                                    color: currentPage === pageNum ? 'white' : 'var(--text)',
                                    fontWeight: '600'
                                }}
                            >
                                {pageNum}
                            </button>
                        );
                    }
                    if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                        return <span key={pageNum} style={{ alignSelf: 'center' }}>...</span>;
                    }
                    return null;
                })}
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    opacity: currentPage === totalPages ? 0.5 : 1
                }}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
