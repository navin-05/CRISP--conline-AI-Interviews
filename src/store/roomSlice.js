import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentRoom: null,
  userRole: null, // 'candidate' or 'interviewer'
  roomCode: null,
  rooms: {} // { roomId: { interviewerCode, candidateCode, candidates: [], createdAt } }
};

const roomSlice = createSlice({
  name: 'room',
  initialState,
  reducers: {
    createRoom: (state, action) => {
      const { roomId, interviewerCode, candidateCode } = action.payload;
      state.rooms[roomId] = {
        interviewerCode,
        candidateCode,
        candidates: [],
        createdAt: new Date().toISOString()
      };
      state.currentRoom = roomId;
      state.roomCode = interviewerCode; // Store interviewer code for creator
    },
    joinRoom: (state, action) => {
      const { roomId, roomCode, role } = action.payload;
      state.currentRoom = roomId;
      state.roomCode = roomCode; // Store the actual code used to join
      state.userRole = role;
    },
    leaveRoom: (state) => {
      state.currentRoom = null;
      state.userRole = null;
      state.roomCode = null;
    },
    addCandidateToRoom: (state, action) => {
      const { roomId, candidate } = action.payload;
      if (state.rooms[roomId]) {
        state.rooms[roomId].candidates.push(candidate);
      }
    },
    updateCandidateInRoom: (state, action) => {
      const { roomId, candidateId, updates } = action.payload;
      if (state.rooms[roomId]) {
        const candidateIndex = state.rooms[roomId].candidates.findIndex(
          c => c.id === candidateId
        );
        if (candidateIndex !== -1) {
          state.rooms[roomId].candidates[candidateIndex] = {
            ...state.rooms[roomId].candidates[candidateIndex],
            ...updates
          };
        }
      }
    }
  }
});

export const {
  createRoom,
  joinRoom,
  leaveRoom,
  addCandidateToRoom,
  updateCandidateInRoom
} = roomSlice.actions;

export default roomSlice.reducer;
