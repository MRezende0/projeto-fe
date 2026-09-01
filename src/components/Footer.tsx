import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone, Heart } from 'lucide-react'
import Logo from './Logo'
import InstagramIcon from './InstagramIcon'
import { site, nav } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <div className="container-px py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo variant="light" />
          <p className="mt-5 text-white/70 text-sm leading-relaxed max-w-xs">
            {site.tagline}. Atuamos com crianças, esporte, educação e apoio às famílias em {site.city}.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm uppercase tracking-[0.18em] text-brand-orange mb-5">
            Navegação
          </h4>
          <ul className="space-y-3 text-white/80 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-brand-orange-light transition">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm uppercase tracking-[0.18em] text-brand-orange mb-5">
            Contato
          </h4>
          <ul className="space-y-3 text-white/80 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="text-brand-orange shrink-0 mt-0.5" />{site.contact.address}</li>
            <li className="flex gap-3"><Mail size={18} className="text-brand-orange shrink-0 mt-0.5" />{site.contact.email}</li>
            <li className="flex gap-3"><Phone size={18} className="text-brand-orange shrink-0 mt-0.5" />{site.contact.phone}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm uppercase tracking-[0.18em] text-brand-orange mb-5">
            Redes
          </h4>
          <div className="flex gap-3">
            <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition">
              <InstagramIcon size={18} />
            </a>
            <a href={site.socials.linktree} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition">
              <Heart size={18} />
            </a>
          </div>
          <Link to="/doe" className="btn-primary mt-6 !text-sm">Doar agora</Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p className="italic">"{site.verse.text}" · {site.verse.ref}</p>
        </div>
      </div>
    </footer>
  )
}
