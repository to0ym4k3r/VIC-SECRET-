"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const LOGO_VS = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg";

interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  collection: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  isNew: boolean;
  isOffer: boolean;
}

export default function ProductosPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [collection, setCollection] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [sort, setSort] = useState("");
  const [filters, setFilters] = useState<any>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (collection) params.set("collection", collection);
    if (color) params.set("color", color);
    if (size) params.set("size", size);
    if (sort) params.set("sort", sort);
    params.set("page", String(page));
    params.set("limit", "24");

    const res = await fetch(`/api/products?${params.toString()}`);
    const data = await res.json();
    setProducts(data.products);
    setTotal(data.total);
    setTotalPages(data.totalPages);
    setFilters(data.filters);
    setLoading(false);
  }, [search, category, collection, color, size, sort, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <>
      <header className="site-header">
        <div className="header-top">
          <div className="brand-logos">
            <Link href="/" aria-label="Victoria's Secret inicio">
              <img src={LOGO_VS} alt="Victoria's Secret" />
            </Link>
          </div>
          <div className="header-icons">
            <Link href="/buscar" aria-label="Buscar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      <main style={{ padding: "2rem 1rem", maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <h1 style={{ fontFamily: "var(--font-primary)", fontSize: "1.75rem", marginBottom: "1.5rem", color: "var(--color-dark)" }}>
          Productos
        </h1>

        {/* Search bar */}
        <div style={{ marginBottom: "1.5rem" }}>
          <input
            type="text"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-dark)" }}
          />
        </div>

        {/* Filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.5rem" }}>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} style={{ padding: "0.5rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", color: "var(--color-dark)" }}>
            <option value="">Todas las categorías</option>
            {filters?.categories?.map((c: string) => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>

          <select value={collection} onChange={(e) => { setCollection(e.target.value); setPage(1); }} style={{ padding: "0.5rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", color: "var(--color-dark)" }}>
            <option value="">Todas las colecciones</option>
            {filters?.collections?.map((c: string) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={color} onChange={(e) => { setColor(e.target.value); setPage(1); }} style={{ padding: "0.5rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", color: "var(--color-dark)" }}>
            <option value="">Todos los colores</option>
            {filters?.colors?.map((c: string) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={size} onChange={(e) => { setSize(e.target.value); setPage(1); }} style={{ padding: "0.5rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", color: "var(--color-dark)" }}>
            <option value="">Todas las tallas</option>
            {filters?.sizes?.map((s: string) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} style={{ padding: "0.5rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", color: "var(--color-dark)" }}>
            <option value="">Ordenar por</option>
            <option value="price_asc">Precio: menor a mayor</option>
            <option value="price_desc">Precio: mayor a menor</option>
            <option value="name_asc">Nombre A-Z</option>
            <option value="newest">Más nuevos</option>
          </select>
        </div>

        {/* Results count */}
        <p style={{ marginBottom: "1rem", color: "var(--color-gray-dark)", fontSize: "0.9rem" }}>
          {loading ? "Cargando..." : `${total} productos encontrados`}
        </p>

        {/* Product grid */}
        {loading ? (
          <p style={{ textAlign: "center", padding: "3rem", color: "var(--color-gray)" }}>Cargando productos...</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {products.map((product) => (
              <Link key={product.id} href={`/producto/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <article style={{ background: "var(--color-white)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-card)", transition: "transform 0.2s ease" }}>
                  <div style={{ background: "var(--color-light-gray-5)", padding: "1rem", display: "flex", alignItems: "center", justifyContent: "center", height: "240px" }}>
                    <img src={product.image} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} loading="lazy" />
                  </div>
                  <div style={{ padding: "0.75rem" }}>
                    {product.isNew && <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Nuevo</span>}
                    {product.isOffer && <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#c00", textTransform: "uppercase", letterSpacing: "0.05em", marginLeft: "0.5rem" }}>Oferta</span>}
                    <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "0.9rem", fontWeight: 600, margin: "0.25rem 0", color: "var(--color-dark)" }}>{product.name}</h3>
                    <p style={{ fontSize: "0.75rem", color: "var(--color-gray-dark)", margin: "0.25rem 0" }}>{product.collection}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem" }}>
                      <span style={{ fontFamily: "var(--font-primary)", fontWeight: 700, fontSize: "1rem", color: "var(--color-dark)" }}>S/ {product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span style={{ fontSize: "0.8rem", color: "var(--color-gray)", textDecoration: "line-through" }}>S/ {product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    {!product.inStock && <p style={{ fontSize: "0.75rem", color: "#c00", marginTop: "0.25rem" }}>Agotado</p>}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "2rem" }}>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{ padding: "0.5rem 1rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", background: "var(--color-white)", color: "var(--color-dark)", cursor: page === 1 ? "not-allowed" : "pointer", opacity: page === 1 ? 0.5 : 1 }}
            >
              Anterior
            </button>
            <span style={{ padding: "0.5rem 1rem", color: "var(--color-dark)", fontFamily: "var(--font-primary)" }}>
              Página {page} de {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{ padding: "0.5rem 1rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", background: "var(--color-white)", color: "var(--color-dark)", cursor: page === totalPages ? "not-allowed" : "pointer", opacity: page === totalPages ? 0.5 : 1 }}
            >
              Siguiente
            </button>
          </div>
        )}
      </main>
    </>
  );
}