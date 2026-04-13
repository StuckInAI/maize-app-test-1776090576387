import React from 'react';

export default function AppPromo() {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #e85d26 0%, #f5a623 100%)',
        padding: '60px 0',
        textAlign: 'center',
        color: '#fff',
      }}
    >
      <div className="container">
        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📱</div>
        <h2 style={{ fontSize: '2rem', margin: '0 0 12px' }}>Get the Maiz App</h2>
        <p style={{ fontSize: '1.1rem', margin: '0 0 28px', opacity: 0.9 }}>
          Order food, reserve tables and track deliveries — right from your phone.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            style={{
              background: '#000',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              padding: '12px 28px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            🍎 App Store
          </button>
          <button
            style={{
              background: '#000',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              padding: '12px 28px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            🤖 Google Play
          </button>
        </div>
      </div>
    </section>
  );
}
