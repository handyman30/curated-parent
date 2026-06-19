const SUBSIDIARIES = [
  {
    name: 'Curated Events',
    label: 'Komunitas Sosial',
    description: 'Event sosial untuk profesional Jakarta. Lari bareng, day trip, kenalan baru. Tanpa tekanan, tanpa label.',
    url: 'https://curatedevents.netlify.app',
    cta: 'Lihat Event',
    tag: 'Terbuka untuk Semua',
    active: true,
  },
  {
    name: 'Cinta Kau Dan Dia',
    label: 'Matchmaking',
    description: 'Perkenalan personal untuk profesional Jakarta yang serius. Setiap anggota diverifikasi. Private, by referral.',
    url: 'https://cintakaudandia.netlify.app',
    cta: 'Pelajari Lebih',
    tag: 'By Referral',
    active: true,
  },
  {
    name: 'Curated Finance',
    label: 'Bisnis & Investasi',
    description: 'Komunitas privat untuk diskusi bisnis, investasi, dan pertumbuhan finansial bersama profesional terpilih.',
    url: 'https://compound-community.netlify.app',
    cta: 'Bergabung',
    tag: 'Private Community',
    active: true,
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0E0907] flex flex-col">

      {/* Nav */}
      <nav className="px-6 md:px-12 py-6 flex items-center justify-between border-b border-[#2E1E14]">
        <p className="font-serif font-light text-[#F0E6D6] text-xl tracking-[0.25em] uppercase"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
          Curated
        </p>
        <p className="text-[#F0E6D6]/25 text-xs font-sans tracking-wider hidden md:block">Jakarta, Indonesia</p>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-[#C49A6E]/60 text-[10px] tracking-[0.45em] uppercase mb-8" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
            Est. 2026 · Jakarta
          </p>
          <h1 className="font-serif font-light text-[#F0E6D6] text-5xl md:text-7xl leading-[1.05] mb-8"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
            Komunitas untuk<br />
            <span className="text-[#F0E6D6]/35 italic">orang yang mau berkembang.</span>
          </h1>
          <p className="text-[#F0E6D6]/45 text-lg leading-relaxed max-w-lg mx-auto" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
            Kami membangun ruang berkualitas untuk profesional Indonesia — untuk bertemu, belajar, dan tumbuh bersama.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6 w-full">
        <div className="h-px bg-[#2E1E14]" />
        <p className="text-[#C49A6E]/50 text-[10px] tracking-[0.4em] uppercase py-6" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
          Ekosistem Kami
        </p>
      </div>

      {/* Subsidiaries */}
      <section className="max-w-5xl mx-auto px-6 pb-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2E1E14]">
          {SUBSIDIARIES.map((s) => (
            <div
              key={s.name}
              className="bg-[#0E0907] p-8 md:p-10 flex flex-col group hover:bg-[#1A110C] transition-colors duration-300"
            >
              <div className="mb-auto">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-[#C49A6E]/50 text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    {s.label}
                  </p>
                  <span className="text-[#F0E6D6]/20 text-[10px] font-sans border border-[#2E1E14] px-2 py-0.5 tracking-wide"
                    style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    {s.tag}
                  </span>
                </div>

                <div className="w-5 h-px bg-[#C49A6E]/30 mb-6 group-hover:w-8 group-hover:bg-[#C49A6E]/60 transition-all duration-300" />

                <h2 className="font-serif font-light text-[#F0E6D6] text-2xl mb-4 leading-snug"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                  {s.name}
                </h2>
                <p className="text-[#F0E6D6]/40 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                  {s.description}
                </p>
              </div>

              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 text-[#C49A6E]/60 text-xs tracking-[0.15em] uppercase hover:text-[#C49A6E] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-inter), sans-serif' }}
              >
                {s.cta}
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2E1E14] px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-serif font-light text-[#F0E6D6]/25 text-sm tracking-[0.25em] uppercase"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
            Curated
          </p>
          <p className="text-[#F0E6D6]/15 text-xs" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
            © 2026 Curated · Jakarta, Indonesia
          </p>
        </div>
      </footer>

    </main>
  )
}
