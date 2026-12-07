import { NextRequest, NextResponse } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as 'recovery' | 'signup' | 'invite' | 'email' | null

  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value, options }) =>
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            cookieStore.set(name, value, options as any)
          )
        },
      },
    }
  )

  // ── token_hash flow (Resend welcome email & password reset) ──────────────
  if (token_hash && type) {
    console.log('[auth/confirm] token_hash flow, type:', type)
    const { error } = await supabase.auth.verifyOtp({ token_hash, type })
    if (error) {
      console.log('[auth/confirm] verifyOtp failed:', error.message)
      return NextResponse.redirect(`${origin}/login?error=expired`)
    }
    console.log('[auth/confirm] verifyOtp succeeded — redirecting to /reset-password')
    return NextResponse.redirect(`${origin}/reset-password`)
  }

  // ── PKCE code flow (legacy Supabase forgot-password emails) ─────────────
  if (code) {
    console.log('[auth/confirm] PKCE code flow')
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) {
      console.log('[auth/confirm] exchangeCodeForSession failed:', error.message)
      return NextResponse.redirect(`${origin}/login?error=expired`)
    }
    console.log('[auth/confirm] exchangeCodeForSession succeeded — redirecting to /reset-password')
    return NextResponse.redirect(`${origin}/reset-password`)
  }

  console.log('[auth/confirm] No code or token_hash — redirecting to /login?error=expired')
  return NextResponse.redirect(`${origin}/login?error=expired`)
}
