import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createAdminClient } from '@/lib/supabase/admin'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://muzevault.studiolumai.com'

async function sendWelcomeEmail(email: string, firstName: string, loginUrl: string): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) {
    console.warn('[webhook] RESEND_API_KEY not set — skipping welcome email')
    return
  }

  const greeting = firstName ? `Hi ${firstName},` : 'Hi,'

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Solène <muzevault@solene.studiolumai.com>',
      to: email,
      subject: 'Welcome to Solène Content Vault — your access is ready ✨',
      html: `
        <div style="font-family: 'Inter', sans-serif; max-width: 560px; margin: 0 auto; background: #fdf8f5; padding: 48px 40px; color: #3d2535;">

          <h1 style="font-family: serif; font-size: 28px; font-weight: 400; margin: 0 0 4px 0; color: #3d2535;">Solène</h1>
          <p style="font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #c9829e; margin: 0 0 32px 0;">AI Creator Vault</p>

          <p style="font-size: 15px; color: #3d2535; line-height: 1.7; margin: 0 0 8px 0;">${greeting}</p>
          <h2 style="font-size: 22px; font-weight: 600; margin: 0 0 16px 0; line-height: 1.3;">Welcome to Solène Content Vault — we're so excited to have you!</h2>

          <p style="font-size: 15px; color: #3d2535; line-height: 1.7; margin: 0 0 32px 0;">
            Your access is ready. Click the button below to set your password and step inside your vault.
          </p>

          <div style="margin: 32px 0;">
            <a href="${loginUrl}" style="display: inline-block; background: linear-gradient(135deg, #c9829e, #d4a574); color: white; font-weight: 600; font-size: 15px; padding: 16px 36px; text-decoration: none; letter-spacing: 0.05em; border-radius: 8px;">
              Set My Password &amp; Enter the Vault
            </a>
          </div>

          <p style="font-size: 14px; color: #3d2535; line-height: 1.7; margin: 0 0 8px 0;">Inside your vault you'll find:</p>
          <ul style="list-style: none; padding: 0; margin: 0 0 32px 0;">
            <li style="font-size: 14px; color: #3d2535; line-height: 1.8; padding: 4px 0;">✨ Curated AI image prompts</li>
            <li style="font-size: 14px; color: #3d2535; line-height: 1.8; padding: 4px 0;">🎬 Motion prompts to animate your avatar</li>
            <li style="font-size: 14px; color: #3d2535; line-height: 1.8; padding: 4px 0;">📁 Organised by category (Beauty, Fashion, Fitness and more)</li>
            <li style="font-size: 14px; color: #3d2535; line-height: 1.8; padding: 4px 0;">📋 One click to copy any prompt</li>
          </ul>

          <p style="font-size: 14px; color: #3d2535; line-height: 1.7; margin: 0 0 32px 0;">
            If you have any issues accessing your vault, just reply to this email and I'll sort it out for you personally.
          </p>

          <div style="border-top: 1px solid #edddd4; padding-top: 24px; margin-top: 8px;">
            <p style="font-size: 14px; color: #3d2535; line-height: 1.7; margin: 0 0 4px 0;">Welcome to the community!</p>
            <p style="font-size: 14px; color: #7a5060; margin: 0 0 16px 0;">With love,<br/><strong style="color: #3d2535;">Solène</strong></p>
          </div>

          <div style="border-top: 1px solid #edddd4; padding-top: 16px; margin-top: 8px;">
            <p style="font-size: 12px; color: #b09098; margin: 0 0 4px 0;">
              <a href="https://muzevault.studiolumai.com" style="color: #c9829e; text-decoration: none;">muzevault.studiolumai.com</a>
              &nbsp;·&nbsp; instagram: @iamsolene.ai
            </p>
            <p style="font-size: 11px; color: #b09098; margin: 8px 0 0 0; line-height: 1.5;">
              This link expires in 24 hours. If you didn't make a purchase, ignore this email.
            </p>
          </div>

        </div>
      `,
    }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(`Resend error: ${JSON.stringify(err)}`)
  }
}

interface SystemePayload {
  customer?: {
    email?: string
    fields?: {
      first_name?: string
      surname?: string
      [key: string]: unknown
    }
    [key: string]: unknown
  }
  // Systeme.io includes product/funnel info — exact field varies by plan
  product?: { id?: number | string; name?: string; [key: string]: unknown }
  funnel?: { id?: number | string; name?: string; [key: string]: unknown }
  funnel_step?: { id?: number | string; name?: string; [key: string]: unknown }
  order?: {
    product?: { id?: number | string; name?: string }
    [key: string]: unknown
  }
  [key: string]: unknown
}

function verifySignature(rawBody: string, signature: string, secret: string): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex')

  // timingSafeEqual requires same-length buffers — guard against length mismatch
  const a = Buffer.from(expected)
  const b = Buffer.from(signature)
  if (a.length !== b.length) return false

  return crypto.timingSafeEqual(a, b)
}

export async function POST(req: NextRequest) {
  // ── 1. Read raw body first (required for HMAC) ────────────────────────────
  const rawBody = await req.text()

  // ── 2. Verify secret ──────────────────────────────────────────────────────
  // Supports two modes:
  //   a) URL query param:  ?secret=mzv_secret_2024  (funnel-level webhooks)
  //   b) Header HMAC:      x-webhook-signature       (global webhooks, legacy)
  const secret = process.env.WEBHOOK_SECRET

  if (!secret) {
    console.warn('[webhook] ⚠️  WEBHOOK_SECRET not set — skipping auth check')
  } else {
    // Mode A: simple secret in query string (Systeme.io funnel webhooks)
    const querySecret = req.nextUrl.searchParams.get('secret')
    if (querySecret) {
      const a = Buffer.from(querySecret)
      const b = Buffer.from(secret)
      const match = a.length === b.length && crypto.timingSafeEqual(a, b)
      if (!match) {
        console.warn('[webhook] Query secret mismatch — unauthorized')
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      console.info('[webhook] ✓ Query secret verified')
    } else {
      // Mode B: HMAC signature in header (global webhooks)
      const signature = req.headers.get('x-webhook-signature') ?? ''
      if (!signature) {
        console.warn('[webhook] No secret or signature provided — unauthorized')
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      if (!verifySignature(rawBody, signature, secret)) {
        console.warn('[webhook] HMAC signature mismatch — unauthorized')
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      console.info('[webhook] ✓ HMAC signature verified')
    }
  }

  // ── 3. Parse body ─────────────────────────────────────────────────────────
  let body: SystemePayload
  try {
    body = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  // ── 4. Log full payload (helps identify product ID field) ────────────────
  console.info('[webhook] Raw payload:', JSON.stringify(body, null, 2))

  // ── 4b. Product filter — ignore sales for other products ─────────────────
  const allowedProductId = process.env.SYSTEME_PRODUCT_ID
  if (allowedProductId) {
    // Systeme.io may put product info in different places depending on plan
    const productId =
      String(body.product?.id ?? '') ||
      String(body.order?.product?.id ?? '') ||
      String(body.funnel_step?.id ?? '')

    if (productId && productId !== allowedProductId) {
      console.info(`[webhook] Ignoring sale for product ${productId} (expected ${allowedProductId})`)
      return NextResponse.json({ ignored: true }, { status: 200 })
    }
  }

  // ── 5. Extract customer fields ────────────────────────────────────────────
  // Systeme.io uses different payload shapes for global vs funnel webhooks:
  //   Global:  body.customer.email / body.customer.fields.first_name
  //   Funnel:  body.contact.email  / body.contact.fields.first_name
  //            OR body.email / body.first_name at root level
  // Systeme.io funnel webhook shape: { type, data: { customer: { email, fields } } }
  // Fallback to legacy global shape:  { customer: { email, fields } }
  const data = (body.data ?? {}) as Record<string, unknown>
  const contact = (data.customer ?? data.contact ?? body.customer ?? body.contact ?? {}) as Record<string, unknown>
  const fields = (contact.fields ?? {}) as Record<string, unknown>

  const email =
    (contact.email as string | undefined) ??
    (body.email as string | undefined) ??
    (data.email as string | undefined)

  const firstName =
    (fields.first_name as string | undefined) ??
    (fields.firstname as string | undefined) ??
    (body.first_name as string | undefined) ?? ''

  const lastName =
    (fields.surname as string | undefined) ??
    (fields.last_name as string | undefined) ??
    (body.last_name as string | undefined) ?? ''

  const fullName = [firstName, lastName].filter(Boolean).join(' ').trim()

  console.info(`[webhook] New Sale — email: ${email} | name: ${fullName}`)

  if (!email) {
    console.warn('[webhook] No email found in payload. Full body:', JSON.stringify(body))
    return NextResponse.json({ error: 'Missing email in payload' }, { status: 400 })
  }

  // ── 6. Create Supabase Auth user (uses SUPABASE_SERVICE_ROLE_KEY) ─────────
  let supabase
  try {
    supabase = createAdminClient()
  } catch (err) {
    console.error('[webhook] Failed to init Supabase admin client:', err)
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
  }

  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      first_name: firstName ?? '',
      last_name: lastName ?? '',
    },
  })

  if (authError) {
    if (!authError.message.toLowerCase().includes('already registered')) {
      console.error('[webhook] Auth createUser error:', authError.message)
      return NextResponse.json({ error: authError.message }, { status: 500 })
    }
    console.info(`[webhook] User already exists: ${email}`)
  } else {
    console.info(`[webhook] ✓ Auth user created: ${email}`)
  }

  // ── 6. Upsert profile ─────────────────────────────────────────────────────
  let userId = authData?.user?.id
  if (!userId) {
    const { data: listData } = await supabase.auth.admin.listUsers()
    userId = listData?.users?.find((u) => u.email === email)?.id
  }

  if (userId) {
    const { error: profileError } = await supabase.from('profiles').upsert(
      { id: userId, email, is_admin: false },
      { onConflict: 'id' }
    )
    if (profileError) {
      console.error('[webhook] Profile upsert error:', profileError.message)
    } else {
      console.info(`[webhook] ✓ Profile upserted: ${email}`)
    }
  }

  // ── 7. Generate recovery link and send welcome email via Resend ──────────
  try {
    const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
      type: 'recovery',
      email,
      options: { redirectTo: `${SITE_URL}/auth/confirm` },
    })

    if (linkError || !linkData?.properties?.hashed_token) {
      console.warn('[webhook] generateLink failed:', linkError?.message, '— user created but no welcome email sent')
    } else {
      const token_hash = linkData.properties.hashed_token
      const loginUrl = `${SITE_URL}/auth/confirm?token_hash=${encodeURIComponent(token_hash)}&type=recovery`
      await sendWelcomeEmail(email, firstName ?? '', loginUrl)
      console.info(`[webhook] ✓ Welcome email sent to ${email}`)
    }
  } catch (emailErr) {
    // Non-fatal — user is created, email just didn't send
    console.error('[webhook] Welcome email error:', emailErr)
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
