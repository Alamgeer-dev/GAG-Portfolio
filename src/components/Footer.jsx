import { ArrowUp } from 'lucide-react'
import { siteConfig } from '../data/projects'

export default function Footer() {
  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative bg-[#080808] border-t border-white/10 overflow-hidden">
      <div className="container-shell py-10 md:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div>
            <div className="font-display text-[56px] md:text-[84px] leading-[0.85] tracking-[0.01em] text-[#f5f2eb]">
              {siteConfig.name}
              <span className="text-[#c6ff4d]">.</span>
            </div>
            <p className="mt-5 text-[13px] tracking-[0.14em] uppercase text-[#7f7b74]">
              Designed & built with obsession.
            </p>
          </div>

          <div className="flex items-center gap-6 md:gap-10">
            <p className="text-[12px] tracking-[0.12em] uppercase text-[#7f7b74]">
              &copy; {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
            </p>
            <button
              onClick={top}
              className="group w-12 h-12 border border-white/15 flex items-center justify-center text-[#f5f2eb] hover:border-[#c6ff4d] hover:text-[#c6ff4d] hover:-translate-y-1 transition-all duration-250 flex-shrink-0"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* big bottom wordmark */}
      <div className="border-t border-white/5 px-4 pb-2 pt-4 overflow-hidden">
        <div className="font-display text-[18vw] leading-[0.8] tracking-[0.01em] text-white/[0.035] text-center select-none pointer-events-none">
          {siteConfig.fullName.toUpperCase()}
        </div>
      </div>
    </footer>
  )
}
