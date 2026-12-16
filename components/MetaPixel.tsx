'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Clara Vale Pixel (Meta Business: Clara Vale). Not a secret.
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1868065767721488'

const CHECKOUT_HOSTS = ['studiolumai.com', 'www.studiolumai.com']
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid']

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    __cvPixelQueue?: unknown[][]
  }
}

// Events fired before the Pixel script runs wait in a queue and are sent on init.
function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  if (window.fbq) window.fbq('track', event, params)
  else (window.__cvPixelQueue = window.__cvPixelQueue || []).push(['track', event, params])
}

// Keep the ad's UTM tags so Systeme.io knows which campaign sold.
function rememberUtms() {
  try {
    const current = new URLSearchParams(window.location.search)
    const found: Record<string, string> = {}
    UTM_KEYS.forEach((k) => {
      const v = current.get(k)
      if (v) found[k] = v
    })
    if (Object.keys(found).length) sessionStorage.setItem('cv_utms', JSON.stringify(found))
  } catch {}
}

function savedUtms(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem('cv_utms') || '{}')
  } catch {
    return {}
  }
}

export default function MetaPixel() {
  const pathname = usePathname()
  const disabled = pathname?.startsWith('/admin')

  useEffect(() => {
    if (disabled) return
    rememberUtms()
    track('PageView')
    if (pathname === '/') {
      track('ViewContent', { content_name: 'MuzeVault', value: 39, currency: 'USD' })
    }
  }, [pathname, disabled])

  useEffect(() => {
    if (disabled) return
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement | null)?.closest('a') as HTMLAnchorElement | null
      if (!link || !link.href) return
      let url: URL
      try {
        url = new URL(link.href)
      } catch {
        return
      }
      if (!CHECKOUT_HOSTS.includes(url.hostname)) return
      track('InitiateCheckout', { content_name: 'MuzeVault', value: 39, currency: 'USD' })
      const utms = savedUtms()
      let changed = false
      Object.entries(utms).forEach(([k, v]) => {
        if (!url.searchParams.has(k)) {
          url.searchParams.set(k, v)
          changed = true
        }
      })
      if (changed) link.href = url.toString()
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [disabled])

  if (disabled) return null

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');
(window.__cvPixelQueue||[]).forEach(function(a){fbq.apply(null,a)});
window.__cvPixelQueue=[];`}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  )
}
