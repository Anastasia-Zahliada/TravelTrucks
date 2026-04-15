"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.logo} href="/">
          TravelTrucks
        </Link>

        <nav aria-label="Main navigation">
          <ul className={styles.navList}>
            <li>
              <Link
                className={`${styles.navLink} ${
                  pathname === "/" ? styles.active : ""
                }`}
                href="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`${styles.navLink} ${
                  pathname.startsWith("/catalog") ? styles.active : ""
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
