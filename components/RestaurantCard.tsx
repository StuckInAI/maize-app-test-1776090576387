import React from 'react';
import { useRouter } from 'next/navigation';
import { Restaurant } from '@/types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/menu/${restaurant.id}`)}
      style={{
        cursor: 'pointer',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
        background: '#fff',
        transition: 'transform 0.2s',
      }}
    >
      <img
        src={restaurant.image}
        alt={restaurant.name}
        style={{ width: '100%', height: '180px', objectFit: 'cover' }}
      />
      <div style={{ padding: '16px' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem' }}>{restaurant.name}</h3>
        <p style={{ margin: '0 0 4px', color: '#666', fontSize: '0.9rem' }}>
          {restaurant.cuisine} &bull; {restaurant.priceRange}
        </p>
        <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', color: '#888' }}>
          <span>⭐ {restaurant.rating}</span>
          <span>🚗 {restaurant.deliveryTime}</span>
        </div>
        <div style={{ marginTop: '8px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {restaurant.tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: '#f5f5f5',
                borderRadius: '20px',
                padding: '2px 10px',
                fontSize: '0.78rem',
                color: '#555',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
