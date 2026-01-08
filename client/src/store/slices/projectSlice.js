import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentProject: null,
  files: [], // Flat list or tree structure
  activeFile: null,
  openFiles: [],
};

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    setProject: (state, action) => {
      state.currentProject = action.payload;
    },
    setFiles: (state, action) => {
      state.files = action.payload;
    },
    setActiveFile: (state, action) => {
      state.activeFile = action.payload;
      if (!state.openFiles.find(f => f._id === action.payload._id)) {
        state.openFiles.push(action.payload);
      }
    },
    closeFile: (state, action) => {
      state.openFiles = state.openFiles.filter(f => f._id !== action.payload);
      if (state.activeFile && state.activeFile._id === action.payload) {
        state.activeFile = state.openFiles[0] || null;
      }
    },
    updateFileContent: (state, action) => {
        const { fileId, content } = action.payload;
        // Update in openFiles
        const file = state.openFiles.find(f => f._id === fileId);
        if (file) file.content = content;

        // Also update in activeFile if it's the one
        if (state.activeFile && state.activeFile._id === fileId) {
            state.activeFile.content = content;
        }
    }
  },
});

export const { setProject, setFiles, setActiveFile, closeFile, updateFileContent } = projectSlice.actions;
export default projectSlice.reducer;
