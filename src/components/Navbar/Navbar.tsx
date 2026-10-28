import { useState } from 'react';
import styles from './Navbar.module.scss';
import Logo from '@/components/Logo/Logo';
import Cross from '@/assets/icons/Cross';
import Menu from '@/assets/icons/Menu';
import HomeOutlineIcon from '@/assets/icons/HomeOutline';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      className={isOpen ? `${styles.open} ${styles.navbar} ` : styles.navbar}
    >
      <div className={styles.header}>
        <Logo variant="header" />
        <button
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
        >
          {isOpen ? (
            <Cross className={styles.icon} />
          ) : (
            <Menu className={styles.icon} />
          )}
        </button>
      </div>

      <nav className={styles.routes}>
        <span className={styles.title}>Discover</span>
        <div className={styles.link}>
          <HomeOutlineIcon />
          <span>Home</span>
        </div>
      </nav>
    </aside>
  );
}
