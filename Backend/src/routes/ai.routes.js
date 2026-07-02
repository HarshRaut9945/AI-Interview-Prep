const { Router } = require("express")
const aiController = require("../controllers/ai.controller")

const aiRouter = Router()

aiRouter.post("/interview-report", aiController.createInterviewReport)
aiRouter.post("/resume-pdf", aiController.createResumePdf)

module.exports = aiRouter
