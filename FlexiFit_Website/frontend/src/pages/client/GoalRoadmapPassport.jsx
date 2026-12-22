import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { useAuth } from '../../context/AuthContext';

export default function GoalRoadmapPassport() {
  const { user } = useAuth();

  const strengthData = [
    { month: 'May', squat: 80, deadlift: 100, bench: 60 },
    { month: 'Jun', squat: 90, deadlift: 115, bench: 65 },
    { month: 'Jul', squat: 95, deadlift: 125, bench: 70 },
    { month: 'Aug', squat: 105, deadlift: 135, bench: 75 },
    { month: 'Sep', squat: 110, deadlift: 145, bench: 80 },
    { month: 'Oct', squat: 120, deadlift: 155, bench: 85 }
  ];

  const consistencyData = [
    { week: 'Wk 1', workoutsCompleted: 5 },
    { week: 'Wk 2', workoutsCompleted: 4 },
    { week: 'Wk 3', workoutsCompleted: 6 },
    { week: 'Wk 4', workoutsCompleted: 5 },
    { week: 'Wk 5', workoutsCompleted: 6 },
    { week: 'Wk 6', workoutsCompleted: 5 }
  ];

  const handleExportPassport = () => {
    const passportData = {
      athlete: user?.name || 'Rahul Sharma',
      email: user?.email,
      exportDate: new Date().toISOString(),
      currentPlan: user?.plan || 'Pro',
      stats: {
        benchPress1RM: '85 kg',
        squat1RM: '120 kg',
        deadlift1RM: '155 kg',
        workoutCompliance: '92%'
      },
      history: strengthData
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(passportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `FlexiFit_Passport_${user?.name.replace(/\s+/g, '_') || 'Client'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Outfit', sans-serif" }}>
      {/* Header & Passport Export Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '36px', color: '#FFFFFF', margin: 0, letterSpacing: '1px' }}>
            GOAL ROADMAP & PORTABILITY PASSPORT
          </h1>
          <p style={{ color: '#888888', margin: '5px 0 0 0', fontSize: '14px' }}>
            Predictive progress tracking & transferable fitness data across trainers
          </p>
        </div>

        <button
          onClick={handleExportPassport}
          style={{
            backgroundColor: '#FFCE00',
            color: '#000000',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          📥 EXPORT PORTABILITY PASSPORT
        </button>
      </div>

      {/* Predictive Target Banner */}
      <div style={{
        backgroundColor: '#111111',
        border: '1px solid #333333',
        borderRadius: '12px',
        padding: '20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Squat 1RM Goal</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '32px', color: '#FFCE00' }}>120 KG</div>
          <div style={{ color: '#00FF66', fontSize: '12px' }}>ETA: 3 Weeks</div>
        </div>
        <div>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Deadlift 1RM Goal</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '32px', color: '#FFCE00' }}>155 KG</div>
          <div style={{ color: '#00FF66', fontSize: '12px' }}>Achieved! 🎉</div>
        </div>
        <div>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Consistency Rate</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '32px', color: '#FFCE00' }}>92%</div>
          <div style={{ color: '#00FF66', fontSize: '12px' }}>Top 5% Athletes</div>
        </div>
        <div>
          <div style={{ color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>Passport Status</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '32px', color: '#00FF66' }}>TRANSFERABLE</div>
          <div style={{ color: '#888888', fontSize: '12px' }}>Fully Verified</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* 1RM Strength Progression Chart */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            📈 1RM STRENGTH PROGRESSION (KG)
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={strengthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222222" />
                <XAxis dataKey="month" stroke="#888888" />
                <YAxis stroke="#888888" />
                <Tooltip contentStyle={{ backgroundColor: '#000000', border: '1px solid #FFCE00', color: '#FFFFFF' }} />
                <Area type="monotone" dataKey="deadlift" stroke="#FFCE00" fill="#FFCE00" fillOpacity={0.2} name="Deadlift" />
                <Area type="monotone" dataKey="squat" stroke="#00CCFF" fill="#00CCFF" fillOpacity={0.2} name="Squat" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workout Consistency Heatmap / Chart */}
        <div style={{ backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '12px', padding: '25px' }}>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', color: '#FFFFFF', margin: '0 0 20px 0' }}>
            🔥 WORKOUT CONSISTENCY HEATMAP
          </h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={consistencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222222" />
                <XAxis dataKey="week" stroke="#888888" />
                <YAxis stroke="#888888" />
                <Tooltip contentStyle={{ backgroundColor: '#000000', border: '1px solid #FFCE00', color: '#FFFFFF' }} />
                <Bar dataKey="workoutsCompleted" fill="#FFCE00" radius={[4, 4, 0, 0]} name="Sessions Completed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
