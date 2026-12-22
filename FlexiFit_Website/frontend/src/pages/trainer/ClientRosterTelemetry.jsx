import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ClientRosterTelemetry() {
  const { clientRoster } = useApp();

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          CLIENT ROSTER & COMPLIANCE TELEMETRY
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Real-time compliance meters, macro adherence monitoring, and athlete activity directory
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '10px', padding: '20px' }}>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Active Roster Count</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFCE00' }}>{clientRoster.length} ATHLETES</div>
        </div>
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '10px', padding: '20px' }}>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Avg Roster Compliance</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#00FF66' }}>81.3%</div>
        </div>
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '10px', padding: '20px' }}>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Pending Form Reviews</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#00CCFF' }}>2 VIDEOS</div>
        </div>
      </div>

      {/* Roster Grid */}
      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
          👥 ATHLETE COMPLIANCE DIRECTORY
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {clientRoster.map((client) => (
            <div
              key={client.id}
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <img src={client.avatar} alt={client.name} style={{ width: '55px', height: '55px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFCE00' }} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ color: '#FFFFFF', margin: 0, fontSize: '18px' }}>{client.name}</h4>
                    <span style={{ backgroundColor: '#FFCE00', color: '#000000', fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px' }}>
                      {client.plan} TIER
                    </span>
                  </div>
                  <div style={{ color: '#888888', fontSize: '13px', marginTop: '4px' }}>Last active: {client.lastActive}</div>
                </div>
              </div>

              <div style={{ width: '300px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                  <span style={{ color: '#CCCCCC' }}>Workout & Macro Adherence</span>
                  <span style={{ color: client.compliance > 80 ? '#00FF66' : '#FFCE00', fontWeight: 'bold' }}>{client.compliance}%</span>
                </div>
                <div style={{ height: '8px', backgroundColor: '#000000', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${client.compliance}%`, height: '100%', backgroundColor: client.compliance > 80 ? '#00FF66' : '#FFCE00' }} />
                </div>
              </div>

              <button style={{
                backgroundColor: 'transparent',
                color: '#FFCE00',
                border: '1px solid #FFCE00',
                padding: '8px 16px',
                borderRadius: '6px',
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}>
                PRESCRIPTION BUILDER →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
