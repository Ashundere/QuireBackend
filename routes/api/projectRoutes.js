const express = require('express');
const router = express.Router();
const Project = require('../../models/Project');
const { authMiddleware: auth } = require('../../utils/auth')

// POST /api/projects: Create a new project
router.post('/projects', auth, async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    const newProject = new Project({
      title,
      description,
      dueDate,
      user: req.user.id // Taken from the auth middleware
    });
    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/projects: Get all projects owned by the logged-in user
router.get('/projects', auth, async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user.id });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/projects/:id: Get a single project (Ownership check)
router.get('/projects/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project || project.user.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }
    
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/projects/:id: Update a project (Ownership check)
router.put('/projects/:id', auth, async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project || project.user.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }

    project = await Project.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/projects/:id: Delete a project (Ownership check)
router.delete('/projects/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project || project.user.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }

    await project.deleteOne();
    res.json({ message: 'Project removed successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
