const express = require('express');
const router = express.Router();
const { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse } = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware');

// Requirement: Only authenticated users can manage/view courses.
// Applying the 'protect' middleware globally to all endpoints inside this file.
router.use(protect);

router.route('/')
    .post(createCourse)
    .get(getAllCourses);

router.route('/:id')
    .get(getCourseById)
    .put(updateCourse)
    .delete(deleteCourse);

module.exports = router;