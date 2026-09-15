import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://projetofe.org'
const SITE_NAME = 'Instituto Projeto Fé'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

type PageMeta = {
  /** Nome curto da aba. O nome do instituto é acrescentado depois. */
  title: string
  description: string
  /** Só para páginas com imagem social própria. */
  image?: string
}

function setTag(selector: string, create: () => HTMLMetaElement | HTMLLinkElement, value: string) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = create()
    document.head.appendChild(tag)
  }
  const attribute = tag.tagName === 'LINK' ? 'href' : 'content'
  tag.setAttribute(attribute, value)
}

function meta(name: string, value: string) {
  setTag(`meta[name="${name}"]`, () => {
    const tag = document.createElement('meta')
    tag.setAttribute('name', name)
    return tag
  }, value)
}

function property(name: string, value: string) {
  setTag(`meta[property="${name}"]`, () => {
    const tag = document.createElement('meta')
    tag.setAttribute('property', name)
    return tag
  }, value)
}

/**
 * Título, descrição e cartão social da rota atual.
 *
 * Sem isto toda página da SPA herda o título do index.html, e a aba de
 * "Doe" fica indistinguível da aba de "Contato" para quem abre as duas.
 */
export default function usePageMeta({ title, description, image = DEFAULT_IMAGE }: PageMeta) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`

    document.title = fullTitle
    meta('description', description)
    setTag('link[rel="canonical"]', () => {
      const tag = document.createElement('link')
      tag.setAttribute('rel', 'canonical')
      return tag
    }, url)

    property('og:title', fullTitle)
    property('og:description', description)
    property('og:url', url)
    property('og:image', image)

    meta('twitter:title', fullTitle)
    meta('twitter:description', description)
    meta('twitter:image', image)
  }, [title, description, image, pathname])
}
