'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import styles from './search.module.css';
import RestaurantCard from '@/components/RestaurantCard';
import { restaurants } from '@/data/restaurants';
import { Restaurant } from '@/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(query);
  const [filtered, setFiltered] = useState<Restaurant[]>(restaurants);
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const filters = ['All', 'Italian', 'Japanese', 'Indian', 'American', 'French', 'Mexican'];

  useEffect(() => {
    let results = restaurants;
    const q = searchInput.toLowerCase();
    if (q) {
      results = results.filter(
        r =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (activeFilter !== 'All') {
      results = results.filter(r => r.cuisine === activeFilter);
    }
    if (sortBy === 'rating') {
      results = [...results].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'reviews') {
      results = [...results].sort((a, b) => b.reviewCount - a.reviewCount);
    }
    setFiltered(results);
  }, [searchInput, activeFilter, sortBy]);

  return (
    <div className={styles.page}>
      <div className={styles.searchHeader}>
        <div className="container">
          <h1 className={styles.title}>Explore Restaurants</h1>
          <div className={styles.searchBar}>
            <span>🔍</span>
            <input
              type="text"
              value={searchInput}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchInput(e.target.value)}
              placeholder="Search restaurants, cuisines..."
              className={styles.input}
            />
          </div>
          <div className={styles.filterRow}>
            <div className={styles.filters}>
              {filters.map(f => (
                <button
                  key={f}
                  className={`${styles.filterBtn} ${activeFilter === f ? styles.filterActive : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
            >
              <option value="rating">Sort by Rating</option>
              <option value="reviews">Sort by Reviews</option>
            </select>
          </div>
        </div>
      </div>

      <div className="container">
        <p className={styles.resultCount}>
          {filtered.length} restaurant{filtered.length !== 1 ? 's' : ''} found
          {searchInput ? ` for "${searchInput}"` : ''}
        </p>
        {filtered.length > 0 ? (
          <div className={styles.grid}>
            {filtered.map(r => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <p>🍽️</p>
            <h3>No restaurants found</h3>
            <p>Try a different search term or filter</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div style={{padding:'80px', textAlign:'center'}}>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
