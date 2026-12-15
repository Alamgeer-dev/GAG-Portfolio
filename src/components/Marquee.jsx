export default function Marquee({ items, reverse = false }) {
  const content = [...items, ...items, ...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0c0c0c] py-5">
      <div
        className="flex w-max gap-10 items-center"
        style={{
          animation: `${reverse ? 'marquee-rev' : 'marquee'} 32s linear infinite`,
        }}
      >
        {content.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-display text-[22px] md:text-[28px] tracking-[0.08em] uppercase text-[#f5f2eb]/80 whitespace-nowrap">
              {item}
            </span>
            <span className="w-2.5 h-2.5 bg-[#c6ff4d] rotate-45 flex-shrink-0" />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-rev {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}
