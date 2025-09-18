// controllers/jobController.js
const jobModel = require("../models/JobModel")

// CREATE a new job
exports.createJob = async (req, res) => {
  try {
    const job = new jobModel(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ all jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await jobModel.find().populate("postedBy", "profile.profileImage name");
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ a single job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await jobModel.findById(req.params.id).populate("postedBy", "profile.profileImage name");
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE a job by ID
exports.updateJob = async (req, res) => {
  try {
    const job = await jobModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE a job by ID
exports.deleteJob = async (req, res) => {
  try {
    const job = await jobModel.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
