

import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.navBrand}>My Jewellery Store</Link>
        <ul className={styles.navLinks}>
          <li><Link to="/" className={styles.navLink}>Home</Link></li>
          <li><Link to="/collection" className={styles.navLink}>Collection</Link></li>
          <li><Link to="/contact" className={styles.navLink}>Contact</Link></li>
          <li><Link to="/about" className={styles.navLink}>About</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
