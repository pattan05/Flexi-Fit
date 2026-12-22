import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function FormReviewInbox() {
  const { formReviews, submitFormReviewFeedback } = useApp();
  const [selectedReview, setSelectedReview] = useState(formReviews[0] || null);
  const [feedbackInput, setFeedbackInput] = useState('');
  const [timestamp, setTimestamp] = useState('0:08');

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (!selectedReview || !feedbackInput) return;

    submitFormReviewFeedback(selectedReview.id, `[At ${timestamp}]: ${feedbackInput}`);
    setFeedbackInput('');
    alert('✅ Biomechanical feedback & timestamp annotation saved and sent to client!');
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          ASYNC VIDEO FORM REVIEW INBOX
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Review client lift execution clips, add timestamped biomechanical feedback & video annotations
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Submissions Inbox Queue */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', color: '#FFFFFF', margin: '0 0 15px 0' }}>
            📥 INBOX QUEUE ({formReviews.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {formReviews.map((rev) => (
              <div
                key={rev.id}
                onClick={() => setSelectedReview(rev)}
                style={{
                  backgroundColor: selectedReview?.id === rev.id ? '#1a1a1a' : '#000000',
                  border: `1px solid ${selectedReview?.id === rev.id ? '#FFCE00' : '#333333'}`,
                  borderRadius: '8px',
                  padding: '14px',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: '#FFFFFF', fontSize: '15px' }}>{rev.clientName}</strong>
                  <span style={{
                    backgroundColor: rev.status === 'REVIEWED' ? '#003311' : '#332200',
                    color: rev.status === 'REVIEWED' ? '#00FF66' : '#FFCE00',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    padding: '2px 6px',
                    borderRadius: '4px'
                  }}>
                    {rev.status}
                  </span>
                </div>
                <div style={{ color: '#FFCE00', fontSize: '13px', marginTop: '4px' }}>{rev.exercise}</div>
                <div style={{ color: '#888888', fontSize: '11px', marginTop: '4px' }}>{rev.submittedAt}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Player & Annotation Terminal */}
        {selectedReview ? (
          <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: 0 }}>
                  📹 {selectedReview.exercise}
                </h3>
                <span style={{ color: '#888888', fontSize: '13px' }}>Submitted by {selectedReview.clientName}</span>
              </div>
            </div>

            {/* Video Player Display */}
            <div style={{ backgroundColor: '#000000', borderRadius: '8px', overflow: 'hidden', marginBottom: '20px', border: '1px solid #333333' }}>
              <video controls src={selectedReview.videoUrl} style={{ width: '100%', maxHeight: '350px' }} />
            </div>

            {/* Existing Feedback if any */}
            {selectedReview.feedback && (
              <div style={{ backgroundColor: '#002211', border: '1px solid #00FF66', color: '#88FF88', padding: '12px', borderRadius: '6px', fontSize: '13px', marginBottom: '20px' }}>
                💬 <strong>Saved Annotation:</strong> {selectedReview.feedback}
              </div>
            )}

            {/* Annotation & Feedback Form */}
            <form onSubmit={handleSubmitFeedback} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '10px' }}>
                <div>
                  <label style={{ color: '#CCCCCC', fontSize: '12px', display: 'block', marginBottom: '4px' }}>Timestamp Marker</label>
                  <input
                    type="text"
                    value={timestamp}
                    onChange={(e) => setTimestamp(e.target.value)}
                    style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFCE00', padding: '10px', borderRadius: '6px', fontWeight: 'bold', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ color: '#CCCCCC', fontSize: '12px', display: 'block', marginBottom: '4px' }}>Biomechanical Correction / Feedback</label>
                  <input
                    type="text"
                    placeholder="e.g. Engage lats before initial pull and maintain neutral spine"
                    value={feedbackInput}
                    onChange={(e) => setFeedbackInput(e.target.value)}
                    style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFFFFF', padding: '10px', borderRadius: '6px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: '#FFCE00',
                  color: '#000000',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '6px',
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                💾 SAVE & PUSH ANNOTATED FEEDBACK
              </button>
            </form>
          </div>
        ) : (
          <div style={{ color: '#888888', padding: '40px', textAlign: 'center' }}>Select a video submission to review.</div>
        )}
      </div>
    </div>
  );
}
