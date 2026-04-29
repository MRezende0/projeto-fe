import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { gallery } from '../data/site'

export default function Gallery() {
  return (
    <section className="section-pad bg-white">
      <div className="container-px">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="eyebrow">
                <span className="w-8 h-[2px] bg-brand-orange" />
                Momentos
              </span>
              <h2 className="heading-lg mt-5 max-w-xl">
                Onde a fé encontra a <span className="font-serif-display italic font-medium text-brand-orange">vida em movimento</span>.
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-4">
              <p className="text-brand-navy/70 max-w-md">
                Treinos, sorrisos, conquistas e encontros — pedaços do dia a dia que mostram
                o que acontece quando esporte e fé caminham juntos.
              </p>
              <Link
                to="/galeria"
                className="btn-primary"
              >
                Ver todas as fotos
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.05}>
              <div
                className={`relative overflow-hidden rounded-2xl group ${
                  i % 5 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
