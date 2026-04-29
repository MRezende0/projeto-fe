import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { ways } from '../data/site'

export default function HowToHelp() {
  return (
    <section className="section-pad bg-[#FAF7F4]">
      <div className="container-px">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">
              <span className="w-8 h-[2px] bg-brand-orange" />
              Como ajudar
            </span>
            <h2 className="heading-lg mt-5 text-brand-navy">
              Faça parte dessa <span className="text-brand-orange">história</span>.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.1}>
              <div className="bg-white rounded-3xl p-10 shadow-card hover:-translate-y-2 hover:shadow-glow transition-all duration-300 h-full flex flex-col">
                <div className="font-display font-black text-6xl text-brand-orange/20">0{i + 1}</div>
                <h3 className="heading-md mt-2 text-brand-navy">{w.title}</h3>
                <p className="mt-3 text-brand-navy/70 leading-relaxed flex-1">{w.text}</p>
                {w.external ? (
                  <a href={w.to} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-brand-orange hover:gap-3 transition-all">
                    {w.cta} <ArrowRight size={18} />
                  </a>
                ) : (
                  <Link to={w.to} className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-brand-orange hover:gap-3 transition-all">
                    {w.cta} <ArrowRight size={18} />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
