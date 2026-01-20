const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Görev başlığı zorunludur'], // Validation
    trim: true
  },
  status: {
    type: String,
    enum: ['Beklemede', 'Devam Ediyor', 'Tamamlandı'], // Status yönetimi
    default: 'Beklemede'
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Task', TaskSchema);