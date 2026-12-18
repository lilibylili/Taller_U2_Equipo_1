import { useId } from "react";
import styles from "./ProductCard.module.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);

const ProductCard = ({ product, onAdd }) => {
  const { name, category, price, description, image, inStock, featured } =
    product;
  const titleId = useId();

  const cardClass = inStock
    ? styles.card
    : `${styles.card} ${styles.cardSoldOut}`;
  const statusClass = `${styles.status} ${
    inStock ? styles.available : styles.soldOut
  }`;

  return (
    <article className={cardClass} aria-labelledby={titleId}>
      <div className={styles.imageContainer}>
        <img
          src={image}
          alt={`Presentación de ${name}`}
          className={styles.image}
          loading="lazy"
        />
        {featured && (
          <span className={styles.featuredBadge}>
            <span aria-hidden="true">★</span> Destacado
          </span>
        )}
      </div>

      <div className={styles.body}>
        <span className={styles.category}>{category}</span>
        <h3 id={titleId} className={styles.name}>
          {name}
        </h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.meta}>
        <div className={styles.priceGroup}>
          <span className={styles.priceLabel}>Precio</span>
          <span className={styles.price}>{formatPrice(price)}</span>
        </div>
        <span className={statusClass} aria-live="polite">
          {inStock ? "Disponible" : "Agotado"}
        </span>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.button}
          onClick={() => onAdd(product)}
          disabled={!inStock}
          aria-label={`Agregar ${name} al pedido`}
        >
          {inStock ? "Agregar al pedido" : "Agotado"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
