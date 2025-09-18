const applicationModel = require("../models/Application")
const AppliedModel = require("../models/Applied")


exports.seprateApplications =async (req, res)=>{

try{
        const creatorApplicationList = applicationModel.find({creator:req.params.creator_id})
    .populate("candidate", "name email profile.skills profile.bio")
  .populate("job", "title location")
  if(!creatorApplicationList){return res.status(400).json({message: "noo.. current applicaitons"})}

//   all candidate appllied applications
res.status(200).json(creatorApplicationList)

}
catch(err){
    res.status(500).json({message: "Internal Error..."})}
}

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updatedApp = await applicationModel.findByIdAndUpdate(
      req.params.application_id,
      { status, updatedAt: Date.now() },
      { new: true }
    );
    res.json(updatedApp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.CandidateAppliedJobs =async (req, res) =>{ 
try{
        const CandidateAppliedJob = applicationModel.find({creator:req.params.candidate_id})
     .populate("job", "title location salary status")
  .populate("creator", "name profile.bio");

  if(!CandidateAppliedJob){return res.status(400).json({message: "noo.. current applicaitons"})}

//   all candidate appllied applications
res.status(200).json(CandidateAppliedJob)

}
catch(err){
    res.status(500).json({message: "Internal Error..."})}
}
