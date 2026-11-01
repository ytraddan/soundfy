import { Outlet } from 'react-router';
import styles from './Layout.module.scss';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary';

export default function Layout() {
  return (
    <div className={styles.layout}>
      <Navbar />
      <div className={styles.banner}>
        <h1 className={styles.title}>live music</h1>
      </div>
      <main className={styles.main}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
