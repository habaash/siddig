const express = require("express");
const MyPost = require("../models/MyPost");
const router = express.Router();
// Add MyPost
router.post("/", async (req, res) => {
  try {
    const newMyPost = new MyPost(req.body);
    await newMyPost.save();
    res.status(201).json(newMyPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get MyPost
router.get("/", async (req, res) => {
  try {
    const myPost = await MyPost.find()
    res.json(myPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
