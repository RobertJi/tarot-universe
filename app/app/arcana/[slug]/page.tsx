import { getArcanaBySlug, getArcana } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Arcana } from '@/types'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const arcanaList = await getArcana()
  return arcanaList.map((a: Arcana) => ({ slug: a.slug }))
}

const toRoman = (n: number) => {
  if (n === 0) return '✦'
  const vals = [10,9,5,4,1]
  const syms = ['X','IX','V','IV','I']
  let result = ''
  for (let i = 0; i < vals.length; i++) {
    while (n >= vals[i]) { result += syms[i]; n -= vals[i] }
  }
  return result
}

export default async function ArcanaPage({ params }: Props) {
  const { slug } = await params
  let arcana: Arcana
  try {
    arcana = await getArcanaBySlug(slug)
  } catch {
    notFound()
  }

  return (
    <main className="relative min-h-screen">
      {/* Back nav */}
      <div className="relative z-10 px-6 pt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.3em] uppercase transition-colors"
          style={{ color: 'var(--gold-dim)' }}
        >
          <span>←</span> The Major Arcana
        </Link>
      </div>

      {/* Hero */}
      <header className="relative z-10 text-center px-6 pt-12 pb-10">
        <p className="font-display text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--gold-dim)' }}>
          {toRoman(arcana.number)}
        </p>
        <h1 className="font-display-deco text-4xl sm:text-5xl gold-shimmer mb-2">
          {arcana.name}
        </h1>
        <p className="font-display text-xl sm:text-2xl" style={{ color: 'var(--gold)' }}>
          {arcana.name_zh}
        </p>

        {/* Meta tags */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          {arcana.element && (
            <span className="font-display text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
              style={{ border: '1px solid var(--border)', color: 'var(--parchment-dim)' }}>
              {arcana.element}
            </span>
          )}
          {arcana.astrology && (
            <span className="font-display text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
              style={{ border: '1px solid var(--border)', color: 'var(--parchment-dim)' }}>
              {arcana.astrology}
            </span>
          )}
          {arcana.keywords?.map(kw => (
            <span key={kw} className="text-xs px-3 py-1 rounded-full"
              style={{ background: 'var(--bg-elevated)', color: 'var(--gold)', border: '1px solid var(--border)' }}>
              {kw}
            </span>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pb-24">

        {/* Art placeholder + summary side by side */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          {/* Card art placeholder */}
          <div
            className="aspect-[3/5] rounded-xl flex items-center justify-center mx-auto w-full max-w-xs"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              boxShadow: '0 0 60px var(--glow)',
            }}
          >
            <span style={{ color: 'var(--gold-dim)', opacity: 0.3, fontSize: '4rem' }}>☽</span>
          </div>

          {/* Summary */}
          <div className="flex flex-col justify-center">
            {arcana.summary_zh && (
              <div className="mb-8">
                <p className="font-display text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: 'var(--gold-dim)' }}>
                  牌义简介
                </p>
                <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--parchment)', fontFamily: "'EB Garamond', serif" }}>
                  {arcana.summary_zh}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-6">
              {arcana.upright_zh && (
                <div>
                  <p className="font-display text-[9px] tracking-[0.3em] uppercase mb-2" style={{ color: 'var(--gold-dim)' }}>
                    正位
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--parchment-dim)' }}>
                    {arcana.upright_zh}
                  </p>
                </div>
              )}
              {arcana.reversed_zh && (
                <div>
                  <p className="font-display text-[9px] tracking-[0.3em] uppercase mb-2" style={{ color: 'var(--gold-dim)' }}>
                    逆位
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--parchment-dim)' }}>
                    {arcana.reversed_zh}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
          <span style={{ color: 'var(--gold-dim)' }} className="text-xs">✦</span>
          <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
        </div>

        {/* Three themes section */}
        <div>
          <p className="font-display text-[10px] tracking-[0.4em] uppercase text-center mb-8" style={{ color: 'var(--gold-dim)' }}>
            三种诠释
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {(['traditional', 'artistic', 'game'] as const).map(theme => (
              <ThemeCard key={theme} theme={theme} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

const THEME_CONFIG = {
  traditional: { label: '传统', sublabel: 'Traditional', icon: '⚜️', desc: '经典 Rider-Waite 体系' },
  artistic:    { label: '艺术', sublabel: 'Artistic',    icon: '🎨', desc: '当代艺术家诠释' },
  game:        { label: '游戏', sublabel: 'Game',        icon: '⚔️', desc: 'Persona · 圣斗士 · Hades' },
}

function ThemeCard({ theme }: { theme: 'traditional' | 'artistic' | 'game' }) {
  const cfg = THEME_CONFIG[theme]
  return (
    <div
      className="rounded-xl p-6 text-center"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
      }}
    >
      <div className="text-2xl mb-3">{cfg.icon}</div>
      <p className="font-display text-sm tracking-widest uppercase mb-1" style={{ color: 'var(--gold)' }}>
        {cfg.label}
      </p>
      <p className="font-display text-[9px] tracking-widest uppercase mb-4" style={{ color: 'var(--gold-dim)' }}>
        {cfg.sublabel}
      </p>
      {/* Art placeholder */}
      <div
        className="aspect-[3/5] rounded-lg flex items-center justify-center mb-4"
        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
      >
        <span style={{ color: 'var(--gold-dim)', opacity: 0.2, fontSize: '2rem' }}>☽</span>
      </div>
      <p className="text-xs" style={{ color: 'var(--parchment-dim)' }}>{cfg.desc}</p>
    </div>
  )
}
