import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function TokenBookerWallet() {
  const { tokens, bookings, bookSessionSlot } = useApp();
  const [selectedDate, setSelectedDate] = useState('2026-10-06');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [sessionType, setSessionType] = useState('Virtual Coaching');
  const [notice, setNotice] = useState(null);

  const availableTimes = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '05:00 PM', '06:00 PM'];

  const handleBooking = (e) => {
    e.preventDefault();
    setNotice(null);

    const result = bookSessionSlot({
      date: selectedDate,
      time: selectedTime,
      type: sessionType,
      trainer: 'Vikram Singh'
    });

    setNotice(result);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          TOKEN-BASED HYBRID BOOKER & WALLET
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Redeem tokens for 1-on-1 virtual or in-person coaching slots with strict double-booking protection
        </p>
      </div>

      {/* Wallet Token Balance Deck */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div style={{
          backgroundColor: '#111111',
          border: '1px solid #FFCE00',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Virtual Session Tokens</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '40px', color: '#FFCE00', lineHeight: 1, marginTop: '4px' }}>
              {tokens.virtual} TOKENS
            </div>
          </div>
          <div style={{ fontSize: '32px' }}>💻</div>
        </div>

        <div style={{
          backgroundColor: '#111111',
          border: '1px solid #00CCFF',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>In-Person Session Tokens</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '40px', color: '#00CCFF', lineHeight: 1, marginTop: '4px' }}>
              {tokens.inPerson} TOKENS
            </div>
          </div>
          <div style={{ fontSize: '32px' }}>🏋️</div>
        </div>
      </div>

      {notice && (
        <div style={{
          backgroundColor: notice.success ? '#003311' : '#330000',
          border: `1px solid ${notice.success ? '#00FF66' : '#FF3333'}`,
          color: notice.success ? '#88FF88' : '#FF8888',
          padding: '14px',
          borderRadius: '8px',
          marginBottom: '25px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}>
          {notice.success ? '✅ ' : '⚠️ '} {notice.message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* Booking Form & Slot Selector */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            📅 BOOK A NEW COACHING SLOT
          </h3>

          <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Select Session Type</label>
              <select
                value={sessionType}
                onChange={(e) => setSessionType(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFCE00', padding: '12px', borderRadius: '6px', fontWeight: 'bold' }}
              >
                <option value="Virtual Coaching">Virtual Coaching (1 Virtual Token)</option>
                <option value="In-Person Gym Assessment">In-Person Gym Assessment (1 In-Person Token)</option>
              </select>
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Session Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFFFFF', padding: '12px', borderRadius: '6px' }}
              />
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Select Time Slot</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {availableTimes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTime(t)}
                    style={{
                      backgroundColor: selectedTime === t ? '#FFCE00' : '#000000',
                      color: selectedTime === t ? '#000000' : '#FFFFFF',
                      border: '1px solid #333333',
                      padding: '10px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              style={{
                backgroundColor: '#FFCE00',
                color: '#000000',
                border: 'none',
                padding: '14px',
                borderRadius: '6px',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              🎟️ REDEEM TOKEN & CONFIRM BOOKING
            </button>
          </form>
        </div>

        {/* Existing Confirmed Bookings */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            📋 CONFIRMED SESSION SCHEDULE
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {bookings.map((b) => (
              <div
                key={b.id}
                style={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #333333',
                  borderRadius: '8px',
                  padding: '16px',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ color: '#FFCE00', fontWeight: 'bold', fontSize: '15px' }}>{b.type}</div>
                  <div style={{ color: '#FFFFFF', fontSize: '13px', marginTop: '2px' }}>With {b.trainer}</div>
                  <div style={{ color: '#888888', fontSize: '12px', marginTop: '4px' }}>📅 {b.date} at {b.time}</div>
                </div>

                <span style={{
                  backgroundColor: '#003311',
                  color: '#00FF66',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  border: '1px solid #00FF66'
                }}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
