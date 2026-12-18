import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>LIRACAM — Tienda de Snacks Andinos</p>
          <p className={styles.tagline}>
            Sabores naturales y tradicionales de la sierra ecuatoriana.
          </p>
        </div>

        <div className={styles.credits}>
          <p className={styles.course}>
            Equipo 1 (G1U1) · Unidad 2: React · NRC 36643
          </p>
          <p className={styles.members}>
            Taller colaborativo ESPE · De Figma a React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
