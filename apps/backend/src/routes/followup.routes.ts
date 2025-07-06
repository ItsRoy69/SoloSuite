import { FastifyInstance } from 'fastify'
import { scheduleFollowUpController } from '../controllers/followup.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

async function followupRoutes(fastify: FastifyInstance) {
  fastify.post('/followup', { preHandler: [authMiddleware] }, scheduleFollowUpController)
}

export default followupRoutes
