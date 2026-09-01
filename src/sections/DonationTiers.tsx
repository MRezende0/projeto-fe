import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import Reveal from '../components/Reveal'
import { donationTiers } from '../data/site'

export default function DonationTiers() {
  return (
    <section className="section-pad bg-white relative">
      <div className="container-px">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">
              <span className="w-8 h-[2px] bg-brand-orange" />
              Sua doação em ação
            </span>
            <h2 className="heading-lg mt-5 text-brand-navy text-balance">
              Pequenos valores,{' '}
              <span className="font-serif-display italic font-medium text-brand-orange">
                grandes histórias
              </span>
              .
            </h2>
            <p className="mt-5 text-brand-navy/70 leading-relaxed">
              Escolha um valor mensal e veja exatamente o que sua contribuição
              entrega na vida de uma criança.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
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
          <div className="mt-10 text-center">
            <Link to="/doe" className="btn-ghost">
              Doar outro valor <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
