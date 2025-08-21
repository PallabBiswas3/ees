import React, { useState } from 'react';
import styles from '../../styles/Navbar.module.css';
import Link from 'next/link';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className={styles.navigation}>
      <div className={styles.brand}>
        <Link href="/" aria-label="Go to home">
          {/* Replace with actual logo */}
          <div className={styles.logo}>EES IIT KGP</div>
        </Link>
      </div>

      <div
        className={`${styles.navToggle} ${menuOpen ? styles.active : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        role="button"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`${styles.navList} ${menuOpen ? styles.show : ''}`}>
        <li className={styles.navItem}>
          <Link href="/">Home</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/material">Study Material</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/our-members">Members</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/Events/EventList">Events</Link>
        </li>
      </ul>
    </header>
  );
};

export default Navbar;
