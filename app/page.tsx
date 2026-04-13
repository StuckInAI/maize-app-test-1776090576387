'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';
import RestaurantCard from '@/components/RestaurantCard';
import DealCard from '@/components/DealCard';
import CategorySection from '@/components/CategorySection';
import AppPromo from '@/components/AppPromo';
import Footer from '@/components/Footer';
import { restaurants } from '@/data/restaurants';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  const topRestaurants = restaurants.slice(0, 4);
  const featuredRestaurants = restaurants.filter(r => r.featured);

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>🍽️ Pakistan&apos;s #1 Food Platform</div>
            <h1 className={styles.heroTitle}>
              Discover, Order &amp; Reserve
              <span className={styles.heroAccent}> Extraordinary</span>
              <br />Dining Experiences
            </h1>
            <p className={styles.heroSubtitle}>
              Explore hundreds of restaurants, order delicious food, and book your perfect table – all in one place.
            </p>
            <div className={styles.searchContainer}>
              <div className={styles.searchBox}>
                <span className={styles.searchIcon}>🔍</span>
                <input
                  type="text"
                  placeholder="Search restaurants, cuisines, or dishes..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className={styles.searchInput}
                />
                <button className={styles.searchBtn} onClick={handleSearch}>
                  Search
                </button>
              </div>
              <div className={styles.quickTags}>
                <span>Trending:</span>
                {['Pizza', 'Biryani', 'Sushi', 'Burgers', 'Desserts'].map(tag => (
                  <button
                    key={tag}
                    className={styles.quickTag}
                    onClick={() => { setSearchQuery(tag); }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>500+</span>
                <span className={styles.statLabel}>Restaurants</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>50K+</span>
                <span className={styles.statLabel}>Happy Customers</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>4.8⭐</span>
                <span className={styles.statLabel}>Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.categoryPills}>
            {[
              { icon: '🍕', label: 'Pizza' },
              { icon: '🍣', label: 'Sushi' },
              { icon: '🍔', label: 'Burgers' },
              { icon: '🍛', label: 'Biryani' },
              { icon: '🥗', label: 'Salads' },
              { icon: '🍜', label: 'Noodles' },
              { icon: '🍰', label: 'Desserts' },
              { icon: '☕', label: 'Cafe' },
            ].map(cat => (
              <button
                key={cat.label}
                className={styles.categoryPill}
                onClick={() => router.push(`/search?q=${cat.label}`)}
              >
                <span className={styles.categoryIcon}>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Deals & Offers */}
      <section className={styles.dealsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className="section-title">🔥 Deals &amp; Offers</h2>
              <p className="section-subtitle">Exclusive discounts just for you</p>
            </div>
            <button className={styles.viewAll}>View All</button>
          </div>
          <div className={styles.dealsGrid}>
            <DealCard
              emoji="🎉"
              title="50% OFF First Order"
              description="Get 50% off on your first delivery order with Maiz"
              code="MAIZ50"
              bgColor="#fff5f0"
              accentColor="#e85d26"
            />
            <DealCard
              emoji="🚚"
              title="Free Delivery Weekend"
              description="Free delivery on all orders above PKR 500 this weekend"
              code="FREEDEL"
              bgColor="#f0fff4"
              accentColor="#38a169"
            />
            <DealCard
              emoji="🍕"
              title="Pizza Tuesdays"
              description="Buy 1 get 1 free on all pizzas every Tuesday"
              code="PIZZA2X"
              bgColor="#fffaf0"
              accentColor="#d69e2e"
            />
          </div>
        </div>
      </section>

      {/* Top Restaurants */}
      <section className={styles.restaurantsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className="section-title">⭐ Top Restaurants Near You</h2>
              <p className="section-subtitle">Handpicked favorites in your area</p>
            </div>
            <button className={styles.viewAll} onClick={() => router.push('/search')}>View All</button>
          </div>
          <div className={styles.restaurantsGrid}>
            {topRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <CategorySection
        title="🌙 Perfect Dinner Spots"
        subtitle="Romantic evenings and special occasions"
        restaurants={restaurants.slice(0, 3)}
      />

      <CategorySection
        title="☀️ Best Brunch Places"
        subtitle="Start your weekend right"
        restaurants={restaurants.slice(2, 5)}
      />

      {/* Maiz Spotlight */}
      <section className={styles.spotlightSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className="section-title">✨ Maiz Spotlight</h2>
              <p className="section-subtitle">Featured restaurants curated by our team</p>
            </div>
          </div>
          <div className={styles.spotlightGrid}>
            {featuredRestaurants.map(restaurant => (
              <div key={restaurant.id} className={styles.spotlightCard}>
                <img src={restaurant.image} alt={restaurant.name} className={styles.spotlightImg} />
                <div className={styles.spotlightOverlay}>
                  <span className={styles.spotlightBadge}>Featured</span>
                  <h3 className={styles.spotlightName}>{restaurant.name}</h3>
                  <p className={styles.spotlightCuisine}>{restaurant.cuisine} • {restaurant.priceRange}</p>
                  <div className={styles.spotlightActions}>
                    <button
                      className={styles.spotlightBtn}
                      onClick={() => router.push(`/menu/${restaurant.id}`)}
                    >
                      Order Now
                    </button>
                    <button
                      className={styles.spotlightBtnOutline}
                      onClick={() => router.push(`/reservation/${restaurant.id}`)}
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppPromo />
      <Footer />
    </div>
  );
}
