import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import roomReducer from './roomSlice';
import candidateReducer from './candidateSlice';
import interviewerReducer from './interviewerSlice';

const rootReducer = combineReducers({
  room: roomReducer,
  candidate: candidateReducer,
  interviewer: interviewerReducer
});

const persistConfig = {
  key: 'ai-interview-assistant',
  storage,
  whitelist: ['room', 'candidate', 'interviewer']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/REGISTER']
      }
    })
});

export const persistor = persistStore(store);
