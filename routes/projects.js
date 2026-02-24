const express = require("express");
const Project = require("../models/Project");
const router = express.Router();
// Add Project
router.post("/", async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Project
router.get("/", async (req, res) => {
  try {
    const project = await Project.find().populate("employee");
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
