import express from "express";
import { createPayment, handleCallback, getPayments } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/pay", createPayment);
router.post("/callback", handleCallback);

router.get("/", getPayments);
export default router;
