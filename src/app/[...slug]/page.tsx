import Link from "next/link";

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

async function fetchProducts(slug: string): Promise<Product[]> {
  try {
    const p = new URLSearchParams();
    const lower = slug.toLowerCase();
    if (lower.includes("bra")) p.set("category", "bras");
    else if (lower.includes("pant")) p.set("category", "panties");
    else if (lower.includes("regalo") || lower.includes("gift")) p.set("isOffer", "true");
    else if (lower.includes("nuevo") || lower.includes("new")) p.set("isNew", "true");
    p.set("limit", "24");
    const res = await fetch(`http://localhost:3000/api/products?${p.toString()}`, { cache: "no-store" });
    const data = await res.json();
    return data.products || [];
  } catch {
    return [];
  }
}

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolved = await params;
  const slug = (resolved.slug || []).join("/");
  const title = slug
    .split("/")
    .map((s) => decodeURIComponent(s).replace(/-/g, " "))
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" / ") || "Victoria's Secret";

  const products = await fetchProducts(slug);

  return (
    <main style={{ padding: "2rem 1rem", maxWidth: "var(--container-max)", margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-primary)", fontSize: "1.75rem", marginBottom: "1.5rem", color: "var(--color-dark)" }}>
        {title} 🎄
      </h1>
      <p style={{ marginBottom: "1.5rem", color: "var(--color-gray-dark)" }}>
        Colección navideña Victoria's Secret
      </p>

      {products.length === 0 ? (
        <p style={{ textAlign: "center", padding: "3rem", color: "var(--color-gray)" }}>No hay productos en esta sección por ahora.</p>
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
                  <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "0.9rem", fontWeight: 600, margin: "0.25rem 0", color: "var(--color-dark)" }}>{product.name}</h3>
                  <p style={{ fontSize: "0.75rem", color: "var(--color-gray-dark)", margin: "0.25rem 0" }}>{product.collection}</p>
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
      )}

      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <Link href="/productos" style={{ display: "inline-block", padding: "0.75rem 2rem", background: "var(--color-dark)", color: "var(--color-white)", fontFamily: "var(--font-primary)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: "var(--radius-md)" }}>
          Ver todos los productos
        </Link>
      </div>
    </main>
  );
}
