const Project = require('../models/Project');
const Task = require('../models/Task');

// GET /api/projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects); // HTTP Status
  } catch (err) {
    res.status(500).json({ error: 'Sunucu hatası' });
  }
};

// POST /api/projects
exports.createProject = async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ error: 'Proje adı gereklidir' }); // Validation
    }
    const newProject = await Project.create(req.body);
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /api/projects/:id (Proje ve görevlerini getirir)
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Proje bulunamadı' });

    const tasks = await Task.find({ projectId: req.params.id }).sort({ createdAt: -1 });
    res.status(200).json({ ...project._doc, tasks });
  } catch (err) {
    res.status(400).json({ error: 'Geçersiz ID' });
  }
};