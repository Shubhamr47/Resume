const express = require("express");
const cors = require("cors");

const resumeRoutes = require("./routes/resumeRoutes");
const jdRoutes = require("./routes/jdRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resumes", resumeRoutes);
app.use("/api/jd", jdRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});