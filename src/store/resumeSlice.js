import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  extractedData: {
    name: '',
    email: '',
    phone: ''
  },
  isProcessing: false,
  error: null,
  fileName: null,
  lastUpdated: null
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    setProcessing: (state, action) => {
      state.isProcessing = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setExtractedData: (state, action) => {
      state.extractedData = {
        ...state.extractedData,
        ...action.payload
      };
      state.lastUpdated = new Date().toISOString();
      state.isProcessing = false;
      state.error = null;
    },
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state.extractedData[field] = value;
      state.lastUpdated = new Date().toISOString();
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isProcessing = false;
    },
    setFileName: (state, action) => {
      state.fileName = action.payload;
    },
    clearData: (state) => {
      state.extractedData = initialState.extractedData;
      state.fileName = null;
      state.error = null;
      state.lastUpdated = null;
    }
  }
});

export const {
  setProcessing,
  setExtractedData,
  updateField,
  setError,
  setFileName,
  clearData
} = resumeSlice.actions;

export default resumeSlice.reducer;
