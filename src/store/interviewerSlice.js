import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  candidates: [], // All candidates across all rooms
  selectedCandidate: null,
  searchQuery: '',
  sortBy: 'score', // 'score', 'name', 'date'
  sortOrder: 'desc' // 'asc', 'desc'
};

const interviewerSlice = createSlice({
  name: 'interviewer',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      const existingIndex = state.candidates.findIndex(
        c => c.profile.id === action.payload.profile.id
      );
      if (existingIndex !== -1) {
        state.candidates[existingIndex] = action.payload;
      } else {
        state.candidates.push(action.payload);
      }
    },
    updateCandidate: (state, action) => {
      const { candidateId, updates } = action.payload;
      const candidateIndex = state.candidates.findIndex(
        c => c.profile.id === candidateId
      );
      if (candidateIndex !== -1) {
        state.candidates[candidateIndex] = {
          ...state.candidates[candidateIndex],
          ...updates
        };
      }
    },
    selectCandidate: (state, action) => {
      state.selectedCandidate = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    clearSelection: (state) => {
      state.selectedCandidate = null;
    }
  }
});

export const {
  addCandidate,
  updateCandidate,
  selectCandidate,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  clearSelection
} = interviewerSlice.actions;

export default interviewerSlice.reducer;
