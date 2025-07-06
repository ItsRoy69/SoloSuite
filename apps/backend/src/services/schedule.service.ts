import { FastifyInstance } from 'fastify'

export const createSchedule = async (
  fastify: FastifyInstance,
  userId: string,
  clientId: string,
  title: string,
  description: string,
  date: Date,
  startTime: string,
  endTime: string
) => {
  const schedule = await fastify.prisma.schedule.create({
    data: {
      userId,
      clientId,
      title,
      description,
      date,
      startTime,
      endTime
    }
  })
  return schedule
}

export const getSchedulesByUser = async (fastify: FastifyInstance, userId: string) => {
  const schedules = await fastify.prisma.schedule.findMany({
    where: { userId },
    orderBy: { date: 'asc' }
  })
  return schedules
}

export const updateScheduleStatus = async (
  fastify: FastifyInstance,
  scheduleId: string,
  status: string
) => {
  const updated = await fastify.prisma.schedule.update({
    where: { id: scheduleId },
    data: { status }
  })
  return updated
}
