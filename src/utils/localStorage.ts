import { CURRENT_TRACK_KEY, VOLUME_KEY } from '@/constants/localStorage';

export function getSavedCurrentTrack() {
  const track = localStorage.getItem(CURRENT_TRACK_KEY);
  try {
    return track ? JSON.parse(track) : null;
  } catch {
    return null;
  }
}

export function getSavedVolume() {
  const saved = localStorage.getItem(VOLUME_KEY);
  if (!saved) {
    return 1;
  }
  const volume = Number(saved);

  if (volume >= 0 && volume <= 1) {
    return volume;
  } else {
    return 1;
  }
}
