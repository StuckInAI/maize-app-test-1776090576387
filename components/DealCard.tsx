import React from 'react';

interface DealCardProps {
  emoji: string;
  title: string;
  description: string;
  code: string;
  bgColor?: string;
  accentColor?: string;
}

export default function DealCard({ emoji, title, description, code, bgColor = '#fff5f0', accentColor = '#e85d26' }: DealCardProps) {
  return (
    <div
      style={{
        background: bgColor,
        borderRadius: '14px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
      }}
    >
      <div style={{ fontSize: '2rem' }}>{emoji}</div>
      <h3 style={{ margin: 0, color: accentColor, fontSize: '1.1rem' }}>{title}</h3>
      <p style={{ margin: 0, color: '#555', fontSize: '0.92rem' }}>{description}</p>
      <div
        style={{
          display: 'inline-block',
          background: accentColor,
          color: '#fff',
          borderRadius: '8px',
          padding: '4px 14px',
          fontWeight: 700,
          fontSize: '0.95rem',
          letterSpacing: '1px',
          alignSelf: 'flex-start',
        }}
      >
        {code}
      </div>
    </div>
  );
}
