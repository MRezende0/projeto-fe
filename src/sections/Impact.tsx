import Reveal from '../components/Reveal'
import { stats, impactBreakdown } from '../data/site'

export default function Impact() {
  return (
    <section className="relative py-20 md:py-28 bg-orange-gradient text-white overflow-hidden">

      <div className="container-px relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow !text-white">
              <span className="w-8 h-[2px] bg-white" />
              Impacto real
            </span>
            <h2 className="heading-lg mt-5 text-balance text-white">
              Cada número é uma{' '}
              <span className="font-serif-display italic font-medium text-brand-navy">
                vida
              </span>{' '}
              sendo transformada.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-8 text-center border border-white/25 hover:bg-white/25 transition">
                <div className="font-display font-black text-5xl md:text-6xl text-white">
                  {s.value}
                </div>
                <p className="mt-2 text-white font-medium">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-16 bg-white/15 backdrop-blur-sm border border-white/25 rounded-3xl p-8 md:p-10">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-navy text-white font-display font-bold text-sm uppercase tracking-widest">
                  100% transparência
                </div>
                <h3 className="mt-5 font-display font-bold text-2xl md:text-3xl leading-tight text-white">
                  Cada real doado vai direto para{' '}
                  <span className="text-brand-navy">quem mais precisa.</span>
                </h3>
                <p className="mt-4 text-white/90 leading-relaxed">
                  Acreditamos em prestação de contas clara. Veja como sua
                  doação se divide entre as frentes do projeto.
                </p>
              </div>

              <div className="space-y-5">
                {impactBreakdown.map((b, i) => (
                  <Reveal key={b.label} delay={0.1 * i}>
                    <div>
                      <div className="flex justify-between text-sm font-display font-semibold mb-2 text-white">
                        <span>{b.label}</span>
                        <span className="text-white font-bold">{b.percent}%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/25 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-white"
                          style={{ width: `${b.percent}%` }}
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
