import React, { useState } from 'react';
import SubscriptionCheckout from '../../SubscriptionCheckout';
import { useAuth } from '../../context/AuthContext';

const VIDEOS_FEED = [
  {
    id: 1,
    title: '5 Essential Exercises for Explosive Leg Growth',
    category: 'Hypertrophy',
    duration: '14:20',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 2,
    title: 'Mastering the Conventional Deadlift Form',
    category: 'Powerlifting',
    duration: '18:45',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 3,
    title: 'Elite Pro Hypertrophy & Periodization Masterclass',
    category: 'Masterclass',
    duration: '45:10',
    isPremium: true,
    thumbnail: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 4,
    title: 'Advanced Intra-Workout Nutrition & Intra-Cellular Hydration',
    category: 'Nutrition',
    duration: '22:30',
    isPremium: true,
    thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  }
];

export default function VideoLibraryDeck() {
  const { user } = useAuth();
  const [activeVideo, setActiveVideo] = useState(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const handleVideoClick = (video) => {
    if (video.isPremium && user?.subscriptionStatus !== 'ACTIVE') {
      setShowCheckoutModal(true);
    } else {
      setActiveVideo(video);
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          STATEFUL PREMIUM VIDEO LIBRARY
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Exclusive masterclasses, technique breakdowns, and workouts guarded by FlexiFit subscription firewall
        </p>
      </div>

      {/* Video Catalog Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '25px' }}>
        {VIDEOS_FEED.map((vid) => (
          <div
            key={vid.id}
            onClick={() => handleVideoClick(vid)}
            style={{
              backgroundColor: '#111111',
              border: `1px solid ${vid.isPremium ? '#FFCE00' : '#222222'}`,
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <div style={{ position: 'relative', height: '220px' }}>
              <img src={vid.thumbnail} alt={vid.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                backgroundColor: 'rgba(0,0,0,0.8)',
                color: '#FFFFFF',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                ⏱️ {vid.duration}
              </span>

              {vid.isPremium && (
                <span style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  backgroundColor: '#FFCE00',
                  color: '#000000',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  🔒 PREMIUM SUBSCRIBER LOCKED
                </span>
              )}
            </div>

            <div style={{ padding: '20px' }}>
              <div style={{ color: '#FFCE00', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '6px' }}>
                {vid.category}
              </div>
              <h3 style={{ color: '#FFFFFF', fontSize: '18px', margin: 0 }}>{vid.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.9)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{ backgroundColor: '#111111', border: '1px solid #FFCE00', borderRadius: '12px', maxWidth: '800px', width: '100%', overflow: 'hidden' }}>
            <div style={{ padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #222222' }}>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', color: '#FFFFFF', margin: 0 }}>
                🎬 NOW STREAMING: {activeVideo.title}
              </h3>
              <button
                onClick={() => setActiveVideo(null)}
                style={{ backgroundColor: 'transparent', border: 'none', color: '#FFCE00', fontSize: '24px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                ✕
              </button>
            </div>
            <video controls autoPlay style={{ width: '100%', maxHeight: '450px', backgroundColor: '#000000' }}>
              <source src={activeVideo.videoUrl} type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      {/* Subscription Paywall Modal */}
      {showCheckoutModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.95)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{ backgroundColor: '#111111', border: '2px solid #FFCE00', borderRadius: '12px', maxWidth: '650px', width: '100%', padding: '20px', position: 'relative' }}>
            <button
              onClick={() => setShowCheckoutModal(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', backgroundColor: 'transparent', border: 'none', color: '#FFCE00', fontSize: '24px', cursor: 'pointer' }}
            >
              ✕
            </button>

            <SubscriptionCheckout
              currentUserId={user?.id || 1}
              onSubscriptionSuccess={() => {
                alert('🎉 Subscription active! You now have full access to Premium Masterclasses.');
                setShowCheckoutModal(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
