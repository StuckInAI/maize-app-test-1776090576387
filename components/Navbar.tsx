'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  return (
    <nav
      style={{
        background: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        padding: '0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '60px',
        }}
      >
        <button
          onClick={() => router.push('/')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#e85d26',
          }}
        >
          🌽 Maiz
        </button>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button
            onClick={() => router.push('/search')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.95rem',
              color: '#333',
            }}
          >
            🔍 Search
          </button>
        </div>
      </div>
    </nav>
  );
}
