import Reveal from '../components/Reveal'
import { pillars } from '../data/site'

export default function Pillars() {
  return (
    <section className="section-pad bg-[#FAF7F4]">
      <div className="container-px">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">
              <span className="w-8 h-[2px] bg-brand-orange" />
              O que fazemos
            </span>
            <h2 className="heading-lg mt-5 text-brand-navy text-balance">
              Quatro frentes,{' '}
              <span className="font-serif-display italic font-medium text-brand-orange">
                um propósito
              </span>
              .
            </h2>
            <p className="mt-5 text-brand-navy/70 leading-relaxed">
              Cada pilar é uma porta aberta para que crianças e famílias
              encontrem dignidade, fé e novas possibilidades.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="group relative h-[420px] rounded-3xl overflow-hidden shadow-card hover:shadow-glow hover:-translate-y-2 transition-all duration-500">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep via-brand-navy-deep/70 to-brand-navy-deep/20" />

                <div className="relative h-full flex flex-col justify-end p-7 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-orange-gradient flex items-center justify-center text-white shadow-glow mb-5 group-hover:scale-110 transition">
                    <p.icon size={22} />
                  </div>
                  <h3 className="font-display font-bold text-xl">{p.title}</h3>
                  <p className="mt-3 text-white/85 text-sm leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
