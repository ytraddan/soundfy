import type { Track } from '@/types/audiusTypes';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from './store';
import { getSavedCurrentTrack } from '@/utils/localStorage';

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
}

const initialState: PlayerState = {
  currentTrack: getSavedCurrentTrack(),
  isPlaying: false,
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playTrack(state, action: PayloadAction<Track>) {
      state.currentTrack = action.payload;
      state.isPlaying = true;
    },
    play(state) {
      state.isPlaying = true;
    },
    pause(state) {
      state.isPlaying = false;
    },
  },
});

export const { playTrack, play, pause } = playerSlice.actions;
export const selectPlayer = (state: RootState) => state.player;
export default playerSlice.reducer;
