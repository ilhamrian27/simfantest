import Transaction from "../models/Transaction.js";

export const createTransaction = async (req, res) => {
  try {
    const { date, customerName, amount, status } = req.body;

    if (!date) {
      return res.status(400).json({ message: "Tanggal (date) wajib diisi" });
    }
    if (!customerName) {
      return res.status(400).json({ message: "Nama pelanggan (customerName) wajib diisi" });
    }
    if (amount === undefined || amount === null || amount === "") {
      return res.status(400).json({ message: "Amount wajib diisi" });
    }
    if (!status) {
      return res.status(400).json({ message: "Status wajib diisi" });
    }

    if (isNaN(new Date(date).getTime())) {
      return res.status(400).json({ message: "Format tanggal tidak valid" });
    }

    if (isNaN(Number(amount))) {
      return res.status(400).json({ message: "Amount harus berupa angka" });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({ message: "Amount harus lebih besar dari 0" });
    }


    const validStatus = ["paid", "unpaid", "pending"];
    if (!validStatus.includes(status)) {
      return res.status(400).json({
        message: "Status hanya boleh 'paid', 'unpaid', atau 'pending'",
      });
    }


    const transaction = await Transaction.create({
      date,
      customerName,
      amount,
      status,
    });

    res.status(201).json({
      message: "Transaksi berhasil dibuat",
      transaction,
    });
  } catch (err) {
    res.status(500).json({ message: "Terjadi kesalahan server", error: err.message });
  }
};



export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll();
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findByPk(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Not found" });
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findByPk(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Not found" });
    await transaction.update(req.body);
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findByPk(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Not found" });
    await transaction.destroy();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
