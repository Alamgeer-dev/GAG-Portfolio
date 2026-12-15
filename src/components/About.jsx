import { motion } from 'framer-motion'
import { siteConfig } from '../data/projects'

const ease = [0.22, 1, 0.36, 1]

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-[#080808] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {/* side decoration */}
      <div className="absolute top-20 right-0 font-display text-[28vw] leading-none text-white/[0.018] select-none pointer-events-none">
        ABOUT
      </div>

      <div className="container-shell relative">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-20 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease }}
              className="section-label"
            >
              About Me
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="section-heading"
            >
              <span className="block text-[#f5f2eb]">NOT YOUR</span>
              <span className="block text-[#c6ff4d]">AVERAGE</span>
              <span className="block outline-text">DEVELOPER.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-12 flex items-center gap-5"
            >
              <div className="w-14 h-14 border border-[#c6ff4d]/40 flex items-center justify-center">
                <span className="font-display text-2xl text-[#c6ff4d]">G</span>
              </div>
              <div>
                <p className="text-[#f5f2eb] font-semibold tracking-wide">GAG</p>
                <p className="text-[#8f8b83] text-sm tracking-wide">Developer & Creator</p>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="text-[20px] md:text-[26px] leading-[1.7] text-[#e6e2d9] font-light"
            >
              {siteConfig.about}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.18, ease }}
              className="mt-8 text-[16px] leading-[1.9] text-[#9a9690] max-w-[640px]"
            >
              Every project I touch is built with intention — performance that feels instant,
              interfaces that feel alive, and details that make people stop scrolling. I don&apos;t just
              build websites. I build statements.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.26, ease }}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-10"
            >
              {siteConfig.stats.map((s, i) => (
                <div key={i} className="min-w-0">
                  <div className="font-display text-[44px] md:text-[64px] leading-none text-[#c6ff4d]">
                    {s.value}
                  </div>
                  <div className="mt-3 text-[12px] md:text-[13px] tracking-[0.16em] uppercase text-[#8f8b83] font-medium">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
