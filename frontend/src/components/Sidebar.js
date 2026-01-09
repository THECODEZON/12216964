import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { LogOut, Home, PlusCircle, LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex flex-col w-64 h-screen px-4 py-8 bg-white border-r">
            <h2 className="text-3xl font-semibold text-center text-blue-800">SupportSys</h2>

            <div className="flex flex-col flex-1 mt-6">
                <nav>
                    <Link to="/" className="flex items-center px-4 py-2 mt-5 text-gray-600 transition-colors transform rounded-md hover:bg-gray-200 hover:text-gray-700">
                        <Home className="w-5 h-5" />
                        <span className="mx-4 font-medium">Tickets</span>
                    </Link>

                    <Link to="/create-ticket" className="flex items-center px-4 py-2 mt-5 text-gray-600 transition-colors transform rounded-md hover:bg-gray-200 hover:text-gray-700">
                        <PlusCircle className="w-5 h-5" />
                        <span className="mx-4 font-medium">Raise Ticket</span>
                    </Link>

                    {user && user.role === 'admin' && (
                        <Link to="/dashboard" className="flex items-center px-4 py-2 mt-5 text-gray-600 transition-colors transform rounded-md hover:bg-gray-200 hover:text-gray-700">
                            <LayoutDashboard className="w-5 h-5" />
                            <span className="mx-4 font-medium">Dashboard</span>
                        </Link>
                    )}
                </nav>
            </div>

            <div className="flex items-center px-4 -mx-2">
                <div className="flex flex-col">
                    <h4 className="mx-2 font-medium text-gray-800">{user?.name}</h4>
                    <p className="mx-2 text-sm text-gray-600">{user?.role}</p>
                </div>
                <button onClick={handleLogout} className="ml-auto text-gray-600 hover:text-red-500">
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
