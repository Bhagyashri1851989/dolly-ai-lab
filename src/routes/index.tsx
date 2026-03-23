import { createFileRoute, Link } from '@tanstack/react-router'
import { Bot, Brain, Cpu, Download, Mail, Phone, Zap } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const projects = [
  {
    id: 'smart-path',
    title: 'Smart Path Planning Robot',
    description:
      'An AI-based autonomous navigation system that uses real-time sensor fusion and deep reinforcement learning to plan optimal paths in dynamic environments.',
    icon: <Bot size={28} className="text-sky-400" />,
    tags: ['AI', 'Robotics', 'Navigation', 'Deep Learning'],
  },
  {
    id: 'ai-vision',
    title: 'AI Vision Robot',
    description:
      'A computer vision platform enabling real-time face recognition and multi-class object detection using convolutional neural networks on embedded hardware.',
    icon: <Brain size={28} className="text-violet-400" />,
    tags: ['Computer Vision', 'Face Detection', 'Object Detection', 'CNN'],
  },
  {
    id: 'quantum-task',
    title: 'Quantum Task Scheduler',
    description:
      'A quantum-classical hybrid optimization system that leverages variational quantum algorithms to solve NP-hard scheduling problems at scale.',
    icon: <Cpu size={28} className="text-emerald-400" />,
    tags: ['Quantum Computing', 'Optimization', 'QAOA', 'Hybrid Algorithms'],
  },
]

function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden hero-grid-bg">
        {/* gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-950/40 via-transparent to-gray-950" />

        <div className="relative mx-auto max-w-5xl px-6 py-28 md:py-40 text-center">
          {/* brand badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-1.5 text-sm text-sky-400 mb-8 animate-fade-in-up">
            <Zap size={14} />
            Dolly AI Labs
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 glow-text animate-fade-in-up-delay-1">
            Mrs. Bhagyashri
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Amol Sawang
            </span>
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-sky-300 tracking-widest uppercase mb-4 animate-fade-in-up-delay-2">
            AI &nbsp;|&nbsp; Robotics &nbsp;|&nbsp; Quantum Computing
          </p>

          <p className="text-lg md:text-xl text-gray-400 italic animate-fade-in-up-delay-3">
            "Learn Today. Build Tomorrow."
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-in-up-delay-3">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-semibold transition-all hover:shadow-lg hover:shadow-sky-500/40"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-sky-500/50 hover:border-sky-400 text-sky-300 hover:text-white font-semibold transition-all"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Featured Work
        </h2>
        <p className="text-gray-400 mb-12">
          A selection of AI, robotics, and quantum computing projects.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-gray-900/60 backdrop-blur-sm p-6 glow-card hover:border-sky-500/50 transition-all duration-300"
            >
              <div className="mb-4">{p.icon}</div>
              <h3 className="text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4 flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/5 border border-white/10 px-3 py-0.5 text-xs text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <button className="w-full py-2 rounded-lg border border-sky-500/50 text-sky-400 text-sm font-semibold hover:bg-sky-500/10 transition-colors">
                View Project
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOOK ── */}
      <section id="book" className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-950/60 via-gray-900 to-sky-950/60 p-10 md:p-16 text-center">
            <div className="pointer-events-none absolute inset-0 hero-grid-bg opacity-30" />
            <div className="relative">
              <SectionLabel>Book</SectionLabel>
              <div className="text-5xl mb-6">📘</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                AI, Robotics and Quantum Computing
                <br />
                <span className="text-violet-400">for Beginners</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                A comprehensive beginner-friendly guide bridging artificial intelligence,
                robotics, and quantum computing — written to make cutting-edge technology
                accessible to everyone.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-violet-600/40"
              >
                <Download size={16} />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Get In Touch</h2>
        <p className="text-gray-400 mb-12">
          Reach out for collaborations, speaking engagements, or just to say hello.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <ContactCard
            icon={<Phone size={20} className="text-sky-400" />}
            label="Phone"
            value="9021436734"
            href="tel:9021436734"
          />
          <ContactCard
            icon={<Mail size={20} className="text-sky-400" />}
            label="Email"
            value="bhagyashriswang@gmail.com"
            href="mailto:bhagyashriswang@gmail.com"
          />
        </div>

        <div className="text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-semibold transition-all hover:shadow-lg hover:shadow-sky-500/40"
          >
            <Mail size={16} />
            Contact Me
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Dolly AI Labs · Mrs. Bhagyashri Amol Sawang
      </footer>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400 uppercase tracking-widest mb-4">
      {children}
    </div>
  )
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href: string
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-gray-900/60 p-6 hover:border-sky-500/40 transition-colors"
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-sky-500/10 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="font-semibold text-white">{value}</p>
      </div>
    </a>
  )
}
