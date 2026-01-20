const Task = require('../models/Task');

// POST /api/projects/:id/tasks
exports.createTask = async (req, res) => {
  try {
    const { title } = req.body;
    const projectId = req.params.id;

    if (!title) return res.status(400).json({ error: 'Görev başlığı gereklidir' });

    const newTask = await Task.create({ title, projectId });
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: 'Görev bulunamadı' });
    res.status(200).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Görev bulunamadı' });
    res.status(200).json({ message: 'Görev silindi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};