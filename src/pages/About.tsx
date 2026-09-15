import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { pillars, site } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

export default function About() {
  usePageMeta({
    title: 'Quem somos',
    description:
      'Como nasceu o Instituto Projeto Fé, quem faz parte e as cinco frentes que sustentam o trabalho com crianças e famílias em Marília/SP.',
  })

  return (
    <>
      <PageHero
        eyebrow="Quem somos"
        title={<>Uma missão de <span className="text-brand-orange">amor</span> e propósito.</>}
        subtitle="O Instituto Projeto Fé nasceu para alcançar vidas e transformar famílias através do esporte, da educação, da fé e do cuidado em Marília/SP."
        image="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-px grid lg:grid-cols-2 gap-16 items-start">
          <Reveal>
            <span className="eyebrow"><span className="w-8 h-[2px] bg-brand-orange" />Nossa história</span>
            <h2 className="heading-lg mt-5">Da fé que move ao trabalho que <span className="text-brand-orange">transforma</span>.</h2>
            <div className="mt-6 space-y-4 text-brand-navy/75 text-lg leading-relaxed">
              <p>
                Projetos sociais cristãos nascem primeiro no coração de Deus. Ele busca pessoas com o
                coração pronto para trabalhar pelo Reino, para alcançar vidas e transformar famílias.
              </p>
              <p>
                O projeto começou pequeno, com um grupo de voluntários comprometidos em oferecer treinos
                e oração para crianças do bairro. Hoje, é um instituto consolidado que atua em cinco
                frentes e impacta centenas de vidas.
              </p>
              <p>
                Nossa identidade carrega o leão coroado: símbolo da realeza do Reino, da força e da
                coragem que enxergamos em cada criança que confia na gente.
              </p>
              <blockquote className="border-l-4 border-brand-orange pl-5 italic font-display text-xl text-brand-navy">
                "{site.verse.text}" · {site.verse.ref}
              </blockquote>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80" alt="" className="rounded-2xl h-72 object-cover w-full" />
              <img src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80" alt="" className="rounded-2xl h-72 object-cover w-full mt-12" />
              <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80" alt="" className="rounded-2xl h-72 object-cover w-full" />
              <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80" alt="" className="rounded-2xl h-72 object-cover w-full mt-12" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#FAF7F4]">
        <div className="container-px">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="eyebrow"><span className="w-8 h-[2px] bg-brand-orange" />Nossos pilares</span>
              <h2 className="heading-lg mt-5">O que nos move todos os dias.</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 shadow-card h-full">
                  <div className="w-14 h-14 rounded-2xl bg-orange-gradient flex items-center justify-center text-white">
                    <p.icon size={26} />
                  </div>
                  <h3 className="heading-md mt-6">{p.title}</h3>
                  <p className="mt-3 text-brand-navy/70 leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
