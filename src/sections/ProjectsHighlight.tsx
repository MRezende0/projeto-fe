import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { projectsHighlight } from '../data/site'

export default function ProjectsHighlight() {
  return (
    <section className="section-pad bg-white">
      <div className="container-px">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">
              <span className="w-8 h-[2px] bg-brand-orange" />
              Nossos projetos
            </span>
            <h2 className="heading-lg mt-5 text-brand-navy text-balance">
              Onde a fé{' '}
              <span className="font-serif-display italic font-medium text-brand-orange">
                vira ação
              </span>{' '}
              no dia a dia.
            </h2>
            <p className="mt-5 text-brand-navy/70 leading-relaxed">
              Programas concretos que transformam rotinas, abrem portas e
              constroem uma comunidade mais forte em Marília.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {projectsHighlight.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Link
                to="/projetos"
                className="group relative block h-[420px] rounded-3xl overflow-hidden shadow-card hover:shadow-glow hover:-translate-y-2 transition-all duration-500"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep via-brand-navy-deep/70 to-brand-navy-deep/20" />

                <div className="relative h-full flex flex-col justify-end p-7 text-white">
                  <span className="inline-block bg-brand-orange text-white text-xs font-display font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4 self-start">
                    {p.tag}
                  </span>
                  <h3 className="font-display font-bold text-xl">{p.title}</h3>
                  <p className="mt-3 text-white/85 text-sm leading-relaxed">
                    {p.text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-display font-semibold text-brand-orange group-hover:gap-3 transition-all text-sm">
                    Conhecer projeto <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-10 text-center">
            <Link to="/projetos" className="btn-ghost">
              Ver todos os projetos <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
