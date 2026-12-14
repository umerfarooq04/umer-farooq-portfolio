
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { generateAssistantReply } from '../src/server/assistant'

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  console.log('OpenAI key loaded:', Boolean(process.env.OPENAI_API_KEY))
  const result = await generateAssistantReply(req.body, process.env.OPENAI_API_KEY)
  return res.status(result.status).json(result.body)
}
