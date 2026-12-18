import styles from "./Header.module.css";

const Header = ({ orderCount }) => {
  const unitLabel = orderCount === 1 ? "producto" : "productos";

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#catalogo" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            L
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>LIRACAM</span>
            <span className={styles.brandTagline}>Snacks Andinos</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Navegación principal">
          <a href="#catalogo" className={styles.navLink}>
            Catálogo
          </a>
          <a href="#pedido" className={styles.orderLink}>
            <span>Tu pedido</span>
            <span
              className={styles.orderCount}
              aria-live="polite"
              aria-atomic="true"
            >
              {orderCount}
              <span className={styles.srOnly}> {unitLabel}</span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
