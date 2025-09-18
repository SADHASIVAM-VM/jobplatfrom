
// Don't use this....

// const mongoose = require("mongoose");

// const applicationSchema = new mongoose.Schema(
//   {
//     job: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Job",
//       required: true,
//     },
//     candidate: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     creator: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User", // The job poster (e.g., MrBeast)
//       required: true,
//     },
//     status: {
//       type: String,
//       enum: ["applied", "reviewed", "interview", "hired", "rejected"],
//       default: "applied",
//     },
//     appliedAt: {
//       type: Date,
//       default: Date.now,
//     },
//     updatedAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { timestamps: true } // auto-manages createdAt, updatedAt
// );
// const AppliedModel = mongoose.model("Applied", applicationSchema);

// module.exports = AppliedModel;
