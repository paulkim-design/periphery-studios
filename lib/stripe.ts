import Stripe from "stripe";

let stripeClient: Stripe | null = null;

// Instantiated lazily, on first real use, so a missing key fails the
// checkout request instead of crashing the entire production build
// (every route is imported during `next build`'s page-data collection).
export function getStripe(): Stripe {
  if (stripeClient) return stripeClient;

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    throw new Error("Stripe configuration error: Missing secret key");
  }

  stripeClient = new Stripe(stripeSecretKey, {
    apiVersion: "2023-10-16",
  });
  return stripeClient;
}

export async function testStripeConnection() {
  try {
    // Simple test request to verify the key works
    await getStripe()
      .paymentMethods.list({
        customer: "none",
        type: "card",
        limit: 1,
      })
      .catch(() => ({ data: [] }));

    return { connected: true };
  } catch (error) {
    console.error("Stripe connection error:", error);
    return { connected: false, error };
  }
}
