import pool from "../src/lib/db";

const categories = ["bras", "panties", "fragancias", "pijamas", "accesorios", "beauty"];
const collections = [
  "T-Shirt", "Glamour", "Cotton", "Body by Victoria", "Dream Angels",
  "Very Sexy", "Balconette", "Push Up", "Bralette", "Sport",
  "Bombshell", "Tease", "Bare", "Very Sexy Blush",
];
const colors = ["Negro", "Blanco", "Rosa", "Rojo", "Azul", "Nude", "Gris"];
const sizes = ["32A", "32B", "32C", "34A", "34B", "34C", "36A", "36B", "36C", "S", "M", "L", "XL"];

const images = [
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/574ce5d4-14a1-4e10-af3f-1a626bdeb783___d1f74aa2cb36484d549918d2574acd21.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/5b652589-d1d7-4178-af34-ddb6bb85d7a7___131218b020443db723dd998ab8a6a3dc.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/d8f1a231-dcf6-4394-b05f-d573cd30519e___45ec8cae58ad597a73cf657a6ce95006.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/72528097-905c-4caf-8ece-dcae4c3ce8c8___b8672e998a887c8156df5ea810f0c529.jpg?width=750&aspect=true",
  "https://victoriasecretfape.vtexassets.com/assets/vtex.file-manager-graphql/images/586f2166-de43-466b-ac21-f5fe7cb22815___8d118473d0863f5c25604987a87efe55.jpg?width=750&aspect=true",
];

const productNames: Record<string, string[]> = {
  bras: ["T-Shirt Bra", "Push Up Bra", "Bralette", "Balconette", "Sports Bra", "Demi Bra", "Strapless Bra", "Wireless Bra", "Corset Bra", "Plunge Bra"],
  panties: ["Hipster", "Thong", "Bikini", "Boyshort", "Cheeky", "Brazilian", "V-String", "High-Waist", "Lace Panty", "Seamless"],
  fragancias: ["Bombshell EDP", "Tease EDP", "Bare EDP", "Very Sexy EDP", "Love Spell Mist", "Pure Seduction Mist", "Amber Romance Mist", "Velvet Petals Mist", "Coconut Passion Mist", "Strawberries & Champagne Mist"],
  pijamas: ["Satin Pajama Set", "Cotton Pajama Set", "Flannel Pajama", "Modal Pajama", "Kimono", "Robe", "Nightgown", "Sleep Shirt", "Lounge Set", "Short Set"],
  accesorios: ["Tote Bag", "Cosmetic Bag", "Wallet", "Keychain", "Hair Clip", "Scrunchie", "Headband", "Socks", "Slippers", "Gift Card"],
  beauty: ["Body Lotion", "Body Wash", "Hand Cream", "Lip Gloss", "Fragrance Mist", "Shimmer Lotion", "Exfoliating Scrub", "Body Butter", "Perfume Set", "Travel Size Set"],
};

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Insert categories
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

    // Insert products
    let id = 1;
    for (const cat of categories) {
      const catNames = productNames[cat] || ["Product"];
      const count = Math.ceil(120 / categories.length);
      for (let i = 0; i < count; i++) {
        const name = catNames[i % catNames.length];
        const collection = collections[Math.floor(Math.random() * collections.length)];
        const price = Math.round((Math.random() * 200 + 30) * 10) / 10;
        const hasOffer = Math.random() > 0.6;
        const isNew = Math.random() > 0.7;
        const slug = `${name.toLowerCase().replace(/\s+/g, "-")}-${collection.toLowerCase().replace(/\s+/g, "-")}-${id}`;

        const prodResult = await client.query(
          `INSERT INTO products (name, slug, category_id, collection_id, price, original_price, description, image_url, in_stock, is_new, is_offer)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id`,
          [
            `${name} ${collection}`,
            slug,
            catMap[cat],
            colMap[collection],
            price,
            hasOffer ? Math.round(price * 1.3 * 10) / 10 : null,
            `${name} de la colección ${collection}. Diseño exclusivo Victoria's Secret. Materiales de alta calidad para máxima comodidad y estilo.`,
            images[Math.floor(Math.random() * images.length)],
            Math.random() > 0.1,
            isNew,
            hasOffer,
          ]
        );
        const productId = prodResult.rows[0].id;

        // Insert sizes
        const productSizes = cat === "fragancias" || cat === "beauty" || cat === "accesorios"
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

        id++;
        if (id > 120) break;
      }
      if (id > 120) break;
    }

    await client.query("COMMIT");
    console.log("Seed completed: 120 products inserted");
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