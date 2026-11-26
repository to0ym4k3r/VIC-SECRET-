# Victoria's Secret Perú — Full-Stack Store

## Descripción

Replica completa (frontend + backend + base de datos + pasarela de pago) de la tienda online de Victoria's Secret Perú (https://www.victoriassecret.pe/).

Proyecto construido con Next.js 16 (App Router), React 19, TypeScript, PostgreSQL 16 y Stripe.

---

## Estructura del proyecto

```
vs-store/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Home (carousel, promos, footer)
│   │   ├── layout.tsx                  # Layout raíz + metadata
│   │   ├── globals.css                 # Design tokens + estilos (del digest original)
│   │   ├── productos/page.tsx          # Listado con filtros + paginación
│   │   ├── producto/[id]/page.tsx      # Detalle de producto (ruta dinámica)
│   │   ├── buscar/page.tsx             # Búsqueda full-text
│   │   ├── carrito/page.tsx            # Carrito de compras
│   │   ├── checkout/success/page.tsx   # Confirmación de pago
│   │   └── api/
│   │       ├── products/route.ts       # GET /api/products (filtros + paginación)
│   │       ├── products/[id]/route.ts  # GET /api/products/:id
│   │       ├── cart/route.ts           # GET/POST/PUT/DELETE /api/cart
│   │       └── checkout/route.ts       # POST /api/checkout (Stripe)
│   ├── components/
│   │   └── AddToCart.tsx               # Componente cliente para agregar al carrito
│   ├── data/
│   │   └── products.ts                 # Queries reales a PostgreSQL
│   ├── lib/
│   │   └── db.ts                       # Pool de conexión PostgreSQL
│   └── types/
│       └── pg.d.ts                     # Declaraciones de tipos para pg
├── scripts/
│   └── seed.ts                         # Script de seed (120 productos)
├── sql/
│   └── schema.sql                      # Schema completo de PostgreSQL
├── .env                                # Variables de entorno (NO commitear)
├── next.config.ts                      # Configuración de Next.js
├── package.json
└── README.md                           # Este archivo
```

---

## Requisitos previos

- **Node.js** >= 20
- **Docker Desktop** (para PostgreSQL)
- **PostgreSQL 16** (corriendo en Docker, puerto 5433)

---

## Instalación y ejecución

### 1. Base de datos

```bash
# El contenedor PostgreSQL ya existe (taller-os-postgres)
# Crear la base de datos vs_store:
docker exec taller-os-postgres psql -U taller -d taller_os -c "CREATE DATABASE vs_store;"

# Ejecutar el schema:
Get-Content "sql/schema.sql" | docker exec -i taller-os-postgres psql -U taller -d vs_store

# Seedear productos:
npx tsx scripts/seed.ts
```

### 2. Variables de entorno

Crear archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL="postgresql://taller:taller@localhost:5433/vs_store"
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3. Dependencias

```bash
npm install
```

> **Nota**: `pg` y `stripe` se instalaron manualmente (tarball) por un problema de npm con `array-includes`. Si necesitas reinstalar, descarga los tarballs desde el registry de npm.

### 4. Ejecutar

```bash
npm run dev
# → http://localhost:3000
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

### Checkout (Stripe)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/checkout` | Crear sesión de pago en Stripe |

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

## ⚠️ ETAPA DE STRIPE / PASARELA DE PAGO — PUNTO DE RETOMA

### Estado actual
La integración de Stripe está **implementada pero NO activada** porque faltan las claves API.

### Archivos involucrados
- `src/app/api/checkout/route.ts` — Endpoint que crea la sesión de Stripe Checkout
- `src/app/carrito/page.tsx` — Botón "Pagar con Stripe" que llama al endpoint
- `src/app/checkout/success/page.tsx` — Página de confirmación post-pago

### Qué falta para activar
1. Agregar al `.env`:
   ```env
   STRIPE_SECRET_KEY=sk_test_... (o sk_live_...)
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_... (o pk_live_...)
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```
2. Obtener las claves en: https://dashboard.stripe.com/apikeys
3. Reiniciar el servidor: `npm run dev`

### Cómo funciona el flujo
1. Usuario agrega productos al carrito → se guardan en PostgreSQL (tabla `cart_items`)
2. Usuario hace clic en "Pagar con Stripe" en `/carrito`
3. Frontend llama a `POST /api/checkout`
4. Backend crea una Stripe Checkout Session con los items del carrito
5. Backend retorna la URL de Stripe Checkout
6. Frontend redirige al usuario a Stripe
7. Usuario paga en Stripe
8. Stripe redirige a `/checkout/success?session_id=...`

### Para producción
- Cambiar `sk_test_` → `sk_live_` y `pk_test_` → `pk_live_`
- Configurar webhook de Stripe para confirmar pagos (`/api/webhooks/stripe`)
- Implementar actualización de stock post-pago
- Implementar creación de orden en la tabla `orders`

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
| `cart_items` | Items del carrito (product, size, color, quantity) |
| `orders` | Órdenes de compra |
| `order_items` | Items de cada orden |

### Comandos útiles

```bash
# Ver productos
docker exec taller-os-postgres psql -U taller -d vs_store -c "SELECT id, name, price FROM products LIMIT 10;"

# Contar productos
docker exec taller-os-postgres psql -U taller -d vs_store -c "SELECT COUNT(*) FROM products;"

# Ver carritos
docker exec taller-os-postgres psql -U taller -d vs_store -c "SELECT * FROM carts;"

# Ver items del carrito
docker exec taller-os-postgres psql -U taller -d vs_store -c "SELECT * FROM cart_items;"

# Resetear base de datos
docker exec taller-os-postgres psql -U taller -d vs_store -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
Get-Content "sql/schema.sql" | docker exec -i taller-os-postgres psql -U taller -d vs_store
npx tsx scripts/seed.ts
```

---

## Dependencias instaladas manualmente

Por un problema de npm con `array-includes`, las siguientes dependencias se instalaron descargando tarballs del registry:

- `pg` (8.13.0) + dependencias (pg-pool, pg-protocol, pg-types, pgpass, pg-connection-string, postgres-array, postgres-bytea, postgres-date, postgres-interval, postgres-range, obuf, pg-int8, pg-numeric)
- `stripe` (23.1.0)

Para reinstalar en otra máquina, descargar los `.tgz` desde `https://registry.npmjs.org/<package>/-/ <package>-<version>.tgz`.

---

## Próximos pasos sugeridos

1. **Activar Stripe** — agregar claves al `.env` y probar checkout
2. **Webhook de Stripe** — `POST /api/webhooks/stripe` para confirmar pagos
3. **Autenticación** — NextAuth o JWT para usuarios
4. **Panel de admin** — CRUD de productos
5. **Imágenes reales** — reemplazar URLs de VTEX con imágenes propias
6. **Deploy** — Vercel + Supabase/Neon (PostgreSQL cloud)

---

## Créditos

- Design tokens y assets extraídos de https://www.victoriassecret.pe/ mediante scraping (web-digest)
- Replicado y extendido con backend full-stack
- Fecha: Noviembre 2026