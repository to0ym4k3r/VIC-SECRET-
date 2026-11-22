import type { PaymentProvider } from "./types";

export class MercadoPagoProvider implements PaymentProvider {
  name = "mercadopago";

  isConfigured(): boolean {
    return !!process.env.MERCADOPAGO_ACCESS_TOKEN;
  }

  async createCheckout(): Promise<{ url: string; providerSessionId: string }> {
    throw new Error("No implementado: configure MERCADOPAGO_ACCESS_TOKEN");
  }

  async verifyWebhook(): Promise<{ valid: boolean; event?: { type: string; sessionId?: string; metadata?: Record<string, string> } }> {
    throw new Error("No implementado: configure MERCADOPAGO_ACCESS_TOKEN");
  }
}
