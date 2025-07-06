import { FastifyInstance } from "fastify";

export const createInvoice = async (
  fastify: FastifyInstance,
  userId: string,
  clientId: string,
  amount: number,
  dueDate: Date
) => {
  // Create Razorpay order
  const order = await fastify.razorpay.orders.create({
    amount: amount * 100, // in paise
    currency: "INR",
    payment_capture: 1,
  });

  // Store in DB
  const invoice = await fastify.prisma.invoice.create({
    data: {
      userId,
      clientId,
      amount,
      currency: "INR",
      dueDate,
      paymentStatus: "PENDING",
      razorpayOrderId: order.id,
    },
  });

  return { invoice, order };
};

export const updatePaymentStatus = async (
  fastify: FastifyInstance,
  razorpayOrderId: string,
  razorpayPaymentId: string
) => {
  const updated = await fastify.prisma.invoice.updateMany({
    where: { razorpayOrderId },
    data: {
      paymentStatus: "PAID",
      razorpayPaymentId,
    },
  });

  return updated;
};
