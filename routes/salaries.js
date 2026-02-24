const express = require("express");
const Salary = require("../models/MostQ");
const router = express.Router();
// Add Salary
router.post("/", async (req, res) => {
  try {
    const newSalary = new Salary(req.body);
    await newSalary.save();
    res.status(201).json(newSalary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Salary
router.get("/", async (req, res) => {
  try {
    const salary = await Salary.find().populate("employee");
    res.json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
