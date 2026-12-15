import { ArrowUpRight, Mail, MapPin, Plus, Minus } from 'lucide-react'
import { useState } from 'react'
import { siteConfig, projects } from './data/projects'
import { GithubIcon, LinkedinIcon, XIcon } from './components/BrandIcons'

function SocialIcon({ label }) {
  const l = label.toLowerCase()
  if (l.includes('github')) return <GithubIcon size={16} />
  if (l.includes('linkedin')) return <LinkedinIcon size={16} />
  if (l.includes('x') || l.includes('twitter')) return <XIcon size={14} />
  return <ArrowUpRight size={16} />
}

function PillLink({ href, children, dark = false, external = false }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`pill-btn ${dark ? 'pill-btn-dark' : ''}`}
    >
      <span className="pill-icon">
        <ArrowUpRight size={18} />
      </span>
      <span>{children}</span>
    </a>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ]
  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <header className="absolute top-0 left-0 w-full z-40">
      <div className="container-shell h-[84px] flex items-center justify-between gap-6">
        <a href="#home" onClick={(e) => go(e, '#home')} className="flex items-center gap-2">
          <span className="font-semibold text-[28px] tracking-[-0.04em] text-white">GAG</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 mt-3 hidden sm:inline">Portfolio</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="text-[14px] text-white/80 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => go(e, '#contact')}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white text-[#0d0d0d] text-[14px] font-medium hover:bg-[#ececec] transition-colors"
          >
            Contact with us
            <span className="w-7 h-7 rounded-full bg-[#0d0d0d] text-white flex items-center justify-center">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>
        <button
          className="md:hidden w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center"
          onClick={() => setOpen(v => !v)}
          aria-label="Menu"
        >
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#111]/95 backdrop-blur-md border-t border-white/10">
          <div className="container-shell py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="text-[15px] text-white/85 py-1">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] bg-[#111] overflow-hidden flex items-end">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1800&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover grayscale brightness-[0.45]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(255,255,255,0.08),transparent_50%)]" />
      </div>

      <Nav />

      <div className="relative z-10 container-shell pt-32 pb-10">
        <div className="flex flex-wrap gap-3 mb-14">
          {['Frontend', 'Web Design', 'UI/UX', 'Creative Dev'].map((t) => (
            <span key={t} className="px-3 py-1.5 rounded-full border border-white/20 text-[12px] text-white/80 backdrop-blur-sm bg-white/[0.03]">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <p className="text-white/70 text-[14px] mb-4 tracking-[0.01em]">({siteConfig.role})</p>
            <h1 className="font-semibold uppercase text-white leading-[0.82] tracking-[-0.05em] text-[clamp(84px,16vw,240px)]">
              GAG<span className="text-white/60">.</span>
            </h1>
          </div>
          <div className="max-w-[420px] lg:pb-5">
            <p className="text-[17px] sm:text-[19px] leading-[1.7] text-white/85">
              We create design and development that helps ideas launch faster, look sharper, and grow smarter.
            </p>
            <div className="mt-7">
              <PillLink href="#contact">Contact with us</PillLink>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-5 text-[13px] text-white/70">
          <div className="flex items-center gap-8 flex-wrap">
            <span className="text-white font-medium">{siteConfig.fullName}™</span>
            <span>{siteConfig.location}</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8dff6a]"></span>
              {siteConfig.availability}
            </span>
            <span>@2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#f5f5f5]">
      <div className="container-shell">
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-16">
          <div>
            <p className="section-tag mb-5">(About Us)</p>
            <h2 className="text-[48px] sm:text-[64px] leading-[0.95] tracking-[-0.04em] font-medium text-[#0d0d0d]">
              The GAG
              <br />
              <span className="serif text-[54px] sm:text-[72px] text-[#0d0d0d]">in figures.</span>
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="text-[17px] leading-[1.9] text-[#555] max-w-[560px]">
              A developer-focused portfolio built to showcase real work, sharp craft, and digital experiences that feel alive.
              Every project is handled with care — from idea to launch.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-y border-[#d9d9d9]">
          {[
            { num: '10+', label: 'Projects Built' },
            { num: '100%', label: 'Passion & Effort' },
            { num: '24/7', label: 'Creative Mode' },
            { num: '∞', label: 'Learning Mindset' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-[44px] sm:text-[56px] font-medium tracking-[-0.04em] text-[#0d0d0d] leading-none">{s.num}</p>
              <p className="mt-4 text-[15px] text-[#666]">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
          <p className="section-tag">(Who I Am)</p>
          <div>
            <p className="text-[34px] sm:text-[52px] leading-[1.15] tracking-[-0.03em] font-medium text-[#b8b8b8]">
              <span className="text-[#0d0d0d]">GAG</span> is a{' '}
              <span className="serif text-[#0d0d0d] text-[1.05em]">creative developer</span>{' '}
              who{' '}
              <span className="text-[#0d0d0d]">designs</span>, builds{' '}
              <span className="serif text-[#0d0d0d] text-[1.05em]">products</span>, and crafts{' '}
              <span className="serif text-[#0d0d0d] text-[1.05em]">experiences.</span>
            </p>
            <p className="mt-8 text-[17px] leading-[1.9] text-[#666] max-w-[620px]">
              {siteConfig.about}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="work" className="py-20 sm:py-28 bg-[#f5f5f5] border-t border-[#d9d9d9]">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="section-tag mb-5">(Portfolio)</p>
            <h2 className="text-[44px] sm:text-[64px] leading-[0.96] tracking-[-0.04em] font-medium text-[#0d0d0d] max-w-[760px]">
              Projects built with
              <br />
              <span className="serif text-[50px] sm:text-[72px]">obsession.</span>
            </h2>
          </div>
          <div className="md:pb-2">
            <PillLink href="#contact">Start a Project</PillLink>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-6 gap-y-12">
          {projects.map((p, i) => {
            const href = p.liveUrl && p.liveUrl !== '#' ? p.liveUrl : (p.repoUrl && p.repoUrl !== '#' ? p.repoUrl : null)
            const Wrapper = href ? 'a' : 'div'
            return (
              <Wrapper
                key={p.title + i}
                {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
                className="group block"
              >
                <div className="relative overflow-hidden rounded-[18px] bg-[#e7e7e7] aspect-[4/3.4]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-sm text-[11px] font-medium text-[#222]">
                      {p.category}
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-sm text-[11px] text-white">
                      @{p.year}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white text-[#0d0d0d] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-[30px] sm:text-[36px] leading-[1.05] tracking-[-0.03em] font-medium text-[#0d0d0d]">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.8] text-[#666] max-w-[420px]">
                      {p.description}
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex mt-2 text-[13px] text-[#888] whitespace-nowrap">View Project</span>
                </div>
              </Wrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { no: '01', title: 'Web Development', desc: 'Custom websites and landing pages built with clean code, strong performance, and responsive layouts.', tags: ['React', 'JavaScript', 'Tailwind', 'Vite'] },
    { no: '02', title: 'UI / Frontend', desc: 'Pixel-sharp interfaces that feel smooth, modern, and easy to use across every screen.', tags: ['UI/UX', 'Responsive', 'Animations', 'Components'] },
    { no: '03', title: 'Creative Build', desc: 'Bold visual direction mixed with solid frontend execution to make brands and products stand out.', tags: ['Brand Feel', 'Landing Pages', 'Portfolio', 'Visual Design'] },
    { no: '04', title: 'Launch & Deploy', desc: 'From build to live — deployed fast on platforms like Cloudflare with a clean handoff.', tags: ['Cloudflare', 'GitHub', 'Optimization', 'Deployment'] },
  ]

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#f5f5f5] border-t border-[#d9d9d9]">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="section-tag mb-5">(Services)</p>
            <h2 className="text-[44px] sm:text-[64px] leading-[0.96] tracking-[-0.04em] font-medium text-[#0d0d0d]">
              Services I
              <br />
              <span className="serif text-[50px] sm:text-[72px]">offer.</span>
            </h2>
          </div>
          <p className="text-[16px] leading-[1.9] text-[#666] max-w-[420px] md:pb-2">
            From idea to launch — I help build digital products that look sharp and work beautifully.
          </p>
        </div>

        <div className="divide-y divide-[#d9d9d9] border-y border-[#d9d9d9]">
          {services.map((s) => (
            <div key={s.no} className="grid md:grid-cols-[90px_minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 py-9 items-start">
              <p className="text-[14px] text-[#777] font-medium">{s.no}</p>
              <h3 className="text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] font-medium text-[#0d0d0d]">{s.title}</h3>
              <div>
                <p className="text-[16px] leading-[1.9] text-[#666] max-w-[520px]">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="px-3 py-1.5 rounded-full border border-[#d4d4d4] text-[12px] text-[#555] bg-white/60">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactCta() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#f5f5f5] border-t border-[#d9d9d9]">
      <div className="container-shell">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-end">
          <div>
            <p className="section-tag mb-5">(Contact)</p>
            <h2 className="text-[48px] sm:text-[72px] lg:text-[88px] leading-[0.92] tracking-[-0.045em] font-medium text-[#0d0d0d]">
              Start your project
              <br />
              <span className="serif text-[1.05em]">with GAG.</span>
            </h2>
          </div>
          <div className="lg:pb-3">
            <p className="text-[17px] leading-[1.9] text-[#666] max-w-[440px] mb-8">
              Got an idea? Let’s turn it into something real. Reach out and let’s build something bold together.
            </p>
            <PillLink href={`mailto:${siteConfig.email}`} dark>Book a Free Call</PillLink>
            <p className="mt-6 text-[14px] text-[#777]">
              Prefer to write instead?{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-[#0d0d0d] underline decoration-[#bbb] underline-offset-4 hover:decoration-[#0d0d0d]">
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#111] text-white pt-16 pb-8">
      <div className="container-shell">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <p className="font-semibold text-[34px] tracking-[-0.04em]">GAG<span className="text-white/40">.</span></p>
            <p className="mt-4 text-[14px] leading-[1.8] text-white/55 max-w-[260px]">
              A creative developer portfolio built to showcase bold work and real craft.
            </p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-white/40 mb-5">Pages</p>
            <ul className="space-y-3">
              {[['Home', '#home'], ['About', '#about'], ['Work', '#work'], ['Services', '#services'], ['Contact', '#contact']].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-[15px] text-white/75 hover:text-white transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-white/40 mb-5">Social</p>
            <ul className="space-y-3">
              {siteConfig.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[15px] text-white/75 hover:text-white transition-colors">
                    <SocialIcon label={s.label} />
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-white/40 mb-5">Contact</p>
            <div className="space-y-4 text-[15px] text-white/75">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail size={15} className="text-white/45" />
                <span>{siteConfig.email}</span>
              </a>
              <p className="flex items-start gap-3">
                <MapPin size={15} className="text-white/45 mt-0.5" />
                <span>{siteConfig.location}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/40">
          <p>© {new Date().getFullYear()} GAG Portfolio. All Rights Reserved.</p>
          <p>Built with obsession.</p>
        </div>

        <div className="mt-10 overflow-hidden">
          <p className="font-semibold text-[18vw] leading-[0.8] tracking-[-0.05em] text-white/[0.06] select-none">
            GAG
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#0d0d0d]">
      <Hero />
      <About />
      <Projects />
      <Services />
      <ContactCta />
      <Footer />
    </div>
  )
}
