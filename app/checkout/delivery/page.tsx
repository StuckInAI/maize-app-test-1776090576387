'use client';
import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from '../checkout.module.css';
import { CartItem } from '@/types';

function DeliveryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const cartData = searchParams.get('cart');
  const cart: CartItem[] = cartData ? JSON.parse(decodeURIComponent(cartData)) : [];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [saveInfo, setSaveInfo] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [tip, setTip] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const tips = [0, 50, 100, 200];

  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const vat = subtotal * 0.05;
  const serviceFee = subtotal > 0 ? 2.5 : 0;
  const deliveryFee = 3.0;
  const total = subtotal + vat + serviceFee + deliveryFee + tip;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>🚚</div>
          <h2>Order Confirmed!</h2>
          <p>Your delivery order is on its way!</p>
          <p className={styles.successDetail}>Estimated delivery time: <strong>45 minutes</strong></p>
          <p className={styles.successDetail}>Order Total: <strong>${total.toFixed(2)}</strong></p>
          <button className={styles.successBtn} onClick={() => router.push('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <button className={styles.backBtn} onClick={() => router.back()}>← Back</button>
          <h1 className={styles.title}>Delivery Checkout</h1>
          <div className={styles.orderTypeBadge}>
            <span className={styles.orderTypeIcon}>🚚</span>
            Delivery • Est. 45 min
          </div>
        </div>
      </div>

      <div className="container">
        <form className={styles.checkoutLayout} onSubmit={handleSubmit}>
          <div className={styles.formSection}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>👤 Delivery Details</h3>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input
                    required
                    className={styles.input}
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number *</label>
                  <input
                    required
                    className={styles.input}
                    type="tel"
                    placeholder="+92 300 0000000"
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                  />
                </div>
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Email Address *</label>
                  <input
                    required
                    className={styles.input}
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  />
                </div>
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Delivery Address *</label>
                  <input
                    required
                    className={styles.input}
                    type="text"
                    placeholder="123 Main Street, City"
                    value={address}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)}
                  />
                </div>
              </div>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={saveInfo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSaveInfo(e.target.checked)}
                />
                Save my information for future orders
              </label>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>💳 Payment Method</h3>
              <div className={styles.paymentOptions}>
                <button
                  type="button"
                  className={`${styles.payOption} ${paymentMethod === 'card' ? styles.payOptionActive : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  💳 Credit/Debit Card
                </button>
                <button
                  type="button"
                  className={`${styles.payOption} ${paymentMethod === 'cash' ? styles.payOptionActive : ''}`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  💵 Cash on Delivery
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className={styles.cardDetails}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Card Number</label>
                    <input
                      className={styles.input}
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardNumber(e.target.value)}
                    />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Expiry Date</label>
                      <input
                        className={styles.input}
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={expiry}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExpiry(e.target.value)}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>CVC</label>
                      <input
                        className={styles.input}
                        type="text"
                        placeholder="123"
                        maxLength={3}
                        value={cvc}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCvc(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Cardholder Name</label>
                    <input
                      className={styles.input}
                      type="text"
                      placeholder="John Doe"
                      value={cardName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCardName(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.summarySection}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>🛒 Order Summary</h3>
              <div className={styles.cartItems}>
                {cart.map(ci => (
                  <div key={ci.item.id} className={styles.cartItem}>
                    <span className={styles.cartItemName}>{ci.item.name} x{ci.quantity}</span>
                    <span className={styles.cartItemPrice}>${(ci.item.price * ci.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className={styles.tipSection}>
                <p className={styles.tipLabel}>Add a Tip (PKR)</p>
                <div className={styles.tipOptions}>
                  {tips.map(t => (
                    <button
                      key={t}
                      type="button"
                      className={`${styles.tipBtn} ${tip === t ? styles.tipActive : ''}`}
                      onClick={() => setTip(t)}
                    >
                      {t === 0 ? 'No Tip' : `PKR ${t}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.summaryBreakdown}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>VAT (5%)</span><span>${vat.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Service Fee</span><span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Delivery Fee</span><span>${deliveryFee.toFixed(2)}</span>
                </div>
                {tip > 0 && (
                  <div className={styles.summaryRow}>
                    <span>Tip</span><span>PKR {tip}</span>
                  </div>
                )}
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total</span><span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function DeliveryPage() {
  return (
    <Suspense fallback={<div style={{padding:'80px', textAlign:'center'}}>Loading...</div>}>
      <DeliveryContent />
    </Suspense>
  );
}
