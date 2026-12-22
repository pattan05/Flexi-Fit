import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 1. Client Protocol & Macros State
  const [protocol, setProtocol] = useState({
    sessionTime: 'Today at 6:00 PM IST',
    assignedTrainer: 'Vikram Singh',
    trainerAvatar: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&q=80',
    exercises: [
      { id: 1, name: 'Barbell Back Squat', sets: '4 Sets x 8 Reps', targetWeight: '100 kg', completed: true },
      { id: 2, name: 'Romanian Deadlift', sets: '3 Sets x 10 Reps', targetWeight: '80 kg', completed: false },
      { id: 3, name: 'Bulgarian Split Squat', sets: '3 Sets x 12 Reps', targetWeight: '20 kg', completed: false }
    ],
    macros: {
      protein: { current: 140, target: 180, unit: 'g' },
      carbs: { current: 210, target: 250, unit: 'g' },
      fats: { current: 55, target: 65, unit: 'g' }
    }
  });

  // 2. Client Session Tokens & Bookings
  const [tokens, setTokens] = useState({ virtual: 5, inPerson: 3 });
  const [bookings, setBookings] = useState([
    { id: 1, date: '2026-10-05', time: '10:00 AM', type: 'Virtual Coaching', trainer: 'Vikram Singh', status: 'CONFIRMED' },
    { id: 2, date: '2026-10-08', time: '05:00 PM', type: 'In-Person Gym Assessment', trainer: 'Vikram Singh', status: 'CONFIRMED' }
  ]);

  // 3. Trainer Roster & Client Telemetry
  const [clientRoster, setClientRoster] = useState([
    { id: 1, name: 'Rahul Sharma', plan: 'Pro', compliance: 92, lastActive: '10 mins ago', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
    { id: 2, name: 'Priya Nair', plan: 'Elite', compliance: 88, lastActive: '2 hours ago', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80' },
    { id: 3, name: 'Amit Verma', plan: 'Basic', compliance: 64, lastActive: 'Yesterday', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' }
  ]);

  // 4. Form Review Inbox
  const [formReviews, setFormReviews] = useState([
    { id: 1, clientName: 'Rahul Sharma', exercise: 'Heavy Deadlift 140kg', submittedAt: '2 hours ago', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', status: 'PENDING', feedback: '' },
    { id: 2, clientName: 'Priya Nair', exercise: 'Overhead Press 45kg', submittedAt: '1 day ago', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', status: 'REVIEWED', feedback: 'Great elbow tuck on rep 3!' }
  ]);

  // 5. Admin KYC Pipeline
  const [kycQueue, setKycQueue] = useState([
    { id: 101, trainerName: 'Neha Sharma', certification: 'NSAM Certified Master Trainer', status: 'PENDING', submittedAt: '2026-10-02', docUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80' },
    { id: 102, trainerName: 'Arjun Das', certification: 'ACE Functional Fitness Specialist', status: 'PENDING', submittedAt: '2026-10-03', docUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80' }
  ]);

  // 6. Admin Subscription Tiers
  const [subscriptionTiers, setSubscriptionTiers] = useState([
    { id: 1, name: 'Basic', price: 1499, tokens: 4, features: ['1 Trainer Session/mo', 'Workout Tracker', 'Community Chat'] },
    { id: 2, name: 'Pro', price: 3999, tokens: 12, features: ['4 Trainer Sessions/mo', 'Custom Macro Protocol', 'Video Form Review'] },
    { id: 3, name: 'Elite', price: 8999, tokens: 28, features: ['Unlimited Form Reviews', 'Daily Live Coaching', '24/7 Priority Support'] }
  ]);

  // Action Helpers
  const toggleExerciseComplete = (exerciseId) => {
    setProtocol((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) =>
        ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
      )
    }));
  };

  const pushNewPrescription = (newExercises, newMacros) => {
    setProtocol((prev) => ({
      ...prev,
      exercises: newExercises,
      macros: newMacros
    }));
  };

  const bookSessionSlot = (bookingData) => {
    const isDoubleBooked = bookings.some(
      (b) => b.date === bookingData.date && b.time === bookingData.time
    );
    if (isDoubleBooked) {
      return { success: false, message: 'This slot is already booked! Please select another time.' };
    }
    const tokenType = bookingData.type.includes('Virtual') ? 'virtual' : 'inPerson';
    if (tokens[tokenType] <= 0) {
      return { success: false, message: `Insufficient ${tokenType} tokens remaining!` };
    }

    setTokens((prev) => ({ ...prev, [tokenType]: prev[tokenType] - 1 }));
    setBookings((prev) => [...prev, { ...bookingData, id: Date.now(), status: 'CONFIRMED' }]);
    return { success: true, message: 'Session booked successfully!' };
  };

  const addFormReviewSubmission = (submission) => {
    setFormReviews((prev) => [
      {
        id: Date.now(),
        clientName: submission.clientName || 'Rahul Sharma',
        exercise: submission.exercise,
        submittedAt: 'Just now',
        videoUrl: submission.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4',
        status: 'PENDING',
        feedback: ''
      },
      ...prev
    ]);
  };

  const submitFormReviewFeedback = (reviewId, feedbackText) => {
    setFormReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, status: 'REVIEWED', feedback: feedbackText } : r
      )
    );
  };

  const updateKycStatus = (id, newStatus) => {
    setKycQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const addSubscriptionTier = (tierData) => {
    setSubscriptionTiers((prev) => [...prev, { ...tierData, id: Date.now() }]);
  };

  return (
    <AppContext.Provider
      value={{
        protocol,
        toggleExerciseComplete,
        pushNewPrescription,
        tokens,
        bookings,
        bookSessionSlot,
        clientRoster,
        formReviews,
        addFormReviewSubmission,
        submitFormReviewFeedback,
        kycQueue,
        updateKycStatus,
        subscriptionTiers,
        addSubscriptionTier
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
