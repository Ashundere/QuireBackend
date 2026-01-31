const express = require('express');
const router = express.Router({ mergeParams: true }); // Important for nested project IDs
const Task = require('../../models/Task');
const Project = require('../../models/Project');
const { authMiddleware: auth } = require('../../utils/auth')

// POST /api/projects/:projectId/tasks: Create a task
router.post('/projects/:projectId/tasks', auth, async (req, res) => {
  try {

    const project = await Project.findById(req.params.projectId);
    const { title, description, dueDate, priority, status } = req.body;
    // Verify parent project exists and user owns it
    if (!project || project.user.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }

    const newTask = new Task({
      title,
      description,
      dueDate,
      priority,
      status,
      user: req.user.id, // Taken from the auth middleware
      project: req.params.projectId
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/projects/:projectId/tasks: Get all tasks for a project
router.get('/projects/:projectId/tasks', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project || project.user.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Project not found or unauthorized' });
    }

    const tasks = await Task.find({ project: req.params.projectId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});
// GET /api/tasks: Get all tasks owned by the logged-in user
router.get('/tasks', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });

    // Handle case where no tasks exist for this user
    if (!tasks || tasks.length === 0) {
      // Use 200 with an empty array so your frontend .map() doesn't crash
      return res.status(200).json([]); 
    }

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/tasks/:taskId: Update a task (Complex Auth)
router.put('/tasks/:taskId', auth, async (req, res) => {
  try {
    // 1. Find the task and populate its parent project
    const task = await Task.findById(req.params.taskId).populate('project');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 2. Verify that the logged-in user owns the parent project
    if (task.project.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.taskId,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/tasks/:taskId: View a task (Complex Auth)
router.get('/tasks/:taskId', auth, async (req, res) => {
  try {
    // 1. Find the task and populate its parent project
    const task = await Task.findById(req.params.taskId).populate('project');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 2. Verify that the logged-in user owns the parent project
    if (task.project.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// DELETE /api/tasks/:taskId: Delete a task (Complex Auth)
router.delete('/tasks/:taskId', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId).populate('project');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.project.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }

    await task.deleteOne();
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
