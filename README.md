# Victoria's Secret Perú — Full-Stack Store

## Descripción

Réplica completa (frontend + backend + base de datos + pasarela de pago) de la tienda
online de Victoria's Secret Perú (https://www.victoriassecret.pe/).

Proyecto construido con Next.js 16 (App Router), React 19, TypeScript, PostgreSQL 16 y
Stripe. Incluye catálogo con filtros, búsqueda, carrito persistido en base de datos,
checkout y una capa de proveedores de pago extensible.

---

## Estructura del proyecto

```
vic-secret/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Home (carousel, promos, footer)
│   │   ├── layout.tsx                  # Layout raíz + metadata
│   │   ├── globals.css                 # Design tokens + estilos (CSS puro)
│   │   ├── productos/page.tsx          # Listado con filtros + paginación
│   │   ├── producto/[id]/page.tsx      # Detalle de producto (ruta dinámica)
│   │   ├── buscar/page.tsx             # Búsqueda full-text
│   │   ├── carrito/page.tsx            # Carrito de compras
│   │   ├── checkout/success/page.tsx   # Confirmación de pago
│   │   └── api/
│   │       ├── products/route.ts       # GET /api/products (filtros + paginación)
│   │       ├── products/[id]/route.ts  # GET /api/products/:id
│   │       ├── cart/route.ts           # GET/POST/PUT/DELETE /api/cart
│   │       └── checkout/route.ts       # POST /api/checkout (proveedor de pago)
│   ├── components/
│   │   └── AddToCart.tsx               # Componente cliente para agregar al carrito
│   ├── data/
│   │   └── products.ts                 # Queries reales a PostgreSQL
│   ├── lib/
│   │   ├── db.ts                       # Pool de conexión PostgreSQL
│   │   ├── auth.ts                     # JWT, cookies y rate limiting
│   │   ├── security.ts                 # Utilidades de seguridad
│   │   ├── validation.ts               # Esquemas de validación
│   │   └── payments/                   # Stripe, Mercado Pago, Culqi y custom
│   └── types/
│       └── pg.d.ts                     # Declaraciones de tipos para pg
├── scripts/
│   └── seed.ts                         # Script de seed (120 productos)
├── sql/
│   └── schema.sql                      # Schema completo de PostgreSQL
├── public/                             # Assets estáticos
├── docker-compose.yml                  # PostgreSQL 16 local (puerto 5433)
├── .env.example                        # Plantilla de variables de entorno
├── next.config.ts                      # Configuración de Next.js
├── package.json
└── README.md                           # Este archivo
```

---

## Requisitos previos

- **Node.js** >= 20 (probado con Node 24)
- **npm** >= 10
- **Docker Desktop** (recomendado para levantar PostgreSQL sin instalar nada más)
- Alternativa: **PostgreSQL 16** accesible por red

---

## Instalación y ejecución

### 1. Base de datos

La forma más simple es usar el `docker-compose.yml` incluido. Crea la base `vs_store`
en el puerto **5433** y aplica `sql/schema.sql` automáticamente la primera vez:

```bash
docker compose up -d
```

Verificar que el contenedor esté sano:

```bash
docker compose ps
```

Si ya tenés un PostgreSQL 16 propio en el puerto 5433, podés omitir el compose y crear
la base manualmente:

```bash
docker exec -i <contenedor> psql -U taller -d postgres -c "CREATE DATABASE vs_store;"
Get-Content "sql/schema.sql" | docker exec -i <contenedor> psql -U taller -d vs_store
```

### 2. Variables de entorno

Copiá la plantilla y completá lo que necesites:

```powershell
Copy-Item .env.example .env
```

```bash
# bash / macOS / Linux
cp .env.example .env
```

Mínimo para desarrollo local:

```env
DATABASE_URL="postgresql://taller:taller@localhost:5433/vs_store"
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

`.env.example` documenta el resto de las variables (JWT y proveedores de pago).

> **Seguridad**: `.env` no debe versionarse. Si el repositorio ya contiene un `.env`
> commiteado, no agregues secretos reales ahí: rotá las claves y eliminá el archivo del
> historial con `git filter-repo` o BFG cuando el dueño lo decida.

### 3. Dependencias

```bash
npm install
```

Si npm 11 falla con `Invalid Version:` al instalar, es un problema del lockfile viejo.
Borrá `package-lock.json` y `node_modules`, y volvé a ejecutar `npm install`; el
`package-lock.json` actual ya está regenerado y es válido.

### 4. Datos de prueba

```bash
npm run seed
```

El seed inserta categorías, colecciones, tallas, colores y 120 productos. Está pensado
para una base limpia; si lo corrés dos veces, los slugs de producto se repiten.

### 5. Ejecutar

```bash
npm run dev
# → http://localhost:3000
```

Build de producción:

```bash
npm run build
npm start
```

---

## Design System (del digest original)

| Token | Valor |
|---|---|
| Color principal | `#221d1d` (dark) |
| Color acento | `#4e3844` (plum) |
| Color rosa | `#f9e2e7` |
| Color crema | `#f4ebdd` |
| Fuente principal | Calibre (fallback: system fonts) |
| Fuente body | avenir, helvetica, arial |
| Breakpoints | 20em, 40em, 64em, 80em, 1024px |
| Container max | 75rem |
| Shadow | 0 4px 10px rgba(0,0,0,.15) |

Todos los tokens están definidos como CSS custom properties en `src/app/globals.css`.
El stylesheet es CSS puro: no usa directivas de Tailwind, por eso `next.config.ts` no
configura un loader adicional.

---

## API Endpoints

### Productos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/products` | Listado con filtros y paginación |
| GET | `/api/products/:id` | Detalle por ID o slug |

**Query params para `/api/products`:**

- `search` / `q` — búsqueda full-text
- `category` — categoría (bras, panties, fragancias, pijamas, accesorios, beauty)
- `collection` — colección (T-Shirt, Glamour, Cotton, etc.)
- `color` — color (Negro, Blanco, Rosa, etc.)
- `size` — talla (32A, S, M, L, etc.)
- `priceMin` / `priceMax` — rango de precio
- `isNew` — solo nuevos (true/false)
- `isOffer` — solo ofertas (true/false)
- `sort` — price_asc, price_desc, name_asc, newest
- `page` — número de página (default: 1)
- `limit` — items por página (default: 24)

### Carrito

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/cart` | Obtener items del carrito |
| POST | `/api/cart` | Agregar item (productId, size, color, quantity) |
| PUT | `/api/cart` | Actualizar cantidad (itemId, quantity) |
| DELETE | `/api/cart?itemId=X` | Eliminar item |

### Checkout

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/checkout` | Crear sesión de pago con el proveedor activo |

El proveedor se elige con `PAYMENT_PROVIDER` (`stripe`, `mercadopago`, `culqi` o
`custom`). Si la variable no está definida, se usa Stripe.

---

## Rutas del frontend

| Ruta | Descripción |
|---|---|
| `/` | Home |
| `/productos` | Listado de productos con filtros |
| `/producto/:id` | Detalle de producto (ruta dinámica) |
| `/buscar` | Búsqueda full-text |
| `/carrito` | Carrito de compras |
| `/checkout/success` | Confirmación de pago |

---

## Etapa de Stripe / pasarela de pago — punto de retoma

### Estado actual

La integración de Stripe está implementada pero no activada porque faltan las claves API.

### Archivos involucrados

- `src/app/api/checkout/route.ts` — endpoint que crea la sesión de pago
- `src/app/carrito/page.tsx` — botón de pago que llama al endpoint
- `src/app/checkout/success/page.tsx` — página de confirmación posterior al pago
- `src/lib/payments/` — proveedores intercambiables

### Qué falta para activar

1. Agregar al `.env`:

   ```env
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

2. Obtener las claves en https://dashboard.stripe.com/apikeys
3. Reiniciar el servidor: `npm run dev`

### Cómo funciona el flujo

1. El usuario agrega productos al carrito y se guardan en PostgreSQL (`cart_items`).
2. El usuario hace clic en pagar en `/carrito`.
3. El frontend llama a `POST /api/checkout`.
4. El backend crea una sesión de checkout con el proveedor activo.
5. El backend retorna la URL de pago.
6. El frontend redirige al usuario.
7. El usuario paga.
8. El proveedor redirige a `/checkout/success?session_id=...`.

### Para producción

- Cambiar las claves de test por las de producción.
- Configurar el webhook del proveedor para confirmar pagos.
- Actualizar stock después del pago.
- Crear la orden en las tablas `orders` / `order_items`.

---

## Base de datos — Schema

### Tablas principales

| Tabla | Descripción |
|---|---|
| `categories` | Categorías (bras, panties, fragancias, etc.) |
| `collections` | Colecciones (T-Shirt, Glamour, Cotton, etc.) |
| `products` | Productos (nombre, precio, imagen, stock, etc.) |
| `sizes` | Tallas (32A, S, M, L, etc.) |
| `colors` | Colores (Negro, Blanco, Rosa, etc.) |
| `product_sizes` | Relación N:M productos ↔ tallas |
| `product_colors` | Relación N:M productos ↔ colores |
| `users` | Usuarios (email, password_hash, name) |
| `carts` | Carritos (user_id o session_id) |
| `cart_items` | Items del carrito (producto, talla, color, cantidad) |
| `orders` | Órdenes de compra |
| `order_items` | Items de cada orden |

### Comandos útiles

```bash
# Ver productos
docker compose exec db psql -U taller -d vs_store -c "SELECT id, name, price FROM products LIMIT 10;"

# Contar productos
docker compose exec db psql -U taller -d vs_store -c "SELECT COUNT(*) FROM products;"

# Ver carritos
docker compose exec db psql -U taller -d vs_store -c "SELECT * FROM carts;"

# Ver items del carrito
docker compose exec db psql -U taller -d vs_store -c "SELECT * FROM cart_items;"

# Resetear base de datos
docker compose exec db psql -U taller -d vs_store -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
Get-Content "sql/schema.sql" | docker compose exec -T db psql -U taller -d vs_store
npm run seed
```

---

## Problemas conocidos

- **npm 11 / `Invalid Version:`** — locks viejos con nodos incompletos de `es-abstract`.
  El lock de este repositorio ya fue regenerado; si aparece, borrá `package-lock.json`
  y `node_modules` y volvé a instalar.
- **`tsx` / `Error parsing package.json`** — el `package.json` debe estar en UTF-8 sin
  BOM. Este repositorio ya está corregido.
- **Puerto 5433 ocupado** — cambiá el mapeo en `docker-compose.yml`
  (`"5434:5432"`) y ajustá `DATABASE_URL` en consecuencia.
- **Seed duplicado** — el seed está pensado para una base limpia. Para reiniciar:
  `docker compose down -v && docker compose up -d && npm run seed`.

---

## Próximos pasos sugeridos

1. Activar el proveedor de pago con claves reales y probar el checkout.
2. Implementar el webhook de confirmación de pagos.
3. Autenticación completa con NextAuth o JWT.
4. Panel de administración con CRUD de productos.
5. Reemplazar las URLs de VTEX por imágenes propias.
6. Deploy en Vercel + Supabase/Neon (PostgreSQL cloud).

---

## Créditos

- Design tokens y assets extraídos de https://www.victoriassecret.pe/ mediante scraping
  (web-digest).
- Replicado y extendido con backend full-stack.
- Fecha: Noviembre 2026.
