"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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

function BuscarContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const doSearch = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    const res = await fetch(`/api/products?search=${encodeURIComponent(q)}&limit=48`);
    const data = await res.json();
    setProducts(data.products);
    setTotal(data.total);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (initialQuery) {
      doSearch(initialQuery);
    }
  }, [initialQuery, doSearch]);

  return (
    <>
      <header className="site-header">
        <div className="header-top">
          <div className="brand-logos">
            <Link href="/" aria-label="Victoria's Secret inicio">
              <img src={LOGO_VS} alt="Victoria's Secret" />
            </Link>
          </div>
        </div>
      </header>

      <main style={{ padding: "2rem 1rem", maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <h1 style={{ fontFamily: "var(--font-primary)", fontSize: "1.75rem", marginBottom: "1.5rem", color: "var(--color-dark)" }}>
          Buscar
        </h1>

        <form onSubmit={(e) => { e.preventDefault(); doSearch(query); }} style={{ marginBottom: "1.5rem", display: "flex", gap: "0.5rem" }}>
          <input
            type="text"
            placeholder="Buscar productos, categorías, colecciones..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, padding: "0.75rem 1rem", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-body)", fontSize: "1rem", color: "var(--color-dark)" }}
          />
          <button type="submit" style={{ padding: "0.75rem 1.5rem", background: "var(--color-dark)", color: "var(--color-white)", border: "none", borderRadius: "var(--radius-md)", fontFamily: "var(--font-primary)", fontWeight: 600, cursor: "pointer" }}>
            Buscar
          </button>
        </form>

        {loading && <p style={{ textAlign: "center", padding: "2rem", color: "var(--color-gray)" }}>Buscando...</p>}

        {!loading && products.length > 0 && (
          <>
            <p style={{ marginBottom: "1rem", color: "var(--color-gray-dark)", fontSize: "0.9rem" }}>
              {total} resultado(s) para &quot;{query}&quot;
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.5rem" }}>
              {products.map((product) => (
                <Link key={product.id} href={`/producto/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <article style={{ background: "var(--color-white)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-card)" }}>
                    <div style={{ background: "var(--color-light-gray-5)", padding: "1rem", display: "flex", alignItems: "center", justifyContent: "center", height: "200px" }}>
                      <img src={product.image} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} loading="lazy" />
                    </div>
                    <div style={{ padding: "0.75rem" }}>
                      <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "0.9rem", fontWeight: 600, margin: "0.25rem 0", color: "var(--color-dark)" }}>{product.name}</h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem" }}>
                        <span style={{ fontFamily: "var(--font-primary)", fontWeight: 700, fontSize: "1rem", color: "var(--color-dark)" }}>S/ {product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span style={{ fontSize: "0.8rem", color: "var(--color-gray)", textDecoration: "line-through" }}>S/ {product.originalPrice.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </>
        )}

        {!loading && query && products.length === 0 && (
          <p style={{ textAlign: "center", padding: "3rem", color: "var(--color-gray)" }}>
            No se encontraron resultados para &quot;{query}&quot;
          </p>
        )}
      </main>
    </>
  );
}

export default function BuscarPage() {
  return (
    <Suspense fallback={<p style={{ textAlign: "center", padding: "3rem" }}>Cargando...</p>}>
      <BuscarContent />
    </Suspense>
  );
}