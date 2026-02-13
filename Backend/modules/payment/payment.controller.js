import { PrismaClient } from "../../generated/prisma/index.js";
import { createPaymentIntent, getPaymentIntent, updatePaymentStatus } from "./payment.service.js"

const prisma = new PrismaClient();

const createPayment = async (req, res) => {
  try {
    const { amount, currency, userId } = req.body;

    if (amount == null || !currency || !userId || !Number.isFinite(amount)) {
      return res.status(400).json({
        message: "Missing required fields"
      })
    }

    if (amount <= 0) {
      return res.status(400).json({
        message: "Insufficent Funds"
      })
    }

    const paymentIntent = await createPaymentIntent({
      amount, currency, userId
    });

    return res.status(201).json({message:"Payment Intent created",data:paymentIntent});
  } catch (error) {
    return res.status(500).json({message:`Internal Server Error: ${error.message}`});
  }
}

export {createPayment}