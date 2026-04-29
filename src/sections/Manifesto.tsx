import Reveal from '../components/Reveal'
import { site } from '../data/site'

export default function Manifesto() {
  return (
    <section id="manifesto" className="section-pad bg-navy-gradient text-white relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />

      <div className="container-px relative">
        <Reveal>
          <span className="eyebrow">
            <span className="w-8 h-[2px] bg-brand-orange" />
            Nosso manifesto
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="heading-lg mt-6 max-w-4xl">
            Acreditamos que toda criança merece <span className="text-brand-orange">amor</span>, oportunidade e propósito.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
            <p className="text-lg text-white/80 leading-relaxed">
              Nascemos da convicção de que a fé move montanhas — e também transforma bairros, famílias e gerações.
              Nosso compromisso é estar presente onde mais se precisa, oferecendo esporte, educação e cuidado integral.
            </p>
            <blockquote className="border-l-4 border-brand-orange pl-6">
              <p className="font-display italic text-xl md:text-2xl leading-snug">
                "{site.verse.text}"
              </p>
              <footer className="mt-4 text-brand-orange font-semibold tracking-wider">— {site.verse.ref}</footer>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
