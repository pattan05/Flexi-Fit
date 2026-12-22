import React, { useState } from 'react';

export default function ContentModeration() {
  const [items, setItems] = useState([
    { id: 1, type: 'Video Masterclass', title: 'Intra-Workout Hydration Protocol', author: 'Vikram Singh', status: 'STAGING', flagCount: 0 },
    { id: 2, type: 'Community Post', title: 'Unfiltered pre-workout stack discussion', author: 'User_3892', status: 'FLAGGED', flagCount: 4 }
  ]);

  const handleAction = (id, action) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: action } : item))
    );
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          CONTENT MODERATION STAGING PANEL
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Staging sandbox for approving media publications & reviewing flagged community uploads
        </p>
      </div>

      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
          🛡️ MEDIA STAGING QUEUE
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333333',
                borderRadius: '10px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ backgroundColor: '#222222', color: '#FFCE00', fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px' }}>
                    {item.type}
                  </span>
                  <h4 style={{ color: '#FFFFFF', margin: 0, fontSize: '16px' }}>{item.title}</h4>
                </div>
                <div style={{ color: '#888888', fontSize: '12px', marginTop: '4px' }}>Uploaded by {item.author}</div>
                {item.flagCount > 0 && <span style={{ color: '#FF4444', fontSize: '12px', fontWeight: 'bold' }}>⚠️ {item.flagCount} User Flags</span>}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: item.status === 'APPROVED' ? '#00FF66' : item.status === 'REJECTED' ? '#FF4444' : '#FFCE00', fontWeight: 'bold', fontSize: '13px', marginRight: '10px' }}>
                  {item.status}
                </span>
                <button
                  onClick={() => handleAction(item.id, 'APPROVED')}
                  style={{ backgroundColor: '#00FF66', color: '#000000', border: 'none', padding: '8px 14px', borderRadius: '4px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  ✓ APPROVE
                </button>
                <button
                  onClick={() => handleAction(item.id, 'REJECTED')}
                  style={{ backgroundColor: '#FF4444', color: '#FFFFFF', border: 'none', padding: '8px 14px', borderRadius: '4px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  ✕ TAKE DOWN
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
