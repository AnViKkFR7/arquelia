import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { usePageviewTracking } from '../../hooks/usePageviewTracking'
import { useAnalyticsPageview } from '../../hooks/useAnalyticsPageview'
import { IconSprite } from './Icons'
import s from './Landing.module.css'

/**
 * Layout de las páginas de campaña (/landing y /gracias): sin el header ni el
 * footer de la web, porque son páginas de conversión con su propio diseño.
 * Mantiene la medición (analítica propia + GTM con consentimiento) que sí
 * hace `Layout` en el resto de rutas — sin ella no se vería ni una visita a
 * /gracias, que es justo la conversión que se quiere validar.
 */
export function CampaignLayout() {
  const { pathname } = useLocation()
  usePageviewTracking()
  useAnalyticsPageview()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  // Tosh A sólo se aplica a los titulares cuando ya ha cargado: mientras tanto
  // se ve Inter, sin saltos de texto invisible.
  const [toshReady, setToshReady] = useState(false)
  useEffect(() => {
    let cancelled = false
    document.fonts
      ?.load('500 1em "tosh-a"')
      .then((faces) => {
        if (!cancelled && faces.length) setToshReady(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className={`${s.root} ${toshReady ? s['tosh-ready'] : ''}`}>
      <IconSprite />
      <Outlet />
    </div>
  )
}
