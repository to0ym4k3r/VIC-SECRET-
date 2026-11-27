"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const LOGO_VS = "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/854abfb0-7a0e-4d2f-9463-ed351640f350___4daeb6a89f47fc83c7c03ad62d50df44.svg";

interface CartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
  quantity: number;
  inStock: boolean;
  subtotal: number;
}

export default function CarritoPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);

  const fetchCart = async () => {
    const res = await fetch("/api/cart");
    const data = await res.json();
    setItems(data.items || []);
    setTotal(data.total || 0);
    setLoading(false);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (itemId: number, quantity: number) => {
    await fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity }),
    });
    fetchCart();
  };

  const removeItem = async (itemId: number) => {
    await fetch(`/api/cart?itemId=${itemId}`, { method: "DELETE" });
    fetchCart();
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Error al procesar el pago");
      }
    } catch (err) {
      alert("Error de conexión");
    } finally {
      setCheckingOut(false);
    }
  };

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
          Carrito de Compras
        </h1>

        {loading ? (
          <p style={{ textAlign: "center", padding: "3rem", color: "var(--color-gray)" }}>Cargando carrito...</p>
        ) : items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--color-gray-dark)", marginBottom: "1.5rem" }}>Tu carrito está vacío</p>
            <Link href="/productos" style={{ display: "inline-block", padding: "0.75rem 2rem", background: "var(--color-dark)", color: "var(--color-white)", fontFamily: "var(--font-primary)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", borderRadius: "var(--radius-md)" }}>
              Explorar productos
            </Link>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {items.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: "1rem", padding: "1rem", background: "var(--color-white)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-card)", alignItems: "center" }}>
                  <div style={{ width: "80px", height: "80px", background: "var(--color-light-gray-5)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <img src={item.image} alt={item.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "0.95rem", fontWeight: 600, color: "var(--color-dark)", marginBottom: "0.25rem" }}>{item.name}</h3>
                    <p style={{ fontSize: "0.8rem", color: "var(--color-gray-dark)" }}>
                      {item.size && `Talla: ${item.size}`} {item.color && `| Color: ${item.color}`}
                    </p>
                    <p style={{ fontFamily: "var(--font-primary)", fontWeight: 700, fontSize: "1rem", color: "var(--color-dark)", marginTop: "0.25rem" }}>
                      S/ {item.price.toFixed(2)}
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: "32px", height: "32px", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", background: "var(--color-white)", cursor: "pointer", color: "var(--color-dark)" }}>-</button>
                    <span style={{ fontFamily: "var(--font-primary)", fontWeight: 600, minWidth: "24px", textAlign: "center", color: "var(--color-dark)" }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: "32px", height: "32px", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", background: "var(--color-white)", cursor: "pointer", color: "var(--color-dark)" }}>+</button>
                  </div>
                  <div style={{ textAlign: "right", minWidth: "80px" }}>
                    <p style={{ fontFamily: "var(--font-primary)", fontWeight: 700, fontSize: "1rem", color: "var(--color-dark)" }}>S/ {item.subtotal.toFixed(2)}</p>
                    <button onClick={() => removeItem(item.id)} style={{ fontSize: "0.75rem", color: "#c00", background: "none", border: "none", cursor: "pointer", marginTop: "0.25rem" }}>Eliminar</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--color-white)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-card)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <span style={{ fontFamily: "var(--font-primary)", fontSize: "1.25rem", fontWeight: 700, color: "var(--color-dark)" }}>Total</span>
                <span style={{ fontFamily: "var(--font-primary)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-dark)" }}>S/ {total.toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                style={{ width: "100%", padding: "0.85rem", background: "var(--color-dark)", color: "var(--color-white)", border: "none", borderRadius: "var(--radius-md)", fontFamily: "var(--font-primary)", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", cursor: checkingOut ? "not-allowed" : "pointer", opacity: checkingOut ? 0.7 : 1 }}
              >
                {checkingOut ? "Procesando..." : "Pagar con Stripe"}
              </button>
            </div>
          </>
        )}
      </main>
    </>
  );
}