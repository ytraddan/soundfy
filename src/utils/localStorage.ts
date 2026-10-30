import { CURRENT_TRACK_KEY, VOLUME_KEY } from '@/constants/localStorage';

export function getSavedCurrentTrack() {
  const track = localStorage.getItem(CURRENT_TRACK_KEY);
  return track ? JSON.parse(track) : null;
}

export function getSavedVolume() {
  const volume = localStorage.getItem(VOLUME_KEY);
  return volume ? Number(volume) : 1;
}
