import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function getStripe() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const Stripe = require("stripe").default;
  return new Stripe(process.env.STRIPE_SECRET_KEY || "");
}

export async function POST(request: NextRequest) {
  try {
    const { amount, frequency } = await request.json();

    if (!amount || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const stripe = getStripe();

    if (frequency === "monthly") {
      const price = await stripe.prices.create({
        unit_amount: amount * 100,
        currency: "usd",
        recurring: { interval: "month" },
        product_data: {
          name: `Le Manuia Monthly Donation - $${amount}/mo`,
        },
      });

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: price.id, quantity: 1 }],
        success_url: `${request.nextUrl.origin}/get-involved?success=true`,
        cancel_url: `${request.nextUrl.origin}/get-involved?canceled=true`,
      });

      return NextResponse.json({ url: session.url });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "usd",
      metadata: {
        donation_type: "one-time",
        source: "website",
      },
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Stripe error:", error);
    return NextResponse.json(
      { error: "Payment processing failed" },
      { status: 500 }
    );
  }
}
