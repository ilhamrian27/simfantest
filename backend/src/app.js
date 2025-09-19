import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import sequelize from "./config/db.js";
import User from "./models/User.js";
import Transaction from "./models/Transaction.js";
import paymentRoutes from "./routes/paymentRoutes.js";

import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/payment", paymentRoutes);
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

sequelize.sync().then(() => {
  console.log("Database synced");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
