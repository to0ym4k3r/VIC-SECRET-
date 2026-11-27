import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import pool from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json({ error: "Stripe no configurado. Agrega STRIPE_SECRET_KEY al .env" }, { status: 500 });
    }
    const stripe = new Stripe(stripeKey);

    const sessionId = request.cookies.get("vs_session")?.value || "guest";

    // Get cart items
    const cartResult = await pool.query(
      `SELECT ci.id, ci.quantity, ci.size_id, ci.color_id,
              p.id as product_id, p.name, p.price, p.image_url, p.in_stock
       FROM cart_items ci
       JOIN carts c ON c.id = ci.cart_id
       JOIN products p ON p.id = ci.product_id
       WHERE c.session_id = $1`,
      [sessionId]
    );

    if (cartResult.rows.length === 0) {
      return NextResponse.json({ error: "Carrito vacío" }, { status: 400 });
    }

    // Create Stripe line items
    const lineItems = cartResult.rows.map((row: any) => ({
      price_data: {
        currency: "pen",
        product_data: {
          name: row.name,
          images: [row.image_url],
        },
        unit_amount: Math.round(parseFloat(row.price) * 100),
      },
      quantity: row.quantity,
    }));

    // Create checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/carrito`,
      metadata: {
        sessionId,
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error: any) {
    console.error("Stripe error:", error);
    return NextResponse.json(
      { error: error.message || "Error al crear sesión de pago" },
      { status: 500 }
    );
  }
}