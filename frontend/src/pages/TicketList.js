import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import AuthContext from '../context/AuthContext';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const TicketList = () => {
    const [tickets, setTickets] = useState([]);
    const [filterStatus, setFilterStatus] = useState('');
    const [filterPriority, setFilterPriority] = useState('');
    const { user } = useContext(AuthContext);
    const { addToast } = useToast();

    const fetchTickets = async () => {
        try {
            let query = '/tickets?';
            if (filterStatus) query += `status=${filterStatus}&`;
            if (filterPriority) query += `priority=${filterPriority}`;

            const res = await api.get(query);
            setTickets(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [filterStatus, filterPriority]);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await api.put(`/tickets/${id}`, { status: newStatus });
            fetchTickets();
            addToast('Ticket status updated', 'success');
        } catch (err) {
            addToast('Failed to update status', 'error');
        }
    };

    const getPriorityColor = (priority) => {
        switch(priority) {
            case 'High': return 'bg-red-100 text-red-800';
            case 'Medium': return 'bg-yellow-100 text-yellow-800';
            case 'Low': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'Open': return 'bg-blue-100 text-blue-800';
            case 'In Progress': return 'bg-purple-100 text-purple-800';
            case 'Resolved': return 'bg-green-100 text-green-800';
            case 'Closed': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Your Tickets</h1>
                    <div className="flex gap-4">
                        <select
                            className="border rounded p-2"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Closed">Closed</option>
                        </select>
                        <select
                            className="border rounded p-2"
                            value={filterPriority}
                            onChange={(e) => setFilterPriority(e.target.value)}
                        >
                            <option value="">All Priorities</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-4">
                    {tickets.map((ticket, index) => (
                        <motion.div
                            key={ticket._id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-semibold">{ticket.title}</h3>
                                        <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>
                                            {ticket.priority}
                                        </span>
                                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(ticket.status)}`}>
                                            {ticket.status}
                                        </span>
                                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                                            {ticket.category}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-2">{ticket.description}</p>
                                    <p className="text-xs text-gray-400">Created: {new Date(ticket.createdAt).toLocaleDateString()}</p>
                                </div>

                                {user.role === 'admin' && (
                                    <div className="flex flex-col gap-2">
                                        <select
                                            value={ticket.status}
                                            onChange={(e) => handleStatusUpdate(ticket._id, e.target.value)}
                                            className="text-sm border rounded p-1"
                                        >
                                            <option value="Open">Open</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Resolved">Resolved</option>
                                            <option value="Closed">Closed</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {tickets.length === 0 && (
                        <div className="text-center text-gray-500 mt-10">No tickets found.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TicketList;
