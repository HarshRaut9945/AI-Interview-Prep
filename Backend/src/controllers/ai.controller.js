const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")

async function createInterviewReport(req, res) {
    const { resume, selfDescription, jobDescription } = req.body

    if (!resume || !selfDescription || !jobDescription) {
        return res.status(400).json({
            message: "resume, selfDescription, and jobDescription are required"
        })
    }

    try {
        const report = await generateInterviewReport({ resume, selfDescription, jobDescription })
        return res.status(200).json({ report })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Failed to generate interview report",
            error: error.message
        })
    }
}

async function createResumePdf(req, res) {
    const { resume, selfDescription, jobDescription } = req.body

    if (!resume || !selfDescription || !jobDescription) {
        return res.status(400).json({
            message: "resume, selfDescription, and jobDescription are required"
        })
    }

    try {
        const pdfBuffer = await generateResumePdf({ resume, selfDescription, jobDescription })

        res.setHeader("Content-Type", "application/pdf")
        res.setHeader("Content-Disposition", "attachment; filename=resume.pdf")
        return res.send(pdfBuffer)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Failed to generate resume PDF",
            error: error.message
        })
    }
}

module.exports = {
    createInterviewReport,
    createResumePdf
}
