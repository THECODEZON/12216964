const { Project, File } = require('../models/Project');

// Create a new project
exports.createProject = async (req, res) => {
  try {
    const { name } = req.body;

    // Create root folder for the project
    const rootFolder = new File({
      name: name,
      path: '/',
      type: 'folder'
    });
    await rootFolder.save();

    const project = new Project({
      name,
      userId: req.user.userId,
      rootFolder: rootFolder._id
    });
    await project.save();

    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// Get all projects for a user
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.userId }).sort({ lastOpened: -1 });
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// Get a specific project with file tree
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ msg: 'Project not found' });
    if (project.userId.toString() !== req.user.userId) return res.status(401).json({ msg: 'Not authorized' });

    // Helper to recursively fetch files - Simplified for now, just sending root
    // Real implementation needs to traverse or store flat structure with parent pointers
    // For this MVP, let's assume we fetch the root folder details

    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// Create File/Folder
exports.createFile = async (req, res) => {
  try {
    const { parentId, name, type } = req.body; // parentId is the folder ID

    const parentFolder = await File.findById(parentId);
    if (!parentFolder) return res.status(404).json({ msg: 'Parent folder not found' });

    const newFile = new File({
      name,
      path: `${parentFolder.path}${parentFolder.path === '/' ? '' : '/'}${name}`,
      type
    });
    await newFile.save();

    parentFolder.children.push(newFile._id);
    await parentFolder.save();

    res.json(newFile);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// Get File Content
exports.getFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ msg: 'File not found' });
    res.json(file);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// Update File Content
exports.updateFile = async (req, res) => {
  try {
    const { content } = req.body;
    const file = await File.findByIdAndUpdate(req.params.id, { content }, { new: true });
    res.json(file);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// Get Folder Content (Children)
exports.getFolder = async (req, res) => {
  try {
    const folder = await File.findById(req.params.id).populate('children');
    if (!folder) return res.status(404).json({ msg: 'Folder not found' });
    res.json(folder);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
