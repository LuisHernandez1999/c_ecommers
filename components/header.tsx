"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import styles from "./header.module.css";

export default function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2L16.5 10H24L18 15L20.5 23L14 18L7.5 23L10 15L4 10H11.5L14 2Z" fill="#B8926A" stroke="#B8926A" strokeWidth="1"/>
            </svg>
          </span>
          <span className={styles.logoText}>
            Graca<span className={styles.logoTextAccent}>&nbsp;Moda</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Inicio</Link>
          <Link href="/produtos" className={styles.navLink}>Produtos</Link>
          <Link href="/produtos?categoria=Vestidos" className={styles.navLink}>Vestidos</Link>
          <Link href="/produtos?categoria=Saias" className={styles.navLink}>Saias</Link>
          <Link href="/produtos?categoria=Blusas" className={styles.navLink}>Blusas</Link>
          <Link href="/admin" className={styles.navLink}>Admin</Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/carrinho" className={styles.iconButton} aria-label="Carrinho de compras">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav className={`${styles.mobileNav} ${mobileOpen ? styles.open : ""}`}>
        <Link href="/" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>Inicio</Link>
        <Link href="/produtos" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>Produtos</Link>
        <Link href="/produtos?categoria=Vestidos" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>Vestidos</Link>
        <Link href="/produtos?categoria=Saias" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>Saias</Link>
        <Link href="/produtos?categoria=Blusas" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>Blusas</Link>
        <Link href="/admin" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>Admin</Link>
      </nav>
    </header>
  );
}
