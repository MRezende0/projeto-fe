import Reveal from '../components/Reveal'
import { whyCollage } from '../data/site'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Why() {
  return (
    <section className="section-pad bg-white relative overflow-hidden">
      <div className="container-px">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">
              <span className="w-8 h-[2px] bg-brand-orange" />
              Por que existimos
            </span>
            <h2 className="heading-lg mt-5 text-balance">
              Milhares de crianças crescem sem uma{' '}
              <span className="font-serif-display italic font-medium text-brand-orange">
                chance real
              </span>
              .
            </h2>
            <p className="mt-6 text-lg text-brand-navy/75 leading-relaxed">
              Sem esporte, sem reforço, sem referência — muitas chegam à
              adolescência sem sonhos. Uma bola e uma quadra emprestada se
              tornaram uma comunidade que abraça famílias inteiras.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="border-l-2 border-brand-orange pl-4">
                <div className="font-display font-black text-3xl text-brand-navy">
                  +200
                </div>
                <p className="text-sm text-brand-navy/70 mt-1">
                  vidas alcançadas toda semana
                </p>
              </div>
              <div className="border-l-2 border-brand-orange pl-4">
                <div className="font-display font-black text-3xl text-brand-navy">
                  100%
                </div>
                <p className="text-sm text-brand-navy/70 mt-1">
                  da doação direto no projeto
                </p>
              </div>
            </div>
            <Link to="/sobre" className="btn-ghost mt-9">
              Nossa história <ArrowRight size={18} />
            </Link>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 md:gap-4 h-[480px] md:h-[600px]">
              <CollageItem
                src={whyCollage[0].src}
                label={whyCollage[0].label}
                delay={0}
                className="col-start-1 col-end-4 row-start-1 row-end-5"
              />
              <CollageItem
                src={whyCollage[1].src}
                label={whyCollage[1].label}
                delay={0.1}
                className="col-start-4 col-end-7 row-start-1 row-end-3"
              />
              <CollageItem
                src={whyCollage[2].src}
                label={whyCollage[2].label}
                delay={0.2}
                className="col-start-4 col-end-7 row-start-3 row-end-5"
              />
              <CollageItem
                src={whyCollage[3].src}
                label={whyCollage[3].label}
                delay={0.3}
                className="col-start-1 col-end-3 row-start-5 row-end-7"
              />
              <CollageItem
                src={whyCollage[4].src}
                label={whyCollage[4].label}
                delay={0.4}
                className="col-start-3 col-end-7 row-start-5 row-end-7"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CollageItem({
  src,
  label,
  delay,
  className,
}: {
  src: string
  label: string
  delay: number
  className: string
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="group relative w-full h-full overflow-hidden rounded-2xl shadow-card">
        <img
          src={src}
          alt={label}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/80 via-brand-navy-deep/10 to-transparent" />
        <span className="absolute bottom-3 left-3 md:bottom-4 md:left-4 text-white font-display font-semibold text-sm md:text-base tracking-wide">
          {label}
        </span>
      </div>
    </Reveal>
  )
}
