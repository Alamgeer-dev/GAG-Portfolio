import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../data/projects'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  const go = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-[#080808]/88 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-shell flex items-center justify-between h-[78px]">
        <a
          href="#home"
          className="font-display text-[34px] tracking-[0.04em] leading-none flex items-end gap-1 select-none"
          onClick={(e) => {
            e.preventDefault()
            go('#home')
          }}
        >
          <span className="text-[#f5f2eb]">{siteConfig.name}</span>
          <span className="text-[#c6ff4d] text-[42px] leading-[0.8]">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#d6d2c9] hover:text-[#c6ff4d] transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go('#contact')
            }}
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#c6ff4d]/60 text-[#c6ff4d] text-[12px] font-bold tracking-[0.16em] uppercase hover:bg-[#c6ff4d] hover:text-[#080808] transition-all duration-250"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          className="md:hidden w-11 h-11 inline-flex items-center justify-center text-[#f5f2eb] border border-white/10"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 border-t border-white/5 bg-[#080808]/96 backdrop-blur-xl ${
          open ? 'max-h-[340px]' : 'max-h-0 border-transparent'
        }`}
      >
        <div className="container-shell py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="text-[13px] font-semibold tracking-[0.18em] uppercase text-[#d6d2c9] hover:text-[#c6ff4d] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              go('#contact')
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 mt-2 bg-[#c6ff4d] text-[#080808] text-[12px] font-bold tracking-[0.16em] uppercase w-full"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </header>
  )
}
