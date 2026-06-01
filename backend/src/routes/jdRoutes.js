const express = require("express");
const { submitJD } = require("../controllers/jdController");

const router = express.Router();

router.post("/submit", submitJD);

module.exports = router;