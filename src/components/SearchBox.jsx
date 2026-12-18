import { useId } from "react";
import styles from "./SearchBox.module.css";

const SearchBox = ({ value, onChange }) => {
  const inputId = useId();
  const hasValue = value.length > 0;

  return (
    <div className={styles.wrapper}>
      <label htmlFor={inputId} className={styles.label}>
        Buscar productos
      </label>
      <div className={styles.field}>
        <input
          id={inputId}
          type="search"
          className={styles.input}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Ej. guayusa, tostado, quinua..."
          autoComplete="off"
        />
        {hasValue && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => onChange("")}
            aria-label="Limpiar búsqueda"
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBox;
