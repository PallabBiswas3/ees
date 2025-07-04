import React, { useState } from 'react';
import styles from '../../styles/Navbar.module.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className={styles.navigation}>
      <div className={styles.brand}>
        <a href="/">
          {/* Replace with actual logo */}
          <div className={styles.logo}>EES IIT KGP</div>
        </a>
      </div>

      <div
        className={`${styles.navToggle} ${menuOpen ? styles.active : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`${styles.navList} ${menuOpen ? styles.show : ''}`}>
        <li className={styles.navItem}>
          <a href="/">Home</a>
        </li>
        <li className={styles.navItem}>
          <a href="/material">Study Material</a>
        </li>
        <li className={styles.navItem}>
          <a href="/our-members">Members</a>
        </li>
        <li className={styles.navItem}>
          <a href="/Events/EventList">Events</a>
        </li>
      </ul>
    </header>
  );
};

export default Navbar;
