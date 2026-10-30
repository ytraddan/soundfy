import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import playerReducer, { playTrack } from './playerSlice';
import { CURRENT_TRACK_KEY } from '@/constants/localStorage';

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: playTrack,
  effect: (action) => {
    localStorage.setItem(CURRENT_TRACK_KEY, JSON.stringify(action.payload));
  },
});

export const store = configureStore({
  reducer: {
    player: playerReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
