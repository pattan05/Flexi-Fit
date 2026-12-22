import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export default function TodaysProtocol() {
  const { protocol, toggleExerciseComplete } = useApp();
  const [timeLeft, setTimeLeft] = useState(2700); // 45 minutes countdown in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleLaunchSession = () => {
    alert(`🚀 Launching Live Coaching Call with ${protocol.assignedTrainer} in FlexiFit WebRTC Terminal...`);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      {/* Session Hero Banner with Countdown Timer */}
      <div style={{
        backgroundColor: '#111111',
        border: '1px solid #FFCE00',
        borderRadius: '12px',
        padding: '25px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '30px',
        boxShadow: '0 4px 20px rgba(255, 206, 0, 0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <img
            src={protocol.trainerAvatar}
            alt={protocol.assignedTrainer}
            style={{ width: '70px', height: '70px', borderRadius: '50%', border: '2px solid #FFCE00', objectFit: 'cover' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ backgroundColor: '#FFCE00', color: '#000000', fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                UPCOMING LIVE SESSION
              </span>
              <span style={{ color: '#888888', fontSize: '13px' }}>{protocol.sessionTime}</span>
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '28px', color: '#FFFFFF', margin: '6px 0 0 0' }}>
              1-on-1 Hypertrophy Check with {protocol.assignedTrainer}
            </h2>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Starts In
          </div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '42px', color: '#FFCE00', lineHeight: 1 }}>
            {formatTime(timeLeft)}
          </div>
          <button
            onClick={handleLaunchSession}
            style={{
              backgroundColor: '#FFCE00',
              color: '#000000',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            📹 LAUNCH LIVE SESSION
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Workout Routine Checklist */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: 0 }}>
              🏋️ TODAY'S WORKOUT ROUTINE
            </h3>
            <span style={{ color: '#FFCE00', fontSize: '13px', fontWeight: 'bold' }}>
              Prescribed by {protocol.assignedTrainer}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {protocol.exercises.map((ex) => (
              <div
                key={ex.id}
                onClick={() => toggleExerciseComplete(ex.id)}
                style={{
                  backgroundColor: ex.completed ? '#182418' : '#1a1a1a',
                  border: `1px solid ${ex.completed ? '#00FF66' : '#333333'}`,
                  borderRadius: '8px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: `2px solid ${ex.completed ? '#00FF66' : '#666666'}`,
                    backgroundColor: ex.completed ? '#00FF66' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#000000',
                    fontWeight: 'bold',
                    fontSize: '14px'
                  }}>
                    {ex.completed ? '✓' : ''}
                  </div>
                  <div>
                    <div style={{
                      color: ex.completed ? '#88FF88' : '#FFFFFF',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      textDecoration: ex.completed ? 'line-through' : 'none'
                    }}>
                      {ex.name}
                    </div>
                    <div style={{ color: '#888888', fontSize: '13px', marginTop: '2px' }}>
                      {ex.sets}
                    </div>
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#000000',
                  border: '1px solid #333333',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  color: '#FFCE00',
                  fontWeight: 'bold',
                  fontSize: '13px'
                }}>
                  🎯 {ex.targetWeight}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Macro Target Telemetry */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            🥗 TARGET NUTRITION MACROS
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Protein */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
                <span style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Protein</span>
                <span style={{ color: '#FFCE00' }}>{protocol.macros.protein.current} / {protocol.macros.protein.target} g</span>
              </div>
              <div style={{ height: '10px', backgroundColor: '#222222', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(protocol.macros.protein.current / protocol.macros.protein.target) * 100}%`,
                  height: '100%',
                  backgroundColor: '#FFCE00'
                }} />
              </div>
            </div>

            {/* Carbs */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
                <span style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Carbohydrates</span>
                <span style={{ color: '#00CCFF' }}>{protocol.macros.carbs.current} / {protocol.macros.carbs.target} g</span>
              </div>
              <div style={{ height: '10px', backgroundColor: '#222222', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(protocol.macros.carbs.current / protocol.macros.carbs.target) * 100}%`,
                  height: '100%',
                  backgroundColor: '#00CCFF'
                }} />
              </div>
            </div>

            {/* Fats */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px' }}>
                <span style={{ color: '#FFFFFF', fontWeight: 'bold' }}>Healthy Fats</span>
                <span style={{ color: '#FF6600' }}>{protocol.macros.fats.current} / {protocol.macros.fats.target} g</span>
              </div>
              <div style={{ height: '10px', backgroundColor: '#222222', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(protocol.macros.fats.current / protocol.macros.fats.target) * 100}%`,
                  height: '100%',
                  backgroundColor: '#FF6600'
                }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
