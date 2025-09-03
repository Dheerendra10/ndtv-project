"use client";

import { useState } from "react";
import { Menu, Search, User } from "lucide-react";
import styles from "./Header.module.css";
import headerLinks from "../data/headerData.json";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
 
      <div className={styles.left}>
        <button className={styles.iconButton}>
          <Search size={20} />
        </button>
        <h1 className={styles.logo}>
          <span className={styles.redDot}>•</span> NDTV
        </h1>
      </div>

     
      <nav className={styles.nav}>
        {headerLinks.map((link, index) => (
          <a key={index} href={link.url} className={link.new ? styles.beeps : ""}>
            {link.label}
           
            {link.badge && (
              <span className={styles.liveDot} style={{ color: link.badgeColor || "red" }}>
                {link.badge}
              </span>
            )}
          
            {link.new && <span className={styles.newBadge}>NEW</span>}
          </a>
        ))}
      </nav>

     
      <div className={styles.right}>
        <button className={styles.iconButton} onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={22} />
        </button>
        <div className={styles.weather}>
          <span>Delhi</span>
          <span className={styles.temp}>28°C</span>
        </div>
        <button className={styles.iconButton}>
          <User size={22} />
        </button>
      </div>
    </header>
  );
}
