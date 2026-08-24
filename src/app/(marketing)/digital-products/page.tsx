import Image from "next/image";
import Link from "next/link";
import { Check, Download, FileText, Package } from "lucide-react";
import { DigitalProductBuyButton } from "@/components/marketing/DigitalProductBuyButton";
import { Container } from "@/components/ui/Container";
import { digitalBundle, digitalProducts } from "@/lib/digital-products";

export const metadata = {
  title: "Digital Products | Better Than BNB",
  description:
    "Purchase Better Than BNB digital downloads individually or as a complete bundle.",
};

export default function DigitalProductsPage() {
  return (
    <div className="bg-ink text-cream">
      <section className="border-b border-cream/10">
        <Container className="grid gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-light">
              Better Than BNB digital products
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-cream sm:text-5xl lg:text-6xl">
              Download the short-term rental playbooks.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/70">
              Purchase a single guide for quick action or grab the full bundle
              to get every attached digital product in one checkout.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DigitalProductBuyButton
                productId={digitalBundle.id}
                label={`Bundle all 3 for ${digitalBundle.displayPrice}`}
                className="w-full sm:w-auto"
              />
              <Link
                href="#individual-products"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-cream/20 px-5 py-3 text-sm font-semibold text-cream transition hover:border-gold-light hover:text-gold-light"
              >
                Shop individually
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[430px] overflow-hidden rounded-lg border border-gold/30 bg-cream/5 shadow-2xl shadow-black/40">
            <Image
              src={digitalBundle.imageSrc}
              alt={digitalBundle.imageAlt}
              width={1000}
              height={1500}
              priority
              className="h-auto w-full"
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-cream/10 bg-cream/[0.03]">
        <Container className="grid gap-6 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-lg border border-gold/30 bg-ink shadow-xl shadow-black/30 lg:mx-0">
            <Image
              src={digitalBundle.imageSrc}
              alt={digitalBundle.imageAlt}
              width={1000}
              height={1500}
              className="h-auto w-full"
            />
          </div>

          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient text-ink">
              <Package className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold">
              Complete Digital Product Bundle
            </h2>
            <p className="mt-3 text-cream/65">{digitalBundle.description}</p>
          </div>

          <div className="rounded-lg border border-gold/30 bg-ink-soft p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cream/45">
                  Best value
                </p>
                <p className="mt-2 font-display text-4xl font-bold text-gold-light">
                  {digitalBundle.displayPrice}
                </p>
              </div>
              <DigitalProductBuyButton
                productId={digitalBundle.id}
                label="Buy the bundle"
                className="w-full sm:w-auto"
              />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {digitalProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-3 text-sm text-cream/75">
                  <Check className="h-4 w-4 shrink-0 text-gold-light" />
                  <span>{product.title}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="individual-products">
        <Container className="py-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-light">
              Individual downloads
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Choose only what you need today.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {digitalProducts.map((product) => (
              <article
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-cream/10 bg-ink-soft"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold-light">
                        {product.eyebrow}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-bold">
                        {product.title}
                      </h3>
                    </div>
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/15 text-gold-light">
                      <FileText className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-4 flex-1 leading-7 text-cream/65">
                    {product.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-cream/10 px-3 py-1 text-xs text-cream/60"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-4 border-t border-cream/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-cream/40">
                        {product.format} download
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold text-cream">
                        {product.displayPrice}
                      </p>
                    </div>
                    <DigitalProductBuyButton
                      productId={product.id}
                      label="Buy now"
                      className="w-full sm:w-auto"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-cream/10 bg-cream/[0.03]">
        <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Instant delivery after checkout.</h2>
            <p className="mt-2 text-cream/60">
              Your Stripe success page includes verified download links for the product you purchased.
            </p>
          </div>
          <Download className="hidden h-10 w-10 text-gold-light sm:block" />
        </Container>
      </section>
    </div>
  );
}
