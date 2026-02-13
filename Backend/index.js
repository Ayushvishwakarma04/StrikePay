import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import { router } from "./modules/payment/payment.route.js"

dotenv.config();
const app=express();
app.use(express.json())

app.listen(process.env.PORT,()=>{
  console.log(`Listening on ${process.env.PORT}`);
})

app.use("/api/payments",router)