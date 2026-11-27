import { z } from "zod";

// ---- Register ----
export const registerSchema = z.object({
  email: z.string().email("Email invalido"),
  password: z
    .string()
    .min(8, "La contrasena debe tener al menos 8 caracteres")
    .regex(/[A-Z]/, "Debe contener una mayuscula")
    .regex(/[a-z]/, "Debe contener una minuscula")
    .regex(/[0-9]/, "Debe contener un numero")
    .regex(/[^A-Za-z0-9]/, "Debe contener un simbodo especial"),
  name: z.string().min(2, "Nombre muy corto").max(100),
});

// ---- Login ----
export const loginSchema = z.object({
  email: z.string().email("Email invalido"),
  password: z.string().min(1, "Contrasena requerida"),
});

// ---- Cart item ----
export const cartItemSchema = z.object({
  productId: z.number().int().positive(),
  size: z.string().optional(),
  color: z.string().optional(),
  quantity: z.number().int().positive(),
});

// ---- Checkout ----
export const checkoutSchema = z.object({
  items: z.array(cartItemSchema).min(1),
  shippingAddress: z.object({
    name: z.string().min(2),
    line1: z.string().min(5),
    city: z.string().min(2),
    region: z.string().min(2),
    postalCode: z.string().min(3),
    country: z.string().default("PE"),
    phone: z.string().optional(),
  }),
  paymentMethod: z.string().optional(),
});

// ---- Product filters ----
export const productFiltersSchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
  sort: z.enum(["newest", "price_asc", "price_desc", "name"]).default("newest"),
});

// ---- Order status ----
export const orderStatusSchema = z.enum([
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
]);

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CartItemInput = z.infer<typeof cartItemSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ProductFiltersInput = z.infer<typeof productFiltersSchema>;
export type OrderStatus = z.infer<typeof orderStatusSchema>;

/**
 * Parsea y valida el body de una request HTTP.
 * @returns {data, error} donde error es un mensaje legible si falla.
 */
export async function parseBody<T extends z.ZodTypeAny>(
  schema: T,
  req: Request
): Promise<{ data: z.infer<T> | null; error: string | null }> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return { data: null, error: "Body JSON invalido" };
  }
  const result = schema.safeParse(raw);
  if (!result.success) {
    const msg = result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    return { data: null, error: msg };
  }
  return { data: result.data, error: null };
}
