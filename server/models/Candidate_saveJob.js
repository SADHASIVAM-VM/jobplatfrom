const mongoose = require("mongoose");
const saveSchema = new mongoose.Schema({
    save_job_id:{
        type: mongoose.Schema.Types.ObjectId, 
            ref: 'Jobs',  
            required: true 
    },
    Save_user_id:{
        type: mongoose.Schema.Types.ObjectId, 
            ref: 'User',  
            required: true 
    },
  createdAt: { type: Date, default: Date.now },
})

const saveJobModel = mongoose.model('saveJobs', saveSchema);
module.exports =saveJobModel;