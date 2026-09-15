import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import InstagramIcon from '../components/InstagramIcon'
import { site } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

export default function Contact() {
  usePageMeta({
    title: 'Contato',
    description:
      'Fale com o Instituto Projeto Fé por e-mail, telefone ou Instagram, ou venha conhecer o trabalho em Marília/SP.',
  })

  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    e.currentTarget.reset()
  }

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title={<>Vamos <span className="text-brand-orange">conversar</span>.</>}
        subtitle="Quer ser voluntário, parceiro ou tirar dúvidas? Estamos prontos para te receber."
        image="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-px grid lg:grid-cols-5 gap-12">
          <Reveal className="lg:col-span-2">
            <span className="eyebrow"><span className="w-8 h-[2px] bg-brand-orange" />Fale com a gente</span>
            <h2 className="heading-lg mt-5">Estamos perto, em <span className="text-brand-orange">Marília</span>.</h2>
            <p className="mt-5 text-brand-navy/70 leading-relaxed">
              Use o formulário ao lado ou nossos canais diretos. Respondemos sempre que possível.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-orange-gradient text-white flex items-center justify-center"><MapPin size={20} /></span>
                <div><div className="font-display font-semibold">Onde estamos</div><p className="text-brand-navy/70">{site.contact.address}</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-orange-gradient text-white flex items-center justify-center"><Mail size={20} /></span>
                <div><div className="font-display font-semibold">E-mail</div><p className="text-brand-navy/70">{site.contact.email}</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-orange-gradient text-white flex items-center justify-center"><Phone size={20} /></span>
                <div><div className="font-display font-semibold">Telefone</div><p className="text-brand-navy/70">{site.contact.phone}</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-orange-gradient text-white flex items-center justify-center"><InstagramIcon size={20} /></span>
                <div><div className="font-display font-semibold">Instagram</div><a href={site.socials.instagram} target="_blank" rel="noreferrer" className="text-brand-orange hover:underline">@projetofe.marilia</a></div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form onSubmit={onSubmit} className="bg-[#FAF7F4] rounded-3xl p-8 md:p-10 shadow-card space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Nome" name="name" />
                <Field label="E-mail" name="email" type="email" />
              </div>
              <Field label="Assunto" name="subject" />
              <div>
                <label className="block font-display font-semibold text-sm mb-2">Mensagem</label>
                <textarea name="message" required rows={6} className="w-full rounded-2xl border border-brand-navy/15 bg-white px-5 py-4 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition" />
              </div>
              <button type="submit" className="btn-primary">
                Enviar mensagem <Send size={18} />
              </button>
              {sent && <p className="text-brand-orange font-semibold">Mensagem registrada! Em breve respondemos.</p>}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Field({ label, name, type = 'text' }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="block font-display font-semibold text-sm mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required
        className="w-full rounded-2xl border border-brand-navy/15 bg-white px-5 py-4 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition"
      />
    </div>
  )
}
