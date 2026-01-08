import React from 'react';
import Editor from '@monaco-editor/react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFileContent } from '../store/slices/projectSlice';

const CodeEditor = () => {
  const activeFile = useSelector((state) => state.project.activeFile);
  const theme = useSelector((state) => state.ui.theme);
  const dispatch = useDispatch();

  const handleEditorChange = (value) => {
    if (activeFile) {
        dispatch(updateFileContent({ fileId: activeFile._id, content: value }));
    }
  };

  if (!activeFile) {
    return (
      <div className="flex h-full items-center justify-center text-gray-500">
        <div className="text-center">
            <h1 className="text-2xl mb-2">Welcome to Web IDE</h1>
            <p>Select a file to start editing</p>
        </div>
      </div>
    );
  }

  return (
    <Editor
      height="100%"
      language={activeFile.language || 'javascript'}
      value={activeFile.content}
      theme={theme}
      onChange={handleEditorChange}
      options={{
        minimap: { enabled: true },
        fontSize: 14,
        wordWrap: 'on',
        automaticLayout: true,
      }}
    />
  );
};

export default CodeEditor;
