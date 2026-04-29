import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Copy, Heart, ShieldCheck, Sparkles } from 'lucide-react'
import { useState } from 'react'

const PIX_KEY = 'contato@projetofe.org.br'

const tiers = [
  { value: 'R$ 30', label: 'Mantém um lanche semanal para uma criança' },
  { value: 'R$ 80', label: 'Custeia parte do uniforme esportivo' },
  { value: 'R$ 150', label: 'Apoia treinos e ações de uma turma' },
  { value: 'R$ 300', label: 'Padrinho mensal — impacto direto em famílias' },
]

const benefits = [
  { icon: Heart, title: 'Impacto direto', text: 'Cada real vai para uniformes, lanches, transporte e ações sociais.' },
  { icon: ShieldCheck, title: 'Transparência', text: 'Prestamos contas das ações e divulgamos resultados nas redes.' },
  { icon: Sparkles, title: 'Reconhecimento', text: 'Padrinhos recebem atualizações e convites para eventos do projeto.' },
]

export default function Donate() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(PIX_KEY)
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
                <p className="mt-3 text-white/75">Use a chave abaixo no app do seu banco:</p>

                <div className="mt-6 bg-white/10 border border-white/15 rounded-2xl p-5 flex items-center justify-between gap-3">
                  <code className="font-mono text-base md:text-lg break-all">{PIX_KEY}</code>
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
            <ul className="mt-8 space-y-4">
              {tiers.map((t) => (
                <li key={t.value} className="flex items-center gap-5 p-5 rounded-2xl border border-brand-navy/10 hover:border-brand-orange transition">
                  <div className="font-display font-extrabold text-2xl text-brand-orange w-24 shrink-0">{t.value}</div>
                  <p className="text-brand-navy/80">{t.label}</p>
                </li>
              ))}
            </ul>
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
