const express = require("express");
const MostQ = require("../models/MostQ");
const router = express.Router();
// Add MostQ
router.post("/", async (req, res) => {
  try {
    const newMostQ = new MostQ(req.body);
    await newMostQ.save();
    res.status(201).json(newMostQ);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get MostQ
router.get("/", async (req, res) => {
  try {
    const mostQ = await MostQ.find()
    res.json(mostQ);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
