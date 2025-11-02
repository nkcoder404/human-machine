// ...existing code...
import React from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

const nav = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'dial', label: 'Dial', href: '/' },
  { id: 'history', label: 'History', href: '/history' },
];

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <Link href="/">AMD App</Link>
      </div>
      <nav className={styles.nav}>
        {nav.map((item) => (
          <Link key={item.id} href={item.href} className={styles.navLink}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
// ...existing code...