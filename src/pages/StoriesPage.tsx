import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { stories } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

const heroImage =
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=80'

export default function StoriesPage() {
  usePageMeta({
    title: 'Histórias',
    description:
      'Mariana, Gabriel, Ana Júlia e Pedro: histórias reais de crianças transformadas pelo Instituto Projeto Fé, em Marília/SP.',
  })

  return (
    <>
      <PageHero
        eyebrow="Vidas transformadas"
        title={<>Histórias que <span className="text-brand-orange">inspiram</span>.</>}
        subtitle="Cada criança carrega uma jornada única. Conheça algumas delas."
        image={heroImage}
      />

      <section className="section-pad bg-white">
        <div className="container-px">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stories.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link to={`/historias/${s.slug}`} className="block group">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                    <img
                      src={s.photo}
                      alt={s.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-brand-orange/90 text-white text-xs font-display font-semibold">
                        {s.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-white font-display font-semibold text-lg leading-snug">
                        "{s.quote}"
                      </p>
                      <p className="mt-2 text-white/65 text-sm font-sans">
                        {s.name} · {s.age} anos
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-brand-orange font-display font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                        Ler história <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
