"use client"

import styles from "./Header.module.css";
export default function Upperheader (){

  return (
    <header className={styles.header1}>
      <nav className={styles.nav} >
        <a href="#">NDTV</a>
        <a href="#">Word</a>
        <a href="#">Profit</a>
        <a href="#">World</a>
        <a href="#">Movies</a>
        <a href="#">Cricket</a>
        <a href="#">Food</a>
       
        <a href="#">LifeStyle</a>
        <a href="#">Health</a>
        <a href="#">Tech</a>
        <a href="#">Game</a>
        <a href="#">shopping</a>
      </nav>
    </header>
  );

    
}