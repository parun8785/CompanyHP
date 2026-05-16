/**
 * 株式会社hoge — ランディングページ
 * 編集の目安：COMPANY / SECTIONS / IMAGES の定数を変更すると全体に反映されます
 */
import { useEffect, useRef, useState } from 'react'

// ─── 会社情報（ここを編集） ─────────────────────────────────────
const COMPANY = {
  name: '株式会社hoge',
  shortName: '株式会社hoge',
  address: '〒000-0000 北海道○○市○○町1-2-3',
  tel: '0123-45-6789',
  email: 'info@example.com',
  established: '1985年',
  capital: '3,000万円',
  employees: '28名',
}

// ─── ダミー画像URL（差し替え時はここを変更） ─────────────────────
const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80',
  about: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  recruit: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80',
  works: [
    'https://images.unsplash.com/photo-1590644365607-1c4a519a4041?w=800&q=80',
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    'https://images.unsplash.com/photo-1577495508048-b5908414c09a?w=800&q=80',
    'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    'https://images.unsplash.com/photo-1589939705382-747e0c25ad6d?w=800&q=80',
  ],
}

// ─── スクロールフェードイン ─────────────────────────────────────
function FadeIn({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'fade-in-visible' : 'fade-in-hidden'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// ─── セクション見出し ─────────────────────────────────────────────
function SectionHeading({ en, ja, light = false }) {
  return (
    <div className="mb-12 text-center md:mb-16">
      <p
        className={`mb-2 text-xs font-semibold uppercase tracking-[0.35em] ${
          light ? 'text-brand-orange' : 'text-brand-orange'
        }`}
      >
        {en}
      </p>
      <h2
        className={`text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-white'
        }`}
      >
        {ja}
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-orange" />
    </div>
  )
}

// アイコン（インラインSVG）
const icons = {
  quality: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 013.296-1.043 3.746 3.746 0 013.068-1.593A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
  ),
  safety: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  local: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  track: (
    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  clock: (
    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  shield: (
    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  tech: (
    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-4.6-4.6l5.653-4.655" />
    </svg>
  ),
  chart: (
    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
}

// ─── データ ─────────────────────────────────────────────────────
const STRENGTHS = [
  { icon: icons.quality, title: '高品質施工', desc: '熟練の技術者が図面・仕様を厳守し、長く使えるインフラを築きます。' },
  { icon: icons.safety, title: '安全管理徹底', desc: '毎朝のKY活動と定期研修で、ゼロ災害を目指した現場運営を徹底しています。' },
  { icon: icons.local, title: '地域密着', desc: '地元の気候・地盤を熟知。迅速な対応とアフターフォローで信頼を築きます。' },
]

const SERVICES = [
  { title: '道路工事', desc: '舗装・区画線・側溝など、安全で快適な道路づくりを担います。', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  { title: '造成工事', desc: '宅地・工業用地の造成から排水設計までワンストップで対応。', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80' },
  { title: '解体工事', desc: '建築物の解体・撤去を安全かつ環境に配慮して実施します。', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80' },
  { title: '外構工事', desc: '駐車場・フェンス・舗装など、施設の価値を高める外構を施工。', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80' },
  { title: '除雪作業', desc: '冬季の除雪・排雪で、地域の生活と物流を支えます。', img: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=600&q=80' },
]

const WORKS = [
  { title: '市道舗装工事', place: '○○市', year: '2025', img: IMAGES.works[0] },
  { title: '工業団地造成', place: '○○町', year: '2024', img: IMAGES.works[1] },
  { title: '公共施設外構', place: '○○市', year: '2024', img: IMAGES.works[2] },
  { title: '河川護岸補修', place: '○○郡', year: '2023', img: IMAGES.works[3] },
  { title: '商業施設解体', place: '○○市', year: '2023', img: IMAGES.works[4] },
  { title: '冬季除雪業務', place: '地域一円', year: '毎年', img: IMAGES.works[5] },
]

const REASONS = [
  { icon: icons.chart, title: '豊富な実績', desc: '創業以来、公共・民間を問わず数多くの工事を手がけてきました。' },
  { icon: icons.clock, title: '迅速対応', desc: '緊急の現場対応や短納期案件にも、機動力ある体制で応えます。' },
  { icon: icons.shield, title: '安全第一', desc: '安全衛生委員会を中心に、現場のリスクを徹底的に排除します。' },
  { icon: icons.tech, title: '高い技術力', desc: '最新重機と熟練オペレーターが、難工事にも確実に対応します。' },
]

// ─── 採用情報（ここを編集） ─────────────────────────────────────
const RECRUIT_JOBS = [
  {
    title: '土木作業員',
    type: '正社員',
    desc: '道路・造成・外構などの現場作業。未経験者も先輩が丁寧に指導します。',
    requirements: ['要普通免許', '未経験歓迎', '体力に自信のある方'],
  },
  {
    title: '重機オペレーター',
    type: '正社員',
    desc: 'バックホウ・ブルドーザー等の操縦。資格取得支援制度あり。',
    requirements: ['要普通免許', '重機運転経験者優遇', '安全意識の高い方'],
  },
  {
    title: '現場監督',
    type: '正社員',
    desc: '工程・品質・安全管理を担当。公共工事の経験を活かせます。',
    requirements: ['1級土木施工管理技士 または 同等の実務経験', '公共工事経験者歓迎'],
  },
]

const RECRUIT_BENEFITS = [
  { icon: icons.shield, title: '社会保険完備', desc: '健康保険・厚生年金・雇用・労災保険' },
  { icon: icons.quality, title: '資格取得支援', desc: '重機・施工管理などの資格取得を会社がサポート' },
  { icon: icons.local, title: '地域で働く', desc: '転勤なし。地元で安定して長く働けます' },
  { icon: icons.chart, title: '賞与年2回', desc: '業績に応じた賞与・昇給制度' },
]

const NAV_LINKS = [
  { href: '#about', label: '会社紹介' },
  { href: '#services', label: '事業内容' },
  { href: '#works', label: '実績' },
  { href: '#reasons', label: '選ばれる理由' },
  { href: '#recruit', label: '採用情報' },
  { href: '#contact', label: 'お問い合わせ' },
]

// ─── メインコンポーネント ─────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // 実運用時：APIやフォームサービスへ送信
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-dark font-sans">
      {/* ── ヘッダー ── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-brand-dark/95 py-3 shadow-lg backdrop-blur-md' : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8">
          <a href="#" className="text-lg font-bold tracking-wide text-white md:text-xl">
            {COMPANY.shortName}
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-300 transition hover:text-brand-orange"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-2xl bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-orange-dark"
            >
              お問い合わせ
            </a>
          </nav>
          <button
            type="button"
            className="rounded-xl p-2 text-white lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="メニュー"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-brand-gray px-4 py-4 lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block border-b border-white/5 py-3 text-gray-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ── 1. ヒーロー ── */}
      <section className="relative flex min-h-screen items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${IMAGES.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-brand-dark" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(249,115,22,0.08)_0%,transparent_50%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center md:px-8">
          <FadeIn>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-brand-orange md:text-sm">
              Civil Engineering & Construction
            </p>
            <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              未来を支える
              <br />
              <span className="text-brand-orange">確かな技術</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
              {COMPANY.shortName}は、道路・造成・解体・外構まで。
              <br className="hidden sm:block" />
              地域のインフラと暮らしを、安全・高品質な施工で支え続けます。
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-3xl bg-brand-orange px-8 py-4 text-base font-bold text-white shadow-luxury transition hover:bg-brand-orange-dark hover:shadow-xl"
              >
                無料で相談する
                <svg className="h-5 w-5 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#services"
                className="rounded-3xl border border-white/30 px-8 py-4 text-base font-semibold text-white transition hover:border-brand-orange hover:text-brand-orange"
              >
                事業内容を見る
              </a>
            </div>
          </FadeIn>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <a href="#about" className="text-gray-400" aria-label="スクロール">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. 会社紹介 ── */}
      <section id="about" className="bg-brand-gray py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn>
            <SectionHeading en="About Us" ja="会社紹介" />
          </FadeIn>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn delay={100}>
              <div className="overflow-hidden rounded-4xl shadow-luxury">
                <img src={IMAGES.about} alt="施工現場" className="h-72 w-full object-cover md:h-full md:min-h-[420px]" />
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="rounded-4xl border border-white/10 bg-brand-dark/60 p-8 shadow-card md:p-10">
                <h3 className="mb-4 text-xl font-bold text-white">会社概要</h3>
                <dl className="mb-8 space-y-3 text-sm text-gray-300 md:text-base">
                  <div className="flex border-b border-white/5 pb-3">
                    <dt className="w-28 shrink-0 text-gray-500">会社名</dt>
                    <dd>{COMPANY.name}</dd>
                  </div>
                  <div className="flex border-b border-white/5 pb-3">
                    <dt className="w-28 shrink-0 text-gray-500">設立</dt>
                    <dd>{COMPANY.established}</dd>
                  </div>
                  <div className="flex border-b border-white/5 pb-3">
                    <dt className="w-28 shrink-0 text-gray-500">資本金</dt>
                    <dd>{COMPANY.capital}</dd>
                  </div>
                  <div className="flex border-b border-white/5 pb-3">
                    <dt className="w-28 shrink-0 text-gray-500">従業員</dt>
                    <dd>{COMPANY.employees}</dd>
                  </div>
                  <div className="flex">
                    <dt className="w-28 shrink-0 text-gray-500">所在地</dt>
                    <dd>{COMPANY.address}</dd>
                  </div>
                </dl>
                <h3 className="mb-3 text-lg font-bold text-brand-orange">代表メッセージ</h3>
                <p className="leading-relaxed text-gray-300">
                  私たちは「地域の未来を、確かな技術で支える」という信念のもと、一つひとつの現場に誠実に向き合ってきました。
                  お客様・地域の皆様の信頼に応える施工を、これからも追求してまいります。
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
            {STRENGTHS.map((item, i) => (
              <FadeIn key={item.title} delay={i * 120}>
                <div className="group h-full rounded-4xl border border-white/10 bg-brand-dark p-8 shadow-card transition hover:border-brand-orange/40 hover:shadow-luxury">
                  <div className="mb-4 inline-flex rounded-2xl bg-brand-orange/15 p-3 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                    {item.icon}
                  </div>
                  <h4 className="mb-2 text-lg font-bold text-white">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-gray-400">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. 事業内容 ── */}
      <section id="services" className="bg-brand-dark py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn>
            <SectionHeading en="Services" ja="事業内容" />
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICES.map((s, i) => (
              <FadeIn key={s.title} delay={i * 80}>
                <article className="group overflow-hidden rounded-4xl border border-white/10 bg-brand-gray shadow-card transition hover:-translate-y-1 hover:shadow-luxury">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent" />
                    <h3 className="absolute bottom-4 left-5 text-xl font-bold text-white">{s.title}</h3>
                  </div>
                  <p className="p-6 text-sm leading-relaxed text-gray-400">{s.desc}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. 実績紹介 ── */}
      <section id="works" className="bg-brand-gray py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn>
            <SectionHeading en="Works" ja="施工実績" />
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WORKS.map((w, i) => (
              <FadeIn key={w.title} delay={i * 70}>
                <article className="group overflow-hidden rounded-4xl bg-brand-dark shadow-card">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={w.img}
                      alt={w.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <span className="absolute right-4 top-4 rounded-xl bg-brand-orange px-3 py-1 text-xs font-bold text-white">
                      {w.year}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="mb-1 text-xs font-medium text-brand-orange">{w.place}</p>
                    <h3 className="text-lg font-bold text-white">{w.title}</h3>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. 選ばれる理由 ── */}
      <section id="reasons" className="relative overflow-hidden bg-brand-dark py-24 md:py-32">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-orange/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn>
            <SectionHeading en="Why Us" ja="選ばれる理由" />
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((r, i) => (
              <FadeIn key={r.title} delay={i * 100}>
                <div className="flex h-full flex-col items-center rounded-4xl border border-white/10 bg-brand-gray p-8 text-center shadow-card transition hover:border-brand-orange/30">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange text-white shadow-card">
                    {r.icon}
                  </div>
                  <h3 className="mb-2 font-bold text-white">{r.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{r.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. 採用情報 ── */}
      <section id="recruit" className="relative bg-brand-gray py-24 md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${IMAGES.recruit})` }}
        />
        <div className="relative mx-auto max-w-7xl px-4 md:px-8">
          <FadeIn>
            <SectionHeading en="Recruit" ja="採用情報" />
          </FadeIn>
          <FadeIn delay={100}>
            <p className="mx-auto mb-12 max-w-2xl text-center leading-relaxed text-gray-400">
              私たちと一緒に、地域のインフラを支える仲間を募集しています。
              <br className="hidden sm:block" />
              未経験の方も歓迎。働きながら技術を身につけられる環境です。
            </p>
          </FadeIn>
          <div className="mb-16 grid gap-6 lg:grid-cols-3">
            {RECRUIT_JOBS.map((job, i) => (
              <FadeIn key={job.title} delay={i * 100}>
                <article className="flex h-full flex-col rounded-4xl border border-white/10 bg-brand-dark p-8 shadow-card transition hover:border-brand-orange/30">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-white">{job.title}</h3>
                    <span className="shrink-0 rounded-xl bg-brand-orange/20 px-3 py-1 text-xs font-bold text-brand-orange">
                      {job.type}
                    </span>
                  </div>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-400">{job.desc}</p>
                  <ul className="space-y-2 border-t border-white/10 pt-5">
                    {job.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={150}>
            <h3 className="mb-8 text-center text-lg font-bold text-white">福利厚生・働く環境</h3>
          </FadeIn>
          <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RECRUIT_BENEFITS.map((b, i) => (
              <FadeIn key={b.title} delay={i * 80}>
                <div className="rounded-4xl border border-white/10 bg-brand-dark p-6 text-center shadow-card">
                  <div className="mx-auto mb-3 inline-flex rounded-2xl bg-brand-orange/15 p-3 text-brand-orange">
                    {b.icon}
                  </div>
                  <h4 className="mb-1 font-bold text-white">{b.title}</h4>
                  <p className="text-xs leading-relaxed text-gray-400">{b.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={200}>
            <div className="overflow-hidden rounded-4xl border border-white/10 bg-brand-dark shadow-luxury">
              <div className="grid lg:grid-cols-2">
                <img
                  src={IMAGES.recruit}
                  alt="採用 — 作業風景"
                  className="h-48 w-full object-cover lg:h-full lg:min-h-[220px]"
                />
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-orange">Entry</p>
                  <h3 className="mb-3 text-2xl font-bold text-white">ご応募・ご質問はこちら</h3>
                  <p className="mb-6 text-sm leading-relaxed text-gray-400">
                    お問い合わせフォームの「お問い合わせ内容」に「採用応募」とご記入のうえ、
                    ご希望の職種・簡単なご経歴をお送りください。見学のみも歓迎です。
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex w-fit items-center gap-2 rounded-3xl bg-brand-orange px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-orange-dark"
                  >
                    応募・問い合わせする
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 7. お問い合わせ ── */}
      <section id="contact" className="bg-brand-dark py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <FadeIn>
            <SectionHeading en="Contact" ja="お問い合わせ" />
            <p className="mb-10 text-center text-gray-400">
              工事のご相談・お見積り、採用に関するお問い合わせは、下記フォームまたはお電話にてお気軽にどうぞ。
            </p>
          </FadeIn>

          <FadeIn delay={150}>
            {submitted ? (
              <div className="rounded-4xl border border-brand-orange/30 bg-brand-gray p-10 text-center shadow-card">
                <p className="text-lg font-bold text-brand-orange">送信完了（デモ）</p>
                <p className="mt-2 text-gray-400">実運用時はバックエンドやフォームサービスと連携してください。</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-4xl border border-white/10 bg-brand-gray p-8 shadow-luxury md:p-10"
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
                    お名前 <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-brand-dark px-4 py-3 text-white outline-none transition focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    placeholder="山田 太郎"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-300">
                    電話番号 <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-brand-dark px-4 py-3 text-white outline-none transition focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    placeholder="090-1234-5678"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                    メールアドレス <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-brand-dark px-4 py-3 text-white outline-none transition focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    placeholder="example@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
                    お問い合わせ内容 <span className="text-brand-orange">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-2xl border border-white/10 bg-brand-dark px-4 py-3 text-white outline-none transition focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    placeholder="工事の種類・希望時期などをご記入ください"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-3xl bg-brand-orange py-4 text-base font-bold text-white shadow-card transition hover:bg-brand-orange-dark"
                >
                  送信する
                </button>
              </form>
            )}
          </FadeIn>

          <FadeIn delay={200}>
            <p className="mt-8 text-center text-gray-500">
              お電話でのお問い合わせ：
              <a href={`tel:${COMPANY.tel.replace(/-/g, '')}`} className="ml-2 font-semibold text-brand-orange hover:underline">
                {COMPANY.tel}
              </a>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── 8. フッター ── */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
            <div className="text-center md:text-left">
              <p className="text-xl font-bold text-white">{COMPANY.name}</p>
              <p className="mt-2 text-sm text-gray-500">{COMPANY.address}</p>
              <p className="mt-1 text-sm text-gray-500">TEL: {COMPANY.tel}</p>
            </div>
            <div className="flex gap-4">
              {/* SNSリンク（URLを差し替え） */}
              {[
                { label: 'Facebook', href: 'https://facebook.com' },
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'X', href: 'https://x.com' },
              ].map((sns) => (
                <a
                  key={sns.label}
                  href={sns.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 text-gray-400 transition hover:border-brand-orange hover:text-brand-orange"
                  aria-label={sns.label}
                >
                  <span className="text-xs font-bold">{sns.label[0]}</span>
                </a>
              ))}
            </div>
          </div>
          <p className="mt-10 text-center text-xs text-gray-600">
            © {new Date().getFullYear()} {COMPANY.shortName}. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
