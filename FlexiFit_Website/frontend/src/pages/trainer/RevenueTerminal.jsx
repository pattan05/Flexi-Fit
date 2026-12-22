import React, { useState } from 'react';

export default function RevenueTerminal() {
  const [payoutAmount, setPayoutAmount] = useState('15000');
  const [payoutNotice, setPayoutNotice] = useState(null);

  const earningsHistory = [
    { id: 1, date: '2026-10-01', client: 'Rahul Sharma', plan: 'Pro Plan Subscription (80% Split)', amount: '₹3,199' },
    { id: 2, date: '2026-09-28', client: 'Priya Nair', plan: 'Elite Plan Subscription (80% Split)', amount: '₹7,199' },
    { id: 3, date: '2026-09-25', client: 'Amit Verma', plan: 'Basic Plan Subscription (80% Split)', amount: '₹1,199' }
  ];

  const handleWithdrawalRequest = (e) => {
    e.preventDefault();
    setPayoutNotice(`✅ Payout request for ₹${payoutAmount} submitted to Escrow Settlement Terminal! Processing via Bank Transfer.`);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          TRAINER REVENUE & PAYOUT TERMINAL
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Real-time earnings ledger, 80/20 platform revenue split audit, and automated bank payouts
        </p>
      </div>

      {/* Revenue Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div style={{ backgroundColor: '#111111', border: '1px solid #FFCE00', borderRadius: '12px', padding: '20px' }}>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Available Balance</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '40px', color: '#FFCE00', marginTop: '4px' }}>₹24,800</div>
        </div>
        <div style={{ backgroundColor: '#111111', border: '1px solid #00FF66', borderRadius: '12px', padding: '20px' }}>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Total Earned (This Month)</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '40px', color: '#00FF66', marginTop: '4px' }}>₹48,200</div>
        </div>
        <div style={{ backgroundColor: '#111111', border: '1px solid #00CCFF', borderRadius: '12px', padding: '20px' }}>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Platform Split</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '40px', color: '#00CCFF', marginTop: '4px' }}>80% TRAINER / 20% FLEXIFIT</div>
        </div>
      </div>

      {payoutNotice && (
        <div style={{ backgroundColor: '#003311', border: '1px solid #00FF66', color: '#88FF88', padding: '14px', borderRadius: '8px', marginBottom: '25px', fontSize: '14px', fontWeight: 'bold' }}>
          {payoutNotice}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Earnings Ledger Table */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            💳 EARNINGS TRANSACTION LEDGER
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {earningsHistory.map((item) => (
              <div
                key={item.id}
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
                  <div style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: '15px' }}>{item.client}</div>
                  <div style={{ color: '#888888', fontSize: '13px', marginTop: '2px' }}>{item.plan}</div>
                  <div style={{ color: '#666666', fontSize: '11px', marginTop: '4px' }}>📅 {item.date}</div>
                </div>

                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#00FF66' }}>
                  {item.amount}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payout Withdrawal Request Form */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            🏦 REQUEST BANK PAYOUT
          </h3>

          <form onSubmit={handleWithdrawalRequest} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Withdrawal Amount (₹)</label>
              <input
                type="number"
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #FFCE00', color: '#FFCE00', padding: '12px', borderRadius: '6px', fontWeight: 'bold', fontSize: '18px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '12px', display: 'block', marginBottom: '4px' }}>Destination Bank Account</label>
              <div style={{ backgroundColor: '#000000', border: '1px solid #333333', color: '#888888', padding: '10px', borderRadius: '6px', fontSize: '13px' }}>
                HDFC Bank • Account ending in 4921 (Verified)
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
              💸 INITIATE PAYOUT TRANSFER
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
