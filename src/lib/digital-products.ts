export type DigitalProductId =
  | "unlocking-secrets"
  | "bnb-blueprint"
  | "rental-necessities";

export type DigitalCheckoutId = DigitalProductId | "complete-bundle";

export type DigitalProduct = {
  id: DigitalProductId;
  title: string;
  eyebrow: string;
  description: string;
  format: "PDF";
  fileName: string;
  downloadName: string;
  imageSrc: string;
  imageAlt: string;
  displayPrice: string;
  priceEnvKey: string;
  highlights: string[];
};

export const digitalProducts: DigitalProduct[] = [
  {
    id: "unlocking-secrets",
    title: "Unlocking the Secrets: Short-Term Rental Success",
    eyebrow: "Revenue guide",
    description:
      "A focused playbook for optimizing, leveraging, and growing short-term rental revenue.",
    format: "PDF",
    fileName: "unlocking-the-secrets-short-term-rental-success.pdf",
    downloadName: "Unlocking the Secrets - Short-Term Rental Success.pdf",
    imageSrc: "/digital-products/unlocking-the-secrets-cover.jpg",
    imageAlt: "Unlocking the Secrets Short-Term Rental Success product cover",
    displayPrice: "$12.99",
    priceEnvKey: "STRIPE_DIGITAL_UNLOCKING_SECRETS_PRICE_ID",
    highlights: ["Revenue strategy", "Operational focus", "Owner-friendly tactics"],
  },
  {
    id: "bnb-blueprint",
    title: "30 60 90: The Better Than BNB Blueprint",
    eyebrow: "Launch plan",
    description:
      "A staged blueprint for moving from setup to momentum in the first 90 days.",
    format: "PDF",
    fileName: "30-60-90-better-than-bnb-blueprint.pdf",
    downloadName: "30 60 90 - The Better Than BNB Blueprint.pdf",
    imageSrc: "/digital-products/30-60-90-better-than-bnb-blueprint.jpg",
    imageAlt: "30 60 90 Day Better Than BNB Blueprint product cover",
    displayPrice: "$12.99",
    priceEnvKey: "STRIPE_DIGITAL_BLUEPRINT_PRICE_ID",
    highlights: ["30-day actions", "60-day systems", "90-day growth plan"],
  },
  {
    id: "rental-necessities",
    title: "Short-Term Rental Necessities",
    eyebrow: "Essentials ebook",
    description:
      "A practical necessities guide for preparing, stocking, and running a rental with confidence.",
    format: "PDF",
    fileName: "short-term-rental-necessities-ebook.pdf",
    downloadName: "Short-Term Rental Necessities Ebook.pdf",
    imageSrc: "/digital-products/short-term-rental-necessities.jpg",
    imageAlt: "Short-Term Rental Necessities product cover",
    displayPrice: "$12.99",
    priceEnvKey: "STRIPE_DIGITAL_NECESSITIES_PRICE_ID",
    highlights: ["Guest-ready basics", "Setup priorities", "Operational checklist"],
  },
];

export const digitalBundle = {
  id: "complete-bundle" as const,
  title: "Complete Digital Product Bundle",
  description: "Get all three Better Than BNB digital downloads in one purchase.",
  displayPrice: "$29.99",
  imageSrc: "/digital-products/get-the-bundle.jpg",
  imageAlt: "Get the Bundle Better Than BNB digital product collection",
  priceEnvKey: "STRIPE_DIGITAL_BUNDLE_PRICE_ID",
  productIds: digitalProducts.map((product) => product.id),
};

export function getDigitalProduct(id: string | null | undefined) {
  return digitalProducts.find((product) => product.id === id) ?? null;
}

export function getDigitalCheckout(id: string | null | undefined) {
  if (id === digitalBundle.id) return digitalBundle;
  return getDigitalProduct(id);
}

export function getDownloadProductsForCheckout(id: string | null | undefined) {
  if (id === digitalBundle.id) return digitalProducts;
  const product = getDigitalProduct(id);
  return product ? [product] : [];
}
