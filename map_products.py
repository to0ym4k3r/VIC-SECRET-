import json, re

products = json.load(open(r"C:\Users\HP\Desktop\victoria-rec\products_real.json", encoding="utf-8"))

def map_cat(cat):
    c = cat.lower()
    if any(w in c for w in ["bra", "balconet", "push up", "plunge", "strapless", "demi", "perfect shape", "t-shirt bra", "sport bra"]):
        return "bras"
    if any(w in c for w in ["panty", "tanga", "brazilian", "bikini", "hiphugger", "cheeky", "boy", "brief", "v-string", "hipster", "slip", "v string"]):
        return "panties"
    if any(w in c for w in ["perfume", "mist", "body", "lotion", "jab", "exfoliante", "aceite", "mantequilla", "labial", "plumper", "mascarilla", "esmalte", "desodorante", "vela", "difusor", "roomspray", "aromatizante", "edp", "fragancia"]):
        return "beauty"
    if any(w in c for w in ["pijama", "kimono", "bata", "camis", "sleep", "tops para dormir", "pants para dormir", "pantalon de pijama"]):
        return "pijamas"
    if any(w in c for w in ["bolso", "cosmetiquera", "tarjetero", "monedero", "llavero", "charm", "medias", "pantuflas", "calcetines", "maleta", "accesorio", "gorra", "sombrero", "tote", "crossbodie"]):
        return "accesorios"
    return "beauty"

for p in products:
    p["mapped_category"] = map_cat(p["category"])

from collections import Counter
print(Counter(p["mapped_category"] for p in products))

with open(r"C:\Users\HP\Desktop\victoria-rec\products_mapped.json", "w", encoding="utf-8") as f:
    json.dump(products, f, ensure_ascii=False, indent=2)