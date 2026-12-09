import { Link } from 'react-router-dom'
import { LANDING_ASSETS } from './content'
import { Icon } from './Icons'
import { WhatsAppLink } from './WhatsAppLink'
import s from './Landing.module.css'

interface LandingHeaderProps {
  onQuote: () => void
}

export function LandingHeader({ onQuote }: LandingHeaderProps) {
  return (
    <header className={s.header}>
      <div className={`${s.container} ${s['header-inner']}`}>
        <Link className={s.brand} to="/" aria-label="Visitar la web de Arquelia">
          <img src={`${LANDING_ASSETS}/simbolo.png`} width={34} height={36} alt="" />
          <span>ARQUELIA</span>
        </Link>
        <nav className={s['desktop-nav']} aria-label="Navegación principal">
          <a href="#proyectos">Nuestras reformas</a>
          <a href="#servicios">Qué hacemos</a>
          <a href="#proceso">Cómo trabajamos</a>
        </nav>
        <div className={s['header-contact']}>
          <WhatsAppLink className={s['header-whatsapp']} ariaLabel="Escribir a Arquelia por WhatsApp">
            <Icon name="whatsapp" />
            <span>Escribir WhatsApp</span>
          </WhatsAppLink>
          <button type="button" className={`${s.button} ${s['button-small']}`} onClick={onQuote}>
            Pide presupuesto
          </button>
        </div>
      </div>
    </header>
  )
}
