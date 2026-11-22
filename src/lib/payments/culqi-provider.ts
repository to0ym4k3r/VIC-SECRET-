import type { PaymentProvider } from "./types";

export class CulqiProvider implements PaymentProvider {
  name = "culqi";

  isConfigured(): boolean {
    return !!process.env.CULQI_SECRET_KEY;
  }

  async createCheckout(): Promise<{ url: string; providerSessionId: string }> {
    throw new Error("No implementado: configure CULQI_SECRET_KEY");
  }

  async verifyWebhook(): Promise<{ valid: boolean; event?: { type: string; sessionId?: string; metadata?: Record<string, string> } }> {
    throw new Error("No implementado: configure CULQI_SECRET_KEY");
  }
}
