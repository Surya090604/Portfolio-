// Vercel serverless function — deploy to vercel.com for production
export default async function handler(req, res) {
  if (req.method !== 'POST') { res.status(405).end(); return }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) { res.status(503).json({ error: 'API key not configured', demo: true }); return }

  try {
    const { messages, systemPrompt } = req.body
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ model: 'claude-haiku-4-5-20251001', max_tokens: 600, system: systemPrompt, messages }),
    })
    const data = await response.json()
    res.status(200).json({ text: data.content?.[0]?.text ?? '' })
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
}
