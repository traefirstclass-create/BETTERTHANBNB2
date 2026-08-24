import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getStripe } from "@/lib/stripe";
import { getDigitalCheckout } from "@/lib/digital-products";

export async function POST(req: Request) {
  try {
    const body = await readJsonBody(req);
    const productId = typeof body?.productId === "string" ? body.productId : null;
    const digitalCheckout = getDigitalCheckout(productId);
    if (productId && !digitalCheckout) {
      return NextResponse.json({ error: "Unknown checkout product." }, { status: 400 });
    }

    const priceEnvKey = digitalCheckout?.priceEnvKey ?? "STRIPE_PRICE_ID";
    const priceId = process.env[priceEnvKey];

    if (!priceId) {
      return NextResponse.json(
        { error: `${priceEnvKey} is not configured yet.` },
        { status: 500 }
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const { userId } = await auth();
    const user = userId ? await currentUser() : null;
    const email = user?.primaryEmailAddress?.emailAddress;

    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: email,
      metadata: {
        productType: digitalCheckout ? "digital" : "course",
        productId: digitalCheckout?.id ?? "course",
        ...(userId ? { clerkUserId: userId } : {}),
      },
      ...(digitalCheckout
        ? {
            success_url: `${appUrl}/digital-products/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${appUrl}/digital-products`,
          }
        : {
            success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${appUrl}/#pricing`,
          }),
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout session creation failed", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? `${err.name}: ${err.message}`
            : String(err),
      },
      { status: 500 }
    );
  }
}

async function readJsonBody(req: Request) {
  try {
    return (await req.json()) as { productId?: unknown };
  } catch {
    return null;
  }
}
