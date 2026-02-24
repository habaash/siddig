const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

// 🟢 تعريف نموذج الإشعار (Notice Schema)
const NoticeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    notic: { type: String, required: true },
    type: { type: String, required: true },
    cases: { type: Number, default: 1 }, // في كودك الأصلي `cases = 1`
    meater: { type: String }
});

const Notice = mongoose.model('Notice', NoticeSchema);

// 🟢 API لإضافة إشعار جديد
router.post('/addNotic', async (req, res) => {
    try {
        const { name, address, phone, notic, type, meater } = req.body;

        if (!name || !address || !phone || !notic || !type) {
            return res.status(400).json({ error: "جميع الحقول مطلوبة" });
        }

        const newNotice = new Notice({ name, address, phone, notic, type, cases: 1, meater });
        await newNotice.save();

        res.status(201).json({ status: true, message: "تمت إضافة الإشعار بنجاح", notice: newNotice });
    } catch (error) {
        res.status(500).json({ status: false, error: "حدث خطأ أثناء إضافة الإشعار" });
    }
});

module.exports = router;
