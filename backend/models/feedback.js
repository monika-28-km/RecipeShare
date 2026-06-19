// backend/models/feedback.js

import mongoose from 'mongoose';

const FeedbackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  rating: {
    type: Number,
    required: true
  },
  tags: [String],
  comment: String,
  photoUrl: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
});

export default mongoose.model('Feedback', FeedbackSchema);