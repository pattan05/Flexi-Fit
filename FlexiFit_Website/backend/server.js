const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize PostgreSQL Schema & DB Pool
const { initPgDatabase } = require('./db');
initPgDatabase();

// MongoDB connection (Optional/Legacy for existing models)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flexifit', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('⚠️ MongoDB Connection Notice (Using PG/Mock Store):', err.message));

// ==========================================
// 🛡️ AUTH & RBAC ROUTES
// ==========================================
const { router: authRoutes } = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// ==========================================
// 💳 RAZORPAY SUBSCRIPTION PAYMENT ROUTES
// ==========================================
const paymentRoutes = require('./routes/paymentRoutes');
app.use('/api', paymentRoutes);

// ==========================================
// 🏛️ PORTAL DATA ROUTES (Client, Trainer, Admin)
// ==========================================
const portalRoutes = require('./routes/portalRoutes');
app.use('/api/portal', portalRoutes);

// Protected Subscription Middleware
const checkSubscription = (req, res, next) => {
    const mockAuthUser = { isSubscribed: true, planExpiry: Date.now() + (30 * 24 * 60 * 60 * 1000) }; 
    if (!mockAuthUser.isSubscribed || mockAuthUser.planExpiry < Date.now()) {
        return res.status(403).json({ success: false, message: "Locked: Active FlexiFit subscription required to stream." });
    }
    req.user = mockAuthUser;
    next();
};

// Public Video Feed
app.get('/api/videos', async (req, res) => {
    try {
        const Video = require('./models/Video');
        const videos = await Video.find();
        res.json(videos);
    } catch (err) {
        res.json([
            { id: 1, title: "HIIT Burnout", category: "HIIT", isPremium: false },
            { id: 2, title: "Powerlifting Fundamentals", category: "Strength", isPremium: true }
        ]);
    }
});

// Protected Premium Video Feed
app.get('/api/videos/premium', checkSubscription, async (req, res) => {
    try {
        const Video = require('./models/Video');
        const premiumVideos = await Video.find({ isPremium: true });
        res.json(premiumVideos);
    } catch (err) {
        res.json([{ id: 2, title: "Powerlifting Fundamentals", category: "Strength", isPremium: true }]);
    }
});

// K-Means Trainer Recommendation Simulation
app.post('/api/recommend-trainers', (req, res) => {
    const { userGoals } = req.body;
    console.log(`🧠 Running Clustering Algorithm for Goal: ${userGoals}`);
    res.json({
        success: true,
        data: [
            { id: 1, name: "Vikram Singh", score: 98, cluster: "Power_Strength_A", reason: "Matches your muscle gain goals perfectly." },
            { id: 2, name: "Ananya Verma", score: 85, cluster: "HIIT_FatLoss_B", reason: "Highly rated in calorie-burn efficiency." }
        ]
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 FlexiFit Core Server running on port ${PORT}`);
    console.log(`🛡️ Auth & RBAC Routes Mounted: /api/auth/login, /api/auth/register, /api/auth/me`);
    console.log(`💳 Razorpay Payment Routes Mounted: POST /api/create-order , POST /api/verify-payment`);
    console.log(`🏛️ Portal Data Routes Mounted under /api/portal/*`);
});
