"use client";

import { useState } from "react";

interface AddToCartProps {
  productId: number;
  sizes: string[];
  colors: string[];
  inStock: boolean;
}

export default function AddToCart({ productId, sizes, colors, inStock }: AddToCartProps) {
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState<string>(colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  const handleAddToCart = async () => {
    setAdding(true);
    setMessage("");
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          size: selectedSize,
          color: selectedColor,
          quantity,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("¡Agregado al carrito!");
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage(data.error || "Error al agregar");
      }
    } catch (err) {
      setMessage("Error de conexión");
    } finally {
      setAdding(false);
    }
  };

  const hasSizes = sizes.length > 0 && sizes[0] !== "Único";

  return (
    <div>
      {/* Sizes */}
      {hasSizes && (
        <div style={{ marginBottom: "1rem" }}>
          <p style={{ fontFamily: "var(--font-primary)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.5rem", color: "var(--color-dark)" }}>Talla:</p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                style={{
                  padding: "0.5rem 0.75rem",
                  border: selectedSize === size ? "2px solid var(--color-dark)" : "1px solid var(--color-light-gray-3)",
                  borderRadius: "var(--radius-md)",
                  background: selectedSize === size ? "var(--color-dark)" : "var(--color-white)",
                  color: selectedSize === size ? "var(--color-white)" : "var(--color-dark)",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Colors */}
      <div style={{ marginBottom: "1.5rem" }}>
        <p style={{ fontFamily: "var(--font-primary)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.5rem", color: "var(--color-dark)" }}>Color:</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              style={{
                padding: "0.4rem 0.75rem",
                border: selectedColor === color ? "2px solid var(--color-dark)" : "1px solid var(--color-light-gray-3)",
                borderRadius: "var(--radius-md)",
                background: selectedColor === color ? "var(--color-dark)" : "var(--color-white)",
                color: selectedColor === color ? "var(--color-white)" : "var(--color-dark)",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
              }}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <p style={{ fontFamily: "var(--font-primary)", fontWeight: 600, fontSize: "0.85rem", color: "var(--color-dark)" }}>Cantidad:</p>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} style={{ width: "32px", height: "32px", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", background: "var(--color-white)", cursor: "pointer", color: "var(--color-dark)" }}>-</button>
          <span style={{ fontFamily: "var(--font-primary)", fontWeight: 600, minWidth: "24px", textAlign: "center", color: "var(--color-dark)" }}>{quantity}</span>
          <button onClick={() => setQuantity((q) => q + 1)} style={{ width: "32px", height: "32px", border: "1px solid var(--color-light-gray-3)", borderRadius: "var(--radius-md)", background: "var(--color-white)", cursor: "pointer", color: "var(--color-dark)" }}>+</button>
        </div>
      </div>

      {/* Stock status */}
      <p style={{ marginBottom: "1.5rem", color: inStock ? "var(--color-dark)" : "#c00", fontWeight: 600 }}>
        {inStock ? "En stock" : "Agotado"}
      </p>

      {/* Add to cart button */}
      <button
        onClick={handleAddToCart}
        disabled={!inStock || adding}
        style={{
          width: "100%",
          padding: "0.85rem",
          background: inStock ? "var(--color-dark)" : "var(--color-gray)",
          color: "var(--color-white)",
          border: "none",
          borderRadius: "var(--radius-md)",
          fontFamily: "var(--font-primary)",
          fontSize: "0.9rem",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: inStock && !adding ? "pointer" : "not-allowed",
          opacity: adding ? 0.7 : 1,
        }}
      >
        {adding ? "Agregando..." : "Agregar al carrito"}
      </button>

      {message && (
        <p style={{ marginTop: "0.75rem", textAlign: "center", color: message.includes("Agregado") ? "green" : "#c00", fontWeight: 600, fontSize: "0.9rem" }}>
          {message}
        </p>
      )}
    </div>
  );
}