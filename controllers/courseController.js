const Course = require('../models/Course');

// 5. Create Course
exports.createCourse = async (req, res) => {
    try {
        const { title, description, price, duration, category, instructorName, courseImage } = req.body;
        
        const course = await Course.create({
            title, description, price, duration, category, instructorName, courseImage,
            createdBy: req.user._id // Extracted from authMiddleware protect route
        });

        res.status(201).json({ success: true, data: course });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 6. Read All Courses
exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate('createdBy', 'name email');
        res.status(200).json({ success: true, count: courses.length, data: courses });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 7. Read Single Course by ID
exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate('createdBy', 'name email');
        if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
        
        res.status(200).json({ success: true, data: course });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 8. Update Course by ID
exports.updateCourse = async (req, res) => {
    try {
        let course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

        // Security check: Verify the user trying to update owns this course record
        if (course.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized to update this course' });
        }

        course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ success: true, data: course });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 9. Delete Course by ID
exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

        // Security check: Verify ownership before deletion
        if (course.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized to delete this course' });
        }

        await course.deleteOne();
        res.status(200).json({ success: true, message: 'Course removed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};