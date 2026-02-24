const express = require("express");
const Department = require("../models/MyPost");
const router = express.Router();
// Add Department
router.post("/", async (req, res) => {
  try {
    const newDepartment = new Department(req.body);
    await newDepartment.save();
    res.status(201).json(newDepartment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Department
router.get("/", async (req, res) => {
  try {
    const department = await Department.find()
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
