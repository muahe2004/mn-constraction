const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^(?:\+84|0)(?:[\s.-]?\d){9}$/

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return response.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, phone, message } = request.body ?? {}
  if (typeof name !== 'string' || !name.trim() || name.length > 200 ||
      typeof email !== 'string' || !emailPattern.test(email.trim()) ||
      typeof phone !== 'string' || !phonePattern.test(phone.trim()) ||
      typeof message !== 'string' || !message.trim() || message.length > 5000) {
    return response.status(400).json({ error: 'Invalid form data' })
  }

  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL
  const apiKey = process.env.RESEND_API_KEY
  if (!from || !to || !apiKey) {
    return response.status(500).json({ error: 'Email service is not configured' })
  }

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email.trim(),
        subject: '[MN Cons] Yêu cầu liên hệ từ khách hàng',
        text: `Họ và tên: ${name.trim()}\nĐịa chỉ Email: ${email.trim()}\nSố điện thoại: ${phone.trim()}\n\n${message.trim()}`,
      }),
    })
    if (!result.ok) {
      console.error('Resend rejected contact email:', result.status, await result.text())
      return response.status(502).json({ error: 'Unable to send email' })
    }
    return response.status(200).json({ ok: true })
  } catch (error) {
    console.error('Contact email failed', error)
    return response.status(500).json({ error: 'Unable to send email' })
  }
}
