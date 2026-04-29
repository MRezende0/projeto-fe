import Reveal from '../components/Reveal'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <section className="section-pad bg-white">
      <div className="container-px grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-orange/10 rounded-3xl" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-brand-navy/10 rounded-3xl" />
            <img
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=80"
              alt="Crianças do Projeto Fé"
              className="relative rounded-3xl shadow-card w-full h-[520px] object-cover"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-card max-w-[220px]">
              <div className="text-4xl font-display font-extrabold text-brand-orange">+200</div>
              <p className="text-sm text-brand-navy/70 mt-1">crianças impactadas por semana</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <span className="eyebrow">
            <span className="w-8 h-[2px] bg-brand-orange" />
            Quem somos
          </span>
          <h2 className="heading-lg mt-5">
            Uma missão movida por <span className="text-brand-orange">fé</span> e ação.
          </h2>
          <p className="mt-6 text-lg text-brand-navy/75 leading-relaxed">
            O Instituto Projeto Fé é um projeto cristão de Marília/SP que une o esporte, a educação
            e o cuidado às famílias para transformar realidades. Nosso símbolo, o leão coroado, representa
            força, coragem e a realeza do Reino que carregamos como propósito.
          </p>
          <p className="mt-4 text-lg text-brand-navy/75 leading-relaxed">
            Atuamos com voluntários, parceiros e padrinhos comprometidos em construir um futuro digno
            para cada criança que cruza nosso caminho.
          </p>
          <Link to="/sobre" className="btn-ghost mt-8">
            Nossa história <ArrowRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
