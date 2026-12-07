import Logo from '@/components/Logo/Logo';
import styles from './Footer.module.scss';

const colums = [
  { title: 'Company', links: ['About', 'Features'] },
  { title: 'Help', links: ['Customer Support', 'Details'] },
  { title: 'FAQ', links: ['Account', 'Manage Delivries'] },
  { title: 'Resources', links: ['Free eBooks', 'Development Tutorial'] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.about}>
        <Logo variant="footer" />
        <p className={styles.info}>
          We have sounds that capture every mood and inspire every vision. From
          soothing melodies to electrifying beats.
        </p>
      </div>
      <nav className={styles.colums} aria-label="Footer">
        {colums.map((colum) => (
          <div key={colum.title} className={styles.colum}>
            <span className={styles.title}> {colum.title}</span>
            <ul className={styles.links}>
              {colum.links.map((link) => (
                <li key={link}>
                  <a href="" className={styles.link}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
}
