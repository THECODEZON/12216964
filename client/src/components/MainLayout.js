import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar, toggleTheme } from '../store/slices/uiSlice';
import FileExplorer from './FileExplorer';
import Editor from './Editor';
import Terminal from './Terminal';
import { logout } from '../store/slices/authSlice';
import api from '../utils/api';
import { useParams } from 'react-router-dom';
import { setProject } from '../store/slices/projectSlice';

const MainLayout = () => {
  const dispatch = useDispatch();
  const { projectId } = useParams();
  const sidebarVisible = useSelector((state) => state.ui.sidebarVisible);
  const activeFile = useSelector((state) => state.project.activeFile);
  const currentProject = useSelector((state) => state.project.currentProject);

  React.useEffect(() => {
    // If projectId is in URL but not in store, fetch it
    if (projectId && (!currentProject || currentProject._id !== projectId)) {
        api.get(`/projects/${projectId}`)
           .then(res => dispatch(setProject(res.data)))
           .catch(err => console.error("Failed to load project", err));
    }
  }, [projectId, currentProject, dispatch]);

  const handleRun = async () => {
    if (!activeFile) return;
    try {
      const res = await api.post('/execute', {
        language: activeFile.language || 'javascript',
        code: activeFile.content
      });
      // We can display this in an alert or inject into terminal if we had a shared way.
      // For now, simple alert or console.
      alert(`Output:\n${res.data.output}`);
    } catch (err) {
      alert(`Error: ${err.response?.data?.error || err.message}`);
    }
  };

  const handleSave = async () => {
    if (!activeFile) return;
    try {
        await api.put(`/projects/files/${activeFile._id}`, { content: activeFile.content });
        // Optionally show success or clean dirty state
        console.log("File saved");
    } catch (err) {
        alert("Failed to save: " + err.message);
    }
  };

  // Keyboard shortcuts
  React.useEffect(() => {
      const handleKeyDown = (e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 's') {
              e.preventDefault();
              handleSave();
          }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFile]); // Re-bind when activeFile changes to get latest content from closure if needed,
                    // though Redux state access inside handleSave via selector might be stale if not careful.
                    // Better to use ref or rely on the selector updating.
                    // Actually, 'activeFile' in handleSave is from the closure of the render.
                    // So adding activeFile to dependency of useEffect is correct.

  return (
    <div className="flex h-screen bg-vscode-bg text-vscode-text overflow-hidden">
      {/* Sidebar */}
      {sidebarVisible && (
        <div className="w-64 bg-vscode-sidebar border-r border-black flex flex-col">
          <div className="p-2 text-sm font-bold uppercase tracking-wider">Explorer</div>
          <FileExplorer />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="h-10 bg-vscode-bg flex items-center justify-between px-4 border-b border-black">
          <div className="flex items-center space-x-4">
             <button onClick={() => dispatch(toggleSidebar())} className="text-gray-400 hover:text-white">
               Menu
             </button>
          </div>
          <div className="flex items-center space-x-4">
             <button onClick={() => dispatch(toggleTheme())} className="text-gray-400 hover:text-white text-xs">Theme</button>
            <button onClick={handleRun} className="bg-green-600 px-3 py-1 rounded text-white text-xs hover:bg-green-700">Run</button>
            <button onClick={() => dispatch(logout())} className="text-red-400 hover:text-red-300 text-xs">Logout</button>
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 overflow-hidden relative">
           <Editor />
        </div>

        {/* Terminal Area */}
        <div className="h-48 border-t border-black bg-vscode-bg">
           <Terminal />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
