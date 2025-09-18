const express = require('express');
const ApplicationRouter = express.Router();
const ApplicationController = require('../controllers/Applications');

ApplicationRouter.get("r/:creator_id", ApplicationController.seprateApplications)
ApplicationRouter.put("r/num/:application_id", ApplicationController.updateApplicationStatus)
ApplicationRouter.get("c/:candidate_id", ApplicationController.CandidateAppliedJobs)

module.exports = ApplicationRouter;