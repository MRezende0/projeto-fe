import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-navy-deep/85" />
      </div>
      <div className="container-px relative text-center text-white">
        <Reveal>
          <h2 className="heading-lg max-w-3xl mx-auto">
            A próxima vida transformada <br />
            pode começar com <span className="font-serif-display italic font-medium text-brand-orange">você</span>.
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Doe, ore, voluntarie-se. Toda contribuição é semente de esperança.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link to="/doe" className="btn-primary">Quero apoiar <ArrowRight size={18} /></Link>
            <Link to="/contato" className="btn-outline">Falar com a equipe</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
