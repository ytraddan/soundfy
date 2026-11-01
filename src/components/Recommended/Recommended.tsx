import Card from '@/components/Card/Card';
import styles from './Recommended.module.scss';
import Loader from '@/components/Loader/Loader';
import useRecommendedTracks from '@/hooks/useRecommendedTracks';

export default function Recommended() {
  const [tracks, isLoading, error] = useRecommendedTracks();

  if (isLoading) {
    return (
      <div className={styles.status}>
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.status}>
        <p className={styles.error}>{error.message}</p>
      </div>
    );
  }

  return (
    <ul className={styles.recommended}>
      {tracks.map((track) => (
        <li className={styles.track} key={track.id}>
          <Card variant="big" track={track} />
        </li>
      ))}
    </ul>
  );
}
