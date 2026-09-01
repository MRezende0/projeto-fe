import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import Reveal from '../components/Reveal'
import { donationTiers, ways } from '../data/site'

export default function Support() {
  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #0f1f3d 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="container-px relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">
              <span className="w-8 h-[2px] bg-brand-orange" />
              Faça parte desta história
            </span>
            <h2 className="heading-lg mt-5 text-brand-navy text-balance">
              A mudança começa com{' '}
              <span className="font-serif-display italic font-medium text-brand-orange">
                você
              </span>
              .
            </h2>
            <p className="mt-5 text-brand-navy/70 leading-relaxed">
              Cada contribuição (de qualquer tamanho) planta uma semente de
              esperança na vida de uma criança em Marília. Escolha como quer
              impactar.
            </p>
          </div>
        </Reveal>

        {/* Tiers de doação */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {donationTiers.map((t, i) => (
            <Reveal key={t.value} delay={i * 0.1}>
              <div
                className={`relative h-full rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                  t.highlight
                    ? 'bg-navy-gradient text-white shadow-glow'
                    : 'bg-[#FAF7F4] text-brand-navy hover:shadow-card'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    t.highlight ? 'bg-white/10 text-brand-orange-light' : 'bg-orange-gradient text-white'
                  }`}
                >
                  <Heart size={20} fill="currentColor" />
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className={`text-base font-display font-semibold ${t.highlight ? 'text-white/60' : 'text-brand-navy/50'}`}>
                    R$
                  </span>
                  <span className="font-display font-black text-5xl leading-none text-brand-orange">
                    {t.value}
                  </span>
                  <span className={`text-sm font-display font-medium ${t.highlight ? 'text-white/60' : 'text-brand-navy/50'}`}>
                    /mês
                  </span>
                </div>

                <h3 className="mt-5 font-display font-bold text-2xl">
                  {t.title}
                </h3>
                <p
                  className={`mt-3 leading-relaxed ${
                    t.highlight ? 'text-white/85' : 'text-brand-navy/70'
                  }`}
                >
                  {t.text}
                </p>

                <Link
                  to="/doe"
                  className={`mt-8 inline-flex items-center gap-2 font-display font-semibold ${
                    t.highlight
                      ? 'text-brand-orange-light hover:text-white'
                      : 'text-brand-orange hover:gap-3'
                  } transition-all`}
                >
                  Quero doar
                  <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-7 text-center">
            <Link to="/doe" className="btn-ghost">
              Escolher outro valor <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>

        {/* Separador */}
        <Reveal>
          <div className="mt-20 flex items-center gap-6">
            <div className="flex-1 h-px bg-brand-navy/10" />
            <p className="text-xs font-display font-semibold text-brand-navy/35 uppercase tracking-[0.2em]">
              Outras formas de fazer parte
            </p>
            <div className="flex-1 h-px bg-brand-navy/10" />
          </div>
        </Reveal>

        {/* Formas de ajudar */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.1}>
              <div className="bg-[#FAF7F4] rounded-3xl p-8 hover:-translate-y-1 hover:shadow-card transition-all duration-300 h-full flex flex-col">
                <div className="font-display font-black text-5xl text-brand-orange/15 leading-none">
                  0{i + 1}
                </div>
                <h3 className="font-display font-bold text-xl text-brand-navy mt-3">
                  {w.title}
                </h3>
                <p className="mt-3 text-brand-navy/70 leading-relaxed flex-1">
                  {w.text}
                </p>
                {w.external ? (
                  <a
                    href={w.to}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-brand-orange hover:gap-3 transition-all"
                  >
                    {w.cta} <ArrowRight size={16} />
                  </a>
                ) : (
                  <Link
                    to={w.to}
                    className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-brand-orange hover:gap-3 transition-all"
                  >
                    {w.cta} <ArrowRight size={16} />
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
