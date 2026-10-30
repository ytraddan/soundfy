import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player';
import 'react-h5-audio-player/src/styles.scss';
import styles from './Player.module.scss';
import Play from '@/assets/icons/Play';
import Pause from '@/assets/icons/Pause';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { pause, play, selectPlayer } from '@/store/playerSlice';
import { useEffect, useRef, useState } from 'react';
import { VOLUME_KEY } from '@/constants/localStorage';
import { getSavedVolume } from '@/utils/localStorage';

export default function Player() {
  const dispatch = useAppDispatch();
  const { currentTrack, isPlaying } = useAppSelector(selectPlayer);
  const [volume] = useState(getSavedVolume);
  const ref = useRef<AudioPlayer>(null);

  function handleVolumeChange(e: Event) {
    const audio = e.target as HTMLAudioElement;
    localStorage.setItem(VOLUME_KEY, String(audio.volume));
  }

  useEffect(() => {
    const audio = ref.current?.audio.current;

    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.play();
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  return (
    <div className={styles.wrapper}>
      <span className={styles.songTitle}>
        {currentTrack?.title || 'Select a track to listen to'}
      </span>

      <AudioPlayer
        ref={ref}
        src={currentTrack?.stream?.url}
        className={styles.player}
        volume={volume}
        onVolumeChange={handleVolumeChange}
        onPause={() => dispatch(pause())}
        onPlay={() => dispatch(play())}
        layout="horizontal"
        autoPlayAfterSrcChange
        showFilledVolume
        showJumpControls={false}
        showSkipControls={false}
        customIcons={{
          play: <Play className={styles.play} />,
          pause: <Pause className={styles.pause} />,
        }}
        customAdditionalControls={[]}
        customControlsSection={[RHAP_UI.VOLUME_CONTROLS]}
        customProgressBarSection={[
          RHAP_UI.MAIN_CONTROLS,
          RHAP_UI.CURRENT_TIME,
          <span className={styles.separator}>/</span>,
          RHAP_UI.DURATION,
          RHAP_UI.PROGRESS_BAR,
        ]}
      />
    </div>
  );
}
