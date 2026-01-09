const Ticket = require('../models/Ticket');
const { classifyTicket } = require('../utils/aiService');

exports.createTicket = async (req, res) => {
    const { title, description } = req.body;

    try {
        // AI Classification
        const { category, priority } = await classifyTicket(title, description);

        const newTicket = new Ticket({
            title,
            description,
            category,
            priority,
            createdBy: req.user.id
        });

        const ticket = await newTicket.save();
        res.json(ticket);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getTickets = async (req, res) => {
    try {
        let query = {};

        // If user is not admin, only show their tickets
        if (req.user.role !== 'admin') {
            query.createdBy = req.user.id;
        }

        // Filters (Status, Category, Priority) - Can be passed as query params
        if (req.query.status) query.status = req.query.status;
        if (req.query.category) query.category = req.query.category;
        if (req.query.priority) query.priority = req.query.priority;

        const tickets = await Ticket.find(query).sort({ createdAt: -1 });
        res.json(tickets);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateTicket = async (req, res) => {
    const { status } = req.body;

    try {
        let ticket = await Ticket.findById(req.params.id);
        if (!ticket) return res.status(404).json({ msg: 'Ticket not found' });

        // Only admin can update status (or maybe user can close? restricting to admin for now based on prompt "Admin updates status")
        if (req.user.role !== 'admin') {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        ticket.status = status;
        await ticket.save();

        res.json(ticket);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Analytics for Admin Dashboard
exports.getAnalytics = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const totalTickets = await Ticket.countDocuments();
        const openTickets = await Ticket.countDocuments({ status: 'Open' });
        const resolvedTickets = await Ticket.countDocuments({ status: 'Resolved' });
        const highPriorityTickets = await Ticket.countDocuments({ priority: 'High' });

        const ticketsByCategory = await Ticket.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } }
        ]);

        res.json({
            totalTickets,
            openTickets,
            resolvedTickets,
            highPriorityTickets,
            ticketsByCategory
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
