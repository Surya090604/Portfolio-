import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import type { IncomingMessage, ServerResponse } from 'http'

// Read raw body from request
async function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', chunk => { data += chunk })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'ai-chat-api',
      configureServer(server) {
        server.middlewares.use('/api/chat', async (req: IncomingMessage, res: ServerResponse) => {
          if (req.method !== 'POST') { res.statusCode = 405; res.end('Method Not Allowed'); return }
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.setHeader('Content-Type', 'application/json')

          const apiKey = process.env.ANTHROPIC_API_KEY
          if (!apiKey) {
            res.statusCode = 503
            res.end(JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured', demo: true }))
            return
          }

          try {
            const body = await readBody(req)
            const { messages, systemPrompt } = JSON.parse(body)

            const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
              method: 'POST',
              headers: {
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
                'content-type': 'application/json',
              },
              body: JSON.stringify({
                model: 'claude-haiku-4-5-20251001',
                max_tokens: 600,
                system: systemPrompt,
                messages: messages,
              }),
            })

            if (!anthropicRes.ok) {
              const err = await anthropicRes.text()
              res.statusCode = anthropicRes.status
              res.end(JSON.stringify({ error: err }))
              return
            }

            const data = await anthropicRes.json() as { content: { text: string }[] }
            const text = data.content?.[0]?.text ?? ''
            res.statusCode = 200
            res.end(JSON.stringify({ text }))
          } catch (e) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: String(e) }))
          }
        })
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
