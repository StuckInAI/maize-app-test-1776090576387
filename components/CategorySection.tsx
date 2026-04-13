import React from 'react';
import { useRouter } from 'next/navigation';
import { Restaurant } from '@/types';

interface CategorySectionProps {
  title: string;
  subtitle: string;
  restaurants: Restaurant[];
}

export default function CategorySection({ title, subtitle, restaurants }: CategorySectionProps) {
  const router = useRouter();

  return (
    <section style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.5rem' }}>{title}</h2>
          <p style={{ margin: 0, color: '#888', fontSize: '0.95rem' }}>{subtitle}</p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              onClick={() => router.push(`/menu/${restaurant.id}`)}
              style={{
                cursor: 'pointer',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 2px 10px rgba(0,0,0,0.09)',
                background: '#fff',
              }}
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                style={{ width: '100%', height: '150px', objectFit: 'cover' }}
              />
              <div style={{ padding: '12px' }}>
                <h4 style={{ margin: '0 0 4px' }}>{restaurant.name}</h4>
                <p style={{ margin: 0, color: '#888', fontSize: '0.85rem' }}>
                  {restaurant.cuisine} &bull; ⭐ {restaurant.rating}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
