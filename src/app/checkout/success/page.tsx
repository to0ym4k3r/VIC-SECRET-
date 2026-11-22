import Link from "next/link";

const LOGO_VS = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg";

export default function CheckoutSuccessPage() {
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

      <main style={{ padding: "4rem 1rem", maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>✅</div>
        <h1 style={{ fontFamily: "var(--font-primary)", fontSize: "1.75rem", fontWeight: 700, color: "var(--color-dark)", marginBottom: "1rem" }}>
          ¡Pago exitoso!
        </h1>
        <p style={{ color: "var(--color-gray-dark)", marginBottom: "2rem", lineHeight: 1.6 }}>
          Tu pedido ha sido procesado correctamente. Recibirás un correo de confirmación con los detalles de tu compra.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link href="/productos" style={{ display: "inline-block", padding: "0.75rem 2rem", background: "var(--color-dark)", color: "var(--color-white)", fontFamily: "var(--font-primary)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: "var(--radius-md)" }}>
            Seguir comprando
          </Link>
          <Link href="/" style={{ display: "inline-block", padding: "0.75rem 2rem", border: "1px solid var(--color-dark)", color: "var(--color-dark)", fontFamily: "var(--font-primary)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: "var(--radius-md)" }}>
            Ir al inicio
          </Link>
        </div>
      </main>
    </>
  );
}