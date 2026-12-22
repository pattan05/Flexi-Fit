import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function SubscriptionController() {
  const { subscriptionTiers, addSubscriptionTier } = useApp();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [tokens, setTokens] = useState('');
  const [notice, setNotice] = useState(null);

  const handleCreateTier = (e) => {
    e.preventDefault();
    if (!name || !price || !tokens) return;

    addSubscriptionTier({
      name,
      price: Number(price),
      tokens: Number(tokens),
      features: ['Custom Created Platform Plan']
    });

    setNotice(`🎉 Tier Plan "${name}" created successfully! Available across checkout components.`);
    setName('');
    setPrice('');
    setTokens('');
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          DYNAMIC SUBSCRIPTION CONTROLLER
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Manage subscription tier pricing, token allocation rules, and promotional pricing controls
        </p>
      </div>

      {notice && (
        <div style={{ backgroundColor: '#003311', border: '1px solid #00FF66', color: '#88FF88', padding: '14px', borderRadius: '8px', marginBottom: '25px', fontSize: '14px', fontWeight: 'bold' }}>
          {notice}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Tier Cards List */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            🏷️ ACTIVE SUBSCRIPTION TIERS
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
            {subscriptionTiers.map((tier) => (
              <div
                key={tier.id}
                style={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #FFCE00',
                  borderRadius: '10px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between'
                }}
              >
                <div>
                  <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: 0 }}>
                    {tier.name}
                  </h4>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '28px', color: '#FFCE00', margin: '8px 0' }}>
                    ₹{tier.price} <span style={{ fontSize: '12px', color: '#888888' }}>/mo</span>
                  </div>
                  <div style={{ backgroundColor: '#000000', border: '1px solid #333333', padding: '6px', borderRadius: '4px', textAlign: 'center', color: '#00CCFF', fontWeight: 'bold', fontSize: '12px', marginBottom: '12px' }}>
                    🎟️ {tier.tokens} Tokens/mo
                  </div>
                </div>

                <div style={{ color: '#888888', fontSize: '12px' }}>
                  {tier.features.map((f, i) => (
                    <div key={i}>• {f}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Create New Tier Form */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            ➕ ADD NEW SUBSCRIPTION TIER
          </h3>

          <form onSubmit={handleCreateTier} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Tier Name</label>
              <input
                type="text"
                placeholder="e.g. Starter VIP"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFFFFF', padding: '12px', borderRadius: '6px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Monthly Price (₹)</label>
              <input
                type="number"
                placeholder="e.g. 2499"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFCE00', padding: '12px', borderRadius: '6px', fontWeight: 'bold', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Monthly Session Tokens Allotment</label>
              <input
                type="number"
                placeholder="e.g. 8"
                value={tokens}
                onChange={(e) => setTokens(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#00CCFF', padding: '12px', borderRadius: '6px', fontWeight: 'bold', boxSizing: 'border-box' }}
              />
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
              🚀 PUBLISH TIER PLAN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
