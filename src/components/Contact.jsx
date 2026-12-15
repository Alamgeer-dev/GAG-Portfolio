import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons'
import { siteConfig } from '../data/projects'

const ease = [0.22, 1, 0.36, 1]

const socials = [
  { key: 'github', label: 'GitHub', icon: GithubIcon },
  { key: 'linkedin', label: 'LinkedIn', icon: LinkedinIcon },
  { key: 'twitter', label: 'X / Twitter', icon: XIcon },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36 bg-[#0c0c0c] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-[#c6ff4d] opacity-[0.06] blur-[120px] pointer-events-none" />

      <div className="container-shell relative">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-10 items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease }}
              className="section-label"
            >
              Get In Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="section-heading"
            >
              <span className="block text-[#f5f2eb]">LET&apos;S BUILD</span>
              <span className="block text-[#c6ff4d]">SOMETHING</span>
              <span className="block outline-text">BIG.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
              className="mt-8 max-w-[560px] text-[17px] leading-[1.9] text-[#9a9690]"
            >
              Got a project in mind, an idea to build, or just want to say hi? My inbox is always
              open. Let&apos;s create something people will remember.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="lg:justify-self-end w-full max-w-[520px]"
          >
            <div className="border border-white/10 bg-[#111111] p-8 md:p-10">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#8f8b83] font-semibold mb-5">
                Drop a mail
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-start gap-4 text-[#f5f2eb] hover:text-[#c6ff4d] transition-colors duration-300"
              >
                <span className="mt-1 w-12 h-12 border border-[#c6ff4d]/30 flex items-center justify-center text-[#c6ff4d] flex-shrink-0 group-hover:bg-[#c6ff4d] group-hover:text-[#080808] transition-all duration-300">
                  <Mail size={20} />
                </span>
                <span>
                  <span className="block font-display text-[34px] md:text-[42px] leading-none tracking-[0.01em] break-all">
                    {siteConfig.email}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-[#8f8b83] group-hover:text-[#c6ff4d] transition-colors">
                    <span>Send a message</span>
                    <ArrowUpRight size={14} />
                  </span>
                </span>
              </a>

              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#8f8b83] font-semibold mb-5">
                  Find me here
                </p>
                <div className="flex flex-wrap gap-3">
                  {socials.map((s) => {
                    const Icon = s.icon
                    const href = siteConfig.socials[s.key] || '#'
                    return (
                      <a
                        key={s.key}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-3 px-5 py-3 border border-white/10 text-[#d6d2c9] hover:border-[#c6ff4d]/50 hover:text-[#c6ff4d] transition-all duration-250"
                      >
                        <Icon size={17} />
                        <span className="text-[12px] font-semibold tracking-[0.12em] uppercase">
                          {s.label}
                        </span>
                        <ArrowUpRight
                          size={14}
                          className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
