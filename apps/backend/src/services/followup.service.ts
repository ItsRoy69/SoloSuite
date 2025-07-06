import { FastifyInstance } from 'fastify'

export const scheduleFollowUp = async (
  fastify: FastifyInstance,
  userId: string,
  clientId: string,
  content: string,
  scheduledTime: Date
) => {
  const { followupQueue } = await import('../queues/followup.queue')

  await followupQueue.add(
    'send-followup',
    { userId, clientId, content },
    { delay: scheduledTime.getTime() - Date.now() }
  )

  const followup = await fastify.prisma.followUp.create({
    data: {
      userId,
      clientId,
      type: 'EMAIL',
      content,
      scheduledTime,
      sentStatus: 'SCHEDULED'
    }
  })

  return followup
}

export const sendFollowUpEmail = async (
  userId: string,
  clientId: string,
  content: string
) => {
  console.log(`Sending follow-up to client ${clientId}: ${content}`)
}
