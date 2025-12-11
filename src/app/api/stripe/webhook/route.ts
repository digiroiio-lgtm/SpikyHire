import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

const planCredits: Record<string, number> = {
  starter: 5,
  growth: 15,
  scale: 50,
};

export async function POST(request: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return new Response("Stripe unavailable", { status: 500 });
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature ?? "", process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return new Response(`Webhook Error: ${(error as Error).message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const plan = (session.metadata?.plan as string) ?? "starter";
    if (session.customer_email) {
      await prisma.user.update({
        where: { email: session.customer_email },
        data: { plan, credits: planCredits[plan] ?? 5 },
      });
    }
  }

  return new Response(JSON.stringify({ received: true }, null, 2));
}
