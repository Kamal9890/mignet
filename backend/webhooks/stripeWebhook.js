const Stripe = require("stripe");
const Order = require("../models/Order");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    await Order.findOneAndUpdate(
      { paymentIntentId: session.payment_intent },
      { status: "SUCCESS" }
    );
  }

  if (event.type === "payment_intent.payment_failed") {
    const intent = event.data.object;

    await Order.findOneAndUpdate(
      { paymentIntentId: intent.id },
      { status: "FAILED" }
    );
  }

  res.json({ received: true });
};
