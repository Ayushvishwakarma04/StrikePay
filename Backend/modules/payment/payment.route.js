import express from "express";
import {createPayment} from "./payment.controller.js"

const router = express.Router();

router.post("/",createPayment)

export {router}