const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  videoUrl: { type: String, required: true },
  thumbnail: { type: String },
  category: { type: String, enum: ['Fat Loss', 'Muscle Gain', 'Yoga', 'HIIT', 'Strength'] },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  duration: { type: String },
  isPremium: { type: Boolean, default: true },
  trainerName: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Video', VideoSchema);
