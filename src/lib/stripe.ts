import Stripe from "stripe";

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
      typescript: true,
    });
  }
  return _stripe;
}

export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (getStripe() as any)[prop as string];
  },
});

export const PLANS = {
  FREE: {
    name: "Free",
    description: "Get started with basic features",
    price: 0,
    features: [
      "3 resume downloads/month",
      "2 basic templates",
      "Basic ATS scoring",
      "Manual editing",
    ],
    limits: {
      downloads: 3,
      templates: 2,
      aiRewrites: 0,
      portfolios: 0,
    },
  },
  PRO: {
    name: "Pro",
    description: "Unlock all premium features",
    price: 12,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    features: [
      "Unlimited downloads",
      "All premium templates",
      "AI resume optimization",
      "ATS keyword optimization",
      "Portfolio hosting",
      "Priority support",
      "Job targeting engine",
      "Version history",
    ],
    limits: {
      downloads: Infinity,
      templates: Infinity,
      aiRewrites: Infinity,
      portfolios: 5,
    },
  },
} as const;

export async function createCheckoutSession(userId: string, priceId: string) {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
    metadata: { userId },
  });

  return session;
}

export async function createPortalSession(customerId: string) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings`,
  });

  return session;
}
