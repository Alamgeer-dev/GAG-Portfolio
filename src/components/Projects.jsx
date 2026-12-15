import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { projects } from '../data/projects'

const ease = [0.22, 1, 0.36, 1]

function ProjectCard({ project, index, large = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: (index % 3) * 0.08, ease }}
      className={`group relative bg-[#121212] border border-white/8 overflow-hidden flex flex-col ${
        large ? 'md:col-span-2 xl:col-span-1' : ''
      }`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${large ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover grayscale-[30%] brightness-[0.72] group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:brightness-[0.88] transition-all duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/10 to-transparent opacity-80" />
        {/* number */}
        <div className="absolute top-5 left-5 font-mono text-[12px] tracking-[0.2em] text-[#c6ff4d] bg-[#080808]/70 backdrop-blur-sm px-3 py-2 border border-white/10">
          {String(index + 1).padStart(2, '0')}
        </div>
        {/* hover links */}
        <div className="absolute top-5 right-5 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 bg-[#c6ff4d] text-[#080808] flex items-center justify-center hover:scale-105 transition-transform"
              aria-label={`Open ${project.title} live`}
              title="Live"
            >
              <ArrowUpRight size={18} />
            </a>
          )}
          {project.repoUrl && project.repoUrl !== '#' && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 bg-[#f5f2eb] text-[#080808] flex items-center justify-center hover:scale-105 transition-transform"
              aria-label={`Open ${project.title} code`}
              title="Code"
            >
              <GithubIcon size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-7 md:p-8 flex flex-col flex-1">
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#a8a49b] border border-white/10 px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-[34px] md:text-[40px] leading-[0.95] tracking-[0.01em] uppercase text-[#f5f2eb] group-hover:text-[#c6ff4d] transition-colors duration-300">
          {project.title}
        </h3>
        <p className="mt-4 text-[14px] leading-[1.85] text-[#8f8b83] max-w-[520px]">
          {project.description}
        </p>

        <div className="mt-auto pt-7 flex items-center gap-5">
          {project.liveUrl && project.liveUrl !== '#' ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-[#c6ff4d] hover:gap-3 transition-all"
            >
              <span>View Project</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-[#666]">
              <span>Link Coming Soon</span>
            </span>
          )}
          {project.repoUrl && project.repoUrl !== '#' && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#9a9690] hover:text-[#f5f2eb] transition-colors"
            >
              <GithubIcon size={14} />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>

      {/* bottom accent */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c6ff4d] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-36 bg-[#080808] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-24 right-[-4%] font-display text-[24vw] leading-none text-white/[0.018] select-none pointer-events-none">
        WORK
      </div>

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
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
              className="section-heading"
            >
              <span className="block text-[#f5f2eb]">PROJECTS THAT</span>
              <span className="block">
                <span className="text-[#c6ff4d]">SPEAK</span>{' '}
                <span className="outline-text">LOUD.</span>
              </span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="lg:pb-3"
          >
            <p className="max-w-[420px] text-[#9a9690] text-[16px] leading-[1.9]">
              A collection of things I&apos;ve built. Each one made with care, grit, and a little bit of
              obsession.
            </p>
            <p className="mt-4 text-[12px] tracking-[0.18em] uppercase text-[#c6ff4d]/80 font-medium">
              {projects.length} Projects
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title + i} project={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-14 flex items-center justify-between gap-6 border-t border-white/10 pt-8 flex-wrap"
        >
          <p className="text-[#777] text-[14px] tracking-wide">
            Want to see more? More projects are always in the works.
          </p>
          <a
            href={projects[0]?.repoUrl && projects[0].repoUrl !== '#' ? projects[0].repoUrl : 'https://github.com/'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-[12px] font-bold tracking-[0.16em] uppercase text-[#f5f2eb] hover:text-[#c6ff4d] transition-colors group"
          >
            <GithubIcon size={17} />
            <span>More on GitHub</span>
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
