const express = require("express");
const Notics = require("../models/Notics");
const router = express.Router();
// Add Notics
router.post("/", async (req, res) => {
  try {
    const newNotics = new Notics(req.body);
    await newNotics.save({timestamps:{createdAt:true}});
    console.log(newNotics.createdAt)
    res.status(201).json(newNotics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Get Notics
router.get("/", async (req, res) => {
  try {
    const notics = await Notics.find();
    res.json(notics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Update DoneNotic
router.patch("/", async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await Notics.findOneAndUpdate(
      { id: id },
      { cases: 0},
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).send("⚠️ السجل غير موجود");

    res.json({ message: "✅ تم التحديث بنجاح", updated });
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ حدث خطأ أثناء التحديث");
  }
});
module.exports = router;
