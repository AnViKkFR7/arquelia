import { Link } from 'react-router-dom'
import { reopenCookieConsent } from '../../components/layout/CookieConsent'
import { LANDING_ASSETS } from './content'
import s from './Landing.module.css'

/** Pie de las páginas de campaña: marca, correo y enlaces legales (en pestaña nueva, para no sacar de la página). */
export function CampaignFooter() {
  return (
    <footer className={s.footer}>
      <div className={`${s.container} ${s['footer-top']}`}>
        <Link className={s.brand} to="/" aria-label="Visitar la web de Arquelia">
          <img src={`${LANDING_ASSETS}/simbolo.png`} width={30} height={32} alt="" />
          <span>ARQUELIA</span>
        </Link>
        <p>Reformas con oficio. Espacios con vida.</p>
        <a href="mailto:info@arquelia.es">info@arquelia.es</a>
      </div>
      <div className={`${s.container} ${s['footer-bottom']}`}>
        <p>© {new Date().getFullYear()} Arquelia · P &amp; B Cornellà Construcciones, S.L.</p>
        <div>
          <Link to="/aviso-legal" target="_blank" rel="noopener">Aviso legal</Link>
          <Link to="/privacidad" target="_blank" rel="noopener">Privacidad</Link>
          <Link to="/cookies" target="_blank" rel="noopener">Cookies</Link>
          <button type="button" className={s['link-button']} onClick={reopenCookieConsent}>
            Configurar cookies
          </button>
        </div>
      </div>
    </footer>
  )
}
