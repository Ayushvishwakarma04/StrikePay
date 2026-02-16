import { PrismaClient } from "../../generated/prisma/index.js";
import { createPaymentIntent, getPaymentIntent, updatePaymentStatus,confirmPayment } from "./payment.service.js"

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

    return res.status(201).json({ message: "Payment Intent created", data: paymentIntent });
  } catch (error) {
    return res.status(500).json({ message: `Internal Server Error: ${error.message}` });
  }
}

const getPaymentById = async (req, res) => {
  try {
    const paymentId = req.params.id;
    const paymentInfo = await prisma.paymentIntent.findUnique({
      where:{id:paymentId}
    });
    res.status(200).json(paymentInfo);
  } catch (error) {
    res.status(404).json({message:Error.message});
  }
}

const confirmedPayment = async(req,res)=>{
  try {
    const id=req.params.id;
    const result=await confirmPayment(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({message:error.message});
  }
}

export { createPayment, getPaymentById,confirmedPayment }