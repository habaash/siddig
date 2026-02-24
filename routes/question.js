const express = require("express");
const Question = require("../models/questions");
const router = express.Router();
// Add Question
router.post("/", async (req, res) => {
  try {
    const newQuestion = new Question(req.body);
    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Question
router.get("/", async (req, res) => {
  try {
    const question = await Question.find();
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
