import Reveal from '../components/Reveal'
import { partners } from '../data/site'

export default function Partners() {
  return (
    <section className="py-20 bg-white border-y border-brand-navy/5">
      <div className="container-px">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.25em] font-display font-semibold text-brand-navy/50">
            Quem caminha com a gente
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {partners.map((p) => (
              <div key={p} className="font-display font-bold text-lg md:text-xl text-brand-navy/40 hover:text-brand-orange transition cursor-default">
                {p}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
