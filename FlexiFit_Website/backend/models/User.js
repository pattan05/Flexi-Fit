const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
  // Custom Subscription Payload
  isSubscribed: { type: Boolean, default: false },
  planExpiry: { type: Date, default: null },
  
  // Metric Profiling
  weight: Number,
  age: Number,
  goals: [String]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
