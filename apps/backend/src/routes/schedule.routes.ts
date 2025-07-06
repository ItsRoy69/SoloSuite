import { FastifyInstance } from 'fastify'
import { createScheduleController, getSchedulesController, updateScheduleStatusController } from '../controllers/schedule.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

async function scheduleRoutes(fastify: FastifyInstance) {
  fastify.post('/schedule', { preHandler: [authMiddleware] }, createScheduleController)
  fastify.get('/schedule', { preHandler: [authMiddleware] }, getSchedulesController)
  fastify.patch('/schedule/:id/status', { preHandler: [authMiddleware] }, updateScheduleStatusController)
}

export default scheduleRoutes
