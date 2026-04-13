'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './menu.module.css';
import { restaurants, menuItems } from '@/data/restaurants';
import { CartItem, MenuItem } from '@/types';

export default function MenuPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const restaurantId = parseInt(params.id);
  const restaurant = restaurants.find(r => r.id === restaurantId) || restaurants[0];

  const [activeTab, setActiveTab] = useState('menu');
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const [orderType, setOrderType] = useState<'delivery' | 'dine-in' | 'pickup'>('delivery');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [saved, setSaved] = useState(false);

  const categories = ['Pizza', 'Cold Appetizers', 'Beverages', 'Full Menu'];

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  const getCartQty = (itemId: number): number => {
    const ci = cart.find(c => c.item.id === itemId);
    return ci ? ci.quantity : 0;
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(c => c.item.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter(c => c.item.id !== itemId);
    });
  };

  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const vat = subtotal * 0.05;
  const serviceFee = subtotal > 0 ? 2.5 : 0;
  const total = subtotal + vat + serviceFee;

  const cartCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const cartData = encodeURIComponent(JSON.stringify(cart));
    if (orderType === 'delivery') {
      router.push(`/checkout/delivery?cart=${cartData}&restaurant=${restaurantId}`);
    } else {
      router.push(`/checkout/dine-in?cart=${cartData}&restaurant=${restaurantId}`);
    }
  };

  return (
    <div className={styles.page}>
      {/* Restaurant Header */}
      <div className={styles.restaurantHero}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.heroImg} />
        <div className={styles.heroGradient} />
        <div className={styles.heroInfo}>
          <div className="container">
            <div className={styles.heroContent}>
              <div>
                <h1 className={styles.restaurantName}>{restaurant.name}</h1>
                <p className={styles.restaurantMeta}>
                  {restaurant.cuisine} • {restaurant.priceRange} • {restaurant.address}
                </p>
                <div className={styles.restaurantStats}>
                  <span className={styles.rating}>⭐ {restaurant.rating}</span>
                  <span className={styles.reviews}>({restaurant.reviewCount.toLocaleString()} reviews)</span>
                  <span className={styles.delivery}>🚗 {restaurant.deliveryTime}</span>
                </div>
              </div>
              <div className={styles.heroActions}>
                <button className={styles.actionBtn} onClick={() => setSaved(!saved)}>
                  {saved ? '❤️' : '🤍'} Save
                </button>
                <button className={styles.actionBtn}>🔗 Share</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabBar}>
        <div className="container">
          <div className={styles.tabs}>
            {(['menu', 'reserve', 'info'] as const).map(tab => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                onClick={() => {
                  if (tab === 'reserve') {
                    router.push(`/reservation/${restaurantId}`);
                  } else {
                    setActiveTab(tab);
                  }
                }}
              >
                {tab === 'menu' ? '🍽️ Menu' : tab === 'reserve' ? '📅 Reserve Table' : 'ℹ️ Info'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.mainLayout}>
          {/* Left: Menu */}
          <div className={styles.menuSection}>
            {activeTab === 'menu' && (
              <>
                {/* Order Type */}
                <div className={styles.orderTypeSelector}>
                  {(['delivery', 'dine-in', 'pickup'] as const).map(type => (
                    <button
                      key={type}
                      className={`${styles.orderTypeBtn} ${orderType === type ? styles.orderTypeActive : ''}`}
                      onClick={() => setOrderType(type)}
                    >
                      {type === 'delivery' ? '🚚' : type === 'dine-in' ? '🍴' : '🏃'}
                      {' '}{type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Category Tabs */}
                <div className={styles.categoryTabs}>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      className={`${styles.catTab} ${activeCategory === cat ? styles.catTabActive : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Menu Items */}
                <div className={styles.menuItems}>
                  {filteredItems.map(item => (
                    <div key={item.id} className={styles.menuItem}>
                      <img src={item.image} alt={item.name} className={styles.itemImg} />
                      <div className={styles.itemInfo}>
                        <div className={styles.itemHeader}>
                          <h3 className={styles.itemName}>{item.name}</h3>
                          {item.popular && <span className={styles.popularBadge}>🔥 Popular</span>}
                        </div>
                        <p className={styles.itemDesc}>{item.description}</p>
                        <div className={styles.itemFooter}>
                          <span className={styles.itemPrice}>${item.price.toFixed(2)}</span>
                          <div className={styles.qtyControl}>
                            {getCartQty(item.id) > 0 ? (
                              <>
                                <button
                                  className={styles.qtyBtn}
                                  onClick={() => removeFromCart(item.id)}
                                >
                                  −
                                </button>
                                <span className={styles.qty}>{getCartQty(item.id)}</span>
                                <button
                                  className={`${styles.qtyBtn} ${styles.qtyAdd}`}
                                  onClick={() => addToCart(item)}
                                >
                                  +
                                </button>
                              </>
                            ) : (
                              <button
                                className={styles.addBtn}
                                onClick={() => addToCart(item)}
                              >
                                + Add
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'info' && (
              <div className={styles.infoSection}>
                <h3>About {restaurant.name}</h3>
                <p>Experience the finest {restaurant.cuisine} cuisine in the city. Located at {restaurant.address}, we pride ourselves on delivering exceptional flavors and memorable dining experiences.</p>
                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>📍</span>
                    <div>
                      <strong>Address</strong>
                      <p>{restaurant.address}</p>
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>🕐</span>
                    <div>
                      <strong>Hours</strong>
                      <p>Mon–Sun: 11:00 AM – 11:00 PM</p>
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>📞</span>
                    <div>
                      <strong>Phone</strong>
                      <p>+92 300 1234567</p>
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>🍽️</span>
                    <div>
                      <strong>Cuisine</strong>
                      <p>{restaurant.cuisine}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Cart */}
          <div className={styles.cartPanel}>
            <div className={styles.cartHeader}>
              <h3 className={styles.cartTitle}>Your Order</h3>
              {cartCount > 0 && (
                <span className={styles.cartCount}>{cartCount} item{cartCount > 1 ? 's' : ''}</span>
              )}
            </div>

            {cart.length === 0 ? (
              <div className={styles.emptyCart}>
                <span>🛒</span>
                <p>Your cart is empty</p>
                <small>Add items from the menu</small>
              </div>
            ) : (
              <>
                <div className={styles.cartItems}>
                  {cart.map(ci => (
                    <div key={ci.item.id} className={styles.cartItem}>
                      <div className={styles.cartItemInfo}>
                        <span className={styles.cartItemName}>{ci.item.name}</span>
                        <span className={styles.cartItemPrice}>${(ci.item.price * ci.quantity).toFixed(2)}</span>
                      </div>
                      <div className={styles.cartQty}>
                        <button onClick={() => removeFromCart(ci.item.id)} className={styles.cartQtyBtn}>−</button>
                        <span>{ci.quantity}</span>
                        <button onClick={() => addToCart(ci.item)} className={styles.cartQtyBtn}>+</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.cartSummary}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>VAT (5%)</span>
                    <span>${vat.toFixed(2)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Service Fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button className={styles.checkoutBtn} onClick={handleCheckout}>
                  Confirm &amp; Checkout →
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
