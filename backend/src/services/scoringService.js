const skills = [
  "html",
  "css",
  "javascript",
  "react",
  "node",
  "express",
  "mongodb",
  "mysql",
  "python",
  "java",
  "redux",
  "tailwind",
  "bootstrap",
  "docker",
  "aws",
  "firebase",
  "socket",
  "typescript",
  "next",
];

const calculateScore = (
  resumeText,
  jobDescription
) => {
  const resume = resumeText.toLowerCase();
  const jd = jobDescription.toLowerCase();

  let total = 0;
  let matched = 0;

  const matchedSkills = [];
  const missingSkills = [];

  skills.forEach((skill) => {
    if (jd.includes(skill)) {
      total++;

      if (resume.includes(skill)) {
        matched++;
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    }
  });

  const score =
    total === 0
      ? 0
      : Math.round((matched / total) * 100);

  return {
    score,
    matchedSkills,
    missingSkills,
  };
};

module.exports = {
  calculateScore,
};