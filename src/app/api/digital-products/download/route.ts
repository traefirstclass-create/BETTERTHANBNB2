import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getDigitalProduct, getDownloadProductsForCheckout } from "@/lib/digital-products";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const sessionId = url.searchParams.get("session_id");
  const productId = url.searchParams.get("productId");

  if (!sessionId || !productId) {
    return NextResponse.json({ error: "Missing download details." }, { status: 400 });
  }

  const requestedProduct = getDigitalProduct(productId);
  if (!requestedProduct) {
    return NextResponse.json({ error: "Unknown product." }, { status: 404 });
  }

  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  const checkoutId = session.metadata?.productId;
  const allowedProducts = getDownloadProductsForCheckout(checkoutId);
  const isAllowed = allowedProducts.some((product) => product.id === requestedProduct.id);

  if (
    session.metadata?.productType !== "digital" ||
    session.payment_status !== "paid" ||
    !isAllowed
  ) {
    return NextResponse.json({ error: "Download is not authorized." }, { status: 403 });
  }

  const filePath = path.join(
    process.cwd(),
    "private",
    "digital-products",
    requestedProduct.fileName
  );
  const file = await readFile(filePath);

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${requestedProduct.downloadName}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
