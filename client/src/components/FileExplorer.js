import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import api from '../utils/api';
import { setActiveFile } from '../store/slices/projectSlice';

// Recursive component to display file tree
const FileTreeItem = ({ item, level, onFileClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [children, setChildren] = useState([]);
  const paddingLeft = `${level * 12 + 8}px`;

  const handleClick = async () => {
    if (item.type === 'folder') {
      if (!isOpen) {
         // Load children if not loaded
         if (children.length === 0) {
             try {
                const res = await api.get(`/folders/${item._id}`);
                setChildren(res.data.children || []);
             } catch (err) {
                 console.error("Failed to load folder", err);
             }
         }
      }
      setIsOpen(!isOpen);
    } else {
      // It's a file
      try {
         const res = await api.get(`/files/${item._id}`);
         onFileClick(res.data);
      } catch (err) {
         console.error("Failed to load file", err);
      }
    }
  };

  return (
    <div>
      <div
        className="cursor-pointer hover:bg-vscode-active text-vscode-text py-1 flex items-center"
        style={{ paddingLeft }}
        onClick={handleClick}
      >
        <span className="mr-2">
            {item.type === 'folder' ? (isOpen ? '📂' : '📁') : '📄'}
        </span>
        {item.name}
      </div>
      {isOpen && item.type === 'folder' && (
        <div>
          {children.map(child => (
            <FileTreeItem
                key={child._id}
                item={child}
                level={level + 1}
                onFileClick={onFileClick}
            />
          ))}
          {children.length === 0 && (
             <div className="text-gray-500 text-xs py-1" style={{ paddingLeft: `${(level + 1) * 12 + 8}px` }}>
                (empty)
             </div>
          )}
        </div>
      )}
    </div>
  );
};

const FileExplorer = () => {
  const currentProject = useSelector((state) => state.project.currentProject);
  const [rootFiles, setRootFiles] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (currentProject) {
        // Initial load of the project root
        // In this schema, project has a rootFolder. We need to fetch it.
        // Or we can just fetch the children of the root folder.
        // Let's assume currentProject object has enough info or we fetch root folder.
        if (currentProject.rootFolder) {
            loadRootFolder(currentProject.rootFolder);
        }
    }
  }, [currentProject]);

  const loadRootFolder = async (rootId) => {
      try {
          // If rootFolder is an ID string
          const id = typeof rootId === 'object' ? rootId._id : rootId;
          const res = await api.get(`/folders/${id}`);
          setRootFiles(res.data.children || []);
      } catch (err) {
          console.error(err);
      }
  };

  const handleFileClick = (file) => {
      dispatch(setActiveFile(file));
  };

  const handleCreateFile = async (type) => {
      if (!currentProject || !currentProject.rootFolder) return;

      const name = prompt(`Enter ${type} name:`);
      if (!name) return;

      try {
          // Default to creating in root for now, unless we track a "selected folder"
          const parentId = currentProject.rootFolder._id || currentProject.rootFolder;

          const res = await api.post('/projects/files', {
              parentId,
              name,
              type
          });

          // Refresh root (simplified, ideally we update tree state)
          loadRootFolder(currentProject.rootFolder);
      } catch (err) {
          alert('Failed to create: ' + err.message);
      }
  };

  if (!currentProject) {
    return (
      <div className="p-4 text-gray-400 text-sm">
        No Project Open
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto font-mono text-sm">
      <div className="px-2 py-1 font-bold text-gray-300 border-b border-gray-700 mb-2 flex justify-between items-center">
        <span>{currentProject.name}</span>
        <div className="space-x-1">
            <button onClick={() => handleCreateFile('file')} className="hover:text-white" title="New File">📄+</button>
            <button onClick={() => handleCreateFile('folder')} className="hover:text-white" title="New Folder">📁+</button>
        </div>
      </div>
      {rootFiles.map(item => (
        <FileTreeItem
            key={item._id}
            item={item}
            level={0}
            onFileClick={handleFileClick}
        />
      ))}
    </div>
  );
};

export default FileExplorer;
