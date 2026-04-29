import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: ReactNode
  subtitle?: string
  image: string
}

export default function PageHero({ eyebrow, title, subtitle, image }: Props) {
  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden text-white">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-brand-navy-deep/60" />
      </div>
      <div className="relative container-px max-w-4xl">
        <span className="eyebrow !text-brand-orange-light">
          <span className="w-8 h-[2px] bg-brand-orange-light" />
          {eyebrow}
        </span>
        <h1 className="heading-xl mt-5">{title}</h1>
        {subtitle && <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  )
}
