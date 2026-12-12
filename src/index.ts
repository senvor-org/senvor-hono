import { Hono } from 'hono'

const app = new Hono()
app.post('/welcome', async () => {
  const key = process.env.SENVOR_API_KEY
  if (!key?.startsWith('sv_test_')) throw new Error('Test key required')

  const res = await fetch('https://app.usesenvor.com/api/transactional', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'welcome/user_123',
    },
    body: JSON.stringify({
      to: "ada@example.com",
      from_name: "Acme",
      from_address: "hi@acme.com",
      subject: "Welcome to Acme",
      html: "<p>Hi Ada, thanks for signing up!</p>",
      text: "Hi Ada, thanks for signing up!"
    }),
  })

  const data = await res.json()
  if (!res.ok) throw new Error(`senvor: ${res.status} ${data.error}`)
  return Response.json(data, { status: res.status })
})

export default app
