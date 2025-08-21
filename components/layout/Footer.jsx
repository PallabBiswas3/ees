import React from 'react';
import Link from 'next/link';
import styles from '../../styles/Footer.module.css';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <div className={styles.brand}>EES • IIT Kharagpur</div>
          <div className={styles.meta}>Electrical Engineering Society</div>
        </div>
        <nav className={styles.links} aria-label="Footer navigation">
          <Link className={styles.link} href="/">Home</Link>
          <Link className={styles.link} href="/material">Material</Link>
          <Link className={styles.link} href="/our-members">Members</Link>
          <Link className={styles.link} href="/Events/EventList">Events</Link>
        </nav>
      </div>
      <div className={styles.copy}> {year} EES, IIT Kharagpur. All rights reserved.</div>
    </footer>
  );
}

export default Footer;