import { useState } from 'react'
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react'
import { siteConfig, projects } from './data/projects'
import { GithubIcon, LinkedinIcon, XIcon } from './components/BrandIcons'

function SocialIcon({ label }) {
  const l = label.toLowerCase()
  if (l.includes('github')) return <GithubIcon size={16} />
  if (l.includes('linkedin')) return <LinkedinIcon size={16} />
  if (l.includes('x') || l.includes('twitter')) return <XIcon size={15} />
  return <ArrowUpRight size={16} />
}

function SectionRow({ label, children, id }) {
  return (
    <div className="section-row" id={id}>
      <h2 className="section-label">{label}</h2>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function ProjectCard({ project }) {
  const href = project.liveUrl && project.liveUrl !== '#' ? project.liveUrl : (project.repoUrl && project.repoUrl !== '#' ? project.repoUrl : null)
  const Wrapper = href ? 'a' : 'div'
  const wrapperProps = href ? { href, target: '_blank', rel: 'noreferrer' } : {}

  return (
    <Wrapper
      {...wrapperProps}
      className="group block relative bg-[#161616] border-b border-[#1f1f1f] overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1a1a1a]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] brightness-[0.88] group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/80 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight size={16} />
        </div>
      </div>
      <div className="px-5 py-4 flex items-end justify-between gap-4 bg-[#141414]">
        <div>
          <p className="text-[15px] font-medium text-white tracking-[-0.01em]">{project.title}</p>
          <p className="mt-1 text-[13px] text-[#ababab]">{project.category}</p>
        </div>
        <p className="text-[12px] text-[#777] tabular-nums shrink-0">{project.year}</p>
      </div>
    </Wrapper>
  )
}

export default function App() {
  const [active, setActive] = useState('all')

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid lg:grid-cols-2 lg:h-screen">
          {/* LEFT PANEL */}
          <div className="lg:overflow-y-auto lg:h-screen border-b lg:border-b-0 lg:border-r border-[#2a2a2a]">
            <div className="px-6 sm:px-10 lg:px-12 xl:px-16 py-10 sm:py-12 lg:py-10 max-w-[760px]">
              {/* Intro */}
              <div className="pb-10">
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-14 h-14 rounded-full bg-[#1e1e1e] border border-[#2f2f2f] flex items-center justify-center shrink-0 overflow-hidden">
                    <span className="text-[15px] font-semibold tracking-[0.06em] text-white">GAG</span>
                  </div>
                  <div className="pt-0.5">
                    <h1 className="text-[28px] sm:text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-white">
                      {siteConfig.name} <span className="text-[#d8d8d8]">Portfolio</span>
                    </h1>
                    <p className="mt-1.5 text-[16px] text-[#ababab]">{siteConfig.role}</p>
                  </div>
                </div>

                <p className="text-[24px] sm:text-[28px] leading-[1.45] tracking-[-0.02em] text-white max-w-[620px]">
                  {siteConfig.intro}
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8dff6a] opacity-60"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8dff6a]"></span>
                  </span>
                  <p className="text-[14px] text-[#ababab]">{siteConfig.availability}</p>
                </div>

                <div className="mt-8">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white text-[#121212] text-[14px] font-medium hover:bg-[#e9e9e9] transition-colors duration-200"
                  >
                    <span>Get in touch</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              {/* About */}
              <SectionRow label="About me.">
                <p className="text-[16px] leading-[1.8] text-[#ababab] max-w-[560px]">
                  {siteConfig.about}
                </p>
                <div className="mt-8 space-y-4">
                  {siteConfig.stats.map((s) => (
                    <div key={s.label} className="flex items-baseline gap-6">
                      <span className="text-[16px] text-white min-w-[52px]">{s.value}</span>
                      <span className="text-[16px] text-[#ababab]">{s.label}</span>
                    </div>
                  ))}
                </div>
              </SectionRow>

              {/* Services */}
              <SectionRow label="Services.">
                <div className="space-y-8">
                  {siteConfig.services.map((svc, i) => (
                    <div key={svc.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-4">
                      <span className="text-[14px] text-[#777] pt-0.5">{i + 1}.</span>
                      <div>
                        <h3 className="text-[17px] font-medium text-white tracking-[-0.01em]">{svc.title}</h3>
                        <ul className="mt-3 space-y-1.5">
                          {svc.items.map((item) => (
                            <li key={item} className="text-[15px] leading-[1.7] text-[#ababab]">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionRow>

              {/* Stack */}
              <SectionRow label="Stack.">
                <div className="divide-y divide-[#2a2a2a] border-y border-[#2a2a2a]">
                  {siteConfig.stack.map((item) => (
                    <div key={item.name} className="flex items-center justify-between gap-4 py-4">
                      <span className="text-[16px] text-white">{item.name}</span>
                      <span className="text-[14px] text-[#ababab]">{item.note}</span>
                    </div>
                  ))}
                </div>
              </SectionRow>

              {/* Experience */}
              <SectionRow label="Experience.">
                <div className="space-y-8">
                  {siteConfig.experience.map((exp) => (
                    <div key={exp.role + exp.period} className="grid sm:grid-cols-[minmax(0,1fr)_auto] gap-2 sm:gap-6">
                      <div>
                        <h3 className="text-[17px] font-medium text-white tracking-[-0.01em]">{exp.role}</h3>
                        <p className="mt-1 text-[14px] text-[#ababab]">{exp.place}</p>
                        <p className="mt-3 text-[15px] leading-[1.8] text-[#ababab] max-w-[480px]">{exp.desc}</p>
                      </div>
                      <p className="text-[14px] text-[#ababab] sm:text-right whitespace-nowrap">{exp.period}</p>
                    </div>
                  ))}
                </div>
              </SectionRow>

              {/* Projects note (mobile helper) */}
              <SectionRow label="Work." id="work">
                <p className="text-[16px] leading-[1.8] text-[#ababab] max-w-[560px]">
                  A selection of projects I&apos;ve built. Each one focused on clean execution, solid UI, and real-world usability.
                  <span className="lg:hidden"> Scroll down to see the gallery.</span>
                </p>
                <div className="mt-5 flex items-center gap-2 text-[13px] text-[#777]">
                  <span className="w-5 h-px bg-[#444]"></span>
                  <span>{projects.length} projects</span>
                </div>
              </SectionRow>

              {/* Contact */}
              <SectionRow label="Reach out." id="contact">
                <div className="space-y-5">
                  <p className="text-[16px] leading-[1.8] text-[#ababab] max-w-[520px]">
                    Got a project in mind or just want to connect? Feel free to reach out.
                  </p>
                  <div className="space-y-3 pt-2">
                    <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-3 text-[16px] text-white hover:text-[#d0d0d0] transition-colors">
                      <Mail size={16} className="text-[#ababab]" />
                      <span className="underline decoration-[#444] underline-offset-4 group-hover:decoration-[#888]">{siteConfig.email}</span>
                    </a>
                    {siteConfig.phone && (
                      <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`} className="group flex items-center gap-3 text-[16px] text-white">
                        <Phone size={16} className="text-[#ababab]" />
                        <span>{siteConfig.phone}</span>
                      </a>
                    )}
                    <p className="flex items-center gap-3 text-[16px] text-[#ababab]">
                      <MapPin size={16} className="text-[#777]" />
                      <span>{siteConfig.location}</span>
                    </p>
                  </div>

                  <div className="pt-6 flex flex-wrap gap-x-5 gap-y-3">
                    {siteConfig.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[14px] text-[#ababab] hover:text-white transition-colors duration-200"
                      >
                        <SocialIcon label={s.label} />
                        <span>{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </SectionRow>

              <div className="pt-10 pb-4 flex items-center justify-between gap-4 text-[13px] text-[#666]">
                <p>© {new Date().getFullYear()} {siteConfig.fullName}</p>
                <p>Built by GAG</p>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL - PROJECTS */}
          <div className="lg:overflow-y-auto lg:h-screen bg-[#121212]" id="projects-gallery">
            <div className="p-4 sm:p-6 lg:p-6">
              <div className="flex items-center justify-between gap-4 mb-5 px-1">
                <p className="text-[13px] text-[#ababab] tracking-[0.01em]">Selected projects</p>
                <p className="text-[13px] text-[#666]">{projects.length}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                {projects.map((p, i) => (
                  <ProjectCard key={p.title + i} project={p} />
                ))}
              </div>
              <div className="mt-6 px-1 pb-6 flex items-center justify-between gap-4">
                <p className="text-[13px] text-[#666]">More coming soon.</p>
                <a
                  href={siteConfig.socials.find(s => s.label.toLowerCase().includes('github'))?.href || 'https://github.com/'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] text-[#ababab] hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
