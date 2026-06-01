let jobDescription = "";

module.exports = {
  getJD: () => jobDescription,
  setJD: (jd) => {
    jobDescription = jd;
  },
};