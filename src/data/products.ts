import pool from "@/lib/db";

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  collection: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  isNew: boolean;
  isOffer: boolean;
}

export async function getProductById(id: number): Promise<Product | null> {
  const result = await pool.query(
    `SELECT p.*, c.name as category_name, col.name as collection_name,
            (SELECT array_agg(s.name) FROM product_sizes ps JOIN sizes s ON s.id = ps.size_id WHERE ps.product_id = p.id) as sizes,
            (SELECT array_agg(co.name) FROM product_colors pc JOIN colors co ON co.id = pc.color_id WHERE pc.product_id = p.id) as colors
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     LEFT JOIN collections col ON col.id = p.collection_id
     WHERE p.id = $1`,
    [id]
  );
  if (result.rows.length === 0) return null;
  return mapRow(result.rows[0]);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const result = await pool.query(
    `SELECT p.*, c.name as category_name, col.name as collection_name,
            (SELECT array_agg(s.name) FROM product_sizes ps JOIN sizes s ON s.id = ps.size_id WHERE ps.product_id = p.id) as sizes,
            (SELECT array_agg(co.name) FROM product_colors pc JOIN colors co ON co.id = pc.color_id WHERE pc.product_id = p.id) as colors
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     LEFT JOIN collections col ON col.id = p.collection_id
     WHERE p.slug = $1`,
    [slug]
  );
  if (result.rows.length === 0) return null;
  return mapRow(result.rows[0]);
}

export async function filterProducts(params: {
  category?: string;
  collection?: string;
  color?: string;
  size?: string;
  priceMin?: number;
  priceMax?: number;
  isNew?: boolean;
  isOffer?: boolean;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}): Promise<{ products: Product[]; total: number; page: number; totalPages: number }> {
  const conditions: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (params.search) {
    conditions.push(`(to_tsvector('spanish', p.name || ' ' || COALESCE(p.description, '')) @@ plainto_tsquery('spanish', $${paramIndex}))`);
    values.push(params.search);
    paramIndex++;
  }
  if (params.category) {
    conditions.push(`c.name = $${paramIndex}`);
    values.push(params.category);
    paramIndex++;
  }
  if (params.collection) {
    conditions.push(`col.name = $${paramIndex}`);
    values.push(params.collection);
    paramIndex++;
  }
  if (params.color) {
    conditions.push(`EXISTS (SELECT 1 FROM product_colors pc JOIN colors co ON co.id = pc.color_id WHERE pc.product_id = p.id AND co.name = $${paramIndex})`);
    values.push(params.color);
    paramIndex++;
  }
  if (params.size) {
    conditions.push(`EXISTS (SELECT 1 FROM product_sizes ps JOIN sizes s ON s.id = ps.size_id WHERE ps.product_id = p.id AND s.name = $${paramIndex})`);
    values.push(params.size);
    paramIndex++;
  }
  if (params.priceMin !== undefined) {
    conditions.push(`p.price >= $${paramIndex}`);
    values.push(params.priceMin);
    paramIndex++;
  }
  if (params.priceMax !== undefined) {
    conditions.push(`p.price <= $${paramIndex}`);
    values.push(params.priceMax);
    paramIndex++;
  }
  if (params.isNew) {
    conditions.push(`p.is_new = TRUE`);
  }
  if (params.isOffer) {
    conditions.push(`p.is_offer = TRUE`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  // Count total
  const countResult = await pool.query(
    `SELECT COUNT(*) as total FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     LEFT JOIN collections col ON col.id = p.collection_id
     ${whereClause}`,
    values
  );
  const total = parseInt(countResult.rows[0].total);

  // Sort
  let orderBy = "ORDER BY p.id";
  switch (params.sort) {
    case "price_asc":
      orderBy = "ORDER BY p.price ASC";
      break;
    case "price_desc":
      orderBy = "ORDER BY p.price DESC";
      break;
    case "name_asc":
      orderBy = "ORDER BY p.name ASC";
      break;
    case "newest":
      orderBy = "ORDER BY p.is_new DESC, p.created_at DESC";
      break;
  }

  // Pagination
  const page = params.page || 1;
  const limit = params.limit || 24;
  const offset = (page - 1) * limit;

  const result = await pool.query(
    `SELECT p.*, c.name as category_name, col.name as collection_name,
            (SELECT array_agg(s.name) FROM product_sizes ps JOIN sizes s ON s.id = ps.size_id WHERE ps.product_id = p.id) as sizes,
            (SELECT array_agg(co.name) FROM product_colors pc JOIN colors co ON co.id = pc.color_id WHERE pc.product_id = p.id) as colors
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     LEFT JOIN collections col ON col.id = p.collection_id
     ${whereClause}
     ${orderBy}
     LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
    [...values, limit, offset]
  );

  const products = result.rows.map(mapRow);
  const totalPages = Math.ceil(total / limit);

  return { products, total, page, totalPages };
}

export async function getCategories(): Promise<string[]> {
  const result = await pool.query("SELECT name FROM categories ORDER BY name");
  return result.rows.map((r: any) => r.name);
}

export async function getCollections(): Promise<string[]> {
  const result = await pool.query("SELECT name FROM collections ORDER BY name");
  return result.rows.map((r: any) => r.name);
}

export async function getColors(): Promise<string[]> {
  const result = await pool.query("SELECT name FROM colors ORDER BY name");
  return result.rows.map((r: any) => r.name);
}

export async function getSizes(): Promise<string[]> {
  const result = await pool.query("SELECT name FROM sizes ORDER BY name");
  return result.rows.map((r: any) => r.name);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const result = await pool.query(
    `SELECT p.*, c.name as category_name, col.name as collection_name,
            (SELECT array_agg(s.name) FROM product_sizes ps JOIN sizes s ON s.id = ps.size_id WHERE ps.product_id = p.id) as sizes,
            (SELECT array_agg(co.name) FROM product_colors pc JOIN colors co ON co.id = pc.color_id WHERE pc.product_id = p.id) as colors
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     LEFT JOIN collections col ON col.id = p.collection_id
     WHERE to_tsvector('spanish', p.name || ' ' || COALESCE(p.description, '')) @@ plainto_tsquery('spanish', $1)
     ORDER BY ts_rank(to_tsvector('spanish', p.name || ' ' || COALESCE(p.description, '')), plainto_tsquery('spanish', $1)) DESC
     LIMIT 48`,
    [query]
  );
  return result.rows.map(mapRow);
}

function mapRow(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.category_name || "",
    collection: row.collection_name || "",
    price: parseFloat(row.price),
    originalPrice: row.original_price ? parseFloat(row.original_price) : undefined,
    description: row.description || "",
    image: row.image_url,
    sizes: row.sizes || [],
    colors: row.colors || [],
    inStock: row.in_stock,
    isNew: row.is_new,
    isOffer: row.is_offer,
  };
}