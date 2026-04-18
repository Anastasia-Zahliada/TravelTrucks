"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isCatalogPage = pathname.startsWith("/catalog");

  return (
    <header
      className={`${styles.header} ${isCatalogPage ? styles.catalogHeader : ""}`}
    >
      <div className={`container ${styles.inner}`}>
        <Link className={styles.logo} href="/">
          Travel<span className={styles.logoAccent}>Trucks</span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className={styles.navList}>
            <li>
              <Link
                className={`${styles.navLink} ${isHomePage ? styles.active : ""}`}
                href="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`${styles.navLink} ${
                  isCatalogPage ? styles.active : ""
                }`}
                href="/catalog"
              >
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
