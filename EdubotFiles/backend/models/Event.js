const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  date: Date,
  time: String,
  capacity: Number,
  bookedSeats: { type: Number, default: 0 },
  category: { type: String, required: true }, // 🔹 NEW: Category added
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
