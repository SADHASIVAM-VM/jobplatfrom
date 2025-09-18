// Don't use this.....


// const AppliedModel = require("../models/Applied");

// exports.getAppliedJobs = async (req, res) => {
//   try {
//     // Candidate _id should come from authentication (JWT/session)
//     const candidateId = req.user._id;  // assuming req.user is set after auth middleware

//     const applications = await AppliedModel.find({ candidate: candidateId })
//       .populate("job", "title location salary status")    // Job details
//       .populate("creator", "name profile.bio")            // Creator details
//       .select("status appliedAt updatedAt");              // Show status + timestamps

//     if (!applications || applications.length === 0) {
//       return res.status(404).json({ message: "No applied jobs found" });
//     }

//     res.json(applications);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
