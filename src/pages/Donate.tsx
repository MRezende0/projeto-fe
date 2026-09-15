import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Copy, Heart, ShieldCheck, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { site } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

const pessoaFisica = [
  { value: 'R$ 36', period: '/dia', label: 'Custo de um dia de uma criança no projeto' },
  { value: 'R$ 720', period: '/mês', label: 'Custo de um mês de uma criança no projeto' },
]

const amigoDoFe = [
  { value: 'R$ 500', period: '/mês', title: 'Semente', label: 'Sua empresa planta as primeiras oportunidades para as crianças do projeto.' },
  { value: 'R$ 1.500', period: '/mês', title: 'Transformador', label: 'Sua empresa sustenta treinos, aulas e cuidado de um grupo inteiro.', highlight: true },
  { value: 'R$ 3.000', period: '/mês', title: 'Legado', label: 'Sua empresa se torna parceira estratégica da transformação em Marília.' },
]

const benefits = [
  { icon: Heart, title: 'Impacto direto', text: 'Cada real vai para uniformes, lanches, transporte e ações sociais.' },
  { icon: ShieldCheck, title: 'Transparência', text: 'Prestamos contas das ações e divulgamos resultados nas redes.' },
  { icon: Sparkles, title: 'Reconhecimento', text: 'Padrinhos recebem atualizações e convites para eventos do projeto.' },
]

export default function Donate() {
  usePageMeta({
    title: 'Doe',
    description:
      'Doe por Pix ou torne sua empresa Amiga do Fé. R$ 36 cobrem um dia de uma criança no Instituto Projeto Fé, em Marília/SP.',
  })

  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(site.pix.raw)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <PageHero
        eyebrow="Doe"
        title={<>Sua doação é <span className="text-brand-orange">semente</span> de esperança.</>}
        subtitle="Contribua com qualquer valor via PIX. Cada real transforma a rotina de uma criança."
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-px grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div className="bg-navy-gradient text-white rounded-3xl p-10 shadow-card relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-brand-orange/30 rounded-full blur-3xl" />
              <div className="relative">
                <span className="eyebrow !text-brand-orange-light"><span className="w-8 h-[2px] bg-brand-orange-light" />PIX</span>
                <h2 className="heading-md mt-4">Doação via PIX</h2>
                <p className="mt-3 text-white/75">Escaneie o QR Code com o app do seu banco:</p>

                <div className="mt-6 bg-white rounded-2xl p-5 w-fit mx-auto">
                  <img src={site.pix.qrCode} alt="QR Code PIX do Instituto Projeto Fé" className="w-52 h-52 object-contain" />
                </div>

                <p className="mt-6 text-center text-sm text-white/60">ou copie a chave PIX (CNPJ)</p>
                <div className="mt-3 bg-white/10 border border-white/15 rounded-2xl p-5 flex items-center justify-between gap-3">
                  <code className="font-mono text-base md:text-lg break-all">{site.pix.key}</code>
                  <button onClick={copy} className="shrink-0 w-11 h-11 rounded-xl bg-brand-orange hover:bg-brand-orange-light transition flex items-center justify-center" aria-label="Copiar chave PIX">
                    <Copy size={18} />
                  </button>
                </div>
                {copied && <p className="mt-3 text-sm text-brand-orange-light">Chave copiada!</p>}

                <div className="mt-8 pt-6 border-t border-white/10 text-sm text-white/70">
                  Após realizar a doação, envie o comprovante para o Instagram
                  <a href="https://www.instagram.com/projetofe.marilia" target="_blank" rel="noreferrer" className="text-brand-orange-light font-semibold"> @projetofe.marilia</a> para registrarmos.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="eyebrow"><span className="w-8 h-[2px] bg-brand-orange" />Sugestões de valor</span>
            <h2 className="heading-lg mt-5">Veja onde seu apoio chega.</h2>

            <div className="mt-8">
              <p className="font-display font-semibold text-sm uppercase tracking-[0.14em] text-brand-navy/50">Pessoa física</p>
              <ul className="mt-4 space-y-4">
                {pessoaFisica.map((t) => (
                  <li key={t.value} className="flex items-center gap-5 p-5 rounded-2xl border border-brand-navy/10 hover:border-brand-orange transition">
                    <div className="font-display font-extrabold text-2xl text-brand-orange w-28 shrink-0">{t.value}<span className="text-sm font-semibold text-brand-navy/40">{t.period}</span></div>
                    <p className="text-brand-navy/80">{t.label}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <p className="font-display font-semibold text-sm uppercase tracking-[0.14em] text-brand-navy/50">Pessoa jurídica · Amigo do Fé</p>
              <ul className="mt-4 space-y-4">
                {amigoDoFe.map((t) => (
                  <li
                    key={t.value}
                    className={`flex items-center gap-5 p-5 rounded-2xl border transition ${
                      t.highlight ? 'border-brand-orange bg-[#FFF6EF]' : 'border-brand-navy/10 hover:border-brand-orange'
                    }`}
                  >
                    <div className="w-28 shrink-0">
                      <div className="font-display font-extrabold text-xl text-brand-orange">{t.value}<span className="text-sm font-semibold text-brand-navy/40">{t.period}</span></div>
                      <div className="text-xs font-display font-semibold text-brand-navy/50 uppercase tracking-wide mt-0.5">{t.title}</div>
                    </div>
                    <p className="text-brand-navy/80">{t.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#FAF7F4]">
        <div className="container-px grid md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <Reveal key={b.title}>
              <div className="bg-white rounded-3xl p-8 shadow-card h-full">
                <div className="w-14 h-14 rounded-2xl bg-orange-gradient flex items-center justify-center text-white">
                  <b.icon size={26} />
                </div>
                <h3 className="heading-md mt-6">{b.title}</h3>
                <p className="mt-3 text-brand-navy/70 leading-relaxed">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
