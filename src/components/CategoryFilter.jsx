import { useId } from "react";
import styles from "./CategoryFilter.module.css";

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  const labelId = useId();

  return (
    <div
      className={styles.wrapper}
      role="group"
      aria-labelledby={labelId}
    >
      <span id={labelId} className={styles.label}>
        Categorías
      </span>
      <div className={styles.list}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          const buttonClass = isSelected
            ? `${styles.button} ${styles.active}`
            : styles.button;

          return (
            <button
              key={cat}
              type="button"
              className={buttonClass}
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
