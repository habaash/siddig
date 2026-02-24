const express = require("express");
const Notic_done = require("../models/notic_done");
const router = express.Router();

// Get DoneNotic
router.get("/", async (req, res) => {
  try {
    const data = await Notic_done.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const newNotic_done = new Notic_done(req.body);
    await newNotic_done.save();
    res.status(201).json(newNotic_done);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
