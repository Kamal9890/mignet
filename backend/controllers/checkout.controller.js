const Stripe = require("stripe");
const Order = require("../models/Order");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.createCheckoutSession = async (req, res) => {
  try {
    const { cart, email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const lineItems = cart.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      customer_email: email,
      line_items: lineItems,
      mode: "payment",
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/failure",
    });

    // Save order in DB (PENDING)
    await Order.create({
      email,
      items: cart,
      amount: cart.reduce((sum, item) => sum + item.price, 0),
      paymentIntentId: session.payment_intent,
      status: "PENDING",
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Checkout failed" });
  }
};
