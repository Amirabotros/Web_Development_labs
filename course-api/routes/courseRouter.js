const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// CREATE a new course (POST /courses)
router.post('/', async (req, res) => {
  try {
    const newCourse = await Course.create(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create course', error: error.message });
  }
});

// READ all courses (GET /courses) — optional ?category=Web%20Development filter
router.get('/', async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const courses = await Course.find(filter);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch courses', error: error.message });
  }
});

// READ a single course by ID (GET /courses/:id)
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    res.status(400).json({ message: 'Invalid course ID', error: error.message });
  }
});

// UPDATE a course by ID (PUT /courses/:id)
router.put('/:id', async (req, res) => {
  try {
    const result = await Course.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json({ message: 'Course updated successfully', result });
  } catch (error) {
    res.status(400).json({ message: 'Failed to update course', error: error.message });
  }
});

// DELETE a course by ID (DELETE /courses/:id)
router.delete('/:id', async (req, res) => {
  try {
    const result = await Course.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json({ message: 'Course deleted successfully', result });
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete course', error: error.message });
  }
});

module.exports = router;