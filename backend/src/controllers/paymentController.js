import axios from "axios";
import Payment from "../models/Payment.js";
import crypto from "crypto";
export const getPayments = async (req, res) => {
  try {
    const transactions = await Payment.findAll(); 
    res.status(200).json({ success: true, data: transactions });
  } catch (err) {
    console.error("Error fetching payments:", err);
    res.status(500).json({ success: false, message: "Gagal mengambil data payment" });
  }
};


export const createPayment = async (req, res) => {
  try {
    const { amount, customerName, method } = req.body;

    if (!amount || !customerName || !method) {
      return res.status(400).json({ message: "amount, customerName, dan method wajib diisi" });
    }

    const merchantCode = process.env.TRIPAY_MERCHANT_CODE;
    const privateKey = process.env.TRIPAY_PRIVATE_KEY;
    const apiKey = process.env.TRIPAY_API_KEY;

    const merchantRef = `INV-${Date.now()}`;


    const signature = crypto
      .createHmac("sha256", privateKey)
      .update(merchantCode + merchantRef + amount)
      .digest("hex");

    const response = await axios.post(
      "https://tripay.co.id/api-sandbox/transaction/create",
      {
        method,
        merchant_ref: merchantRef,
        amount,
        customer_name: customerName,
        customer_email: "user@gmail.com",
        order_items: [
          {
            sku: "TEST001",
            name: "Test Product",
            price: amount,
            quantity: 1,
          },
        ],
        callback_url: "http://localhost:5000/api/payment/callback",
        return_url: "http://localhost:3000/dashboard",
        signature, 
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;

 
    await Payment.create({
      reference: data.data.reference,
      merchantRef,
      customerName,
      amount,
      status: "pending",
      method,
      date: new Date(),
      tripayRef : merchantRef
    });

    res.status(201).json({ success: true, data: data.data });
  } catch (err) {
    console.error("Tripay error:", err.response?.data || err.message);
    res.status(500).json({
      message: "Gagal membuat pembayaran",
      error: err.response?.data || err.message,
    });
  }
};





export const handleCallback = async (req, res) => {
  try {
    const callbackSignature = req.headers["x-callback-signature"];
    const callbackEvent = req.headers["x-callback-event"];


    if (callbackEvent !== "payment_status") {
      return res.status(400).json({
        success: false,
        message: "Unrecognized callback event, no action was taken",
      });
    }

    const privateKey = process.env.TRIPAY_PRIVATE_KEY;
    const rawBody = JSON.stringify(req.body);

    const signature = crypto
      .createHmac("sha256", privateKey)
      .update(rawBody)
      .digest("hex");


    if (signature !== callbackSignature) {
      return res.status(400).json({
        success: false,
        message: "Invalid signature",
      });
    }

    const data = req.body;
    const merchantRef = data.merchant_ref;
    const tripayReference = data.reference;
    const status = data.status.toUpperCase();

    if (data.is_closed_payment !== 1) {
      return res.status(200).json({ success: true, message: "Payment still open" });
    }

    const payment = await Payment.findOne({
      where: {
        tripayRef: tripayReference,
        status: "pending", 
      },
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found or already processed",
      });
    }


    switch (status) {
      case "PAID":
        payment.status = "PAID";
        break;
      case "EXPIRED":
        payment.status = "EXPIRED";
        break;
      case "FAILED":
        payment.status = "FAILED";
        break;
      default:
        return res.status(400).json({
          success: false,
          message: "Unrecognized payment status",
        });
    }

    await payment.save();

    return res.status(200).json({ success: true, message: "Payment status updated" });
  } catch (err) {
    console.error("Callback error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

