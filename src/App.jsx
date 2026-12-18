import { useEffect, useState } from "react";
import { CATEGORIES, products } from "./data/products.js";
import styles from "./App.module.css";

const STORAGE_KEY = "liracam_order_v1";
const BASE_TITLE = "LIRACAM — Tienda de Snacks Andinos";

const loadInitialOrder = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const App = () => {
  // Estado dueño en App (R4 y R7 con inicializador desde localStorage)
  const [order, setOrder] = useState(loadInitialOrder);
  // Estado para filtro y búsqueda (R6)
  const [category, setCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  // Valores derivados calculados en el render (no se guardan en otro state)
  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      category === "Todos" || product.category === category;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const orderCount = order.reduce((total, item) => total + item.quantity, 0);

  // R7: Persistir el pedido en localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignorar si el navegador bloquea localStorage
    }
  }, [order]);

  // R7: Actualizar el título de la pestaña con limpieza
  useEffect(() => {
    document.title =
      orderCount > 0 ? `LIRACAM · ${orderCount} en tu pedido` : BASE_TITLE;
    return () => {
      document.title = BASE_TITLE;
    };
  }, [orderCount]);

  // R4: Reemplazar estado sin mutar (handlers listos para conectar a los componentes)
  const handleAddToOrder = (product) => {
    if (!product.inStock) return;
    setOrder((prevOrder) => {
      const existing = prevOrder.find((item) => item.product.id === product.id);
      if (existing) {
        return prevOrder.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevOrder, { product, quantity: 1 }];
    });
  };

  const handleRemoveFromOrder = (productId) => {
    setOrder((prevOrder) =>
      prevOrder
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleClearOrder = () => {
    setOrder([]);
  };

  return (
    <div className={styles.app}>
      {/* TODO (rama taller/order-summary): Reemplazar por <Header orderCount={orderCount} /> */}
      <header className={styles.baseHeader}>
        <div className={styles.baseHeaderInner}>
          <span className={styles.brand}>LIRACAM</span>
          <p className={styles.orderBadge} aria-live="polite">
            Pedido: {orderCount}
          </p>
        </div>
      </header>

      <main>
        <div className={styles.intro}>
          <h1 className={styles.title}>
            LIRACAM — Snacks y Sabores Tradicionales de la Sierra Ecuatoriana
          </h1>
          <p className={styles.subtitle}>
            Base inicial del proyecto lista para integrar los componentes del
            Equipo 1 (G1U1).
          </p>
        </div>

        {/* TODO (rama taller/category-filter): Integrar <CategoryFilter categories={CATEGORIES} selectedCategory={category} onSelectCategory={setCategory} /> y <SearchBox value={searchQuery} onChange={setSearchQuery} /> */}
        <div className={styles.slotNotice}>
          <p>
            Categorías disponibles ({CATEGORIES.length}):{" "}
            <strong>{category}</strong>
            {searchQuery !== "" ? ` · Búsqueda: "${searchQuery}"` : ""}
          </p>
          <div className={styles.slotActions}>
            <button
              type="button"
              className={styles.resetButton}
              onClick={() => {
                setCategory("Todos");
                setSearchQuery("");
              }}
            >
              Restablecer filtros
            </button>
          </div>
        </div>

        {/* TODO (rama taller/order-summary): Envolver con <Section title="Catálogo de productos"> */}
        {/* TODO (rama taller/product-card): Renderizar visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={handleAddToOrder} />) */}
        <section aria-label="Catálogo base">
          <h2 className={styles.sectionTitle}>
            Catálogo de productos ({visibleProducts.length})
          </h2>
          {visibleProducts.length > 0 ? (
            <ul className={styles.baseList}>
              {visibleProducts.map((product) => (
                <li key={product.id} className={styles.baseItem}>
                  <span>
                    {product.name} — ${product.price.toFixed(2)}
                    {!product.inStock ? " (Agotado)" : ""}
                  </span>
                  <button
                    type="button"
                    className={styles.addButton}
                    onClick={() => handleAddToOrder(product)}
                    disabled={!product.inStock}
                    aria-label={`Agregar ${product.name} al pedido`}
                  >
                    {product.inStock ? "Agregar" : "Agotado"}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>Sin resultados para los filtros actuales.</p>
          )}
        </section>

        {/* TODO (rama taller/order-summary): Reemplazar por <Section title="Tu pedido"><OrderSummary items={order} onRemove={handleRemoveFromOrder} onClear={handleClearOrder} /></Section> */}
        <section aria-label="Resumen base del pedido" className={styles.orderBox}>
          <h2 className={styles.sectionTitle}>Tu pedido</h2>
          {order.length > 0 ? (
            <>
              <ul className={styles.baseList}>
                {order.map(({ product, quantity }) => (
                  <li key={product.id} className={styles.baseItem}>
                    <span>
                      {product.name} × {quantity}
                    </span>
                    <button
                      type="button"
                      className={styles.resetButton}
                      onClick={() => handleRemoveFromOrder(product.id)}
                      aria-label={`Quitar una unidad de ${product.name}`}
                    >
                      Quitar 1
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.resetButton}
                onClick={handleClearOrder}
              >
                Vaciar pedido
              </button>
            </>
          ) : (
            <p>Tu pedido está vacío.</p>
          )}
        </section>
      </main>

      {/* TODO (rama taller/order-summary): Reemplazar por <Footer /> */}
      <footer className={styles.baseFooter}>
        <p>LIRACAM · Equipo 1 (G1U1) · Unidad 2: React</p>
      </footer>
    </div>
  );
};

export default App;
