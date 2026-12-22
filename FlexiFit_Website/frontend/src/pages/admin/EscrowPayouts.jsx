import React, { useState } from 'react';

export default function EscrowPayouts() {
  const [payouts, setPayouts] = useState([
    { id: 101, trainer: 'Vikram Singh', bank: 'HDFC Bank (ending 4921)', amount: 24800, status: 'PENDING_APPROVAL' },
    { id: 102, trainer: 'Ananya Verma', bank: 'ICICI Bank (ending 1102)', amount: 18400, status: 'PENDING_APPROVAL' }
  ]);

  const [notice, setNotice] = useState(null);

  const handleExecuteBatchSettlement = () => {
    setPayouts((prev) => prev.map((p) => ({ ...p, status: 'SETTLED_RELEASED' })));
    setNotice('💸 Batch Bank Settlement Executed! ₹43,200 transferred to trainer accounts via Razorpay Route.');
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          ESCROW & PAYOUT SETTLEMENT TERMINAL
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Platform escrow holding vault & batch automated bank payout release execution
        </p>
      </div>

      {/* Escrow Balance Banner */}
      <div style={{
        backgroundColor: '#111111',
        border: '1px solid #00FF66',
        borderRadius: '12px',
        padding: '25px',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        marginBottom: '30px'
      }}>
        <div>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Escrow Holding Balance</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '42px', color: '#00FF66', lineHeight: 1, marginTop: '4px' }}>
            ₹1,84,500 INR
          </div>
        </div>

        <button
          onClick={handleExecuteBatchSettlement}
          style={{
            backgroundColor: '#FFCE00',
            color: '#000000',
            border: 'none',
            padding: '14px 28px',
            borderRadius: '6px',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          🚀 EXECUTE BATCH BANK SETTLEMENT
        </button>
      </div>

      {notice && (
        <div style={{ backgroundColor: '#003311', border: '1px solid #00FF66', color: '#88FF88', padding: '14px', borderRadius: '8px', marginBottom: '25px', fontSize: '14px', fontWeight: 'bold' }}>
          {notice}
        </div>
      )}

      {/* Payout Queue */}
      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
          🏦 TRAINER PAYOUT REQUEST QUEUE
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {payouts.map((p) => (
            <div
              key={p.id}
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
                <strong style={{ color: '#FFFFFF', fontSize: '18px' }}>{p.trainer}</strong>
                <div style={{ color: '#888888', fontSize: '13px', marginTop: '2px' }}>Destination: {p.bank}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '26px', color: '#FFCE00' }}>
                  ₹{p.amount.toLocaleString()}
                </span>
                <span style={{
                  backgroundColor: p.status === 'SETTLED_RELEASED' ? '#003311' : '#332200',
                  color: p.status === 'SETTLED_RELEASED' ? '#00FF66' : '#FFCE00',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  padding: '4px 10px',
                  borderRadius: '4px'
                }}>
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
