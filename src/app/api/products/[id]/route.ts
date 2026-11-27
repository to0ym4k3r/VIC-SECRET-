import { NextRequest, NextResponse } from "next/server";
import { getProductById, getProductBySlug } from "@/data/products";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = Number(id);
  const product = isNaN(numId)
    ? await getProductBySlug(id)
    : await getProductById(numId);

  if (!product) {
    return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
  }

  return NextResponse.json({ product });
}