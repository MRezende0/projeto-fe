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
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
            {partners.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                aria-label={p.name}
                className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition"
              >
                <img src={p.logo} alt={p.name} className="h-20 md:h-28 w-auto object-contain" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
