import { Link } from 'react-router-dom'
import { LANDING_ASSETS, PROJECTS, WHATSAPP_LABEL } from './content'
import { CampaignFooter } from './CampaignFooter'
import { Icon } from './Icons'
import { useCampaignMeta } from './useCampaignMeta'
import { WhatsAppLink } from './WhatsAppLink'
import s from './Landing.module.css'
import t from './ThanksPage.module.css'

const NEXT_STEPS = [
  { title: 'Revisamos tu solicitud', text: 'Un miembro del equipo lee lo que nos has contado.' },
  { title: 'Te escribimos por WhatsApp', text: 'Normalmente en menos de un día laborable.' },
  { title: 'Hablamos de tu reforma', text: 'Y valoramos juntos una visita, sin compromiso.' },
]

/**
 * /gracias: página de conversión. Se llega aquí sólo tras un envío correcto
 * del formulario de /landing, así que la visita a esta URL es la conversión
 * que se mide (analítica propia + GTM, ambos desde `CampaignLayout`).
 */
export function ThanksPage() {
  useCampaignMeta({
    title: 'Solicitud recibida | Arquelia',
    description: 'Hemos recibido tu solicitud. El equipo de Arquelia te contactará muy pronto.',
    path: '/gracias',
    image: PROJECTS[0].image,
  })

  return (
    <>
      <header className={s.header}>
        <div className={`${s.container} ${s['header-inner']}`}>
          <Link className={s.brand} to="/" aria-label="Visitar la web de Arquelia">
            <img src={`${LANDING_ASSETS}/simbolo.png`} width={34} height={36} alt="" />
            <span>ARQUELIA</span>
          </Link>
        </div>
      </header>

      <main className={`${s.container} ${t.main}`}>
        <div className={t.card}>
          <span className={s['success-icon']}>
            <Icon name="check" />
          </span>
          <p className={s.eyebrow}>SOLICITUD RECIBIDA</p>
          <h1 className={t.title}>Gracias. Hemos recibido tu solicitud.</h1>
          <p className={t.lead}>
            El equipo de Arquelia te contactará por WhatsApp muy pronto para hablar de tu reforma.
          </p>

          <ol className={t.steps}>
            {NEXT_STEPS.map((step, i) => (
              <li key={step.title}>
                <span className={t.num}>{i + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={t.actions}>
            <WhatsAppLink className={`${s.button} ${s['button-outline']}`}>
              <Icon name="whatsapp" />
              ¿Tienes prisa? Escribe al {WHATSAPP_LABEL}
            </WhatsAppLink>
            <Link className={s['text-button']} to="/">
              Volver a la web de Arquelia
            </Link>
          </div>
        </div>
      </main>

      <CampaignFooter />
    </>
  )
}
