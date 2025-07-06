import { FastifyInstance } from 'fastify'
import { createInvoiceController, razorpayWebhookController } from '../controllers/invoice.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

async function invoiceRoutes(fastify: FastifyInstance) {
  fastify.post('/invoice', { preHandler: [authMiddleware] }, createInvoiceController)
  fastify.post('/razorpay/webhook', razorpayWebhookController)
}

export default invoiceRoutes
