import { PrismaClient } from "../../generated/prisma/index.js";

const prisma=new PrismaClient();

const createPaymentIntent = async(paymentData)=>{
  try {
    const {amount, currency, userId}=paymentData;
    const user = await prisma.user.findUnique({
      where:{id:userId}
    });

    if (!user){
      throw new Error("User Not Found");
    }

    const idempotencyKey=`${userId}-${Date.now()}-${Math.random()}`;

    const paymentIntent = await prisma.paymentIntent.create({
      data:{
        userId,
        amount,
        currency,
        status:"PENDING",
        idempotencyKey
      },
      include:{
        user:true
      }
    });
    return paymentIntent;
  } catch (error) {
    throw new Error(`Failed to create payment Intent: ${error.message}`);
  }
};

const getPaymentIntent = async(paymentId)=>{
  return await prisma.paymentIntent.findUnique({
    where:{id:paymentId},
    include:{
      transactions:true,
      user:true
    }
  })
}

const updatePaymentStatus = async(paymentId,status)=>{
  return await prisma.paymentIntent.update({
    where:{id:paymentId},
    data:{status}
  });
};

export {createPaymentIntent,getPaymentIntent,updatePaymentStatus}