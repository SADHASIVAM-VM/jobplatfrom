const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: String,
  platform: String,
  about_role: String,
  qualifications: [String],
  responsibilities: [String],
  category: String,
  postedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',  
    required: true 
  },
  location: String,
  JobType: [String],
  salary: String,
  status: String, // "open" | "closed"
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date,
});

const jobModel = mongoose.model("Jobs", jobSchema);

module.exports = jobModel;
