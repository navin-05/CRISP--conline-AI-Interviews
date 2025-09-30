import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: {
    id: null,
    name: '',
    email: '',
    phone: '',
    resumeFileName: null
  },
  interviewStatus: 'not_started', // 'not_started', 'in_progress', 'paused', 'completed'
  currentQuestionIndex: 0,
  questions: [], // { id, question, difficulty, timeLimit, answer, timeSpent, score, feedback }
  totalScore: 0,
  summary: null,
  startTime: null,
  pausedAt: null,
  resumedAt: null
};

const candidateSlice = createSlice({
  name: 'candidate',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    updateProfileField: (state, action) => {
      const { field, value } = action.payload;
      state.profile[field] = value;
    },
    startInterview: (state) => {
      state.interviewStatus = 'in_progress';
      state.startTime = new Date().toISOString();
      state.currentQuestionIndex = 0;
    },
    pauseInterview: (state) => {
      state.interviewStatus = 'paused';
      state.pausedAt = new Date().toISOString();
    },
    resumeInterview: (state) => {
      state.interviewStatus = 'in_progress';
      state.resumedAt = new Date().toISOString();
    },
    addQuestion: (state, action) => {
      state.questions.push(action.payload);
    },
    answerQuestion: (state, action) => {
      const { questionIndex, answer, timeSpent } = action.payload;
      if (state.questions[questionIndex]) {
        state.questions[questionIndex].answer = answer;
        state.questions[questionIndex].timeSpent = timeSpent;
        state.questions[questionIndex].answeredAt = new Date().toISOString();
      }
    },
    scoreQuestion: (state, action) => {
      const { questionIndex, score, feedback } = action.payload;
      if (state.questions[questionIndex]) {
        state.questions[questionIndex].score = score;
        state.questions[questionIndex].feedback = feedback;
      }
    },
    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1;
      }
    },
    completeInterview: (state, action) => {
      state.interviewStatus = 'completed';
      state.totalScore = action.payload.totalScore;
      state.summary = action.payload.summary;
    },
    resetCandidate: (state) => {
      return initialState;
    }
  }
});

export const {
  setProfile,
  updateProfileField,
  startInterview,
  pauseInterview,
  resumeInterview,
  addQuestion,
  answerQuestion,
  scoreQuestion,
  nextQuestion,
  completeInterview,
  resetCandidate
} = candidateSlice.actions;

export default candidateSlice.reducer;
