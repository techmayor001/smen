const mongoose = require('mongoose');

const job_listSchema = new mongoose.Schema({
    job_title: {
        type: String,
        required: true
    },
    job_description: {
        type: String,
        required: true
    },
    job_responsibility: {
        type: [], 
        required: true
    },
    job_requirements: {
        type: [], 
        required: true
    },
    job_type: {
        type: String,
        required: true
    },
    job_industry: {
        type: String,
        required: true
    },
    job_salary: {
        type: String,
        required: true
    },
    job_qualification: {
        type: String,
        required: true
    },
    job_deadline: {
        type: Date,
        required: true
    },
    job_experience: {
        type: String,
        required: true
    },
    vacancies: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        required: true
    },
    gender_req: {
        type: String,
        required: true
    },
    job_lang: {
        type: String,
        required: true
    },
    job_country: {
        type: String,
        required: true
    },
    job_city: {
        type: String,
        required: true
    },
    jobcover:  String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const JobList = mongoose.model('JobList', job_listSchema);

module.exports = JobList;