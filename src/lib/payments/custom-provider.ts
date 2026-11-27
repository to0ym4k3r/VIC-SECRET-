import type { PaymentProvider, CheckoutParams } from "./types";

export class CustomProvider implements PaymentProvider {
  name = "custom";

  isConfigured(): boolean {
    return !!process.env.CUSTOM_PAYMENT_URL;
  }

  async createCheckout(params: CheckoutParams): Promise<{ url: string; providerSessionId: string }> {
    const base = process.env.CUSTOM_PAYMENT_URL;
    if (!base) throw new Error("CUSTOM_PAYMENT_URL no configurado");
    const amount = params.items.reduce((s, it) => s + it.price * it.quantity, 0);
    const itemsB64 = Buffer.from(JSON.stringify(params.items)).toString("base64");
    const url = new URL(base);
    url.searchParams.set("orderId", String(params.orderId));
    url.searchParams.set("amount", String(amount));
    url.searchParams.set("currency", "PEN");
    url.searchParams.set("items", itemsB64);
    url.searchParams.set("successUrl", params.successUrl);
    url.searchParams.set("cancelUrl", params.cancelUrl);
    if (params.metadata) url.searchParams.set("metadata", JSON.stringify(params.metadata));
    return { url: url.toString(), providerSessionId: `custom-${params.orderId}` };
  }

  async verifyWebhook(req: Request): Promise<{ valid: boolean; event?: { type: string; sessionId?: string; metadata?: Record<string, string> } }> {
    const secret = process.env.CUSTOM_PAYMENT_API_KEY;
    const header = req.headers.get("x-custom-payment-secret");
    if (!secret || header !== secret) return { valid: false };
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      return { valid: false };
    }
    // Proveedor de confirmacion manual: se considera valido si el secreto coincide.
    return {
      valid: true,
      event: {
        type: body?.type || "payment.completed",
        sessionId: body?.sessionId,
        metadata: body?.metadata,
      },
    };
  }
}
