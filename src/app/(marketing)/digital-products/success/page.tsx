import Link from "next/link";
import { Download, ShieldCheck } from "lucide-react";
import { getStripe } from "@/lib/stripe";
import { Container } from "@/components/ui/Container";
import { getDownloadProductsForCheckout } from "@/lib/digital-products";

export default async function DigitalProductSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  if (!sessionId) {
    return <DownloadError message="Missing checkout session. Please use the link from your Stripe receipt or try checkout again." />;
  }

  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  const productType = session.metadata?.productType;
  const checkoutId = session.metadata?.productId;
  const products = getDownloadProductsForCheckout(checkoutId);
  const isPaid = session.payment_status === "paid";

  if (productType !== "digital" || !isPaid || products.length === 0) {
    return <DownloadError message="We could not verify a paid digital product checkout for this session." />;
  }

  return (
    <div className="flex flex-1 items-center py-16">
      <Container className="max-w-3xl">
        <div className="rounded-lg border border-gold/30 bg-ink-soft p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-ink">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Payment received.</h1>
              <p className="mt-2 text-cream/65">
                Your Better Than BNB digital download links are ready.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {products.map((product) => (
              <a
                key={product.id}
                href={`/api/digital-products/download?session_id=${encodeURIComponent(
                  sessionId
                )}&productId=${encodeURIComponent(product.id)}`}
                className="flex items-center justify-between gap-4 rounded-lg border border-cream/10 bg-ink px-4 py-4 transition hover:border-gold-light"
              >
                <span>
                  <span className="block font-semibold">{product.title}</span>
                  <span className="mt-1 block text-sm text-cream/45">
                    {product.format} download
                  </span>
                </span>
                <Download className="h-5 w-5 shrink-0 text-gold-light" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function DownloadError({ message }: { message: string }) {
  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <Container className="max-w-md text-center">
        <h1 className="font-display text-3xl font-bold">Download unavailable</h1>
        <p className="mt-3 text-cream/60">{message}</p>
        <Link
          href="/digital-products"
          className="mt-8 inline-block rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-ink"
        >
          Back to products
        </Link>
      </Container>
    </div>
  );
}
