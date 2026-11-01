import { useState } from 'react';
import styles from './Navbar.module.scss';
import Logo from '@/components/Logo/Logo';
import Cross from '@/assets/icons/Cross';
import Menu from '@/assets/icons/Menu';
import HomeOutlineIcon from '@/assets/icons/HomeOutline';
import { NavLink } from 'react-router';
import { ROUTES } from '@/constants/routes';
import HomeSolidIcon from '@/assets/icons/HomeSolid';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      className={isOpen ? `${styles.open} ${styles.navbar}` : styles.navbar}
    >
      <div className={styles.header}>
        <Logo variant="header" />
        <button
          className={styles.menuButton}
          aria-label={isOpen ? 'Close main navigation' : 'Open main navigation'}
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

      <nav className={styles.routes} aria-label="Main">
        <span className={styles.title}>Discover</span>
        <NavLink
          to={ROUTES.HOME}
          onClick={() => setIsOpen(false)}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          {({ isActive }) => (
            <>
              {isActive ? <HomeSolidIcon /> : <HomeOutlineIcon />}
              <span>Home</span>
            </>
          )}
        </NavLink>
      </nav>
    </aside>
  );
}
