import type { ReactNode } from 'react'
import { trackEvent } from '../../lib/gtm'
import { WHATSAPP_URL } from './content'

interface WhatsAppLinkProps {
  className?: string
  children: ReactNode
  ariaLabel?: string
}

/**
 * Enlace a WhatsApp con el mensaje de partida. El clic se cuenta en la
 * analítica propia (`data-track-event`: la clave `whatsapp_click` tiene que
 * estar dada de alta en el panel) y en GTM (`click_whatsapp`, sólo si se
 * aceptó el consentimiento).
 */
export function WhatsAppLink({ className, children, ariaLabel }: WhatsAppLinkProps) {
  return (
    <a
      className={className}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      aria-label={ariaLabel}
      data-track-event="whatsapp_click"
      onClick={() => trackEvent('click_whatsapp')}
    >
      {children}
    </a>
  )
}
