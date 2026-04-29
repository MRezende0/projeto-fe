import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { stories } from '../data/site'

export default function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: 'start' })
  const [, setSelected] = useState(0)

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla])
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla])

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setSelected(embla.selectedScrollSnap())
    embla.on('select', onSelect)
    onSelect()
  }, [embla])

  return (
    <section className="section-pad bg-brand-navy text-white relative overflow-hidden">
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />

      <div className="container-px relative">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">
                <span className="w-8 h-[2px] bg-brand-orange" />
                Vidas transformadas
              </span>
              <h2 className="heading-lg mt-5 max-w-xl">
                Histórias que <span className="font-serif-display italic font-medium text-brand-orange">inspiram</span>.
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-3">
                <button
                  onClick={scrollPrev}
                  className="w-12 h-12 rounded-full border border-white/20 hover:bg-brand-orange hover:border-brand-orange transition flex items-center justify-center"
                  aria-label="Anterior"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={scrollNext}
                  className="w-12 h-12 rounded-full border border-white/20 hover:bg-brand-orange hover:border-brand-orange transition flex items-center justify-center"
                  aria-label="Próximo"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <Link
                to="/historias"
                className="hidden md:inline-flex items-center gap-2 text-sm font-display font-semibold text-white/70 hover:text-brand-orange transition-colors"
              >
                Ver todas <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {stories.map((s) => (
              <div
                key={s.slug}
                className="flex-[0_0_72%] sm:flex-[0_0_48%] lg:flex-[0_0_27%] min-w-0"
              >
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden group">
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
                    <Link
                      to={`/historias/${s.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-brand-orange font-display font-semibold text-sm hover:gap-3 transition-all duration-200"
                    >
                      Ler história <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="mt-8 flex md:hidden">
          <Link to="/historias" className="btn-outline">
            Ver todas as histórias
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
