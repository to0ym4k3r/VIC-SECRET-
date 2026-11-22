import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";

// Get or create cart for session
async function getOrCreateCart(sessionId: string): Promise<number> {
  const result = await pool.query(
    "SELECT id FROM carts WHERE session_id = $1",
    [sessionId]
  );
  if (result.rows.length > 0) {
    return result.rows[0].id;
  }
  const insert = await pool.query(
    "INSERT INTO carts (session_id) VALUES ($1) RETURNING id",
    [sessionId]
  );
  return insert.rows[0].id;
}

// GET /api/cart - Get cart items
export async function GET(request: NextRequest) {
  const sessionId = request.cookies.get("vs_session")?.value || "guest";
  const cartId = await getOrCreateCart(sessionId);

  const result = await pool.query(
    `SELECT ci.id, ci.quantity, ci.size_id, ci.color_id,
            p.id as product_id, p.name, p.price, p.image_url, p.in_stock,
            s.name as size_name, co.name as color_name
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     LEFT JOIN sizes s ON s.id = ci.size_id
     LEFT JOIN colors co ON co.id = ci.color_id
     WHERE ci.cart_id = $1`,
    [cartId]
  );

  const items = result.rows.map((row: any) => ({
    id: row.id,
    productId: row.product_id,
    name: row.name,
    price: parseFloat(row.price),
    image: row.image_url,
    size: row.size_name,
    color: row.color_name,
    quantity: row.quantity,
    inStock: row.in_stock,
    subtotal: parseFloat(row.price) * row.quantity,
  }));

  const total = items.reduce((sum: number, item: any) => sum + item.subtotal, 0);

  return NextResponse.json({ items, total, cartId });
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { productId, size, color, quantity = 1 } = body;

  if (!productId) {
    return NextResponse.json({ error: "productId requerido" }, { status: 400 });
  }

  const sessionId = request.cookies.get("vs_session")?.value || "guest";
  const cartId = await getOrCreateCart(sessionId);

  // Get size_id and color_id
  let sizeId = null;
  let colorId = null;

  if (size) {
    const sizeResult = await pool.query("SELECT id FROM sizes WHERE name = $1", [size]);
    if (sizeResult.rows.length > 0) sizeId = sizeResult.rows[0].id;
  }
  if (color) {
    const colorResult = await pool.query("SELECT id FROM colors WHERE name = $1", [color]);
    if (colorResult.rows.length > 0) colorId = colorResult.rows[0].id;
  }

  // Check if item already exists
  const existing = await pool.query(
    `SELECT id, quantity FROM cart_items WHERE cart_id = $1 AND product_id = $2 AND (size_id IS NOT DISTINCT FROM $3) AND (color_id IS NOT DISTINCT FROM $4)`,
    [cartId, productId, sizeId, colorId]
  );

  if (existing.rows.length > 0) {
    await pool.query(
      "UPDATE cart_items SET quantity = quantity + $1 WHERE id = $2",
      [quantity, existing.rows[0].id]
    );
  } else {
    await pool.query(
      "INSERT INTO cart_items (cart_id, product_id, size_id, color_id, quantity) VALUES ($1, $2, $3, $4, $5)",
      [cartId, productId, sizeId, colorId, quantity]
    );
  }

  return NextResponse.json({ success: true });
}

// PUT /api/cart - Update item quantity
export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { itemId, quantity } = body;

  if (!itemId || quantity === undefined) {
    return NextResponse.json({ error: "itemId y quantity requeridos" }, { status: 400 });
  }

  if (quantity <= 0) {
    await pool.query("DELETE FROM cart_items WHERE id = $1", [itemId]);
  } else {
    await pool.query("UPDATE cart_items SET quantity = $1 WHERE id = $2", [quantity, itemId]);
  }

  return NextResponse.json({ success: true });
}

// DELETE /api/cart - Remove item
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const itemId = searchParams.get("itemId");

  if (!itemId) {
    return NextResponse.json({ error: "itemId requerido" }, { status: 400 });
  }

  await pool.query("DELETE FROM cart_items WHERE id = $1", [itemId]);
  return NextResponse.json({ success: true });
}