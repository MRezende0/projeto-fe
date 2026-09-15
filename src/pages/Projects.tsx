import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'

const projects = [
  {
    tag: 'Esporte',
    title: 'Esporte que forma',
    text: 'Treinos semanais de futebol e atividades esportivas para crianças e adolescentes: disciplina, trabalho em equipe e protagonismo.',
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    tag: 'Educação',
    title: 'Reforço & educação',
    text: 'Apoio escolar e oficinas para potencializar o aprendizado e expandir horizontes.',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1200&q=80',
  },
  {
    tag: 'Social',
    title: 'Família que acolhe',
    text: 'Visitas, escuta ativa, ações sociais e acolhimento para fortalecer cada núcleo familiar atendido pelo instituto.',
    image: 'https://images.unsplash.com/photo-1542652694-40abf526446e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    tag: 'Cultural',
    title: 'Cultura que expressa',
    text: 'Oficinas de arte e expressão que revelam talentos, fortalecem a identidade e ampliam horizontes.',
    image: 'https://images.unsplash.com/photo-1499892477393-f675706cbe6e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    tag: 'Empreendedorismo',
    title: 'Empreendedorismo que impulsiona',
    text: 'Capacitação prática que desperta autonomia e abre novas possibilidades de futuro para jovens e famílias.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function Projects() {
  usePageMeta({
    title: 'Projetos',
    description:
      'Esporte, reforço escolar, apoio social, cultura e empreendedorismo: as frentes do Instituto Projeto Fé em Marília/SP.',
  })

  return (
    <>
      <PageHero
        eyebrow="Projetos"
        title={<>Iniciativas que <span className="text-brand-orange">transformam</span>.</>}
        subtitle="Conheça as frentes de atuação do Instituto Projeto Fé e veja onde sua contribuição faz diferença."
        image="https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-px space-y-16 md:space-y-24">
          {projects.map((p, i) => (
            <Reveal key={p.title}>
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="relative">
                  <div className="absolute -inset-4 bg-orange-gradient rounded-3xl opacity-20 blur-2xl" />
                  <img src={p.image} alt={p.title} className="relative rounded-3xl w-full h-[420px] object-cover shadow-card" />
                </div>
                <div>
                  <span className="eyebrow"><span className="w-8 h-[2px] bg-brand-orange" />{p.tag}</span>
                  <h2 className="heading-lg mt-5">{p.title}</h2>
                  <p className="mt-5 text-lg text-brand-navy/75 leading-relaxed">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
