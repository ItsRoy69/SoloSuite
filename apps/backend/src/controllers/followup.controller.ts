import { FastifyRequest, FastifyReply } from 'fastify'
import { scheduleFollowUp } from '../services/followup.service'

export const scheduleFollowUpController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const { clientId, content, scheduledTime } = req.body as any
    const userId = (req.user as any).id
    const followup = await scheduleFollowUp(req.server, userId, clientId, content, new Date(scheduledTime))
    reply.code(201).send(followup)
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}
