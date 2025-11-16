import express from "express";
import cors from "cors";
import crypto from "crypto";
import Razorpay from "razorpay";

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); // your Vite frontend
app.use(express.json());

// Temporary in-memory storage for donations
const donations = [];

// Razorpay instance
const razorpay = new Razorpay({
  key_id: "rzp_test_Rfj51WV77IaZzl", // your key_id
  key_secret: "msWUL9s2jJynSwIZWU2jFapY", // keep secret on backend
});

// 1️⃣ Create Order
app.post("/create-order", async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  try {
    const order = await razorpay.orders.create({
      amount: amount * 100, // paise
      currency: "INR",
      receipt: "receipt_" + Math.random(),
    });
    res.json(order);
  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// 2️⃣ Verify Payment
app.post("/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, user, amount } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", razorpay.key_secret)
    .update(body.toString())
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    donations.push({
      user,
      amount,
      date: new Date().toISOString(),
      payment_id: razorpay_payment_id,
    });
    return res.json({ success: true });
  } else {
    return res.json({ success: false });
  }
});

// 3️⃣ Dashboard — Get all donations
app.get("/donations", (req, res) => {
  res.json(donations);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
