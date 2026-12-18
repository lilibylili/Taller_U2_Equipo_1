import styles from "./OrderSummary.module.css";

const formatPrice = (price) =>
  new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
  }).format(price);

const OrderSummary = ({ items, onRemove, onClear }) => {
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const totalUnits = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={styles.container} aria-live="polite" aria-atomic="false">
      {items.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <p className={styles.emptyTitle}>Tu pedido está vacío</p>
          <p className={styles.emptyText}>
            Agrega snacks, bebidas ancestrales o repostería artesanal desde el
            catálogo para calcular tu subtotal.
          </p>
          <a href="#catalogo" className={styles.emptyLink}>
            Explorar catálogo
          </a>
        </div>
      ) : (
        <div className={styles.summary}>
          <ul className={styles.list}>
            {items.map((item) => {
              const { product, quantity } = item;
              const lineSubtotal = product.price * quantity;

              return (
                <li key={product.id} className={styles.item}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{product.name}</span>
                    <span className={styles.itemMeta}>
                      {formatPrice(product.price)} × {quantity}
                    </span>
                  </div>

                  <div className={styles.itemActions}>
                    <span className={styles.itemTotal}>
                      {formatPrice(lineSubtotal)}
                    </span>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => onRemove(product.id)}
                      aria-label={`Quitar una unidad de ${product.name}`}
                    >
                      Quitar 1
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className={styles.footer}>
            <div className={styles.totals}>
              <span className={styles.unitsLabel}>
                {totalUnits === 1
                  ? "1 unidad seleccionada"
                  : `${totalUnits} unidades seleccionadas`}
              </span>
              <p className={styles.subtotalRow}>
                <span>Subtotal</span>
                <strong className={styles.subtotalAmount}>
                  {formatPrice(subtotal)}
                </strong>
              </p>
            </div>

            <button
              type="button"
              className={styles.clearButton}
              onClick={onClear}
              aria-label="Vaciar todo el pedido"
            >
              Vaciar pedido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;
