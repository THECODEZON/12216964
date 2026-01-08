const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  content: { type: String, default: '' },
  language: { type: String, default: 'plaintext' },
  path: { type: String, required: true },
  type: { type: String, enum: ['file', 'folder'], default: 'file' },
  children: [{ type: mongoose.Schema.Types.ObjectId, ref: 'File' }] // For folders
}, { timestamps: true });

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rootFolder: { type: mongoose.Schema.Types.ObjectId, ref: 'File' }, // The root directory of the project
  lastOpened: { type: Date, default: Date.now }
}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);
const File = mongoose.model('File', fileSchema);

module.exports = { Project, File };
