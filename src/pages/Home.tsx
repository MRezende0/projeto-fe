import Hero from '../sections/Hero'
import Why from '../sections/Why'
import Pillars from '../sections/Pillars'
import Impact from '../sections/Impact'
import Gallery from '../sections/Gallery'
import Testimonials from '../sections/Testimonials'
import Support from '../sections/Support'
import Partners from '../sections/Partners'
import CTA from '../sections/CTA'
import usePageMeta from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta({
    title: 'Instituto Projeto Fé · Esporte, educação e fé em Marília',
    description:
      'O Instituto Projeto Fé atende mais de 200 crianças e 50 famílias em Marília/SP com esporte, reforço escolar e apoio social. Conheça os projetos e doe.',
  })

  return (
    <>
      <Hero />
      <Why />
      <Pillars />
      <Impact />
      <Gallery />
      <Testimonials />
      <Support />
      <Partners />
      <CTA />
    </>
  )
}
