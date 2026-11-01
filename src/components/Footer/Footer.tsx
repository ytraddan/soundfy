import LinkedInIcon from '@/assets/icons/LinkedIn';
import Logo from '@/components/Logo/Logo';
import styles from './Footer.module.scss';
import InstagramIcon from '@/assets/icons/Instagram';
import YoutubeIcon from '@/assets/icons/Youtube';

const colums = [
  { title: 'Company', links: ['About', 'Features'] },
  { title: 'Help', links: ['Customer Support', 'Details'] },
  { title: 'FAQ', links: ['Account', 'Manage Delivries'] },
  { title: 'Resources', links: ['Free eBooks', 'Development Tutorial'] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topWrapper}>
        <div className={styles.about}>
          <Logo variant="footer" />
          <p className={styles.info}>
            We have sounds that capture every mood and inspire every vision.
            From soothing melodies to electrifying beats.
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
      </div>

      <div className={styles.bottomWrapper}>
        <div className={styles.contacts}>
          <span>Contact us</span>
          <a className={styles.contact} aria-label="LinkedIn" href="">
            <LinkedInIcon className={styles.icon} />
          </a>
          <a className={styles.contact} aria-label="Instagram" href="">
            <InstagramIcon className={styles.icon} />
          </a>
          <a className={styles.contact} aria-label="Youtube" href="">
            <YoutubeIcon className={styles.icon} />
          </a>
        </div>
        <p className={styles.brand}>
          Modsenfy © 2000-2026, All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
