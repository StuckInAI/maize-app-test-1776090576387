'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './reservation.module.css';
import { restaurants } from '@/data/restaurants';
import { TimeSlot } from '@/types';

const timeSlots: TimeSlot[] = [
  { time: '12:00 PM', available: true },
  { time: '1:00 PM', available: true },
  { time: '2:00 PM', available: false },
  { time: '3:00 PM', available: true },
  { time: '5:00 PM', available: true },
  { time: '6:00 PM', available: true },
  { time: '7:00 PM', available: false },
  { time: '7:30 PM', available: true },
  { time: '8:00 PM', available: true },
  { time: '8:30 PM', available: true },
  { time: '9:00 PM', available: false },
  { time: '9:30 PM', available: true },
];

export default function ReservationPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const restaurantId = parseInt(params.id);
  const restaurant = restaurants.find(r => r.id === restaurantId) || restaurants[0];

  const [guests, setGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [reserved, setReserved] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleReserve = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedSlot || !selectedDate) return;
    setReserved(true);
  };

  if (reserved) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>🎉</div>
          <h2>Reservation Confirmed!</h2>
          <p>Your table has been reserved at <strong>{restaurant.name}</strong></p>
          <div className={styles.reservationDetails}>
            <div className={styles.detailItem}>
              <span>📅</span>
              <span>{selectedDate}</span>
            </div>
            <div className={styles.detailItem}>
              <span>🕐</span>
              <span>{selectedSlot}</span>
            </div>
            <div className={styles.detailItem}>
              <span>👥</span>
              <span>{guests} Guest{guests > 1 ? 's' : ''}</span>
            </div>
          </div>
          <button className={styles.successBtn} onClick={() => router.push('/')}>Back to Home</button>
          <button className={styles.menuBtn} onClick={() => router.push(`/menu/${restaurantId}`)}>View Menu</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.restaurantBanner}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.bannerImg} />
        <div className={styles.bannerOverlay}>
          <div className="container">
            <button className={styles.backBtn} onClick={() => router.back()}>← Back</button>
            <h1 className={styles.bannerTitle}>Reserve a Table</h1>
            <p className={styles.bannerSub}>{restaurant.name} • {restaurant.address}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <form className={styles.layout} onSubmit={handleReserve}>
          {/* Left: Form */}
          <div className={styles.formCol}>
            {/* Guests & Date */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>📋 Reservation Details</h3>

              <div className={styles.guestSelector}>
                <label className={styles.label}>Number of Guests</label>
                <div className={styles.guestControl}>
                  <button
                    type="button"
                    className={styles.guestBtn}
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                  >
                    −
                  </button>
                  <span className={styles.guestCount}>{guests}</span>
                  <button
                    type="button"
                    className={styles.guestBtn}
                    onClick={() => setGuests(Math.min(20, guests + 1))}
                  >
                    +
                  </button>
                  <span className={styles.guestLabel}>
                    {guests === 1 ? 'Person' : 'People'}
                  </span>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Select Date *</label>
                <input
                  required
                  type="date"
                  min={today}
                  className={styles.input}
                  value={selectedDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            {/* Time Slots */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>🕐 Available Time Slots</h3>
              <p className={styles.slotHint}>Select your preferred dining time</p>
              <div className={styles.slotsGrid}>
                {timeSlots.map(slot => (
                  <button
                    key={slot.time}
                    type="button"
                    className={`${styles.slotBtn} ${
                      !slot.available ? styles.slotUnavailable :
                      selectedSlot === slot.time ? styles.slotSelected :
                      styles.slotAvailable
                    }`}
                    onClick={() => slot.available && setSelectedSlot(slot.time)}
                    disabled={!slot.available}
                  >
                    {slot.time}
                    {!slot.available && <span className={styles.fullTag}>Full</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Personal Info */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>👤 Contact Information</h3>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input
                    required
                    type="text"
                    className={styles.input}
                    placeholder="John Doe"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number *</label>
                  <input
                    required
                    type="tel"
                    className={styles.input}
                    placeholder="+92 300 0000000"
                    value={phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                  />
                </div>
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    className={styles.input}
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  />
                </div>
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className={styles.label}>Special Requests</label>
                  <textarea
                    className={styles.textarea}
                    placeholder="Any dietary requirements, special occasion, seating preference..."
                    value={specialRequests}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setSpecialRequests(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Summary & Info */}
          <div className={styles.summaryCol}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>📌 Reservation Summary</h3>
              <div className={styles.summaryItems}>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryIcon}>🏠</span>
                  <div>
                    <strong>{restaurant.name}</strong>
                    <p>{restaurant.address}</p>
                  </div>
                </div>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryIcon}>👥</span>
                  <div>
                    <strong>Guests</strong>
                    <p>{guests} {guests === 1 ? 'Person' : 'People'}</p>
                  </div>
                </div>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryIcon}>📅</span>
                  <div>
                    <strong>Date</strong>
                    <p>{selectedDate || 'Not selected'}</p>
                  </div>
                </div>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryIcon}>🕐</span>
                  <div>
                    <strong>Time</strong>
                    <p>{selectedSlot || 'Not selected'}</p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className={styles.reserveBtn}
                disabled={!selectedSlot || !selectedDate || !name || !phone}
              >
                Confirm Reservation →
              </button>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>📜 Dining Policies</h3>
              <ul className={styles.policyList}>
                <li>Reservations are held for 15 minutes past the booking time</li>
                <li>Cancellations must be made 2 hours in advance</li>
                <li>For parties over 8, please call us directly</li>
                <li>Dress code: Smart casual</li>
                <li>Outdoor seating available upon request</li>
              </ul>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
