import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import Sidebar from '../components/Sidebar';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await api.get('/tickets/analytics');
                setAnalytics(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAnalytics();
    }, []);

    if (!analytics) return <div className="flex justify-center items-center h-screen">Loading...</div>;

    const pieData = {
        labels: ['Open', 'Resolved', 'Other'],
        datasets: [
            {
                data: [analytics.openTickets, analytics.resolvedTickets, analytics.totalTickets - (analytics.openTickets + analytics.resolvedTickets)],
                backgroundColor: ['#F59E0B', '#10B981', '#6B7280'],
            },
        ],
    };

    const categoryLabels = analytics.ticketsByCategory.map(item => item._id);
    const categoryData = analytics.ticketsByCategory.map(item => item.count);

    const barData = {
        labels: categoryLabels,
        datasets: [
            {
                label: 'Tickets by Category',
                data: categoryData,
                backgroundColor: '#3B82F6',
            },
        ],
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-gray-500 text-sm">Total Tickets</h3>
                        <p className="text-3xl font-bold">{analytics.totalTickets}</p>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-yellow-500 text-sm">Open Tickets</h3>
                        <p className="text-3xl font-bold">{analytics.openTickets}</p>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-green-500 text-sm">Resolved</h3>
                        <p className="text-3xl font-bold">{analytics.resolvedTickets}</p>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-red-500 text-sm">High Priority</h3>
                        <p className="text-3xl font-bold">{analytics.highPriorityTickets}</p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="font-bold mb-4">Ticket Status Distribution</h3>
                        <div className="h-64 flex justify-center">
                            <Pie data={pieData} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="font-bold mb-4">Tickets by Category</h3>
                        <div className="h-64">
                            <Bar data={barData} options={{ maintainAspectRatio: false }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
