const express = require("express");
const Answers = require("../models/Answers");
const router = express.Router();
// Add Answers
router.post("/", async (req, res) => {
  try {
    const newAnswers = new Answers(req.body);
    await newAnswers.save();
    res.status(201).json(newAnswers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Answers
router.get("/", async (req, res) => {
  try {
    const answers = await Answers.find()
    res.json(answers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
