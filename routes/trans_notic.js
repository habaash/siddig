const express = require("express");
const Trans_notics = require("../models/trans_notics");
const router = express.Router();
// Add Trans_notics
router.post("/", async (req, res) => {
  try {
    const newTrans_notics = new Trans_notics(req.body);
    await newTrans_notics.save();
    res.status(201).json(newTrans_notics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Trans_notics
router.get("/", async (req, res) => {
  try {
    const data = await Trans_notics.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});module.exports = router;
