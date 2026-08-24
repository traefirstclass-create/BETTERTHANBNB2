"use client";

import { useState } from "react";
import { Loader2, ShoppingCart } from "lucide-react";
import type { DigitalCheckoutId } from "@/lib/digital-products";

export function DigitalProductBuyButton({
  productId,
  label,
  className = "",
}: {
  productId: DigitalCheckoutId;
  label: string;
  className?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-sm font-semibold text-ink shadow-lg shadow-gold/20 transition hover:brightness-110 disabled:opacity-70 ${className}`}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ShoppingCart className="h-4 w-4" />
        )}
        <span>{loading ? "Redirecting..." : label}</span>
      </button>
      {error && <p className="text-sm text-red-300">{error}</p>}
    </div>
  );
}
