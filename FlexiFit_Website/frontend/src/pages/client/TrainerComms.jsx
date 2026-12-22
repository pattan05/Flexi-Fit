import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function TrainerComms() {
  const { addFormReviewSubmission } = useApp();

  const [messages, setMessages] = useState([
    { id: 1, sender: 'Vikram Singh', text: 'Hey Rahul! How did the heavy squats feel today? Did you hit all 4 sets at 100kg?', time: '10:15 AM', isTrainer: true },
    { id: 2, sender: 'Rahul Sharma', text: 'Felt strong! Maintained full depth. Sent over a video clip for form check.', time: '10:18 AM', isTrainer: false }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [formExercise, setFormExercise] = useState('Deadlift 140kg');
  const [videoNotice, setVideoNotice] = useState(null);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'Rahul Sharma', text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isTrainer: false }
    ]);
    setNewMessage('');
  };

  const handleVideoUpload = (e) => {
    e.preventDefault();
    addFormReviewSubmission({
      clientName: 'Rahul Sharma',
      exercise: formExercise,
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    });
    setVideoNotice('📹 Form review video uploaded successfully! Added to Vikram Singh review inbox.');
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          UNIFIED TRAINER COMMS & FORM REVIEW QUEUE
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Real-time coach messenger, voice memo playback, and asynchronous lift video form submission
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Direct Messenger Deck */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px', display: 'flex', flexDirection: 'column', height: '550px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingBottom: '15px', borderBottom: '1px solid #222222' }}>
            <img src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&q=80" alt="Trainer" style={{ width: '45px', height: '45px', borderRadius: '50%', border: '2px solid #FFCE00' }} />
            <div>
              <h3 style={{ color: '#FFFFFF', margin: 0, fontSize: '18px' }}>Vikram Singh</h3>
              <span style={{ color: '#00FF66', fontSize: '12px' }}>● Head Coach (Online)</span>
            </div>
          </div>

          {/* Messages Feed */}
          <div style={{ flex: 1, padding: '20px 0', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.isTrainer ? 'flex-start' : 'flex-end',
                  maxWidth: '75%',
                  backgroundColor: m.isTrainer ? '#1a1a1a' : '#FFCE00',
                  color: m.isTrainer ? '#FFFFFF' : '#000000',
                  border: m.isTrainer ? '1px solid #333333' : 'none',
                  borderRadius: '12px',
                  padding: '12px 16px'
                }}
              >
                <div style={{ fontSize: '14px' }}>{m.text}</div>
                <div style={{ fontSize: '10px', marginTop: '4px', textAlign: 'right', opacity: 0.7 }}>{m.time}</div>
              </div>
            ))}

            {/* Voice Memo Audio Player Simulation */}
            <div style={{
              alignSelf: 'flex-start',
              backgroundColor: '#1a1a1a',
              border: '1px solid #FFCE00',
              borderRadius: '12px',
              padding: '12px 16px',
              width: '280px'
            }}>
              <div style={{ color: '#FFCE00', fontSize: '12px', fontWeight: 'bold', marginBottom: '6px' }}>
                🎤 Voice Memo from Vikram (0:24)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  style={{ backgroundColor: '#FFCE00', color: '#000000', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  {isPlayingAudio ? '⏸' : '▶'}
                </button>
                <div style={{ flex: 1, height: '8px', backgroundColor: '#333333', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: isPlayingAudio ? '70%' : '20%', height: '100%', backgroundColor: '#FFCE00', transition: 'width 0.3s ease' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Message Input Bar */}
          <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '10px', pt: '15px', borderTop: '1px solid #222222' }}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type message to Vikram..."
              style={{ flex: 1, backgroundColor: '#000000', border: '1px solid #333333', color: '#FFFFFF', padding: '12px', borderRadius: '6px' }}
            />
            <button
              type="submit"
              style={{ backgroundColor: '#FFCE00', color: '#000000', border: 'none', padding: '0 20px', borderRadius: '6px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              SEND
            </button>
          </form>
        </div>

        {/* Video Form Check Submission Panel */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px', height: 'fit-content' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 15px 0' }}>
            📹 SUBMIT LIFT FORM VIDEO
          </h3>
          <p style={{ color: '#888888', fontSize: '13px', marginBottom: '20px' }}>
            Upload lift execution clips for timestamped annotation & biomechanical analysis by your trainer.
          </p>

          {videoNotice && (
            <div style={{ backgroundColor: '#003311', border: '1px solid #00FF66', color: '#88FF88', padding: '10px', borderRadius: '6px', fontSize: '12px', marginBottom: '15px' }}>
              {videoNotice}
            </div>
          )}

          <form onSubmit={handleVideoUpload} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '12px', display: 'block', marginBottom: '6px' }}>Exercise Name & Weight</label>
              <input
                type="text"
                value={formExercise}
                onChange={(e) => setFormExercise(e.target.value)}
                placeholder="e.g. Conventional Deadlift 140kg"
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #333333', color: '#FFFFFF', padding: '10px', borderRadius: '6px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ border: '2px dashed #333333', borderRadius: '8px', padding: '20px', textAlign: 'center', backgroundColor: '#0a0a0a' }}>
              <div style={{ fontSize: '32px', marginBottom: '6px' }}>📤</div>
              <div style={{ color: '#FFFFFF', fontSize: '13px', fontWeight: 'bold' }}>Drop Video File or Browse</div>
              <div style={{ color: '#666666', fontSize: '11px', marginTop: '4px' }}>MP4, MOV up to 100MB</div>
            </div>

            <button
              type="submit"
              style={{ backgroundColor: '#FFCE00', color: '#000000', border: 'none', padding: '12px', borderRadius: '6px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              🚀 SUBMIT TO REVIEW INBOX
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
