import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/data/products";
import AddToCart from "@/components/AddToCart";



const LOGO_VS = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(Number(id));

  if (!product) {
    notFound();
  }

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
        <nav style={{ marginBottom: "1.5rem", fontSize: "0.85rem", color: "var(--color-gray-dark)" }}>
          <Link href="/" style={{ color: "var(--color-gray-dark)" }}>Inicio</Link>
          {" / "}
          <Link href="/productos" style={{ color: "var(--color-gray-dark)" }}>Productos</Link>
          {" / "}
          <span style={{ color: "var(--color-dark)" }}>{product.name}</span>
        </nav>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "start" }}>
          {/* Image */}
          <div style={{ background: "var(--color-light-gray-5)", borderRadius: "var(--radius-md)", padding: "2rem", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
            <img src={product.image} alt={product.name} style={{ maxWidth: "100%", maxHeight: "400px", objectFit: "contain" }} />
          </div>

          {/* Details */}
          <div>
            {product.isNew && <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Nuevo</span>}
            {product.isOffer && <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#c00", textTransform: "uppercase", letterSpacing: "0.05em", marginLeft: "0.5rem" }}>Oferta</span>}

            <h1 style={{ fontFamily: "var(--font-primary)", fontSize: "1.5rem", fontWeight: 700, margin: "0.5rem 0", color: "var(--color-dark)" }}>
              {product.name}
            </h1>

            <p style={{ color: "var(--color-gray-dark)", fontSize: "0.9rem", marginBottom: "1rem" }}>
              Colección: {product.collection} | Categoría: {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <span style={{ fontFamily: "var(--font-primary)", fontWeight: 700, fontSize: "1.5rem", color: "var(--color-dark)" }}>
                S/ {product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: "1rem", color: "var(--color-gray)", textDecoration: "line-through" }}>
                  S/ {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p style={{ color: "var(--color-dark)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
              {product.description}
            </p>

            <AddToCart
              productId={product.id}
              sizes={product.sizes}
              colors={product.colors}
              inStock={product.inStock}
            />
          </div>
        </div>
      </main>
    </>
  );
}