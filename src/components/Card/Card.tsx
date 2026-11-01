import PauseIcon from '@/assets/icons/Pause';
import styles from './Card.module.scss';
import PlayIcon from '@/assets/icons/Play';
import type { Track } from '@/types/audiusTypes';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { pause, play, playTrack, selectPlayer } from '@/store/playerSlice';
import fallBackImage from '@/assets/images/background-2.jpg';

interface CardProps {
  variant: 'big' | 'small';
  track: Track;
}

export default function Card({ variant, track }: CardProps) {
  const dispatch = useAppDispatch();
  const { currentTrack, isPlaying } = useAppSelector(selectPlayer);

  const isActive = currentTrack?.id === track.id;
  const isCardPlaying = isActive && isPlaying;

  function handleClick() {
    if (isCardPlaying) {
      dispatch(pause());
    } else if (isActive) {
      dispatch(play());
    } else {
      dispatch(playTrack(track));
    }
  }

  return (
    <div
      className={`${styles.card} ${styles[variant]} ${isActive ? styles.active : ''}`}
    >
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src={track.artwork?.['480x480']}
          onError={(e) => {
            e.currentTarget.src = fallBackImage;
          }}
          alt=""
        />
        <button
          className={styles.playButton}
          aria-label={isCardPlaying ? 'Pause' : 'Play'}
          onClick={handleClick}
          type="button"
        >
          {isCardPlaying ? (
            <PauseIcon className={styles.icon} />
          ) : (
            <PlayIcon className={styles.icon} />
          )}
        </button>
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{track.title}</h3>
        <span className={styles.artist}>{track.user.name}</span>
      </div>
    </div>
  );
}
