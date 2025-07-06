import { FastifyRequest, FastifyReply } from 'fastify'
import { createSchedule, getSchedulesByUser, updateScheduleStatus } from '../services/schedule.service'

export const createScheduleController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const { clientId, title, description, date, startTime, endTime } = req.body as any
    const userId = (req.user as any).id
    const schedule = await createSchedule(req.server, userId, clientId, title, description, new Date(date), startTime, endTime)
    reply.code(201).send(schedule)
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}

export const getSchedulesController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const userId = (req.user as any).id
    const schedules = await getSchedulesByUser(req.server, userId)
    reply.send(schedules)
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}

export const updateScheduleStatusController = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const { id } = req.params as any
    const { status } = req.body as any
    const updated = await updateScheduleStatus(req.server, id, status)
    reply.send(updated)
  } catch (err: any) {
    reply.code(400).send({ error: err.message })
  }
}
