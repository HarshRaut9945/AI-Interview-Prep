const mongoose = require("mongoose")

const interviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    selfDescription: {
        type: String,
        required: true
    },
    jobDescription: {
        type: String,
        required: true
    },
    resume: {
        type: String,
        default: ""
    },
    report: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    matchScore: {
        type: Number,
        default: 0
    },
    technicalQuestions: {
        type: [ mongoose.Schema.Types.Mixed ],
        default: []
    },
    behavioralQuestions: {
        type: [ mongoose.Schema.Types.Mixed ],
        default: []
    },
    skillGaps: {
        type: [ mongoose.Schema.Types.Mixed ],
        default: []
    },
    preparationPlan: {
        type: [ mongoose.Schema.Types.Mixed ],
        default: []
    },
    title: {
        type: String,
        default: ""
    },
    resumePath: {
        type: String
    }
}, {
    timestamps: true
})

const interviewModel = mongoose.model("interviews", interviewSchema)

module.exports = interviewModel
