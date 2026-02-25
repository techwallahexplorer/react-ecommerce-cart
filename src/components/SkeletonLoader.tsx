import React from 'react';

const SkeletonLoader: React.FC = () => {
    return (
        <>
            {[...Array(8)].map((_, i) => (
                <div key={i} className="skeleton-card" style={{
                    background: 'var(--surface)',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    height: '400px',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    <div style={{ paddingBottom: '75%', background: '#edf2f7', position: 'relative' }}>
                        <div className="shimmer" />
                    </div>
                    <div style={{ padding: '1.25rem', flex: 1 }}>
                        <div style={{ height: '0.75rem', width: '30%', background: '#edf2f7', marginBottom: '0.75rem' }} />
                        <div style={{ height: '1.25rem', width: '80%', background: '#edf2f7', marginBottom: '1rem' }} />
                        <div style={{ height: '1.5rem', width: '40%', background: '#edf2f7' }} />
                        <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                            <div style={{ height: '2.5rem', width: '100%', background: '#edf2f7', borderRadius: 'var(--radius)' }} />
                        </div>
                    </div>
                </div>
            ))}
            <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .shimmer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          animation: shimmer 1.5s infinite;
        }
      `}</style>
        </>
    );
};

export default SkeletonLoader;
