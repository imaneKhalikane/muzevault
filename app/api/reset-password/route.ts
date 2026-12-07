import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceKey) throw new Error('Missing Supabase env vars')
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

export async function POST(req: NextRequest) {
  const { email } = await req.json()
  if (!email || typeof email !== 'string') {
    return NextResponse.json({ error: 'Email required' }, { status: 400 })
  }

  const normalizedEmail = email.toLowerCase().trim()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://muzevault.studiolumai.com'
  const resendKey = process.env.RESEND_API_KEY

  if (!resendKey) {
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 })
  }

  try {
    const supabase = getAdminClient()

    const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
      type: 'recovery',
      email: normalizedEmail,
      options: { redirectTo: `${siteUrl}/auth/confirm` },
    })

    if (linkError || !linkData?.properties?.hashed_token) {
      console.error('reset-password: generateLink error:', linkError?.message)
      return NextResponse.json({ error: 'Could not generate reset link' }, { status: 500 })
    }

    const token_hash = linkData.properties.hashed_token
    const resetLink = `${siteUrl}/auth/confirm?token_hash=${encodeURIComponent(token_hash)}&type=recovery`

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Solène <muzevault@solene.studiolumai.com>',
        to: normalizedEmail,
        subject: 'Reset your Solène Content Vault password',
        html: `
          <div style="font-family: 'Inter', sans-serif; max-width: 520px; margin: 0 auto; background: #fdf8f5; padding: 48px 40px; color: #3d2535;">
            <h1 style="font-family: serif; font-size: 28px; font-weight: 400; margin: 0 0 4px 0; color: #3d2535;">Solène</h1>
            <p style="font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #c9829e; margin: 0 0 32px 0;">AI Creator Vault</p>
            <h2 style="font-size: 22px; font-weight: 600; margin: 0 0 16px 0;">Reset your password</h2>
            <p style="font-size: 15px; color: #3d2535; line-height: 1.7; margin: 0 0 32px 0;">
              Click the button below to set a new password for your vault.
            </p>
            <a href="${resetLink}" style="display: inline-block; background: linear-gradient(135deg, #c9829e, #d4a574); color: white; font-weight: 600; font-size: 15px; padding: 16px 36px; text-decoration: none; letter-spacing: 0.05em; border-radius: 8px;">
              Set New Password
            </a>
            <p style="font-size: 12px; color: #b09098; margin-top: 32px; line-height: 1.5;">
              This link expires in 24 hours. If you didn't request this, ignore this email.<br/>
              Questions? Just reply to this email.
            </p>
          </div>
        `,
      }),
    })

    if (!res.ok) {
      const err = await res.json()
      console.error('reset-password: Resend error:', err)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    return NextResponse.json({ message: 'Reset email sent' }, { status: 200 })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    console.error('reset-password: fatal error:', msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
