import { useEffect } from 'react'
import { SITE_URL } from './content'

interface CampaignMeta {
  title: string
  description: string
  /** Ruta de la página, para el canónico y `og:url`. */
  path: string
  /** Ruta de la imagen para compartir, relativa a la raíz del sitio. */
  image: string
}

const setMeta = (selector: string, attr: string, value: string) => {
  let node = document.head.querySelector(selector)
  if (!node) {
    const match = selector.match(/^meta\[(name|property)="([^"]+)"\]$/)
    if (!match) return
    node = document.createElement('meta')
    node.setAttribute(match[1], match[2])
    document.head.appendChild(node)
  }
  node.setAttribute(attr, value)
}

/**
 * Cabecera (<title>, descripción, Open Graph, canónico) de las páginas de
 * campaña. Son siempre `noindex`: la landing es para anuncios y /gracias es la
 * página de conversión — no deben aparecer en Google. `DocumentMeta`, que vive
 * en `Layout`, no se monta aquí, así que lo hacemos a mano. La siguiente ruta
 * normal de la web vuelve a escribir todos estos valores.
 */
export function useCampaignMeta({ title, description, path, image }: CampaignMeta) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`
    const imageUrl = `${SITE_URL}${image}`

    document.documentElement.lang = 'es'
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[name="robots"]', 'content', 'noindex, nofollow')
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:type"]', 'content', 'website')
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:locale"]', 'content', 'es_ES')
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:image"]', 'content', imageUrl)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image')
    setMeta('meta[name="twitter:image"]', 'content', imageUrl)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, path, image])
}
