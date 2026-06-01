 const path = require("path");

const {
  extractTextFromPDF,
} = require("../services/resumeParser");

const {
  calculateScore,
} = require("../services/scoringService");

const {
  getJD,
} = require("../config/store");

const parseResume = async (req, res) => {
  try {
    const file = req.files[0];

    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      file.filename
    );

    const resumeText =
      await extractTextFromPDF(filePath);

    const jd = getJD();

    const result = calculateScore(
      resumeText,
      jd
    );

    res.status(200).json({
      success: true,
      candidate: file.originalname,
      score: result.score,
      matchedSkills:
        result.matchedSkills,
      missingSkills:
        result.missingSkills,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  parseResume,
};