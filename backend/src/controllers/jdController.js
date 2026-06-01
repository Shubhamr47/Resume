 const { setJD } = require("../config/store");

const submitJD = (req, res) => {
  const { jobDescription } = req.body;

  console.log("JD SAVED:");
  console.log(jobDescription);

  setJD(jobDescription);

  res.status(200).json({
    success: true,
    message: "Job Description Saved",
  });
};

module.exports = {
  submitJD,
};