require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const checkoutRoutes = require("./routes/checkout.routes");
// const stripeWebhook = require("./webhooks/stripeWebhook");

const app = express();

// Webhook needs RAW body
// app.post(
//   "/webhook",
//   express.raw({ type: "application/json" }),
//   stripeWebhook
// );

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", checkoutRoutes);

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
