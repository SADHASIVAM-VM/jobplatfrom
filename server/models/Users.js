const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  user_id: String,
  name: String,
  email: String,
  passwordHash: String,
  role: String,
  profile: {
    bio: String,
    skills: [String], // for candidates
    portfolioLinks: [String],
    profileImage: String,
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
});

const userModel = mongoose.model('User', userSchema)

module.exports = userModel;