import { useEffect, useState } from "react";
import { CATEGORIES, products } from "./data/products.js";
import ProductCard from "./components/ProductCard.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import SearchBox from "./components/SearchBox.jsx";
import Header from "./components/Header.jsx";
import Section from "./components/Section.jsx";
import OrderSummary from "./components/OrderSummary.jsx";
import Footer from "./components/Footer.jsx";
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

  const handleResetFilters = () => {
    setCategory("Todos");
    setSearchQuery("");
  };

  return (
    <div className={styles.app}>
      <Header orderCount={orderCount} />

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

        <div
          className={styles.controlsBar}
          role="search"
          aria-label="Filtrar y buscar productos"
        >
          <CategoryFilter
            categories={CATEGORIES}
            selectedCategory={category}
            onSelectCategory={setCategory}
          />
          <SearchBox value={searchQuery} onChange={setSearchQuery} />
        </div>

        <Section
          id="catalogo"
          title={`Catálogo de productos (${visibleProducts.length})`}
          subtitle="Snacks saludables, bebidas ancestrales y repostería artesanal de la sierra ecuatoriana."
        >
          {visibleProducts.length === 0 ? (
            <div
              className={styles.emptyState}
              role="status"
              aria-live="polite"
            >
              <h3 className={styles.emptyTitle}>Sin resultados</h3>
              <p className={styles.emptyText}>
                No encontramos productos que coincidan con la categoría{" "}
                <strong>{category}</strong>
                {searchQuery.trim() !== ""
                  ? ` y la búsqueda "${searchQuery.trim()}"`
                  : ""}
                .
              </p>
              <button
                type="button"
                className={styles.resetButton}
                onClick={handleResetFilters}
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className={styles.catalogGrid}>
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={handleAddToOrder}
                />
              ))}
            </div>
          )}
        </Section>

        <Section
          id="pedido"
          title="Tu pedido"
          subtitle="Revisa los productos agregados antes de confirmar tu orden."
        >
          <OrderSummary
            items={order}
            onRemove={handleRemoveFromOrder}
            onClear={handleClearOrder}
          />
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
