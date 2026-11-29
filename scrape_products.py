import json, urllib.request, time, os

CATS = json.load(open(r"C:\Users\HP\Desktop\victoria-rec\categories.json", encoding="utf-8"))

def leaves(node):
    if not node.get("hasChildren"):
        yield node
    for c in node.get("children", []):
        yield from leaves(c)

all_leaves = []
for root in CATS:
    all_leaves.extend(leaves(root))

# dedupe by url
seen = set()
unique = []
for l in all_leaves:
    if l["url"] not in seen:
        seen.add(l["url"])
        unique.append(l)

print(f"Total leaf categories: {len(unique)}")

products = []
for cat in unique:
    path = cat["url"].replace("https://www.victoriassecret.pe", "")
    # path like /victorias-secret/panties/brazilian
    page = 0
    size = 50
    while True:
        url = f"https://www.victoriassecret.pe/api/catalog_system/pub/products/search{path}?_from={page*size}&_to={(page+1)*size-1}"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.load(resp)
        except Exception as e:
            print(f"ERROR {cat['name']}: {e}")
            break
        if not data:
            break
        for p in data:
            # get first item price/image
            item = (p.get("items") or [{}])[0]
            sellers = item.get("sellers") or [{}]
            offer = sellers[0].get("commertialOffer", {}) if sellers else {}
            price = offer.get("Price")
            img = None
            images = item.get("images") or []
            if images:
                img = images[0].get("imageUrl")
            products.append({
                "name": p.get("productName"),
                "slug": p.get("linkText"),
                "category": cat["name"],
                "price": price,
                "image_url": img,
                "description": p.get("description", ""),
                "product_id": p.get("productId"),
            })
        if len(data) < size:
            break
        page += 1
        time.sleep(0.3)
    print(f"Done {cat['name']}: {sum(1 for x in products if x['category']==cat['name'])} products")

out = r"C:\Users\HP\Desktop\victoria-rec\products_real.json"
with open(out, "w", encoding="utf-8") as f:
    json.dump(products, f, ensure_ascii=False, indent=2)
print(f"Total products: {len(products)} -> {out}")