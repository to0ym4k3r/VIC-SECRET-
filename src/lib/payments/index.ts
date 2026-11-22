import type { PaymentProvider } from "./types";
import { StripeProvider } from "./stripe-provider";
import { CustomProvider } from "./custom-provider";
import { MercadoPagoProvider } from "./mercadopago-provider";
import { CulqiProvider } from "./culqi-provider";

export * from "./types";
export { StripeProvider } from "./stripe-provider";
export { CustomProvider } from "./custom-provider";
export { MercadoPagoProvider } from "./mercadopago-provider";
export { CulqiProvider } from "./culqi-provider";

/**
 * Resolves the active payment provider from PAYMENT_PROVIDER.
 * Missing or unknown values fall back to Stripe, the provider documented
 * in the README, so a misconfigured environment keeps a known behavior.
 */
export function getPaymentProvider(): PaymentProvider {
  const provider = (process.env.PAYMENT_PROVIDER || "stripe").toLowerCase();
  switch (provider) {
    case "custom":
      return new CustomProvider();
    case "mercadopago":
      return new MercadoPagoProvider();
    case "culqi":
      return new CulqiProvider();
    case "stripe":
    default:
      return new StripeProvider();
  }
}
