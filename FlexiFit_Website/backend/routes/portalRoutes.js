const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('./authRoutes');

// Shared platform data store
let clientProtocol = {
  sessionTime: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
  assignedTrainer: 'Vikram Singh',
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
};

let kycQueue = [
  { id: 101, trainerName: 'Neha Sharma', status: 'PENDING', documentUrl: 'cert_neha_nsam.pdf', submittedAt: '2026-10-02' },
  { id: 102, trainerName: 'Arjun Das', status: 'PENDING', documentUrl: 'cert_arjun_ace.pdf', submittedAt: '2026-10-03' }
];

let subscriptionTiers = [
  { id: 1, name: 'Basic', price: 1499, tokens: 4, features: ['1 Trainer Session/mo', 'Workout Tracker', 'Community Chat'] },
  { id: 2, name: 'Pro', price: 3999, tokens: 12, features: ['4 Trainer Sessions/mo', 'Custom Macro Protocol', 'Video Form Review'] },
  { id: 3, name: 'Elite', price: 8999, tokens: 28, features: ['Unlimited Form Reviews', 'Daily Live Coaching', '24/7 Priority Support'] }
];

// CLIENT ENDPOINTS
router.get('/client/protocol', (req, res) => {
  res.json({ success: true, protocol: clientProtocol });
});

router.post('/client/protocol/complete-exercise', (req, res) => {
  const { exerciseId } = req.body;
  clientProtocol.exercises = clientProtocol.exercises.map((ex) =>
    ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
  );
  res.json({ success: true, exercises: clientProtocol.exercises });
});

// TRAINER PRESCRIPTION PUSH
router.post('/trainer/prescription', (req, res) => {
  const { exercises, macros } = req.body;
  if (exercises) clientProtocol.exercises = exercises;
  if (macros) clientProtocol.macros = macros;
  res.json({ success: true, message: 'Prescription pushed to client Today Protocol!', protocol: clientProtocol });
});

// ADMIN KYC PIPELINE
router.get('/admin/kyc-queue', (req, res) => {
  res.json({ success: true, kycQueue });
});

router.post('/admin/kyc-decision', (req, res) => {
  const { id, status } = req.body;
  kycQueue = kycQueue.map((item) => (item.id === id ? { ...item, status } : item));
  res.json({ success: true, message: `KYC status updated to ${status}`, kycQueue });
});

// ADMIN SUBSCRIPTION CONTROLLER
router.get('/admin/tiers', (req, res) => {
  res.json({ success: true, tiers: subscriptionTiers });
});

router.post('/admin/tiers', (req, res) => {
  const { name, price, tokens } = req.body;
  const newTier = { id: Date.now(), name, price: Number(price), tokens: Number(tokens), features: ['Custom Tier Plan'] };
  subscriptionTiers.push(newTier);
  res.json({ success: true, message: 'Tier created successfully', tiers: subscriptionTiers });
});

module.exports = router;
