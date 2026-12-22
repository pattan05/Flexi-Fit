import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function KycPipeline() {
  const { kycQueue, updateKycStatus } = useApp();
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          TRAINER KYC VERIFICATION PIPELINE
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Audit trainer certification credentials, ID proofs, and grant platform coaching authorization
        </p>
      </div>

      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
          📋 VERIFICATION QUEUE ({kycQueue.length} APPLICANTS)
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {kycQueue.map((item) => (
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <h4 style={{ color: '#FFFFFF', margin: 0, fontSize: '18px' }}>{item.trainerName}</h4>
                  <span style={{
                    backgroundColor: item.status === 'APPROVED' ? '#003311' : item.status === 'REJECTED' ? '#330000' : '#332200',
                    color: item.status === 'APPROVED' ? '#00FF66' : item.status === 'REJECTED' ? '#FF4444' : '#FFCE00',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    padding: '3px 8px',
                    borderRadius: '4px'
                  }}>
                    {item.status}
                  </span>
                </div>
                <div style={{ color: '#888888', fontSize: '13px', marginTop: '4px' }}>📜 Certification: {item.certification}</div>
                <div style={{ color: '#666666', fontSize: '11px', marginTop: '4px' }}>Submitted: {item.submittedAt}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={() => setSelectedDoc(item)}
                  style={{ backgroundColor: '#222222', color: '#00CCFF', border: '1px solid #00CCFF', padding: '8px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  👁️ VIEW DOCUMENTS
                </button>
                <button
                  onClick={() => updateKycStatus(item.id, 'APPROVED')}
                  style={{ backgroundColor: '#00FF66', color: '#000000', border: 'none', padding: '8px 16px', borderRadius: '6px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  ✓ APPROVE
                </button>
                <button
                  onClick={() => updateKycStatus(item.id, 'REJECTED')}
                  style={{ backgroundColor: '#FF4444', color: '#FFFFFF', border: 'none', padding: '8px 16px', borderRadius: '6px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  ✕ REJECT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Document Viewer Modal */}
      {selectedDoc && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ backgroundColor: '#111111', border: '1px solid #FFCE00', borderRadius: '12px', maxWidth: '600px', width: '100%', padding: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: 0 }}>
                📜 CERTIFICATION PROOF: {selectedDoc.trainerName}
              </h3>
              <button onClick={() => setSelectedDoc(null)} style={{ backgroundColor: 'transparent', border: 'none', color: '#FFCE00', fontSize: '24px', cursor: 'pointer' }}>✕</button>
            </div>
            <img src={selectedDoc.docUrl} alt="Doc Proof" style={{ width: '100%', borderRadius: '8px', border: '1px solid #333333' }} />
          </div>
        </div>
      )}
    </div>
  );
}
