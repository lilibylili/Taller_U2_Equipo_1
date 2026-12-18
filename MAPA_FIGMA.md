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
| `Header` | `Header` | `orderCount: number` | No | No | Rashell Pinos (`@rashell-pinos`) |
| `Section` (Beneficios / Catálogo / Pedido) | `Section` | `title: string`, `subtitle?: string`, `id?: string`, `children: ReactNode` | Sí | Sí (≥ 2 usos) | Rashell Pinos (`@rashell-pinos`) |
| `CategoryFilter` | `CategoryFilter` | `categories: string[]`, `selectedCategory: string`, `onSelectCategory: function` | No | No | Camila Perrazo (`@CamilaPerrazo`) |
| `SearchBox` | `SearchBox` | `value: string`, `onChange: function` | No | No | Camila Perrazo (`@CamilaPerrazo`) |
| `ProductCard` | `ProductCard` | `product: object`, `onAdd: function` | No | Sí (6+ instancias) | Liliana Averos (`@lilibylili`) |
| `OrderSummary` | `OrderSummary` | `items: array`, `onRemove: function`, `onClear: function` | No | No | Rashell Pinos (`@rashell-pinos`) |
| `Footer` | `Footer` | Ninguna | No | No | Rashell Pinos (`@rashell-pinos`) |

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
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | *Por completar al revisar cada PR* | | |
| 2 | Props: el nombre del dato o un objeto | *Por completar al revisar cada PR* | | |
| 3 | Pureza: los datos llegan por props | *Por completar al revisar cada PR* | | |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | *Por completar al revisar cada PR* | | |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | *Por completar al revisar cada PR* | | |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | *Por completar al revisar cada PR* | | |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | *Por completar al revisar cada PR* | | |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | *Por completar al revisar cada PR* | | |
