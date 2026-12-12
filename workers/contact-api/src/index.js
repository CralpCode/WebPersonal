import { EmailMessage } from 'cloudflare:email'

const ALLOWED_ORIGINS = new Set([
  'https://cralpcode.me',
  'https://www.cralpcode.me'
])

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store'
  }
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }
  return headers
}

function jsonResponse(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin)
    }
  })
}

function sanitizeHeader(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim()
}

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

function encodeMimeWord(str) {
  return `=?UTF-8?B?${toBase64Utf8(str)}?=`
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin')

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) })
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Método no permitido' }, 405, origin)
    }

    let payload
    try {
      payload = await request.json()
    } catch {
      return jsonResponse({ error: 'Cuerpo JSON inválido' }, 400, origin)
    }

    if (payload?._gotcha) {
      return jsonResponse({ ok: true }, 200, origin)
    }

    const name = sanitizeHeader(payload?.name)
    const email = sanitizeHeader(payload?.email)
    const subject = sanitizeHeader(payload?.subject) || 'Nuevo mensaje desde tu portafolio'
    const message = String(payload?.message ?? '').trim()
    const turnstileToken = String(payload?.['cf-turnstile-response'] ?? '').trim()

    if (!name || name.length > 100) {
      return jsonResponse({ error: 'Nombre inválido' }, 400, origin)
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return jsonResponse({ error: 'Email inválido' }, 400, origin)
    }
    if (subject.length > 150) {
      return jsonResponse({ error: 'Asunto demasiado largo' }, 400, origin)
    }
    if (message.length < 10 || message.length > 2000) {
      return jsonResponse({ error: 'El mensaje debe tener entre 10 y 2000 caracteres' }, 400, origin)
    }
    if (!turnstileToken || turnstileToken.length > 2048) {
      return jsonResponse({ error: 'Verificación anti-bot requerida' }, 403, origin)
    }

    const expectedHostnames = new Set(
      String(env.TURNSTILE_HOSTNAMES || '')
        .split(',')
        .map(h => h.trim())
        .filter(Boolean)
    )

    const clientIp = request.headers.get('CF-Connecting-IP') || ''
    let verifyData
    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        signal: AbortSignal.timeout(10000),
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: turnstileToken,
          remoteip: clientIp
        })
      })
      if (!verifyRes.ok) {
        throw new Error(`siteverify HTTP ${verifyRes.status}`)
      }
      verifyData = await verifyRes.json()
    } catch (err) {
      console.error(JSON.stringify({ event: 'turnstile_error', error: String(err) }))
      return jsonResponse({ error: 'No se pudo verificar la protección anti-bot' }, 403, origin)
    }

    if (
      !verifyData?.success
      || verifyData?.action !== 'contact'
      || (expectedHostnames.size > 0 && !expectedHostnames.has(verifyData?.hostname))
    ) {
      console.warn(JSON.stringify({
        event: 'turnstile_rejected',
        codes: verifyData?.['error-codes'],
        hostname: verifyData?.hostname,
        action: verifyData?.action
      }))
      return jsonResponse({ error: 'Verificación anti-bot fallida. Inténtalo nuevamente.' }, 403, origin)
    }

    const fromEmail = env.FROM_EMAIL || 'contacto@cralpcode.me'
    const toEmail = env.TO_EMAIL || '1.carlosraullopez@gmail.com'
    const bodyText = [
      `Nombre: ${name}`,
      `Email: ${email}`,
      `Asunto: ${subject}`,
      `IP: ${clientIp || 'desconocida'}`,
      '',
      'Mensaje:',
      message
    ].join('\r\n')

    const rawMime = [
      `From: "Portafolio CralpCode" <${fromEmail}>`,
      `To: <${toEmail}>`,
      `Reply-To: "${name.replace(/"/g, '')}" <${email}>`,
      `Subject: ${encodeMimeWord(`[Portafolio] ${subject}`)}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@cralpcode.me>`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      toBase64Utf8(bodyText)
    ].join('\r\n')

    try {
      const emailMessage = new EmailMessage(fromEmail, toEmail, rawMime)
      await env.CONTACT_EMAIL.send(emailMessage)
      console.log(JSON.stringify({ event: 'contact_email_sent', from: email, subject }))
      return jsonResponse({ ok: true }, 200, origin)
    } catch (err) {
      console.error(JSON.stringify({ event: 'email_send_error', error: String(err) }))
      return jsonResponse({ error: 'No se pudo enviar el correo en este momento.' }, 502, origin)
    }
  }
}
