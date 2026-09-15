import { useState } from 'react'
import { X } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { galleryFull } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

export default function GalleryPage() {
  usePageMeta({
    title: 'Galeria',
    description:
      'Fotos do dia a dia do Instituto Projeto Fé: treinos, aulas, ações sociais e as crianças atendidas em Marília/SP.',
  })

  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <>
      <PageHero
        eyebrow="Galeria"
        title={<>Momentos que <span className="text-brand-orange">contam histórias</span>.</>}
        subtitle="Cada foto é um registro de fé, esforço e comunidade. Conheça o dia a dia do Projeto Fé em imagens."
        image="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-px">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4">
            {galleryFull.map((src, i) => (
              <Reveal key={src} delay={i * 0.03}>
                <div
                  className="relative overflow-hidden rounded-2xl group cursor-pointer break-inside-avoid"
                  onClick={() => setLightbox(src)}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-navy-deep/0 group-hover:bg-brand-navy-deep/40 transition-colors duration-300" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white transition"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightbox}
            alt=""
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
