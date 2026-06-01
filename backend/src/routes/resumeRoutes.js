 const express = require("express");
const upload = require("../middleware/uploadMiddleware");

const {
  parseResume,
} = require("../controllers/resumeController");

const router = express.Router();

router.post(
  "/upload",
  upload.array("resumes", 10),
  parseResume
);

module.exports = router;