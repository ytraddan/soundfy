import PauseIcon from '@/assets/icons/Pause';
import styles from './Card.module.scss';
import PlayIcon from '@/assets/icons/Play';

interface CardProps {
  title: string;
  artist: string;
  image: string;
  isActive: boolean;
  onClick: () => void;
}

export default function Card({
  title,
  artist,
  image,
  isActive,
  onClick,
}: CardProps) {
  return (
    <div className={isActive ? `${styles.card} ${styles.active}` : styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={image} alt={title} />
        <button className={styles.playButton} onClick={onClick} type="button">
          {isActive ? (
            <PauseIcon className={styles.icon} />
          ) : (
            <PlayIcon className={styles.icon} />
          )}
        </button>
      </div>
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        <span className={styles.artist}>{artist}</span>
      </div>
    </div>
  );
}
