import React, { useState } from 'react';

export default function ScheduleCapacityGate() {
  const [slots, setSlots] = useState([
    { id: 1, day: 'Monday', time: '09:00 AM - 10:00 AM', mode: 'Virtual', maxCapacity: 1, booked: 1, active: true },
    { id: 2, day: 'Monday', time: '11:00 AM - 12:00 PM', mode: 'In-Person', maxCapacity: 2, booked: 1, active: true },
    { id: 3, day: 'Wednesday', time: '05:00 PM - 06:00 PM', mode: 'Virtual', maxCapacity: 1, booked: 0, active: true },
    { id: 4, day: 'Friday', time: '06:00 PM - 07:00 PM', mode: 'In-Person', maxCapacity: 3, booked: 2, active: true }
  ]);

  const toggleSlotActive = (id) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const toggleSlotMode = (id) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, mode: s.mode === 'Virtual' ? 'In-Person' : 'Virtual' } : s
      )
    );
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          OMNI-CHANNEL SCHEDULE & CAPACITY GATE
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Manage weekly calendar availability, slot capacity bounds, and toggle between Virtual vs In-Person appointments
        </p>
      </div>

      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
          📅 WEEKLY APPOINTMENT SLOTS MANAGEMENT
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {slots.map((s) => (
            <div
              key={s.id}
              style={{
                backgroundColor: s.active ? '#1a1a1a' : '#111111',
                border: `1px solid ${s.active ? '#333333' : '#222222'}`,
                borderRadius: '10px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: s.active ? 1 : 0.5
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#FFCE00', fontWeight: 'bold', fontSize: '18px' }}>{s.day}</span>
                  <span style={{ color: '#FFFFFF', fontSize: '16px' }}>{s.time}</span>
                </div>
                <div style={{ color: '#888888', fontSize: '13px', marginTop: '4px' }}>
                  Capacity: <strong style={{ color: '#FFFFFF' }}>{s.booked} / {s.maxCapacity} Booked</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {/* Virtual vs In-Person Mode Toggle */}
                <button
                  onClick={() => toggleSlotMode(s.id)}
                  style={{
                    backgroundColor: s.mode === 'Virtual' ? '#003366' : '#331a00',
                    color: s.mode === 'Virtual' ? '#00CCFF' : '#FF9900',
                    border: `1px solid ${s.mode === 'Virtual' ? '#00CCFF' : '#FF9900'}`,
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  {s.mode === 'Virtual' ? '💻 VIRTUAL MODE' : '🏋️ IN-PERSON MODE'}
                </button>

                {/* Slot Open/Closed Gate */}
                <button
                  onClick={() => toggleSlotActive(s.id)}
                  style={{
                    backgroundColor: s.active ? '#FFCE00' : '#333333',
                    color: s.active ? '#000000' : '#FFFFFF',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  {s.active ? 'GATE OPEN (ACTIVE)' : 'GATE CLOSED'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
