import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { useDispatch } from 'react-redux';
import { setProject } from '../store/slices/projectSlice';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [newProjectName, setNewProjectName] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const createProject = async () => {
    try {
      const res = await api.post('/projects', { name: newProjectName });
      setProjects([res.data, ...projects]);
      setNewProjectName('');
    } catch (err) {
      console.error(err);
    }
  };

  const openProject = (project) => {
    dispatch(setProject(project));
    navigate(`/editor/${project._id}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl mb-8">Your Projects</h1>

      <div className="mb-8 flex gap-4">
        <input
            type="text"
            placeholder="New Project Name"
            className="p-2 rounded bg-gray-800 border border-gray-700 text-white"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
        />
        <button onClick={createProject} className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">Create Project</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project._id} className="bg-gray-800 p-6 rounded shadow cursor-pointer hover:bg-gray-700" onClick={() => openProject(project)}>
            <h3 className="text-xl font-bold mb-2">{project.name}</h3>
            <p className="text-gray-400 text-sm">Last opened: {new Date(project.lastOpened).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
