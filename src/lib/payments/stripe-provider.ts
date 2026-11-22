import Stripe from "stripe";
import type { PaymentProvider, CheckoutParams } from "./types";

export class StripeProvider implements PaymentProvider {
  name = "stripe";
  private stripe: Stripe | null = null;

  private getClient(): Stripe {
    if (!this.stripe) {
      const key = process.env.STRIPE_SECRET_KEY;
      if (!key) throw new Error("STRIPE_SECRET_KEY no configurado");
      this.stripe = new Stripe(key);
    }
    return this.stripe;
  }

  isConfigured(): boolean {
    return !!process.env.STRIPE_SECRET_KEY;
  }

  async createCheckout(params: CheckoutParams): Promise<{ url: string; providerSessionId: string }> {
    const stripe = this.getClient();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      currency: "pen",
      line_items: params.items.map((it) => ({
        price_data: {
          currency: "pen",
          product_data: { name: it.name, images: it.image ? [it.image] : undefined },
          unit_amount: Math.round(it.price * 100),
        },
        quantity: it.quantity,
      })),
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata: params.metadata,
    });
    if (!session.url) throw new Error("Stripe no devolvio URL");
    return { url: session.url, providerSessionId: session.id };
  }

  async verifyWebhook(req: Request): Promise<{ valid: boolean; event?: { type: string; sessionId?: string; metadata?: Record<string, string> } }> {
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) return { valid: false };
    const sig = req.headers.get("stripe-signature");
    if (!sig) return { valid: false };
    const raw = await req.text();
    try {
      const stripe = this.getClient();
      const event = stripe.webhooks.constructEvent(raw, sig, secret);
      const session = event.data.object as { id?: string; metadata?: Record<string, string> };
      return {
        valid: true,
        event: {
          type: event.type,
          sessionId: session.id,
          metadata: session.metadata,
        },
      };
    } catch {
      return { valid: false };
    }
  }
}
