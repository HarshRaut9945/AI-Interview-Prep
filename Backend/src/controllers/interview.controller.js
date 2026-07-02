const pdfParse = require("pdf-parse")
const interviewReportModel = require("../models/interview.model")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")

function normalizeInterviewReport(doc) {
    const plain = doc.toObject ? doc.toObject() : doc

    return {
        ...plain,
        ...(plain.report || {})
    }
}

async function generateInterViewReportController(req, res) {
    const { selfDescription, jobDescription } = req.body
    let resumeText = ""

    if (req.file) {
        const resumeContent = await pdfParse(req.file.buffer)
        resumeText = resumeContent.text
    }

    if (!selfDescription || !jobDescription) {
        return res.status(400).json({
            message: "selfDescription and jobDescription are required"
        })
    }

    try {
        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            report: interViewReportByAi,
            ...interViewReportByAi
        })

        return res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport: normalizeInterviewReport(interviewReport)
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Failed to generate interview report",
            error: error.message
        })
    }
}

async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params

    try {
        const interviewReport = await interviewReportModel.findOne({
            _id: interviewId,
            user: req.user.id
        })

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            })
        }

        return res.status(200).json({
            message: "Interview report fetched successfully.",
            interviewReport: normalizeInterviewReport(interviewReport)
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Failed to fetch interview report",
            error: error.message
        })
    }
}

async function getAllInterviewReportsController(req, res) {
    try {
        const interviewReports = await interviewReportModel.find({
            user: req.user.id
        }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

        return res.status(200).json({
            message: "Interview reports fetched successfully.",
            interviewReports: interviewReports.map(normalizeInterviewReport)
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Failed to fetch interview reports",
            error: error.message
        })
    }
}

async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    try {
        const interviewReport = await interviewReportModel.findOne({
            _id: interviewReportId,
            user: req.user.id
        })

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            })
        }

        const { resume, jobDescription, selfDescription } = interviewReport

        const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
        })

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
    generateInterViewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}
