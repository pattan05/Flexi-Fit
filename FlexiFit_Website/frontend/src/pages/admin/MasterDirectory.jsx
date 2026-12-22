import React, { useState } from 'react';

export default function MasterDirectory() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Rahul Sharma', email: 'client@flexifit.com', role: 'Client', status: 'ACTIVE', tokens: 8 },
    { id: 2, name: 'Vikram Singh', email: 'trainer@flexifit.com', role: 'Trainer', status: 'ACTIVE', tokens: 0 },
    { id: 3, name: 'Priya Nair', email: 'priya@flexifit.com', role: 'Client', status: 'ACTIVE', tokens: 12 },
    { id: 4, name: 'Amit Verma', email: 'amit@flexifit.com', role: 'Client', status: 'FROZEN', tokens: 2 }
  ]);

  const [search, setSearch] = useState('');

  const toggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === 'ACTIVE' ? 'FROZEN' : 'ACTIVE' } : u))
    );
  };

  const adjustTokens = (id, delta) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, tokens: Math.max(0, u.tokens + delta) } : u))
    );
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          MASTER LIFECYCLE DIRECTORY
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Global user & trainer entitlement controls, status freezing, and token overrides
        </p>
      </div>

      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
        {/* Search Bar */}
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="🔍 Search user by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFFFFF', padding: '12px', borderRadius: '6px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Directory List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredUsers.map((u) => (
            <div
              key={u.id}
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333333',
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <strong style={{ color: '#FFFFFF', fontSize: '16px' }}>{u.name}</strong>
                  <span style={{ backgroundColor: '#222222', color: '#FFCE00', fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px' }}>
                    {u.role}
                  </span>
                </div>
                <div style={{ color: '#888888', fontSize: '13px', marginTop: '2px' }}>{u.email}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                {u.role === 'Client' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#000000', padding: '4px 10px', borderRadius: '6px', border: '1px solid #333333' }}>
                    <span style={{ color: '#00CCFF', fontSize: '12px', fontWeight: 'bold' }}>🎟️ {u.tokens} Tokens</span>
                    <button onClick={() => adjustTokens(u.id, 1)} style={{ backgroundColor: '#FFCE00', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                    <button onClick={() => adjustTokens(u.id, -1)} style={{ backgroundColor: '#333333', color: '#FFF', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
                  </div>
                )}

                <button
                  onClick={() => toggleUserStatus(u.id)}
                  style={{
                    backgroundColor: u.status === 'ACTIVE' ? '#003311' : '#330000',
                    color: u.status === 'ACTIVE' ? '#00FF66' : '#FF4444',
                    border: `1px solid ${u.status === 'ACTIVE' ? '#00FF66' : '#FF4444'}`,
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  {u.status === 'ACTIVE' ? 'STATUS: ACTIVE (CLICK TO FREEZE)' : 'STATUS: FROZEN (CLICK TO UNFREEZE)'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
