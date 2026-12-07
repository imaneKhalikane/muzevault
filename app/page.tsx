import Link from 'next/link'
import {
  Copy, Sparkles, Zap, ImageIcon, Video, BookOpen, Tag, RefreshCw, Download,
  Star, DollarSign, Users, TrendingUp, Check, ChevronDown, Shield, Clock,
  Layers, Play, Wand2
} from 'lucide-react'
import { createClient } from '@/lib/supabase/server'

const HERO_GRID = [
  '/hero/2026-05-25 Editorial Higgsfield 008.png',
  '/hero/2026-05-25 Editorial Higgsfield 009.png',
  '/hero/2026-05-25 Editorial Higgsfield 012.png',
  '/hero/2026-05-25 Editorial Higgsfield 013.png',
  '/hero/2026-05-25 Editorial Higgsfield 016.png',
  '/hero/2026-05-25 Editorial Higgsfield 017.png',
  '/hero/2026-05-25 Portrait Higgsfield 012.png',
  '/hero/2026-05-25 Portrait Higgsfield 017.png',
]

const CAROUSEL_IMAGES = [
  '/hero/2026-05-25 Editorial Higgsfield 008.png',
  '/hero/2026-05-25 Editorial Higgsfield 009.png',
  '/hero/2026-05-25 Editorial Higgsfield 012.png',
  '/hero/2026-05-25 Editorial Higgsfield 013.png',
  '/hero/2026-05-25 Editorial Higgsfield 015.png',
  '/hero/2026-05-25 Editorial Higgsfield 016.png',
  '/hero/2026-05-25 Editorial Higgsfield 017.png',
  '/hero/2026-05-25 Editorial Higgsfield 018.png',
  '/hero/2026-05-25 Portrait Higgsfield 012.png',
  '/hero/2026-05-25 Portrait Higgsfield 017.png',
  '/hero/2026-05-25 Travel Higgsfield 025.png',
  '/hero/hf_20260602_092513_d48fbe36-bb9a-4df1-acbb-6bb1b99ac558.png',
]

const TESTIMONIALS = [
  {
    name: 'Camille R.',
    role: 'UGC Creator · 42k followers',
    avatar: 'C',
    text: "I was spending hours trying to write prompts from scratch. Clara's vault changed everything — I generated 3 avatars in 20 minutes and they all looked like proper editorial shoots.",
    stars: 5,
  },
  {
    name: 'Maya T.',
    role: 'Content Strategist',
    avatar: 'M',
    text: 'The motion prompts are what got me. My talking-head videos now look like they were directed by someone. No camera, no crew — just the vault and an AI tool.',
    stars: 5,
  },
  {
    name: 'Léa D.',
    role: 'AI Entrepreneur · 28k followers',
    avatar: 'L',
    text: "Worth every cent. I've tried other prompt packs but nothing comes close to the quality and variety here. The editorial category alone is gold.",
    stars: 5,
  },
  {
    name: 'Sophia K.',
    role: 'Brand Consultant',
    avatar: 'S',
    text: "Finally a product built by someone who actually creates content. You can tell every prompt was tested and refined. My AI brand looks cohesive and professional.",
    stars: 5,
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Copy an Image Prompt',
    description: 'Browse our curated library of AI avatar prompts and copy the one that fits your vision.',
    icon: Copy,
  },
  {
    step: '02',
    title: 'Generate Your AI Avatar',
    description: 'Paste the prompt into your preferred AI image generator and create your talking-head avatar.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Animate with a Motion Prompt',
    description: 'Some prompts include a motion prompt — use it to animate your avatar with cinematic, lifelike movement.',
    icon: Zap,
  },
]

const COMPATIBLE_TOOLS = [
  { name: 'Midjourney', category: 'Image' },
  { name: 'Flux', category: 'Image' },
  { name: 'Ideogram', category: 'Image' },
  { name: 'Kling AI', category: 'Video' },
  { name: 'Higgsfield', category: 'Video' },
  { name: 'Runway', category: 'Video' },
  { name: 'HeyGen', category: 'Avatar' },
  { name: 'Pika', category: 'Video' },
]

const PERSONAS = [
  {
    emoji: '📱',
    title: 'Content Creators',
    desc: 'You post daily and need a consistent AI persona that looks on-brand. Stop spending hours prompting from scratch — copy, paste, generate.',
    tags: ['UGC', 'Instagram', 'TikTok'],
  },
  {
    emoji: '🏢',
    title: 'Personal Brand Builders',
    desc: "You want to look like a pro without hiring a photographer or videographer. The vault gives you editorial-quality results in minutes.",
    tags: ['LinkedIn', 'Authority', 'B2B'],
  },
  {
    emoji: '🚀',
    title: 'AI Entrepreneurs',
    desc: "You're building a faceless brand or digital product. These prompts help you create a cohesive AI identity that sells.",
    tags: ['Faceless', 'Digital Products', 'Automation'],
  },
  {
    emoji: '🎨',
    title: 'Agency Owners & Freelancers',
    desc: 'Deliver AI content for multiple clients at scale. The vault is your unfair advantage — hundreds of tested prompts ready to deploy.',
    tags: ['Clients', 'Scale', 'Efficiency'],
  },
]

const FAQS = [
  {
    q: 'What tools do I need to use these prompts?',
    a: 'Any AI image or video generator works — Midjourney, Flux, Ideogram, Kling, Higgsfield, Runway, HeyGen, and more. The prompts are tool-agnostic; you just paste and generate.',
  },
  {
    q: 'What exactly is inside the vault?',
    a: 'You get 300+ image prompts organised by category (Portrait, Editorial, UGC, Fashion, Commercial, Travel, and more), plus select motion prompts to animate your avatars. New prompts are added every week.',
  },
  {
    q: 'Is this a subscription or one-time payment?',
    a: 'One-time payment of $39 — yours forever. You get lifetime access including all future prompt additions at no extra cost.',
  },
  {
    q: 'What if I already know how to write prompts?',
    a: "Even experienced prompters find the vault valuable — you're not paying for knowledge, you're paying for hundreds of hours of testing and refinement already done for you.",
  },
  {
    q: 'Do I need any design or technical skills?',
    a: 'Zero. If you can copy and paste, you can use the vault. Each prompt is ready to use with no editing required.',
  },
  {
    q: 'What is your refund policy?',
    a: 'We offer a 7-day money-back guarantee. If the vault is not right for you, email us and we will refund you, no questions asked.',
  },
]

export default async function LandingPage() {
  const stanUrl = process.env.NEXT_PUBLIC_STAN_STORE_URL || '#'

  // Fetch live prompt count and round down to nearest 100
  const supabase = createClient()
  const { count } = await supabase.from('prompts').select('*', { count: 'exact', head: true })
  const promptCount = count ?? 0
  const promptLabel = `${Math.floor(promptCount / 100) * 100}+ Image Prompts`

  const FEATURES = [
    { icon: ImageIcon, title: promptLabel, desc: 'Hand-crafted prompts for stunning AI avatars across every style and category' },
    { icon: Video, title: 'Motion Prompts', desc: 'Select prompts include animation cues to bring your avatar to cinematic life' },
    { icon: Tag, title: 'Tagged & Categorised', desc: 'Filter by Ad campaign, UGC, Editorial, Fashion, Travel & more' },
    { icon: BookOpen, title: 'New Prompts Weekly', desc: 'Fresh content drops every week — your vault keeps growing' },
    { icon: RefreshCw, title: 'Multi-Style Library', desc: 'Portraits, editorial, commercial, lifestyle & more in one place' },
    { icon: Download, title: 'Lifetime Access', desc: 'One payment — yours forever, including all future additions' },
  ]

  return (
    <div className="min-h-screen bg-[#F5EFE3]">
      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-[#D4C9B0] bg-[#F5EFE3]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div>
            <span className="font-heading text-xl font-black text-[#0E1A14] tracking-wide">
              Clara
            </span>
            <div className="site-subtitle">AI Creator Vault</div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-[#4A5E55] hover:text-[#0E1A14] transition-colors font-medium">
              Sign In
            </Link>
            <Link href="https://www.studiolumai.com/muzevaultorder" className="btn-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-sm">
              Get Access
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Avatar image grid */}
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 gap-0.5">
          {HERO_GRID.map((src, i) => (
            <div key={i} className="relative overflow-hidden">
              <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to bottom, rgba(14,26,20,0.55) 0%, rgba(14,26,20,0.85) 100%)',
                }}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F5EFE3]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm text-white mb-8 font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            AI Creator Vault
          </div>

          <h1 className="font-heading text-6xl md:text-8xl font-light tracking-tight leading-[1.05] text-white mb-4 drop-shadow-2xl" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
            Prompt like a director.
          </h1>
          {/* Fixed: hero accent line uses warm gradient readable on dark background */}
          <h1 className="font-heading text-6xl md:text-8xl font-light tracking-tight leading-[1.05] mb-8 drop-shadow-2xl" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
            <span style={{ background: 'linear-gradient(to right, #D4A57A, #F5EFE3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Create like a visionary.
            </span>
          </h1>

          <p className="text-base md:text-lg text-white/90 max-w-xl mx-auto mb-10 leading-relaxed font-light" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.3)' }}>
            Unlock a curated vault of AI avatar image prompts and motion prompts — everything you
            need to create professional talking-head videos without a camera.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href="https://www.studiolumai.com/muzevaultorder"
              className="btn-gradient w-full sm:w-auto px-9 py-4 text-base font-semibold text-white shadow-md"
            >
              Get Access — $39 Lifetime Deal
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-9 py-4 rounded-[30px] text-base font-medium border border-white/30 text-white hover:bg-white/10 transition-all"
            >
              I Already Purchased →
            </Link>
          </div>

          {/* Quick trust signals in hero */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-white/75 text-sm">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-[#B58563]" /> 7-day money-back guarantee</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#B58563]" /> Instant access after purchase</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#B58563]" /> Lifetime deal — no subscription</span>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ── */}
      <section className="py-10 px-6 bg-[#1A3A2E]">
        <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '500+', label: 'Creators inside' },
            { value: '300+', label: 'Tested prompts' },
            { value: '8+', label: 'AI tools compatible' },
            { value: '$39', label: 'One-time, yours forever' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-heading text-3xl font-black text-white mb-1">{value}</p>
              <p className="text-sm text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6 bg-[#F5EFE3]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="site-subtitle mb-2">Simple process</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#0E1A14] mb-3">
              How It Works
            </h2>
            <p className="text-[#4A5E55]">Three steps from prompt to video-ready avatar</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, description, icon: Icon }) => (
              <div
                key={step}
                className="relative bg-[#EDE7D6] border border-[#D4C9B0] rounded-2xl p-8 hover:border-[#B58563] transition-colors"
              >
                <div className="absolute top-6 right-6 font-heading text-5xl font-black text-[#D4C9B0]">
                  {step}
                </div>
                <div className="h-11 w-11 rounded-xl bg-[#1A3A2E]/10 flex items-center justify-center mb-6">
                  <Icon className="h-5 w-5 text-[#1A3A2E]" />
                </div>
                <h3 className="font-heading text-xl font-black text-[#0E1A14] mb-3">{title}</h3>
                <p className="text-[#4A5E55] leading-relaxed text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAROUSEL ── */}
      <section className="py-16 bg-[#F5EFE3] overflow-hidden">
        <div className="text-center mb-10">
          <p className="site-subtitle mb-2">From the vault</p>
          <h2 className="font-heading text-3xl md:text-4xl font-black text-[#0E1A14]">
            Latest AI Avatars
          </h2>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r from-[#F5EFE3] to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l from-[#F5EFE3] to-transparent" />
          <div className="flex animate-marquee gap-3" style={{ width: 'max-content' }}>
            {[...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES].map((src, i) => (
              <div key={i} className="relative flex-shrink-0 w-[220px] h-[310px] rounded-2xl overflow-hidden shadow-sm">
                <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A14]/20 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INSIDE ── */}
      <section className="py-24 px-6 bg-[#EDE7D6]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="site-subtitle mb-2">Full breakdown</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#0E1A14] mb-3">
              What&apos;s Inside
            </h2>
            <p className="text-[#4A5E55]">Everything you need to create AI talking-head videos</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 bg-[#F5EFE3] border border-[#D4C9B0] rounded-xl p-6 hover:border-[#B58563] transition-colors"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-[#1A3A2E]/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-[#1A3A2E]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0E1A14] mb-1">{title}</h3>
                  <p className="text-sm text-[#4A5E55]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPATIBLE TOOLS ── */}
      <section className="py-20 px-6 bg-[#F5EFE3]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="site-subtitle mb-2">Tool agnostic</p>
            <h2 className="font-heading text-3xl md:text-4xl font-black text-[#0E1A14] mb-3">
              Works with every AI tool you already use
            </h2>
            <p className="text-[#4A5E55] max-w-xl mx-auto">
              The prompts are optimised for the leading AI image and video generators. No proprietary platform required.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {COMPATIBLE_TOOLS.map(({ name, category }) => (
              <div key={name} className="bg-[#EDE7D6] border border-[#D4C9B0] rounded-xl px-5 py-4 text-center hover:border-[#B58563] transition-colors">
                <p className="font-semibold text-[#0E1A14] text-sm">{name}</p>
                <p className="text-xs text-[#B58563] mt-0.5 uppercase tracking-wide font-medium">{category}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#4A5E55]">+ any AI image or video tool that accepts text prompts</p>
        </div>
      </section>

      {/* ── PRICING / VALUE STACK ── */}
      <section className="py-24 px-6 bg-[#EDE7D6]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-14">
            <p className="site-subtitle mb-2">Simple pricing</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#0E1A14] mb-3">
              Everything for $39 — once
            </h2>
            <p className="text-[#4A5E55]">No monthly fee. No upsells. The full vault, forever.</p>
          </div>

          <div className="bg-[#F5EFE3] border-2 border-[#1A3A2E] rounded-3xl overflow-hidden shadow-lg">
            {/* Top banner */}
            <div className="bg-[#1A3A2E] px-8 py-4 flex items-center justify-between">
              <span className="text-white font-semibold text-sm uppercase tracking-wide">Clara AI Creator Vault</span>
              <span className="bg-[#B58563] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Lifetime Deal</span>
            </div>

            <div className="p-8 md:p-10">
              <div className="flex items-baseline gap-3 mb-8">
                <span className="font-heading text-6xl font-black text-[#0E1A14]">$39</span>
                <div>
                  <p className="text-[#4A5E55] text-sm line-through">$97 value</p>
                  <p className="text-[#1A3A2E] text-sm font-semibold">Pay once, keep forever</p>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  `${promptLabel} across all categories`,
                  'Motion / animation prompts included',
                  'New prompts added every week',
                  'All AI tools compatible (Midjourney, Flux, Kling, Runway…)',
                  'Searchable, filterable vault interface',
                  'One-click copy for every prompt',
                  'Commercial use allowed',
                  '7-day money-back guarantee',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 h-5 w-5 rounded-full bg-[#1A3A2E]/10 flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-[#1A3A2E]" />
                    </div>
                    <span className="text-[#0E1A14] text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="https://www.studiolumai.com/muzevaultorder"
                className="btn-gradient w-full block text-center py-4 text-base font-semibold text-white shadow-md"
              >
                Get Instant Access — $39
              </Link>
              <p className="text-center text-sm text-[#4A5E55] mt-3">
                <Shield className="inline h-3.5 w-3.5 mr-1 mb-0.5" />
                7-day money-back guarantee · No subscription · No hidden fees
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMISSION ── */}
      <section className="py-24 px-6 bg-[#1A3A2E] overflow-hidden relative">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #B58563, transparent)' }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #B58563, transparent)' }} />

        <div className="mx-auto max-w-5xl relative z-10">
          <div className="text-center mb-14">
            <p className="site-subtitle text-[#B58563] mb-3">Affiliate Program</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white mb-4">
              Earn <span style={{ background: 'linear-gradient(to right, #D4A57A, #F5EFE3)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>60% commission</span><br />on every sale you refer
            </h2>
            <p className="text-white/70 max-w-xl mx-auto">
              Share your unique link. When someone buys through you, you keep 60% — automatically paid out. No cap, no minimum.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            {[
              { icon: DollarSign, value: '$23.40', label: 'Per sale you refer', sub: '60% of $39' },
              { icon: Users, value: 'Unlimited', label: 'Referrals allowed', sub: 'No cap, ever' },
              { icon: TrendingUp, value: 'Instant', label: 'Payout per conversion', sub: 'Automated payouts' },
            ].map(({ icon: Icon, value, label, sub }) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-2xl p-7 text-center hover:bg-white/10 transition-colors">
                <div className="h-11 w-11 rounded-xl bg-[#B58563]/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-5 w-5 text-[#B58563]" />
                </div>
                <p className="font-heading text-3xl font-black text-white mb-1">{value}</p>
                <p className="text-sm font-medium text-white/80">{label}</p>
                <p className="text-xs text-white/55 mt-0.5">{sub}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="https://www.studiolumai.com/muzevaultorder"
              className="inline-flex items-center gap-2 btn-gradient px-8 py-4 text-base font-semibold text-white shadow-lg"
            >
              <Sparkles className="h-4 w-4" />
              Become an Affiliate
            </Link>
            <p className="text-white/55 text-sm mt-4 font-light">Free to join · Instant approval</p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6 bg-[#EDE7D6]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <p className="site-subtitle mb-2">What creators say</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#0E1A14]">
              Real results, real creators
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TESTIMONIALS.map(({ name, role, avatar, text, stars }) => (
              <div key={name} className="bg-[#F5EFE3] border border-[#D4C9B0] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#B58563] transition-colors">
                <div className="flex gap-0.5">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#B58563] text-[#B58563]" />
                  ))}
                </div>
                <p className="text-sm text-[#4A5E55] leading-relaxed flex-1">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-2 border-t border-[#D4C9B0]">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#1A3A2E] to-[#B58563] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                    {avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0E1A14]">{name}</p>
                    <p className="text-xs text-[#4A5E55]">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IS THIS FOR ── */}
      <section className="py-24 px-6 bg-[#F5EFE3]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <p className="site-subtitle mb-2">Made for you</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#0E1A14] mb-3">
              Who is this for?
            </h2>
            <p className="text-[#4A5E55]">The vault was built for one type of creator — ambitious, visual, and time-poor.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {PERSONAS.map(({ emoji, title, desc, tags }) => (
              <div key={title} className="bg-[#EDE7D6] border border-[#D4C9B0] rounded-2xl p-7 hover:border-[#B58563] transition-colors">
                <div className="text-3xl mb-4">{emoji}</div>
                <h3 className="font-heading text-xl font-black text-[#0E1A14] mb-2">{title}</h3>
                <p className="text-[#4A5E55] text-sm leading-relaxed mb-4">{desc}</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium bg-[#1A3A2E]/8 text-[#1A3A2E] border border-[#1A3A2E]/15 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6 bg-[#EDE7D6]">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <p className="site-subtitle mb-2">Got questions?</p>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-[#0E1A14] mb-3">
              Frequently asked
            </h2>
            <p className="text-[#4A5E55]">Everything you need to know before you buy.</p>
          </div>
          <div className="space-y-3">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group bg-[#F5EFE3] border border-[#D4C9B0] rounded-xl overflow-hidden hover:border-[#B58563] transition-colors">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none">
                  <span className="font-semibold text-[#0E1A14] text-sm leading-snug">{q}</span>
                  <ChevronDown className="h-4 w-4 text-[#B58563] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-sm text-[#4A5E55] leading-relaxed">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 px-6 bg-[#F5EFE3]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-5xl md:text-6xl font-black text-[#0E1A14] mb-6 leading-tight">
            Ready to build your{' '}
            <span className="gradient-text">AI brand?</span>
          </h2>
          <p className="text-[#4A5E55] text-lg mb-8">
            Join creators using Clara&apos;s vault to produce professional AI content — no camera, no
            studio, no limits.
          </p>
          <Link
            href="https://www.studiolumai.com/muzevaultorder"
            className="inline-block btn-gradient px-12 py-5 text-lg font-semibold text-white shadow-lg mb-5"
          >
            Get Access — $39 Lifetime Deal
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#4A5E55]">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-[#B58563]" /> 7-day money-back guarantee</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#B58563]" /> Instant access</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#B58563]" /> Lifetime access</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#D4C9B0] py-8 px-6 bg-[#EDE7D6]">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-heading text-base font-black text-[#0E1A14]">Clara</span>
            <div className="site-subtitle mt-0.5">AI Creator Vault</div>
          </div>
          <p className="text-sm text-[#4A5E55]">
            © {new Date().getFullYear()} Clara. All rights reserved.
          </p>
          <Link href="/login" className="text-sm text-[#4A5E55] hover:text-[#0E1A14] transition-colors">
            Member Login
          </Link>
        </div>
      </footer>
    </div>
  )
}
