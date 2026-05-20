const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: String, required: true }, // e.g., "8 weeks" or "40 hours"
    category: { type: String, required: true },
    instructorName: { type: String, required: true },
    courseImage: { type: String, required: true }, // URL path to image
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);