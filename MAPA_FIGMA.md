# Mapa del diseño: de Figma a React

Equipo: Equipo 1 (G1U1) · Emprendimiento: **LIRACAM — Tienda de Snacks Andinos** · Figma:
- Design: https://www.figma.com/design/jBSppsMWkw5OztDO8pGJwK/LIRACAM-%7C-Prototipo-UI-UX-%7C-Tienda-de-Snacks-Andinos?node-id=4-2&t=uZwfo5sKebr9Q9pK-1
- Dev Mode: https://www.figma.com/design/jBSppsMWkw5OztDO8pGJwK/LIRACAM-%7C-Prototipo-UI-UX-%7C-Tienda-de-Snacks-Andinos?node-id=4-2&m=dev&t=uZwfo5sKebr9Q9pK-1
- Prototype: https://www.figma.com/proto/jBSppsMWkw5OztDO8pGJwK/LIRACAM-%7C-Prototipo-UI-UX-%7C-Tienda-de-Snacks-Andinos?node-id=4-2&t=uZwfo5sKebr9Q9pK-1

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `Inicio - Desktop` (`node-id=4-2`) | `App` | Portada de marca LIRACAM con beneficios andinos, filtros por categoría y buscador, catálogo de snacks y bebidas tradicionales con botón «Agregar al pedido» y resumen interactivo del pedido. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `Header` | `Header` | `orderCount: number` | No | No | Rashell Pinos (`@rashellpinos`) |
| `Section` (Beneficios / Catálogo / Pedido) | `Section` | `title: string`, `subtitle?: string`, `id?: string`, `children: ReactNode` | Sí | Sí (≥ 2 usos) | Rashell Pinos (`@rashellpinos`) |
| `CategoryFilter` | `CategoryFilter` | `categories: string[]`, `selectedCategory: string`, `onSelectCategory: function` | No | No | Camila Perrazo (`@CamilaPerrazo`) |
| `SearchBox` | `SearchBox` | `value: string`, `onChange: function` | No | No | Camila Perrazo (`@CamilaPerrazo`) |
| `ProductCard` | `ProductCard` | `product: object`, `onAdd: function` | No | Sí (6+ instancias) | Liliana Averos (`@lilibylili`) |
| `OrderSummary` | `OrderSummary` | `items: array`, `onRemove: function`, `onClear: function` | No | No | Rashell Pinos (`@rashellpinos`) |
| `Footer` | `Footer` | Ninguna | No | No | Rashell Pinos (`@rashellpinos`) |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | LIRACAM ofrece snacks saludables, bebidas ancestrales y repostería artesanal elaborados con superalimentos de la sierra ecuatoriana. Los 6 productos reales están en `src/data/products.js`. |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `product.id` (identificador estable único en texto, por ejemplo `"tostado-sal-marina"`). |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | Botón `<button type="button">` **«Agregar al pedido»** dentro de `ProductCard` (con nombre accesible propio que incluye el nombre del producto). |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | El estado `order` vive en **`App`**, que reemplaza el array sin mutarlo. Al agregar un producto, se incrementa el contador en `Header` y se actualiza la lista y subtotal en `OrderSummary` (con `aria-live="polite"`). |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `ProductCard` avisa con `onAdd(product)` hacia `App`; `Header` muestra `orderCount` y `OrderSummary` muestra el detalle con `onRemove` y `onClear`. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | 1) Producto con `inStock: false` muestra insignia **«Agotado»** y deshabilita el botón; 2) `ProductCard` muestra insignia **«Destacado»** si `featured` es `true`; 3) Si `visibleProducts.length === 0` se muestra **«Sin resultados»**; 4) Si `order.length === 0` en `OrderSummary` se muestra **«Tu pedido está vacío»**. |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | Botones de categoría en `CategoryFilter` con `aria-pressed={selectedCategory === cat}` y campo controlado en `SearchBox` con `<label htmlFor>` + `useId()`. La lista `visibleProducts` se calcula en el render de `App` con `.filter()`, nunca en otro `useState`. |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | En `App`: 1) `useEffect` actualiza `document.title` (`LIRACAM · N en tu pedido`) con dependencia `[orderCount]` y función de limpieza que restaura el título base; 2) `useEffect` guarda `order` en `localStorage` con dependencia `[order]` y se lee con inicializador en `useState(() => ...)`. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | `--color-bg: #F5F5F0`, `--color-surface: #FFFFFF`, `--color-brand: #4E6E2E`, `--color-brand-hover: #3D5724`, `--color-accent: #9A5520`, `--color-accent-hover: #7D4418`, `--color-footer: #22313F`, `--color-text: #1F2933`, `--color-muted: #52606D`, `--color-border: #D9E2EC`, `--color-focus: #1D4E89`, `--font-body: system-ui, "Segoe UI", Roboto, sans-serif`, `--space-xs..xl`, `--radius: 1rem`. |
| Qué Auto layout pasa a `flex` y cuál a `grid` | `flex`: barra superior (`Header`), botones de `CategoryFilter`, cuerpo interno y pie de `ProductCard`, filas de `OrderSummary` y `Footer`. `grid`: cuadrícula responsive del catálogo (`repeat(auto-fit, minmax(17rem, 1fr))`) y disposición principal. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | `App.module.css`, `Header.module.css`, `Section.module.css`, `CategoryFilter.module.css`, `SearchBox.module.css`, `ProductCard.module.css`, `OrderSummary.module.css`, `Footer.module.css` (todos con `className={styles.…}`). |
| Contraste del texto principal (DevTools) | `--color-text` (`#1F2933`) sobre `--color-surface` (`#FFFFFF`): **14.7:1**; `--color-muted` (`#52606D`) sobre `#FFFFFF`: **6.4:1**; `--color-brand` (`#4E6E2E`) con texto blanco: **5.84:1**; `--color-accent` (`#9A5520`) con texto blanco: **5.68:1** (todos ≥ 4.5:1 WCAG AA). |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | `CategoryFilter`, `SearchBox` (`@CamilaPerrazo`) | Bloque temporal `<div className={styles.slotNotice}>` en `App.jsx` con texto estático `Categorías disponibles` y botón `Restablecer filtros` | Componentes del negocio `CategoryFilter` (`fb19c48`) y `SearchBox` (`a6013a6`) integrados en `App.jsx` (`4fdb266`) |
| 2 | Props: el nombre del dato o un objeto | `CategoryFilter`, `SearchBox` (`@CamilaPerrazo`) | Sin props ni interfaz de filtro/búsqueda separada en `App.jsx` | `CategoryFilter({ categories, selectedCategory, onSelectCategory })` (`fb19c48`) y `SearchBox({ value, onChange })` (`a6013a6`) |
| 3 | Pureza: los datos llegan por props | `CategoryFilter`, `SearchBox` (`@CamilaPerrazo`) | `App.jsx` leía `CATEGORIES` directamente dentro del aviso `slotNotice` | Componentes puros: reciben `CATEGORIES`, `category`, `searchQuery` y callbacks por props sin importar `src/data/` (`fb19c48`, `a6013a6`, `4fdb266`) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `CategoryFilter` (`@CamilaPerrazo`) | No se renderizaban los botones de categoría (`Categorías disponibles ({CATEGORIES.length})`) | `categories.map((cat) => ...)` con `key={cat}` estable (nombres únicos de categoría) en `CategoryFilter.jsx` (`fb19c48`) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `CategoryFilter`, `SearchBox`, `App` (`@CamilaPerrazo`) | `<div className={styles.slotNotice}>` sin rol de búsqueda ni controles interactivos reales | `<div role="search">` en `App.jsx` (`4fdb266`), `<div role="group">` con `<button type="button">` en `CategoryFilter.jsx` (`fb19c48`) e `<input type="search">` con `<button type="button">` para limpiar en `SearchBox.jsx` (`a6013a6`) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `CategoryFilter`, `SearchBox`, `App` (`@CamilaPerrazo`) | Sin `aria-pressed`, sin `<label htmlFor>` ni `useId()`; mensaje `<p>Sin resultados para los filtros actuales.</p>` sin `role="status"` | `useId()` para `aria-labelledby` y `aria-pressed={selectedCategory === cat}` en `CategoryFilter.jsx` (`fb19c48`); `useId()` enlazando `<label htmlFor={inputId}>` e `<input id={inputId}>` + `aria-label="Limpiar búsqueda"` en `SearchBox.jsx` (`a6013a6`); vista «Sin resultados» con `role="status" aria-live="polite"` (`4fdb266`) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `CategoryFilter`, `SearchBox`, `App` (`@CamilaPerrazo`) | `visibleProducts.length > 0 ? ... : ...` mostraba solo un `<p>` genérico | Estado `category` y `searchQuery` sigue en su dueño `App`; `visibleProducts` calculado en el render con `.filter()` (sin `useState` extra); vista condicional «Sin resultados» con `visibleProducts.length === 0` sin dejar `0` suelto (`4fdb266`) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `CategoryFilter`, `SearchBox` (`@CamilaPerrazo`) | No existían `CategoryFilter.*` ni `SearchBox.*` en `src/components/` | `CategoryFilter.jsx` + `CategoryFilter.module.css` (`fb19c48`) y `SearchBox.jsx` + `SearchBox.module.css` (`a6013a6`) usando rutas `./` y exclusivamente variables `var(--...)` de `src/index.css` |
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | `Section`, `Header`, `OrderSummary`, `Footer` (`@rashellpinos`) | Bloques base en `App.jsx`: `<header className={styles.baseHeader}>`, `<section aria-label="Catálogo de productos">`, `<section aria-label="Resumen base del pedido" className={styles.orderBox}>` y `<footer className={styles.baseFooter}>` | Componentes del negocio `Section` (`c1f40ed`), `Header` (`fec6f5a`), `OrderSummary` y `Footer` (`ec84b6e`) conectados en `App.jsx` (`b3a535d`) |
| 2 | Props: el nombre del dato o un objeto | `Section`, `Header`, `OrderSummary`, `Footer` (`@rashellpinos`) | Sin props ni contratos separados para encabezado, secciones ni resumen de pedido | `Section({ title, subtitle, id, children })` (`c1f40ed`), `Header({ orderCount })` (`fec6f5a`), `OrderSummary({ items, onRemove, onClear })` y `Footer()` (`ec84b6e`) |
| 3 | Pureza: los datos llegan por props | `Section`, `Header`, `OrderSummary`, `Footer` (`@rashellpinos`) | `App.jsx` renderizaba directamente `order` y `orderCount` dentro de bloques temporales | Componentes puros: no importan `src/data/` ni `localStorage`; reciben datos y callbacks (`onRemove`, `onClear`) por props desde `App.jsx` (`b3a535d`) |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `Section`, `OrderSummary` (`@rashellpinos`) | `<section>` repetido manualmente sin componente contenedor; lista `<ul className={styles.baseList}>` incrustada en `App.jsx` | `Section` recibe y renderiza `{children}` y se reutiliza dos veces en `App.jsx` (Catálogo y Tu pedido) (`c1f40ed`, `b3a535d`); `OrderSummary` usa `items.map(...)` con `key={product.id}` estable (`ec84b6e`) |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | `Section`, `Header`, `OrderSummary`, `Footer` (`@rashellpinos`) | `<header>` sin `<nav>` ni enlaces de salto; `<footer>` básico sin NRC; resumen sin subtotal ni estructura de totales | `<header>` con `<nav aria-label="Navegación principal">` y enlaces `#catalogo` / `#pedido` (`fec6f5a`); `<section>` con `<h2>` (`c1f40ed`); `<ul>` + `<button type="button">` en `OrderSummary` y `<footer>` con créditos Equipo 1 (G1U1) · NRC 36643 (`ec84b6e`) |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `Section`, `Header`, `OrderSummary` (`@rashellpinos`) | `<section aria-label="...">` sin `useId()`; `aria-live="polite"` solo en `<p>Pedido: {orderCount}</p>`; botón «Vaciar pedido» sin `aria-label` | `Section` genera el `id` del `<h2>` con `useId()` y lo enlaza con `aria-labelledby` (`c1f40ed`); `Header` anuncia cambios con `aria-live="polite"` y `aria-atomic="true"` (`fec6f5a`); `OrderSummary` usa `aria-live="polite"`, `role="status"` en estado vacío y `aria-label` propio por producto en cada botón «Quitar 1» (`ec84b6e`) |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | `OrderSummary`, `App` (`@rashellpinos`) | Resumen base sin cálculo de subtotal ni total de unidades; bloques `TODO (rama taller/order-summary)` en `App.jsx` | Estado `order` permanece en `App` junto con los `useEffect` de `localStorage` y `document.title` (con limpieza) (`b3a535d`); `OrderSummary` calcula `subtotal` y `totalUnits` en el render (USD `es-EC`, sin `useState` extra) y muestra «Tu pedido está vacío» cuando `items.length === 0` (`ec84b6e`) |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `Section`, `Header`, `OrderSummary`, `Footer` (`@rashellpinos`) | No existían `Section.*`, `Header.*`, `OrderSummary.*` ni `Footer.*` en `src/components/` | Un archivo `.jsx` y un `.module.css` por componente con rutas `./` y exclusivamente variables `var(--...)` de `src/index.css` (`c1f40ed`, `fec6f5a`, `ec84b6e`) |
