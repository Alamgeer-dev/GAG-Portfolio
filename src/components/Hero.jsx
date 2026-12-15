import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../data/projects'

const ease = [0.22, 1, 0.36, 1]

const reveal = {
  hidden: { opacity: 0, y: 60 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease },
  }),
}

export default function Hero() {
  const go = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#080808] pt-[120px] pb-[56px]"
    >
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* grid */}
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245,242,235,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,242,235,0.08) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        {/* glow */}
        <div className="absolute -top-[10%] -right-[5%] w-[55vw] h-[55vw] max-w-[780px] max-h-[780px] rounded-full bg-[#c6ff4d] opacity-[0.13] blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[10%] w-[30vw] h-[30vw] max-w-[420px] max-h-[420px] rounded-full bg-[#c6ff4d] opacity-[0.08] blur-[100px]" />
        {/* vertical accent line */}
        <div className="absolute top-0 right-[8%] w-px h-full bg-gradient-to-b from-transparent via-[#c6ff4d]/20 to-transparent hidden lg:block" />
        {/* big background word */}
        <div className="absolute bottom-[6%] right-[-2%] font-display text-[22vw] leading-[0.8] text-white/[0.025] tracking-[0.02em] select-none hidden md:block">
          GAG
        </div>
      </div>

      <div className="container-shell relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-end">
          <div>
            <motion.div
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-3 mb-8 px-4 py-2 border border-white/10 bg-white/[0.02]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c6ff4d] opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#c6ff4d]"></span>
              </span>
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#d6d2c9]">
                Available for new projects
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.p
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={1}
                className="font-display text-[clamp(22px,2.6vw,34px)] tracking-[0.18em] text-[#c6ff4d] mb-3 uppercase"
              >
                {siteConfig.fullName}
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={2}
                className="font-display text-[clamp(64px,10.5vw,168px)] leading-[0.86] tracking-[0.01em] uppercase m-0"
              >
                <span className="block text-[#f5f2eb]">DIGITAL</span>
                <span className="block text-transparent" style={{ WebkitTextStroke: '1.5px #c6ff4d' }}>
                  EXPERIENCES
                </span>
                <span className="block text-[#f5f2eb]">
                  THAT <span className="text-[#c6ff4d]">HIT HARD</span>
                  <span className="text-[#c6ff4d]">.</span>
                </span>
              </motion.h1>
            </div>

            <motion.p
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 max-w-[620px] text-[16px] md:text-[18px] leading-[1.8] text-[#b8b4ab] font-light"
            >
              {siteConfig.heroSub}
            </motion.p>

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => go('#work')}
                className="btn-primary group"
              >
                <span>View My Work</span>
                <ArrowDownRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </button>
              <button onClick={() => go('#contact')} className="btn-outline group">
                <span>Contact Me</span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.45, ease }}
            className="relative hidden lg:flex justify-end items-end"
          >
            <div className="relative w-full max-w-[520px] aspect-[4/5]">
              {/* decorative frame */}
              <div className="absolute inset-0 border border-white/10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#c6ff4d]" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#c6ff4d]" />
              {/* inner content */}
              <div className="absolute inset-[14px] bg-[#111111] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 30% 30%, rgba(198,255,77,0.18), transparent 55%), radial-gradient(circle at 75% 75%, rgba(198,255,77,0.08), transparent 50%)',
                  }}
                />
                <div className="absolute inset-0 opacity-[0.25]"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(245,242,235,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,242,235,0.06) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />
                <div className="relative text-center px-8">
                  <div className="font-display text-[140px] leading-[0.85] text-[#c6ff4d] tracking-[0.02em] drop-shadow-[0_0_40px_rgba(198,255,77,0.15)]">
                    GAG
                  </div>
                  <div className="mt-4 h-px w-24 bg-[#c6ff4d]/50 mx-auto" />
                  <p className="mt-5 text-[12px] tracking-[0.35em] uppercase text-[#a8a49b] font-medium">
                    Creative Developer
                  </p>
                </div>
                {/* corner labels */}
                <span className="absolute top-5 left-5 text-[10px] tracking-[0.25em] text-[#777] uppercase font-mono">
                  &lt;dev /&gt;
                </span>
                <span className="absolute bottom-5 right-5 text-[10px] tracking-[0.25em] text-[#777] uppercase font-mono">
                  est. 2026
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-8 text-[11px] tracking-[0.2em] uppercase text-[#8f8b83] font-medium">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#c6ff4d] rounded-full inline-block" />
              Based in Pakistan
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#c6ff4d] rounded-full inline-block" />
              Open to Work
            </span>
          </div>
          <button
            onClick={() => go('#about')}
            className="group flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#a8a49b] hover:text-[#c6ff4d] transition-colors"
          >
            <span>Scroll Down</span>
            <span className="w-10 h-10 border border-white/15 flex items-center justify-center group-hover:border-[#c6ff4d]/50 transition-colors">
              <ArrowDownRight size={16} className="group-hover:translate-y-0.5 transition-transform" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
