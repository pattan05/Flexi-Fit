import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet icon marker default paths in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});

const TRAINERS_DATA = [
  {
    id: 1,
    name: 'Vikram Singh',
    specialty: 'Hypertrophy & Powerlifting',
    rating: 4.9,
    pricePerMonth: 3999,
    distanceKm: 2.5,
    lat: 19.076,
    lng: 72.8777,
    avatar: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&q=80',
    bio: 'Certified CSCS coach with 8+ years experience preparing state-level powerlifters.'
  },
  {
    id: 2,
    name: 'Ananya Verma',
    specialty: 'Fat Loss & HIIT Specialist',
    rating: 4.8,
    pricePerMonth: 2999,
    distanceKm: 5.0,
    lat: 19.095,
    lng: 72.86,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    bio: 'Specialist in rapid fat loss & metabolic conditioning protocols for busy executives.'
  },
  {
    id: 3,
    name: 'Rohan Mehta',
    specialty: 'Functional Fitness & Calisthenics',
    rating: 4.7,
    pricePerMonth: 1999,
    distanceKm: 8.2,
    lat: 19.05,
    lng: 72.83,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    bio: 'Bodyweight movement master and mobility coach helping athletes unlock joint longevity.'
  }
];

export default function FlexMatchMap() {
  const [maxDistance, setMaxDistance] = useState(10);
  const [maxBudget, setMaxBudget] = useState(5000);
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  const filteredTrainers = TRAINERS_DATA.filter(
    (t) => t.distanceKm <= maxDistance && t.pricePerMonth <= maxBudget
  );

  const handleSubscribeAndSwitch = (trainer) => {
    alert(`🎉 Successfully subscribed and switched your primary coach to ${trainer.name}! Your Goal Passport & workouts have been transferred.`);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          FLEX-MATCH TRAINER DISCOVERY MAP
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Interactive proximity search & 1-click Subscribe & Switch trainer passport transfer
        </p>
      </div>

      {/* Sliders Control Deck */}
      <div style={{
        backgroundColor: '#111111',
        border: '1px solid #222222',
        borderRadius: '12px',
        padding: '20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '30px',
        marginBottom: '25px'
      }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFFFF', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>
            <span>📍 Maximum Proximity Distance</span>
            <span style={{ color: '#FFCE00' }}>{maxDistance} km</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={maxDistance}
            onChange={(e) => setMaxDistance(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#FFCE00' }}
          />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFFFF', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>
            <span>💰 Maximum Monthly Subscription Budget</span>
            <span style={{ color: '#FFCE00' }}>₹{maxBudget} / mo</span>
          </div>
          <input
            type="range"
            min="1000"
            max="10000"
            step="500"
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#FFCE00' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '25px' }}>
        {/* Leaflet Map Display */}
        <div style={{ height: '450px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #333333' }}>
          <MapContainer center={[19.076, 72.8777]} zoom={11} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredTrainers.map((t) => (
              <Marker key={t.id} position={[t.lat, t.lng]}>
                <Popup>
                  <div style={{ color: '#000000', fontFamily: "'Outfit', sans-serif" }}>
                    <strong>{t.name}</strong><br />
                    {t.specialty}<br />
                    ⭐ {t.rating} | ₹{t.pricePerMonth}/mo
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Trainer Roster List & Switch Trigger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '450px' }}>
          {filteredTrainers.map((t) => (
            <div
              key={t.id}
              onClick={() => setSelectedTrainer(t)}
              style={{
                backgroundColor: selectedTrainer?.id === t.id ? '#1a1a1a' : '#111111',
                border: `1px solid ${selectedTrainer?.id === t.id ? '#FFCE00' : '#222222'}`,
                borderRadius: '10px',
                padding: '16px',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <img src={t.avatar} alt={t.name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: '#FFFFFF', margin: 0, fontSize: '16px' }}>{t.name}</h4>
                  <div style={{ color: '#FFCE00', fontSize: '12px', marginTop: '2px' }}>⭐ {t.rating} • {t.distanceKm} km away</div>
                  <div style={{ color: '#888888', fontSize: '12px' }}>{t.specialty}</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #222222' }}>
                <span style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: '15px' }}>₹{t.pricePerMonth} / mo</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleSubscribeAndSwitch(t); }}
                  style={{
                    backgroundColor: '#FFCE00',
                    color: '#000000',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  🔄 SUBSCRIBE & SWITCH
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
