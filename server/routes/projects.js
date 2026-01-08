const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createProject, getProjects, getProject, createFile, getFile, updateFile, getFolder } = require('../controllers/projectController');

router.post('/', auth, createProject);
router.get('/', auth, getProjects);
router.get('/:id', auth, getProject);

// File operations
router.post('/files', auth, createFile);
router.get('/files/:id', auth, getFile);
router.put('/files/:id', auth, updateFile);
router.get('/folders/:id', auth, getFolder);

module.exports = router;
