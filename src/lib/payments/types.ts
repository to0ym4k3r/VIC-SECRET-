export interface PaymentItem {
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface CheckoutParams {
  orderId: string | number;
  items: PaymentItem[];
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export interface WebhookEvent {
  type: string;
  sessionId?: string;
  metadata?: Record<string, string>;
}

export interface PaymentProvider {
  name: string;
  isConfigured(): boolean;
  createCheckout(params: CheckoutParams): Promise<{ url: string; providerSessionId: string }>;
  verifyWebhook(req: Request): Promise<{ valid: boolean; event?: WebhookEvent }>;
}
