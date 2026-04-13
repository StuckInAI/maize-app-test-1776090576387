import React from 'react';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#1a1a2e',
        color: '#ccc',
        padding: '40px 0 24px',
        marginTop: '40px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '32px',
            marginBottom: '32px',
          }}
        >
          <div>
            <h3 style={{ color: '#fff', marginBottom: '12px' }}>🌽 Maiz</h3>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
              Pakistan's #1 food discovery and ordering platform.
            </p>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '12px' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', lineHeight: 2 }}>
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '12px' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', lineHeight: 2 }}>
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '12px' }}>Follow Us</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', lineHeight: 2 }}>
              <li>Instagram</li>
              <li>Twitter</li>
              <li>Facebook</li>
            </ul>
          </div>
        </div>
        <div
          style={{
            borderTop: '1px solid #333',
            paddingTop: '20px',
            textAlign: 'center',
            fontSize: '0.85rem',
          }}
        >
          © {new Date().getFullYear()} Maiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
