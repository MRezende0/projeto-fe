import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'
import { stories } from '../data/site'

export default function StoryDetail() {
  const { slug } = useParams<{ slug: string }>()
  const story = stories.find((s) => s.slug === slug)

  // O hook roda antes do desvio porque hook não pode ficar atrás de return.
  usePageMeta({
    title: story ? `A história de ${story.name}` : 'Histórias',
    description: story
      ? `${story.name}, ${story.age} anos: "${story.quote}" Uma das histórias de quem o Instituto Projeto Fé atende em Marília/SP.`
      : 'Histórias reais de crianças transformadas pelo Instituto Projeto Fé, em Marília/SP.',
  })

  if (!story) return <Navigate to="/historias" replace />

  const currentIndex = stories.indexOf(story)
  const next = stories[(currentIndex + 1) % stories.length]

  return (
    <main className="pt-32 pb-24 md:pt-44 md:pb-32 bg-white">
      <div className="container-px">
        <Reveal>
          <Link
            to="/historias"
            className="inline-flex items-center gap-2 text-brand-gray hover:text-brand-orange transition-colors text-sm font-display font-semibold"
          >
            <ArrowLeft size={16} /> Todas as histórias
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <Reveal>
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden max-w-sm mx-auto lg:mx-0 sticky top-32">
              <img
                src={story.photo}
                alt={story.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="px-3 py-1 rounded-full bg-brand-orange text-white text-xs font-display font-semibold">
                  {story.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-display font-bold text-xl leading-snug">
                  "{story.quote}"
                </p>
                <p className="mt-2 text-white/70 text-sm font-sans">
                  {story.name} · {story.age} anos
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="w-8 h-[2px] bg-brand-orange" />
                História
              </span>
              <h1 className="heading-lg mt-4 text-brand-navy">
                {story.name}
              </h1>
            </Reveal>

            <div className="mt-8 space-y-5">
              {story.story.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className="text-brand-gray leading-relaxed text-base md:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/doe" className="btn-primary">
                  Apoiar o projeto
                </Link>
                <Link to="/historias" className="btn-ghost">
                  Ver mais histórias
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-20 pt-10 border-t border-gray-100">
          <p className="text-xs font-display font-semibold uppercase tracking-widest text-brand-gray mb-6">
            Próxima história
          </p>
          <Link to={`/historias/${next.slug}`} className="group inline-flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
              <img
                src={next.photo}
                alt={next.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div>
              <p className="font-display font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                {next.name}
              </p>
              <p className="text-sm text-brand-gray mt-0.5">"{next.quote}"</p>
            </div>
            <ArrowRight
              size={20}
              className="text-brand-orange ml-2 group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </Reveal>
      </div>
    </main>
  )
}
