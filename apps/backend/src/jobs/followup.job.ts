import { Worker } from 'bullmq'
import IORedis from 'ioredis'
import { sendFollowUpEmail } from '../services/followup.service'

const connection = new IORedis(process.env.REDIS_URL as string, {
  maxRetriesPerRequest: null
})

export const followupWorker = new Worker(
  'followup-queue',
  async job => {
    console.log('Processing follow-up job:', job.data)
    const { userId, clientId, content } = job.data
    await sendFollowUpEmail(userId, clientId, content)
  },
  { connection }
)

followupWorker.on('completed', job => {
  console.log(`Follow-up job completed: ${job.id}`)
})

followupWorker.on('failed', (job, err) => {
  console.error(`Follow-up job failed: ${job?.id}`, err)
})
