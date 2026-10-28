import LogoIcon from '@/assets/icons/Logo';
import styles from './Logo.module.scss';

interface LogoProps {
  variant: 'header' | 'footer';
}

export default function Logo({ variant }: LogoProps) {
  return (
    <div className={`${styles.logo} ${styles[variant]}`}>
      <LogoIcon className={styles.icon} />
      <span>
        Modsen
        <span className={styles.highlighted}>fy</span>
      </span>
    </div>
  );
}
