import { getArcana } from '@/lib/supabase'
import { Arcana } from '@/types'
import Link from 'next/link'

// Roman numerals for display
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

// Card back pattern SVG (inline)
const CARD_BACK = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="340" viewBox="0 0 200 340">
  <rect width="200" height="340" fill="%230D0B0F"/>
  <rect x="8" y="8" width="184" height="324" fill="none" stroke="%23C9A84C" stroke-width="1" opacity="0.4"/>
  <rect x="14" y="14" width="172" height="312" fill="none" stroke="%23C9A84C" stroke-width="0.5" opacity="0.2"/>
  <circle cx="100" cy="170" r="60" fill="none" stroke="%23C9A84C" stroke-width="0.5" opacity="0.3"/>
  <circle cx="100" cy="170" r="40" fill="none" stroke="%23C9A84C" stroke-width="0.5" opacity="0.2"/>
  <line x1="100" y1="110" x2="100" y2="230" stroke="%23C9A84C" stroke-width="0.5" opacity="0.25"/>
  <line x1="40" y1="170" x2="160" y2="170" stroke="%23C9A84C" stroke-width="0.5" opacity="0.25"/>
  <line x1="57" y1="127" x2="143" y2="213" stroke="%23C9A84C" stroke-width="0.5" opacity="0.15"/>
  <line x1="143" y1="127" x2="57" y2="213" stroke="%23C9A84C" stroke-width="0.5" opacity="0.15"/>
  <polygon points="100,140 115,165 100,190 85,165" fill="none" stroke="%23C9A84C" stroke-width="0.5" opacity="0.3"/>
  <circle cx="100" cy="170" r="5" fill="%23C9A84C" opacity="0.4"/>
</svg>`)}`

export default async function Home() {
  let arcanaList: Arcana[] = []
  try {
    arcanaList = await getArcana()
  } catch {
    // fallback to empty
  }

  return (
    <main className="relative min-h-screen">
      {/* Header */}
      <header className="relative z-10 pt-20 pb-12 text-center px-6">
        <p className="font-display text-[10px] tracking-[0.5em] text-[var(--gold-dim)] uppercase mb-4">
          The Major Arcana
        </p>
        <h1 className="font-display-deco text-4xl sm:text-5xl md:text-6xl gold-shimmer mb-6 leading-tight">
          Tarot Universe
        </h1>
        <p className="font-body text-[var(--parchment-dim)] text-base sm:text-lg max-w-xl mx-auto leading-relaxed italic">
          穿越传统、艺术与游戏的塔罗之旅
        </p>
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-[var(--gold-dim)]" />
          <span className="text-[var(--gold)] text-xs">✦</span>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-[var(--gold-dim)]" />
        </div>
      </header>

      {/* Arcana Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        {arcanaList.length === 0 ? (
          // Skeleton placeholder when no data
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
            {Array.from({ length: 22 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/5] rounded-lg animate-pulse"
                style={{ background: 'var(--bg-elevated)' }}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
            {arcanaList.map((arcana, idx) => (
              <ArcanaCard key={arcana.id} arcana={arcana} idx={idx} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center pb-10">
        <p className="font-display text-[9px] tracking-[0.4em] text-[var(--gold-dim)] uppercase opacity-50">
          Tarot Universe · 塔罗宇宙
        </p>
      </footer>
    </main>
  )
}

function ArcanaCard({ arcana, idx }: { arcana: Arcana; idx: number }) {
  return (
    <Link href={`/arcana/${arcana.slug}`}>
      <div
        className="card-flip-container aspect-[3/5] cursor-pointer group"
        style={{ animationDelay: `${idx * 30}ms` }}
      >
        <div className="card-flip-inner w-full h-full">
          {/* Front: arcana info */}
          <div
            className="card-face w-full h-full rounded-lg flex flex-col items-center justify-between p-3 overflow-hidden"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              boxShadow: '0 0 0 0 var(--glow)',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
          >
            {/* Roman numeral */}
            <span
              className="font-display text-[10px] tracking-widest"
              style={{ color: 'var(--gold-dim)' }}
            >
              {toRoman(arcana.number)}
            </span>

            {/* Placeholder art area */}
            <div
              className="w-full flex-1 my-2 rounded flex items-center justify-center"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <span style={{ color: 'var(--gold-dim)', opacity: 0.3, fontSize: '1.5rem' }}>☽</span>
            </div>

            {/* Name */}
            <div className="text-center w-full">
              <p
                className="font-display text-[9px] sm:text-[10px] leading-tight tracking-wide uppercase"
                style={{ color: 'var(--parchment)' }}
              >
                {arcana.name}
              </p>
              <p
                className="text-[10px] sm:text-xs mt-0.5"
                style={{ color: 'var(--gold)', fontFamily: "'EB Garamond', serif" }}
              >
                {arcana.name_zh}
              </p>
            </div>
          </div>

          {/* Back: card back pattern */}
          <div className="card-back card-face w-full h-full rounded-lg overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CARD_BACK}
              alt=""
              className="w-full h-full object-cover"
            />
            {/* Keywords overlay */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-2"
              style={{ background: 'rgba(13,11,15,0.7)' }}
            >
              {arcana.keywords?.slice(0, 3).map((kw) => (
                <span
                  key={kw}
                  className="font-display text-[8px] sm:text-[9px] tracking-widest uppercase"
                  style={{ color: 'var(--gold)' }}
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
