import { FastifyRequest, FastifyReply } from 'fastify'
import { createInvoice, updatePaymentStatus } from '../services/invoice.service'

export const createInvoiceController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const { clientId, amount, dueDate } = req.body as any
    const userId = (req.user as any).id
    const { invoice, order } = await createInvoice(req.server, userId, clientId, amount, new Date(dueDate))
    reply.code(201).send({ invoice, order })
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}

export const razorpayWebhookController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const payload = req.body as any
    const razorpayOrderId = payload.payload.payment.entity.order_id
    const razorpayPaymentId = payload.payload.payment.entity.id

    await updatePaymentStatus(req.server, razorpayOrderId, razorpayPaymentId)
    reply.send({ status: 'success' })
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}
