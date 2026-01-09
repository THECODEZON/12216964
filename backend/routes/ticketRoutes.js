const express = require('express');
const router = express.Router();
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const { createTicket, getTickets, updateTicket, getAnalytics } = require('../controllers/ticketController');

router.post('/', authMiddleware, createTicket);
router.get('/', authMiddleware, getTickets);
router.put('/:id', authMiddleware, updateTicket); // Admin check inside controller or add middleware
router.get('/analytics', [authMiddleware, adminMiddleware], getAnalytics);

module.exports = router;
