import pool from "../src/lib/db";
import fs from "fs";
import path from "path";

const products = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "products_mapped.json"), "utf-8"));

const categories = ["bras", "panties", "fragancias", "pijamas", "accesorios", "beauty"];
// map beauty/fragancias? keep beauty as beauty, fragancias as beauty? We'll use beauty for both beauty+fragrance
const collections = [
  "T-Shirt", "Glamour", "Cotton", "Body by Victoria", "Dream Angels",
  "Very Sexy", "Balconette", "Push Up", "Bralette", "Sport",
  "Bombshell", "Tease", "Bare", "Very Sexy Blush",
];
const colors = ["Negro", "Blanco", "Rosa", "Rojo", "Azul", "Nude", "Gris"];
const sizes = ["32A", "32B", "32C", "34A", "34B", "34C", "36A", "36B", "36C", "S", "M", "L", "XL"];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Insert categories (map mapped_category to slug; ensure all 6 exist)
    for (const cat of categories) {
      await client.query(
        "INSERT INTO categories (name, slug) VALUES ($1, $2) ON CONFLICT (name) DO NOTHING",
        [cat, cat]
      );
    }

    // Insert collections
    for (const col of collections) {
      await client.query(
        "INSERT INTO collections (name, slug) VALUES ($1, $2) ON CONFLICT (name) DO NOTHING",
        [col, col.toLowerCase().replace(/\s+/g, "-")]
      );
    }

    // Insert sizes
    for (const s of sizes) {
      await client.query("INSERT INTO sizes (name) VALUES ($1) ON CONFLICT (name) DO NOTHING", [s]);
    }

    // Insert colors
    const colorHex: Record<string, string> = {
      Negro: "#000", Blanco: "#fff", Rosa: "#f9e2e7", Rojo: "#c00",
      Azul: "#00f", Nude: "#e0dad5", Gris: "#979899",
    };
    for (const c of colors) {
      await client.query(
        "INSERT INTO colors (name, hex_code) VALUES ($1, $2) ON CONFLICT (name) DO NOTHING",
        [c, colorHex[c]]
      );
    }

    // Get IDs
    const catRows = await client.query("SELECT id, name FROM categories");
    const colRows = await client.query("SELECT id, name FROM collections");
    const sizeRows = await client.query("SELECT id, name FROM sizes");
    const colorRows = await client.query("SELECT id, name FROM colors");

    const catMap = Object.fromEntries(catRows.rows.map((r: any) => [r.name, r.id]));
    const colMap = Object.fromEntries(colRows.rows.map((r: any) => [r.name, r.id]));
    const sizeMap = Object.fromEntries(sizeRows.rows.map((r: any) => [r.name, r.id]));
    const colorMap = Object.fromEntries(colorRows.rows.map((r: any) => [r.name, r.id]));

    // Clear existing products (optional, to avoid duplicates)
    await client.query("DELETE FROM product_colors");
    await client.query("DELETE FROM product_sizes");
    await client.query("DELETE FROM products");

    let inserted = 0;
    for (const p of products) {
      const cat = p.mapped_category || "beauty";
      const catId = catMap[cat] || catMap["beauty"];
      const collection = collections[Math.floor(Math.random() * collections.length)];
      const colId = colMap[collection];
      const price = p.price || Math.round((Math.random() * 200 + 30) * 10) / 10;
      const hasOffer = Math.random() > 0.6;
      const isNew = Math.random() > 0.7;
      const slug = `${(p.slug || p.name).toLowerCase().replace(/\s+/g, "-")}-${inserted}`;

      const prodResult = await client.query(
        `INSERT INTO products (name, slug, category_id, collection_id, price, original_price, description, image_url, in_stock, is_new, is_offer)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id`,
        [
          p.name,
          slug,
          catId,
          colId,
          price,
          hasOffer ? Math.round(price * 1.3 * 10) / 10 : null,
          p.description ? p.description.replace(/<[^>]*>/g, "").slice(0, 500) : `${p.name} - Victoria's Secret`,
          p.image_url,
          true,
          isNew,
          hasOffer,
        ]
      );
      const productId = prodResult.rows[0].id;

      // Insert sizes (default for non-beauty)
      const productSizes = (cat === "fragancias" || cat === "beauty" || cat === "accesorios")
        ? ["Único"]
        : sizes.slice(0, Math.floor(Math.random() * 4) + 3);
      for (const s of productSizes) {
        if (sizeMap[s]) {
          await client.query(
            "INSERT INTO product_sizes (product_id, size_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
            [productId, sizeMap[s]]
          );
        }
      }

      // Insert colors
      const productColors = colors.slice(0, Math.floor(Math.random() * 3) + 2);
      for (const c of productColors) {
        if (colorMap[c]) {
          await client.query(
            "INSERT INTO product_colors (product_id, color_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
            [productId, colorMap[c]]
          );
        }
      }

      inserted++;
      if (inserted % 100 === 0) console.log(`Inserted ${inserted} products...`);
    }

    await client.query("COMMIT");
    console.log(`Seed completed: ${inserted} real products inserted`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Seed failed:", err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();