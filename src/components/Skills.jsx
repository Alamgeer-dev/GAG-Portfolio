import { motion } from 'framer-motion'
import { Code2, Palette, Rocket, Wrench } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const groups = [
  {
    icon: Code2,
    title: 'Frontend',
    desc: 'Building sharp, responsive interfaces that feel alive.',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js'],
  },
  {
    icon: Palette,
    title: 'Design Sense',
    desc: 'Bold layouts, clean typography, and memorable visuals.',
    items: ['UI/UX', 'Responsive Design', 'Animations', 'Branding'],
  },
  {
    icon: Wrench,
    title: 'Tools & Stack',
    desc: 'The gear I use to ship fast and ship right.',
    items: ['Git / GitHub', 'Vite', 'Node.js', 'VS Code', 'Figma', 'APIs'],
  },
  {
    icon: Rocket,
    title: 'Performance',
    desc: 'Fast loads, smooth interactions, clean delivery.',
    items: ['Optimization', 'SEO Basics', 'Deployment', 'Cloudflare'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 bg-[#0c0c0c] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full bg-[#c6ff4d] opacity-[0.05] blur-[100px] pointer-events-none" />

      <div className="container-shell relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease }}
              className="section-label"
            >
              What I Do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="section-heading"
            >
              <span className="block text-[#f5f2eb]">SKILLS &</span>
              <span className="block text-[#c6ff4d]">ARSENAL.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="max-w-[440px] text-[#9a9690] text-[16px] leading-[1.9] lg:pb-3"
          >
            A mix of code, design instinct, and obsession with detail — everything needed to build
            something that actually stands out.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {groups.map((g, i) => {
            const Icon = g.icon
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease }}
                className="group bg-[#0f0f0f] p-8 md:p-9 min-h-[320px] flex flex-col hover:bg-[#141414] transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c6ff4d] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
                <div className="w-12 h-12 border border-[#c6ff4d]/30 flex items-center justify-center text-[#c6ff4d] mb-8 group-hover:bg-[#c6ff4d] group-hover:text-[#080808] transition-all duration-300">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-[34px] tracking-[0.02em] text-[#f5f2eb] uppercase leading-none">
                  {g.title}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.8] text-[#8f8b83]">{g.desc}</p>
                <div className="mt-auto pt-8 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] tracking-[0.08em] uppercase px-3 py-1.5 border border-white/10 text-[#cfcac1] bg-white/[0.02]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
