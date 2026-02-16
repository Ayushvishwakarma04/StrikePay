import express from "express";
import {createPayment,getPaymentById,confirmedPayment} from "./payment.controller.js"

const router = express.Router();

router.post("/",createPayment);
router.get("/:id",getPaymentById);
router.post("/:id/confirm",confirmedPayment)

export {router}