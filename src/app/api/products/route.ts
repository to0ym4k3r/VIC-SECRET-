import { NextRequest, NextResponse } from "next/server";
import { filterProducts, getCategories, getCollections, getColors, getSizes } from "@/data/products";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const result = await filterProducts({
    category: searchParams.get("category") || undefined,
    collection: searchParams.get("collection") || undefined,
    color: searchParams.get("color") || undefined,
    size: searchParams.get("size") || undefined,
    priceMin: searchParams.get("priceMin") ? Number(searchParams.get("priceMin")) : undefined,
    priceMax: searchParams.get("priceMax") ? Number(searchParams.get("priceMax")) : undefined,
    isNew: searchParams.get("isNew") === "true" ? true : undefined,
    isOffer: searchParams.get("isOffer") === "true" ? true : undefined,
    search: searchParams.get("search") || searchParams.get("q") || undefined,
    sort: searchParams.get("sort") || undefined,
    page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
    limit: searchParams.get("limit") ? Number(searchParams.get("limit")) : 24,
  });

  const [categories, collections, colors, sizes] = await Promise.all([
    getCategories(),
    getCollections(),
    getColors(),
    getSizes(),
  ]);

  return NextResponse.json({
    ...result,
    filters: {
      categories,
      collections,
      colors,
      sizes,
    },
  });
}