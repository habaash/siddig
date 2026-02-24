const express = require("express");
const Users = require("../models/Users");
const router = express.Router();
// Add Users
router.post("/", async (req, res) => {
  try {
    const newUsers = new Users(req.body);
    await newUsers.save();
    res.status(201).json(newUsers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Users
router.get("/", async (req, res) => {
  try {
    const users = await Users.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
