import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function PrescriptionBuilder() {
  const { protocol, pushNewPrescription } = useApp();

  const [selectedClient, setSelectedClient] = useState('Rahul Sharma');
  const [exercises, setExercises] = useState(protocol.exercises);
  const [protein, setProtein] = useState(protocol.macros.protein.target);
  const [carbs, setCarbs] = useState(protocol.macros.carbs.target);
  const [fats, setFats] = useState(protocol.macros.fats.target);

  const [newExName, setNewExName] = useState('');
  const [newExSets, setNewExSets] = useState('');
  const [newExWeight, setNewExWeight] = useState('');

  const [notice, setNotice] = useState(null);

  const handleAddExercise = (e) => {
    e.preventDefault();
    if (!newExName || !newExSets) return;

    setExercises((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newExName,
        sets: newExSets,
        targetWeight: newExWeight || 'Bodyweight',
        completed: false
      }
    ]);

    setNewExName('');
    setNewExSets('');
    setNewExWeight('');
  };

  const handleRemoveExercise = (id) => {
    setExercises((prev) => prev.filter((ex) => ex.id !== id));
  };

  const handlePushToClient = () => {
    const updatedMacros = {
      protein: { current: protocol.macros.protein.current, target: Number(protein), unit: 'g' },
      carbs: { current: protocol.macros.carbs.current, target: Number(carbs), unit: 'g' },
      fats: { current: protocol.macros.fats.current, target: Number(fats), unit: 'g' }
    };

    pushNewPrescription(exercises, updatedMacros);
    setNotice(`🚀 Prescription successfully pushed to ${selectedClient}'s Today's Protocol deck!`);
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
          PROTOCOL PRESCRIPTION BUILDER
        </h1>
        <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
          Design workout programs & macro targets that synchronize live with client dashboards
        </p>
      </div>

      {notice && (
        <div style={{ backgroundColor: '#003311', border: '1px solid #00FF66', color: '#88FF88', padding: '14px', borderRadius: '8px', marginBottom: '25px', fontSize: '14px', fontWeight: 'bold' }}>
          {notice}
        </div>
      )}

      {/* Client Target Selection Bar */}
      <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '20px', marginBottom: '25px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <label style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: '15px' }}>Select Target Athlete:</label>
          <select
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            style={{ backgroundColor: '#000000', border: '1px solid #FFCE00', color: '#FFCE00', padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold' }}
          >
            <option value="Rahul Sharma">Rahul Sharma (Pro Plan)</option>
            <option value="Priya Nair">Priya Nair (Elite Plan)</option>
            <option value="Amit Verma">Amit Verma (Basic Plan)</option>
          </select>
        </div>

        <button
          onClick={handlePushToClient}
          style={{
            backgroundColor: '#FFCE00',
            color: '#000000',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          ⚡ PUSH PRESCRIPTION TO ATHLETE PROTOCOL
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Workout Routine Construction */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            🏋️ ASSIGNED EXERCISES ROUTINE
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px' }}>
            {exercises.map((ex, index) => (
              <div
                key={ex.id}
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
                  <span style={{ color: '#FFCE00', fontWeight: 'bold', marginRight: '10px' }}>#{index + 1}</span>
                  <strong style={{ color: '#FFFFFF', fontSize: '16px' }}>{ex.name}</strong>
                  <span style={{ color: '#888888', marginLeft: '12px', fontSize: '13px' }}>{ex.sets}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ color: '#00CCFF', fontWeight: 'bold', fontSize: '13px' }}>🎯 {ex.targetWeight}</span>
                  <button
                    onClick={() => handleRemoveExercise(ex.id)}
                    style={{ backgroundColor: 'transparent', border: 'none', color: '#FF4444', fontSize: '18px', cursor: 'pointer' }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Exercise Form */}
          <form onSubmit={handleAddExercise} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '10px', backgroundColor: '#000000', padding: '15px', borderRadius: '8px', border: '1px solid #333333' }}>
            <input
              type="text"
              placeholder="Exercise Name (e.g. Incline Bench)"
              value={newExName}
              onChange={(e) => setNewExName(e.target.value)}
              style={{ backgroundColor: '#111111', border: '1px solid #333333', color: '#FFFFFF', padding: '10px', borderRadius: '4px' }}
            />
            <input
              type="text"
              placeholder="Sets x Reps"
              value={newExSets}
              onChange={(e) => setNewExSets(e.target.value)}
              style={{ backgroundColor: '#111111', border: '1px solid #333333', color: '#FFFFFF', padding: '10px', borderRadius: '4px' }}
            />
            <input
              type="text"
              placeholder="Target Weight"
              value={newExWeight}
              onChange={(e) => setNewExWeight(e.target.value)}
              style={{ backgroundColor: '#111111', border: '1px solid #333333', color: '#FFFFFF', padding: '10px', borderRadius: '4px' }}
            />
            <button
              type="submit"
              style={{ backgroundColor: '#FFCE00', color: '#000000', border: 'none', padding: '0 16px', borderRadius: '4px', fontFamily: "'Bebas Neue', sans-serif", fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              + ADD
            </button>
          </form>
        </div>

        {/* Macro Target Prescriber */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '24px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            🥗 DAILY TARGET MACROS
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Target Protein (g)</label>
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #FFCE00', color: '#FFCE00', padding: '12px', borderRadius: '6px', fontWeight: 'bold', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Target Carbohydrates (g)</label>
              <input
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #00CCFF', color: '#00CCFF', padding: '12px', borderRadius: '6px', fontWeight: 'bold', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Target Fats (g)</label>
              <input
                type="number"
                value={fats}
                onChange={(e) => setFats(e.target.value)}
                style={{ width: '100%', backgroundColor: '#000000', border: '1px solid #FF6600', color: '#FF6600', padding: '12px', borderRadius: '6px', fontWeight: 'bold', boxSizing: 'border-box' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
