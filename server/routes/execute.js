const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { executeCode } = require('../controllers/executionController');

router.post('/', auth, executeCode);

module.exports = router;
