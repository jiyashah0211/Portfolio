import './App.css'
import { useState } from 'react'

function ArrowRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16m0 0l-6-6m6 6l-6 6" />
    </svg>
  )
}

// Project Data
interface FigmaProject {
  id: string
  name: string
  type: string
  description: string
  figmaLink: string
  color: string
  icon: string
  coverKind: 'gradient' | 'image' | 'agency' | 'ml' | 'dashboard' | 'artistry' | 'planner' | 'foodapp'
  technologies: string[]
  ctaLabel: string
  coverImage?: string
}

const figmaProjects: FigmaProject[] = [
  {
    id: 'artistry-hub',
    name: 'Artistry Hub',
    type: 'Full Stack Web App',
    description: 'An online art portfolio and marketplace built with React, Node.js and MongoDB.',
    figmaLink: 'https://github.com/jiyashah0211/Artistry-Hub',
    color: 'from-violet-500 to-pink-400',
    icon: '🖼️',
    coverKind: 'artistry',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS'],
    ctaLabel: 'View on GitHub'
  },
  {
    id: 'planmycontent',
    name: 'PlanMyContent',
    type: 'Web App',
    description: 'A comprehensive web application for content planning and scheduling, designed with intuitive UI and smooth user experience.',
    figmaLink: 'https://www.figma.com/design/msXTr3jKOP3lYnjkyylgTg/PlanMyContent?node-id=0-1&t=JRy00vTPu0Jo1BXn-1',
    color: 'from-blue-500 to-blue-400',
    icon: '🎨',
    coverKind: 'planner',
    technologies: ['Figma', 'Planning', 'Dashboard'],
    ctaLabel: 'View Case Study'
  },
  {
    id: 'foodapp',
    name: 'Food App',
    type: 'Mobile App',
    description: 'A mobile app design for food ordering and delivery, featuring a clean interface with focus on user engagement and conversion.',
    figmaLink: 'https://www.figma.com/design/wlCrfZfvcGj8GYHXRxiuSJ/Food-App?node-id=0-1&t=cXR93PBVbzW5ITgH-1',
    color: 'from-orange-500 to-red-400',
    icon: '🍕',
    coverKind: 'foodapp',
    technologies: ['Figma', 'Mobile UI', 'Delivery Flow'],
    ctaLabel: 'View Case Study'
  },
  {
    id: 'nova-digital',
    name: 'Nova Digital',
    type: 'Digital Agency Website',
    description: 'A modern digital agency showcase with sleek design, services portfolio, and interactive case studies highlighting creative excellence.',
    figmaLink: 'https://sage-pothos-698dcc.netlify.app/',
    color: 'from-slate-800 to-blue-900',
    icon: '✨',
    coverKind: 'agency',
    technologies: ['HTML', 'CSS', 'Bootstrap'],
    ctaLabel: 'View Case Study'
  },
  {
    id: 'crochetcraft',
    name: 'CrochetCraft',
    type: 'HTML / CSS / Bootstrap',
    description: 'A handmade crochet storefront with a soft cover page, product highlights, and a warm aesthetic layout.',
    figmaLink: 'https://delicate-smakager-1aebd2.netlify.app/',
    color: 'from-amber-500 to-rose-400',
    icon: '🧵',
    coverKind: 'image',
    coverImage: 'https://i.pinimg.com/1200x/aa/18/94/aa18946fd63645f98eb6478933d91abc.jpg',
    technologies: ['HTML', 'CSS', 'Bootstrap'],
    ctaLabel: 'View Case Study'
  }
]

// Component for Figma Project Cards
function FigmaProjectCard({ project }: { project: FigmaProject }) {
  const isFrontendProject = project.coverKind === 'image' || project.coverKind === 'agency'
  const isAIMLProject = project.coverKind === 'ml'

  return (
    <a
      href={project.figmaLink}
      target="_blank"
      rel="noreferrer"
      className="portfolio-card flex flex-col min-h-[420px] group overflow-hidden lg:col-span-1 bg-neutral-900 border-white/10 border rounded-2xl p-2 shadow-2xl gap-4 hover:border-orange-400/50 transition-all duration-300"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-neutral-950">
        {project.coverKind === 'foodapp' ? (
          <div className="h-[220px] w-full bg-[linear-gradient(135deg,#6d1f1a_0%,#8b2e24_25%,#d97839_50%,#ff9a4f_75%,#ffb574_100%)] p-5 text-white relative overflow-hidden">
            {/* Animated gradient overlays */}
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_20%_40%,rgba(255,195,0,0.4),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(255,107,20,0.3),transparent_50%)]" />
            
            {/* Food delivery visualization */}
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/85 font-mono">🍔 Food Delivery</span>
                <span className="rounded-full border border-yellow-300/60 bg-yellow-500/30 px-3 py-1 text-[10px] uppercase tracking-[0.28em] font-mono">Fast</span>
              </div>
              
              {/* Food items grid */}
              <div className="grid grid-cols-3 gap-2 my-2">
                <div className="rounded-lg border border-yellow-300/50 h-10 bg-gradient-to-br from-orange-400/40 to-red-400/40 flex items-center justify-center text-sm">🍕</div>
                <div className="rounded-lg border border-yellow-300/50 h-10 bg-gradient-to-br from-orange-400/40 to-red-400/40 flex items-center justify-center text-sm">🍔</div>
                <div className="rounded-lg border border-yellow-300/50 h-10 bg-gradient-to-br from-orange-400/40 to-red-400/40 flex items-center justify-center text-sm">🍜</div>
              </div>
              
              {/* Delivery stats */}
              <div className="flex items-center justify-between gap-2 text-[8px] uppercase tracking-[0.22em]">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <span className="text-yellow-300">⭐</span>
                    <span>4.8 Rating</span>
                  </span>
                </div>
                <span className="px-2 py-1 rounded-full border border-white/20 bg-white/10">30 min</span>
              </div>
            </div>
          </div>
        ) : project.coverKind === 'planner' ? (
          <div className="h-[220px] w-full bg-[linear-gradient(135deg,#0a1f47_0%,#1a3a6f_25%,#2d5ba3_50%,#1e7bb3_75%,#2ba3c7_100%)] p-5 text-white relative overflow-hidden">
            {/* Animated gradient overlays */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_60%,rgba(59,211,220,0.4),transparent_50%),radial-gradient(circle_at_70%_30%,rgba(34,197,238,0.3),transparent_50%)]" />
            
            {/* Content planner visualization */}
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/80 font-mono">📅 Content Calendar</span>
                <span className="rounded-full border border-cyan-300/50 bg-cyan-500/20 px-3 py-1 text-[10px] uppercase tracking-[0.28em] font-mono">Schedule</span>
              </div>
              
              {/* Content items timeline */}
              <div className="space-y-1.5 my-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-pink-400 shadow-lg shadow-pink-400/50" />
                  <div className="flex-1 h-2 rounded-full bg-pink-400/40" />
                  <span className="text-[8px] text-white/60">Social</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
                  <div className="flex-1 h-2 rounded-full bg-cyan-400/40" />
                  <span className="text-[8px] text-white/60">Blog</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
                  <div className="flex-1 h-2 rounded-full bg-green-400/40" />
                  <span className="text-[8px] text-white/60">Live</span>
                </div>
              </div>
              
              {/* Status indicators */}
              <div className="flex items-center justify-between gap-2 text-[8px] uppercase tracking-[0.25em]">
                <div className="flex gap-2 items-center">
                  <span className="px-2 py-1 rounded-full border border-white/20 bg-white/10">Draft</span>
                  <span className="px-2 py-1 rounded-full border border-white/20 bg-white/10">Scheduled</span>
                </div>
                <span className="text-white/70">3/12 Published</span>
              </div>
            </div>
          </div>
        ) : project.coverKind === 'artistry' ? (
          <div className="h-[220px] w-full bg-[linear-gradient(135deg,#1a0033_0%,#330066_25%,#4d0099_50%,#6600cc_75%,#8833ff_100%)] p-5 text-white relative overflow-hidden">
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_50%,rgba(255,100,200,0.4),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(100,200,255,0.4),transparent_50%)]" />
            
            {/* Artistic frames grid */}
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/80 font-mono">Art Gallery</span>
                <span className="rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.28em] font-mono">Portfolio</span>
              </div>
              
              {/* Art frames visualization */}
              <div className="grid grid-cols-3 gap-2 my-2">
                <div className="rounded-lg border-2 border-pink-400/60 h-12 bg-gradient-to-br from-pink-500/30 to-rose-500/30" />
                <div className="rounded-lg border-2 border-purple-400/60 h-12 bg-gradient-to-br from-purple-500/30 to-violet-500/30" />
                <div className="rounded-lg border-2 border-blue-400/60 h-12 bg-gradient-to-br from-blue-500/30 to-cyan-500/30" />
              </div>
              
              {/* Color palette */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-pink-400 shadow-lg shadow-pink-400/50" />
                  <div className="w-3 h-3 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50" />
                  <div className="w-3 h-3 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
                  <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
                </div>
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/70">Curated</span>
              </div>
            </div>
          </div>
        ) : project.coverKind === 'dashboard' ? (
          <div className={`h-[220px] w-full bg-gradient-to-br ${project.color} p-5 text-white relative overflow-hidden`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.14),transparent_24%)]" />
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/75 font-mono">
              <span>Content Planning</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1">Figma</span>
            </div>

            <div className="relative z-10 mt-5 grid grid-cols-[1.15fr_0.85fr] gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">Weekly Schedule</p>
                  <span className="text-[10px] text-white/60">Apr</span>
                </div>
                <div className="mt-3 grid grid-cols-7 gap-1">
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <div key={day} className="h-10 rounded-xl bg-white/10 flex items-end justify-center pb-1 text-[10px] text-white/60">
                      {day}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">Performance</p>
                <div className="mt-3 flex h-24 items-end gap-2 rounded-xl bg-white/5 p-2">
                  <div className="h-10 w-3 rounded-full bg-white/70" />
                  <div className="h-14 w-3 rounded-full bg-white/80" />
                  <div className="h-8 w-3 rounded-full bg-white/60" />
                  <div className="h-16 w-3 rounded-full bg-white/90" />
                  <div className="h-12 w-3 rounded-full bg-white/75" />
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-3 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.28em] text-white/80">
              <span className="h-2 w-2 rounded-full bg-white" />
              Plan, schedule and publish content
            </div>
          </div>
        ) : project.coverKind === 'image' ? (
          <>
            <img src={project.coverImage} alt={project.name} className="h-[220px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.32em] text-white/85 backdrop-blur-sm">
              Handpicked from the project
            </div>
          </>
        ) : project.coverKind === 'agency' ? (
          <div className="h-[220px] w-full bg-[radial-gradient(circle_at_top_right,rgba(167,243,208,0.25),transparent_24%),linear-gradient(180deg,#07130f_0%,#091a14_45%,#04110d_100%)] p-5 text-white">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/70 font-mono">
              <span>Agency Landing</span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">Live</span>
            </div>
            <div className="mt-6 max-w-[18rem]">
              <p className="text-xs uppercase tracking-[0.32em] text-white/75 font-mono">We Build Powerful Digital Experiences.</p>
              <h3 className="mt-3 text-3xl font-semibold leading-[1.02]">Creative agency focused on design, branding and development.</h3>
            </div>
            <div className="mt-6 flex gap-2 text-[10px] uppercase tracking-[0.25em] text-white/70">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Web Development</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">UI/UX Design</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Digital Marketing</span>
            </div>
          </div>
        ) : project.coverKind === 'ml' ? (
          <div className="h-[220px] w-full bg-[linear-gradient(180deg,#10081f_0%,#0b0b18_55%,#06060e_100%)] p-5 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_top_right,rgba(167,139,250,0.55),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.35),transparent_28%)]" />
            <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/70 font-mono">
              <span>Notebook Preview</span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">TensorFlow</span>
            </div>
            <div className="relative z-10 mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="h-20 rounded-xl bg-[linear-gradient(180deg,rgba(99,102,241,0.4),rgba(14,165,233,0.08))] relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:14px_100%]" />
                </div>
                <p className="mt-2 text-xs text-white/70">Training curve</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-20 items-end gap-2 rounded-xl bg-white/5 p-2">
                  <div className="h-8 w-3 rounded-full bg-sky-400/70" />
                  <div className="h-12 w-3 rounded-full bg-violet-400/70" />
                  <div className="h-16 w-3 rounded-full bg-indigo-400/70" />
                  <div className="h-10 w-3 rounded-full bg-cyan-300/70" />
                </div>
                <p className="mt-2 text-xs text-white/70">Class scores</p>
              </div>
            </div>
          </div>
        ) : (
          <div className={`h-[220px] w-full bg-gradient-to-br ${project.color} p-5 text-white relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/70 font-mono">
              <span>{isAIMLProject ? 'AI / ML' : 'UI / UX'}</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1">Cover</span>
            </div>
            <div className="relative z-10 mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
                <div className="mb-2 h-4 w-16 rounded-full bg-white/20" />
                <div className="h-24 rounded-xl bg-white/10 p-3">
                  <div className="h-3 w-20 rounded-full bg-white/30" />
                  <div className="mt-3 h-10 rounded-lg bg-white/10" />
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="h-3 w-24 rounded-full bg-white/30" />
                    <div className="mt-3 grid gap-2">
                      <div className="h-3 w-full rounded-full bg-white/15" />
                      <div className="h-3 w-4/5 rounded-full bg-white/15" />
                      <div className="h-3 w-2/3 rounded-full bg-white/15" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/75">
                    <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1">UI</span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1">UX</span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1">Clean</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-2 pb-2 pt-1 flex flex-col gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-neutral-500 font-mono">{isAIMLProject ? 'AI / ML' : isFrontendProject ? 'Web Frontend' : 'UI / UX'} - {project.type}</p>
          <h3 className="mt-2 text-xl font-semibold text-white tracking-tight">{project.name}</h3>
          <p className="mt-3 text-sm text-neutral-300 leading-relaxed">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-neutral-200">
              {technology}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 group-hover:border-orange-400/30 group-hover:bg-orange-400/10">
          <span className="text-xs uppercase tracking-[0.28em] text-neutral-200 font-mono">{project.ctaLabel}</span>
          <ArrowRightIcon className="h-4 w-4 text-orange-300" />
        </div>
      </div>
    </a>
  )
}

function App() {
  const [clickedNav, setClickedNav] = useState('')
  const [resumeClicked, setResumeClicked] = useState(false)

  const handleNavClick = (target: string) => {
    setClickedNav(target)
    window.setTimeout(() => {
      setClickedNav('')
    }, 520)
  }

  const navLinkClass = (target: string) =>
    `nav-link nav-link-label uppercase text-[0.72rem] tracking-[0.28em] font-mono transition-all duration-300 text-neutral-200 hover:text-[rgb(194,65,12)] ${clickedNav === target ? 'nav-link-flash' : ''}`

  const handleResumeClick = () => {
    setResumeClicked(true)
    window.setTimeout(() => {
      setResumeClicked(false)
    }, 520)
  }

  return (
    <div className="min-h-screen overflow-x-hidden text-neutral-300 bg-[#050505] relative selection:bg-orange-500/30 selection:text-orange-200">
      <div className="fixed inset-0 mix-blend-overlay pointer-events-none grain-overlay" />

      <nav className="fixed z-40 top-4 md:top-6 left-4 right-4 md:left-8 md:right-8 rounded-2xl border border-white/10 bg-black/20 shadow-[0_16px_36px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md">
        <div className="relative flex w-full items-center px-4 py-3 md:px-7 md:py-3.5">
          <div className="hidden md:flex flex-1 flex-wrap items-center justify-center gap-4 lg:gap-5">
            <a href="#home" onClick={() => handleNavClick('#home')} className={navLinkClass('#home')}>Home</a>
            <a href="#about" onClick={() => handleNavClick('#about')} className={navLinkClass('#about')}>About</a>
            <a href="#skills" onClick={() => handleNavClick('#skills')} className={navLinkClass('#skills')}>Skills</a>
            <a href="#projects" onClick={() => handleNavClick('#projects')} className={navLinkClass('#projects')}>Projects</a>
            <a href="#experience" onClick={() => handleNavClick('#experience')} className={navLinkClass('#experience')}>Experience</a>
          </div>

          <a href="#resume" onClick={handleResumeClick} className={`resume-btn hidden md:inline-flex items-center rounded-full border border-orange-300/70 bg-orange-500 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white shadow-[0_14px_34px_-16px_rgba(249,115,22,0.92)] transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-orange-400 hover:shadow-[0_22px_44px_-14px_rgba(249,115,22,0.98)] ml-auto shrink-0 ${resumeClicked ? 'resume-btn-flash' : ''}`}>Resume</a>

        </div>
      </nav>

      <main className="max-w-full z-10 mr-auto ml-auto pt-6 pr-6 pb-20 pl-6 relative bg-[radial-gradient(circle_at_top,rgba(255,110,42,0.12),transparent_24%),linear-gradient(180deg,#050505_0%,#090909_100%)]">
        <section id="home" className="grid grid-cols-1 min-h-[calc(100vh-1.5rem)] rounded-xl pt-8 pr-8 pb-8 pl-8 relative items-center hero-shell">
          <div className="absolute top-0 right-0 bottom-0 left-0 hero-webgl" data-container-bg="true">
            <div className="hero-webgl-aura" />
            <div className="hero-webgl-aura hero-webgl-aura-2" />
            <div className="hero-webgl-noise" />
          </div>

          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />

          <div className="hero-side-mockups">
            <article className="hero-mockup hero-mockup-left hero-mockup-coffee">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
                alt="Coffee app mockup"
                className="hero-mockup-image"
              />
              <div className="hero-mockup-coffee-overlay">
                <p className="hero-mockup-time">9:41</p>
                <div className="hero-mockup-coffee-copy">
                  <h3>Cheers! Your Coffee Awaits You Here.</h3>
                  <p>Welcome to our cozy coffee corner, where every cup is delightful for you</p>
                  <span>Get Started</span>
                </div>
              </div>
            </article>

            <div className="hero-mockup-right-shade" aria-hidden="true" />

            <article className="hero-mockup hero-mockup-right hero-mockup-coffee-menu">
              <div className="hero-mockup-coffee-menu-overlay">
                <div className="hero-mockup-coffee-menu-top">
                  <p className="hero-mockup-time">9:41</p>
                  <span className="hero-mockup-coffee-menu-pill">Nearby Cafe</span>
                </div>

                <div className="hero-mockup-coffee-menu-copy">
                  <h3>Pick Your Favorite Brew</h3>
                  <p>Fresh beans, warm aroma, crafted cups made for your day.</p>
                </div>

                <div className="hero-mockup-coffee-menu-list" aria-hidden="true">
                  <div className="hero-mockup-coffee-menu-item">
                    <span>Cappuccino</span>
                    <strong>$5.90</strong>
                  </div>
                  <div className="hero-mockup-coffee-menu-item">
                    <span>Hazelnut Latte</span>
                    <strong>$6.40</strong>
                  </div>
                </div>

                <button className="hero-mockup-coffee-menu-cta" type="button">Order Now</button>
              </div>
            </article>
          </div>

          <div className="flex flex-col z-10 relative gap-x-8 gap-y-8 items-center justify-center text-center w-full max-w-4xl mx-auto">
            <h1 className="animate-fade-up delay-200 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]">
              UI/UX Designer &amp; Frontend Developer crafting smart digital products.
            </h1>

            <p className="animate-fade-up delay-500 md:text-lg leading-relaxed text-base font-light text-neutral-400 max-w-xl mx-auto">
              I specialize in bridging the gap between design and code, turning complex problems into intuitive, high-performing web experiences.
            </p>

            <div className="animate-fade-up delay-700 flex flex-col items-center mt-2">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href="#projects" className="group inline-flex items-center gap-2 rounded-lg border border-orange-300/35 bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-[0_14px_34px_-16px_rgba(251,146,60,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-400 hover:to-orange-300 hover:shadow-[0_18px_40px_-14px_rgba(251,146,60,0.95)]">
                  View Projects
                  <ArrowRightIcon className="text-[14px]" />
                </a>
                <a href="#contact" className="group inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300/40 hover:bg-orange-500/12 hover:text-orange-100">
                  Hire Me
                  <ArrowRightIcon className="text-[14px]" />
                </a>
              </div>
            </div>

          </div>

        </section>

        <section id="about" className="about-shell mt-20 w-full relative overflow-hidden rounded-3xl border border-white/10">
          <div className="about-aura" />
          <div className="about-aura about-aura-2" />
          <div className="about-noise" />

          <div className="relative z-10 px-6 py-14 md:px-10 md:py-16 lg:px-16 lg:py-18">
            <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-start">
              <div className="max-w-3xl">
                <div className="inline-flex w-fit uppercase text-xs tracking-[0.34em] font-mono text-orange-200 bg-orange-500/10 border border-orange-300/20 rounded-full px-4 py-2">
                  About
                </div>
                <h2 className="mt-5 text-4xl md:text-6xl font-medium text-white tracking-tight leading-[1.03]">
                  Jiya Shah
                </h2>
                <p className="mt-5 text-lg md:text-xl text-neutral-300 leading-relaxed max-w-2xl">
                  I am a BTech Computer Science student from Parul University, specializing in UI/UX design and frontend development. I build responsive web applications using React, JavaScript, HTML, and CSS, and design user-friendly interfaces using Figma.
                </p>
                <p className="mt-4 text-sm md:text-base text-neutral-400 leading-relaxed max-w-2xl">
                  I am passionate about creating clean and intuitive digital experiences and continuously work on improving my skills through hands-on projects. As a fresher, I am eager to learn, grow, and contribute to real-world development environments.
                </p>
              </div>
              <aside className="rounded-2xl border border-white/10 bg-neutral-900/70 p-6 shadow-2xl backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.32em] text-orange-300 font-mono">Academic Background</p>
                <div className="mt-5 space-y-4">
                  <article className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.65rem] uppercase tracking-[0.26em] text-orange-200 font-mono">Diploma in Computer Engineering</p>
                    <h3 className="mt-2 text-lg font-medium text-white">Parul University</h3>
                    <p className="mt-1 text-sm text-neutral-300">2020 - 2023</p>
                    <p className="mt-1 text-sm text-neutral-400">CGPA: 9.13</p>
                  </article>

                  <article className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.65rem] uppercase tracking-[0.26em] text-orange-200 font-mono">BTech in Computer Science &amp; Engineering</p>
                    <h3 className="mt-2 text-lg font-medium text-white">Parul University</h3>
                    <p className="mt-1 text-sm text-neutral-300">2023 - 2026</p>
                    <p className="mt-1 text-sm text-neutral-400">CGPA: 8.16</p>
                  </article>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-shell w-full border border-white/10 rounded-2xl mt-10 pt-14 pb-14 px-6 md:px-10 lg:px-12 relative overflow-hidden">
          <div className="skills-aura" />
          <div className="skills-aura skills-aura-2" />
          <div className="skills-noise" />

          <div className="relative z-10">
            <div className="mb-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-xs font-mono tracking-[0.33em] uppercase text-orange-200">
                  Capabilities
                </div>
                <h2 className="mt-4 text-4xl md:text-6xl font-medium text-white tracking-tight leading-[1.03]">Technical Skills</h2>
                <p className="mt-3 max-w-2xl text-sm md:text-base font-light text-neutral-300 leading-relaxed">
                  A blend of UI/UX thinking and frontend development skills to design and build clean, responsive, and user-focused digital experiences.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <article className="skill-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
                <div className="skill-icon flex h-11 w-11 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300">
                  <svg className="skill-icon-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20h16" />
                    <path d="M7 17l10-10 3 3-10 10-4 1z" />
                    <path d="M14 6l3 3" />
                  </svg>
                </div>
                <h3 className="skill-card-heading mt-5 text-xl font-medium text-white tracking-tight">UI/UX Design</h3>
                <p className="mt-3 text-neutral-300 leading-relaxed">Designing user-first interfaces with clear structure, visual consistency, and smooth experience flow.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {['Figma', 'Wireframing', 'Prototyping', 'User Research', 'Responsive Design'].map((item) => (
                    <span key={item} className="skill-mini-chip">{item}</span>
                  ))}
                </div>
              </article>

              <article className="skill-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
                <div className="skill-icon flex h-11 w-11 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300">
                  <svg className="skill-icon-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8" />
                    <path d="M12 16v4" />
                    <path d="M8 8h8" />
                  </svg>
                </div>
                <h3 className="skill-card-heading mt-5 text-xl font-medium text-white tracking-tight">Frontend Development</h3>
                <p className="mt-3 text-neutral-300 leading-relaxed">Building responsive and maintainable interfaces with reusable components and modern frontend practices.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React'].map((item) => (
                    <span key={item} className="skill-mini-chip">{item}</span>
                  ))}
                </div>
              </article>

              <article className="skill-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
                <div className="skill-icon flex h-11 w-11 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300">
                  <svg className="skill-icon-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18 3 12l6-6" />
                    <path d="M15 6l6 6-6 6" />
                    <path d="M12 4l-1.5 16" />
                  </svg>
                </div>
                <h3 className="skill-card-heading mt-5 text-xl font-medium text-white tracking-tight">Programming Languages</h3>
                <p className="mt-3 text-neutral-300 leading-relaxed">Languages I use to learn, build, and experiment with frontend logic.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="skill-mini-chip">C (Basic)</span>
                  <span className="skill-mini-chip">Python (Basic)</span>
                  <span className="skill-mini-chip">JavaScript</span>
                </div>
              </article>

            </div>
          </div>
        </section>

        <section id="projects" className="grid grid-cols-1 z-10 md:grid-cols-2 lg:grid-cols-4 w-full mt-6 relative gap-x-6 gap-y-6">
          <div className="md:col-span-2 lg:col-span-4 flex items-end justify-between gap-6 border-white/10 border-t pt-8">
            <div>
              <div className="flex gap-2 text-xs font-mono tracking-widest uppercase">
                <span className="text-neutral-500">[ Projects ]</span>
              </div>
              <h2 className="mt-2 text-3xl md:text-4xl font-medium text-white tracking-tight">UI/UX and Frontend Projects</h2>
              <p className="mt-2 text-neutral-400 text-sm md:text-base">A mix of design concepts and live frontend builds, including HTML, CSS, and Bootstrap work.</p>
            </div>
          </div>
          {figmaProjects.map((project) => (
            <FigmaProjectCard key={project.id} project={project} />
          ))}
        </section>

        <section id="experience" className="experience-shell w-full mt-24 border border-white/10 rounded-3xl pt-14 pb-14 px-6 md:px-10 lg:px-12 relative overflow-hidden">
          <div className="experience-aura" />
          <div className="experience-aura experience-aura-2" />
          <div className="experience-noise" />

          <div className="relative z-10">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-xs font-mono tracking-[0.33em] uppercase text-orange-200">
                Milestones
              </div>
              <h2 className="mt-5 text-4xl md:text-6xl font-medium text-white tracking-tight leading-[1.03]">Professional Highlights</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
            <article className="experience-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="7" width="18" height="13" rx="2" />
                      <path d="M8 7V5a4 4 0 0 1 8 0v2" />
                    </svg>
                  </span>
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-300 font-mono">UI/UX DESIGNER INTERN</p>
                </div>
                <p className="text-xs md:text-sm text-neutral-400">Jan 2026 - Apr 2026</p>
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight">Adept Digitals Pvt Ltd</h3>
              <p className="mt-4 text-neutral-300 leading-relaxed">Designed clean and conversion-focused interfaces, built consistent component layouts, and improved user journey clarity across key web pages.</p>
            </article>

            <article className="experience-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="6" cy="6" r="2" />
                      <circle cx="18" cy="6" r="2" />
                      <circle cx="12" cy="18" r="2" />
                      <path d="M8 8v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8" />
                      <line x1="6" y1="6" x2="12" y2="14" />
                      <line x1="18" y1="6" x2="12" y2="14" />
                    </svg>
                  </span>
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-300 font-mono">AI INTERN</p>
                </div>
                <p className="text-xs md:text-sm text-neutral-400">Feb 2024 - Apr 2024</p>
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight">Acmegrade</h3>
              <p className="mt-4 text-neutral-300 leading-relaxed">Developed and trained machine learning models for data analysis and prediction, contributing to automated decision-making systems.</p>
            </article>

            <article className="experience-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-300 font-mono">CAMPUS AMBASSADOR</p>
                </div>
                <p className="text-xs md:text-sm text-neutral-400">Mar 2024 - May 2024</p>
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight">Acmegrade</h3>
              <p className="mt-4 text-neutral-300 leading-relaxed">Promoted program initiatives and represented campaigns at campus level with communication and outreach activities.</p>
            </article>

            <article className="experience-card rounded-2xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-300/30 bg-orange-500/10 text-orange-300" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M9 9h6v6H9z" />
                      <path d="M9 3v6m6-6v6m-12 6h18" />
                    </svg>
                  </span>
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-300 font-mono">WORKSHOP & TRAINING</p>
                </div>
                <p className="text-xs md:text-sm text-neutral-400">Jan 2025</p>
              </div>
              <h3 className="mt-5 text-3xl md:text-4xl font-medium text-white tracking-tight leading-tight">Power BI</h3>
              <p className="mt-4 text-neutral-300 leading-relaxed">Participated in practical Power BI sessions to strengthen reporting and data visualization skills.</p>
            </article>
            </div>
          </div>
        </section>

        <section id="contact" className="w-full border-t border-white/10 pt-16 pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-xs font-mono tracking-[0.35em] uppercase text-orange-200 shadow-[0_0_0_1px_rgba(249,115,22,0.08)]">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.9)]" />
                Contact
              </div>
              <h2 className="mt-2 text-4xl md:text-6xl font-medium text-white tracking-tight leading-[1.02] max-w-2xl">
                Let&apos;s work <span className="contact-word-animate">together</span>
              </h2>
              <p className="mt-4 max-w-2xl text-lg font-light text-neutral-300">
                Open to UI/UX and Frontend Development opportunities focused on creating intuitive, high-impact digital experiences.
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] items-start">
            <div className="rounded-2xl border border-white/10 bg-neutral-900/80 p-6 md:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,123,44,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,123,44,0.08),transparent_30%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col gap-6">
                <div className="space-y-4">
                  <a
                    href="mailto:jiyashah0211@gmail.com"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white transition-all duration-300 hover:border-orange-400/30 hover:bg-orange-400/10 hover:translate-x-1"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono">Email</p>
                      <p className="mt-2 text-base md:text-lg font-medium break-all">jiyashah0211@gmail.com</p>
                    </div>
                    <ArrowRightIcon className="shrink-0 text-orange-300 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/jiya-shah-356713259"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white transition-all duration-300 hover:border-orange-400/30 hover:bg-orange-400/10 hover:translate-x-1"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono">LinkedIn</p>
                      <p className="mt-2 text-base md:text-lg font-medium break-all">linkedin.com/in/jiya-shah-356713259</p>
                    </div>
                    <ArrowRightIcon className="shrink-0 text-orange-300 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </a>

                  <a
                    href="https://github.com/jiyashah0211"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white transition-all duration-300 hover:border-orange-400/30 hover:bg-orange-400/10 hover:translate-x-1"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono">GitHub</p>
                      <p className="mt-2 text-base md:text-lg font-medium break-all">github.com/jiyashah0211</p>
                    </div>
                    <ArrowRightIcon className="shrink-0 text-orange-300 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </a>
                </div>

              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-neutral-950/80 p-6 md:p-8 shadow-2xl backdrop-blur-md">
              <form className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-3">Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-neutral-600 outline-none transition-all focus:border-orange-400/50 focus:bg-orange-400/10"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-3">Email address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-neutral-600 outline-none transition-all focus:border-orange-400/50 focus:bg-orange-400/10"
                  />
                </div>

                <div>
                  <label htmlFor="project" className="block text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-3">Tell me about your project</label>
                  <textarea
                    id="project"
                    placeholder="Share your project details"
                    rows={4}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-neutral-600 outline-none transition-all focus:border-orange-400/50 focus:bg-orange-400/10"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-orange-500 px-5 py-3.5 text-sm font-medium uppercase tracking-[0.3em] text-white transition-all hover:bg-orange-400 hover:shadow-[0_10px_30px_-12px_rgba(249,115,22,0.85)]"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
