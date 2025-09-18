const express = require('express');
const jobRouter = express.Router();
const jobController = require('../controllers/JobController');

jobRouter.post('/', jobController.createJob);
jobRouter.get('/', jobController.getJobs);
jobRouter.get('/:id', jobController.getJobById);
jobRouter.put('/:id', jobController.updateJob);
jobRouter.delete('/:id', jobController.deleteJob);

module.exports = jobRouter;
