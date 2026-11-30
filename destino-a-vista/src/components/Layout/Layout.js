
import Link from "next/link";
import styles from "./Layout.module.css";

export default function Layout({ children }) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          Destino <span>à Vista</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Início
          </Link>

          <Link href="/destinos" className={styles.navLink}>
            Destinos
          </Link>
        </nav>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <p>
          © 2026 Destino à Vista. Explore o mundo, viva novas histórias.
        </p>
      </footer>
    </div>
  );
}