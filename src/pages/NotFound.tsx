import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({
    title: 'Página não encontrada',
    description:
      'A página que você procurou não existe. Volte ao início do site do Instituto Projeto Fé.',
  })

  return (
    <section className="min-h-screen flex items-center justify-center bg-navy-gradient text-white px-6">
      <div className="text-center max-w-md">
        <p className="font-display font-black text-7xl text-brand-orange">404</p>
        <h1 className="heading-lg mt-4">Página não encontrada</h1>
        <p className="mt-4 text-white/70">A rota que você buscou não existe, mas nosso propósito segue firme.</p>
        <Link to="/" className="btn-primary mt-8">Voltar ao início</Link>
      </div>
    </section>
  )
}
