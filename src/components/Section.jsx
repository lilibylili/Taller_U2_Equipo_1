import { useId } from "react";
import styles from "./Section.module.css";

const Section = ({ title, subtitle, id, children }) => {
  const headingId = useId();

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
};

export default Section;
