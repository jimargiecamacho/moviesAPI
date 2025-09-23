//[Section] Activity
const mongoose = require('mongoose');

// ✅ Comment Subdocument Schema
const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Comment text is required'],
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// ✅ Movie Schema
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Movie Title is Required'],
    trim: true
  },
  director: {
    type: String,
    required: [true, 'Movie Director is Required'],
    trim: true
  },
  year: {
    type: Number, // 👈 switched from String → Number
    required: [true, 'Movie Year is Required'],
    min: [1888, 'Year must be later than 1888'] // first known movie year
  },
  description: {
    type: String,
    required: [true, 'Movie Description is Required'],
    trim: true
  },
  genre: {
    type: String,
    required: [true, 'Movie Genre is Required'],
    trim: true
  },
  image: {
    type: String,
    default: "default.png" // fallback if no image is provided
  },
  
  comments: [commentSchema], // ✅ embedded subdocs
  dateAdded: {
    type: Date,
    default: Date.now
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

module.exports = mongoose.model('Movie', movieSchema);
