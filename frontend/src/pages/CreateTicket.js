import React, { useState } from 'react';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const CreateTicket = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();
    const { addToast } = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tickets', { title, description });
            addToast('Ticket created successfully!', 'success');
            navigate('/');
        } catch (err) {
            console.error(err);
            addToast('Error creating ticket', 'error');
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow"
                >
                    <h1 className="text-2xl font-bold mb-6">Raise a Support Ticket</h1>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Ticket Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                                placeholder="e.g., Cannot access VPN"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                                required
                                placeholder="Describe your issue in detail..."
                            ></textarea>
                            <p className="text-xs text-gray-500 mt-1">
                                Our AI will automatically categorize and prioritize your ticket based on this description.
                            </p>
                        </div>
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="px-6 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
                            >
                                Submit Ticket
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default CreateTicket;
