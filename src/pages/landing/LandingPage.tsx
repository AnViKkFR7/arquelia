import { useState } from 'react'
import { trackEvent } from '../../lib/gtm'
import type { ServiceOption } from '../../types/ctaForm'
import {
  FAQ,
  PROJECTS,
  PROOF,
  SERVICES,
  STEPS,
  WHATSAPP_LABEL,
  type LandingProject,
} from './content'
import { CampaignFooter } from './CampaignFooter'
import { Icon } from './Icons'
import { LandingHeader } from './LandingHeader'
import { ProjectDialog } from './ProjectDialog'
import { QuoteDialog } from './QuoteDialog'
import { useCampaignMeta } from './useCampaignMeta'
import { WhatsAppLink } from './WhatsAppLink'
import s from './Landing.module.css'

const HERO = PROJECTS[0]

interface QuoteState {
  service: ServiceOption | null
}

/**
 * Landing para anuncios (arquelia.es/landing). Una sola página con el
 * formulario de presupuesto en un diálogo; al enviarlo lleva a /gracias.
 */
export function LandingPage() {
  useCampaignMeta({
    title: 'Reformas integrales en Barcelona | Arquelia',
    description:
      'Reformas integrales, cocinas y baños en Barcelona y Baix Llobregat. Un equipo propio y un único interlocutor. Pide tu presupuesto a Arquelia.',
    path: '/landing',
    image: HERO.image,
  })

  // Los diálogos sólo existen mientras están abiertos (ver useModalDialog)
  const [quote, setQuote] = useState<QuoteState | null>(null)
  const [project, setProject] = useState<LandingProject | null>(null)

  const openQuote = (service: ServiceOption | null = null) => {
    setProject(null)
    setQuote({ service })
    trackEvent('open_quote', { service: service ?? 'unspecified' })
  }

  const openProject = (item: LandingProject) => {
    setProject(item)
    trackEvent('view_project', { project: item.id })
  }

  return (
    <>
      <a className={s['skip-link']} href="#contenido">
        Saltar al contenido
      </a>
      <LandingHeader onQuote={() => openQuote()} />

      <main id="contenido">
        <section className={`${s.hero} ${s.container}`} id="inicio" aria-labelledby="hero-title">
          <div className={s['hero-copy']}>
            <p className={s.eyebrow}>
              <span></span> BARCELONA Y BAIX LLOBREGAT
            </p>
            <h1 id="hero-title">
              Tu reforma,
              <br />
              bien hecha.
              <br />
              <span>De principio a fin.</span>
            </h1>
            <p className={s['hero-description']}>
              Reformas integrales, cocinas y baños.
              <br />
              Un equipo propio que cuida tu casa como tú.
            </p>
            <ul className={s['hero-benefits']}>
              <li>
                <Icon name="check" />
                Un único interlocutor durante toda la obra
              </li>
              <li>
                <Icon name="check" />
                Una propuesta a medida, con cada detalle claro
              </li>
            </ul>
            <div className={s['hero-actions']}>
              <button type="button" className={s.button} onClick={() => openQuote()}>
                Pide presupuesto gratis
              </button>
              <WhatsAppLink className={`${s.button} ${s['button-outline']}`}>
                <Icon name="whatsapp" />
                Hablemos por WhatsApp
              </WhatsAppLink>
            </div>
            <p className={s['hero-note']}>Sin compromiso. Empezamos por escucharte.</p>
          </div>
          <figure className={s['hero-photo']}>
            <img
              src={HERO.image}
              width={HERO.width}
              height={HERO.height}
              fetchPriority="high"
              alt="Reforma de comedor y cocina de Arquelia en Passeig de Gràcia, con isla, pavimento de madera y luz natural"
            />
            <figcaption>
              <span className={s['photo-mark']}>
                <Icon name="home" />
              </span>
              <div>
                <strong>Espacios que se viven.</strong>
                <span>Reforma de comedor y cocina · Barcelona</span>
              </div>
            </figcaption>
            <span className={s['photo-tag']}>UN PROYECTO DE ARQUELIA</span>
          </figure>
        </section>

        <section className={`${s.proof} ${s.container}`} aria-label="Arquelia en cifras">
          {PROOF.map((item) => (
            <div key={item.title} className={s['proof-item']}>
              <strong>
                {item.value}
                {item.suffix && <span>{item.suffix}</span>}
              </strong>
              <div>
                {item.title}
                <span>{item.text}</span>
              </div>
            </div>
          ))}
        </section>

        <section
          className={`${s.section} ${s.container} ${s.projects} ${s.anchor}`}
          id="proyectos"
          aria-labelledby="projects-title"
        >
          <div className={s['section-heading']}>
            <div>
              <p className={s.eyebrow}>NUESTRO TRABAJO</p>
              <h2 id="projects-title">Así puede cambiar tu casa.</h2>
            </div>
            <p>
              La mejor forma de conocernos
              <br />
              es ver lo que hacemos.
            </p>
          </div>
          <div className={s['project-grid']}>
            {PROJECTS.map((item) => (
              <article key={item.id} className={s.project}>
                <button
                  type="button"
                  className={s['project-image']}
                  aria-label={`Ver reforma en ${item.city}: ${item.modalTitle}`}
                  onClick={() => openProject(item)}
                >
                  <img src={item.image} width={item.width} height={item.height} loading="lazy" decoding="async" alt={item.cardAlt} />
                  <span className={s['project-expand']}>
                    <Icon name="expand" />
                  </span>
                </button>
                <div className={s['project-meta']}>
                  <span>{item.tag}</span>
                  <span>{item.city}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <button type="button" className={s['text-button']} onClick={() => openProject(item)}>
                  Ver proyecto
                </button>
              </article>
            ))}
          </div>
          <div className={s['project-prompt']}>
            <p>¿Te imaginas algo así en tu casa?</p>
            <button type="button" className={s['text-button']} onClick={() => openQuote()}>
              Cuéntanos tu idea
            </button>
          </div>
        </section>

        <section className={`${s['services-wrap']} ${s.anchor}`} id="servicios" aria-labelledby="services-title">
          <div className={`${s.container} ${s.section}`}>
            <div className={s['section-heading']}>
              <div>
                <p className={s.eyebrow}>QUÉ HACEMOS</p>
                <h2 id="services-title">
                  Tu casa entera. O ese espacio
                  <br />
                  que necesita un cambio.
                </h2>
              </div>
              <p>
                El mismo cuidado, sea cual sea
                <br />
                el tamaño de tu reforma.
              </p>
            </div>
            <div className={s['service-grid']}>
              {SERVICES.map((item) => (
                <article key={item.id} className={s.service}>
                  <svg className={s['service-icon']} aria-hidden="true">
                    <use href={`#i-${item.icon}`} />
                  </svg>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <button type="button" className={s['text-button']} onClick={() => openQuote(item.id)}>
                    {item.cta}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className={`${s.section} ${s.container} ${s.process} ${s.anchor}`}
          id="proceso"
          aria-labelledby="process-title"
        >
          <div className={s['process-intro']}>
            <p className={s.eyebrow}>ASÍ DE SENCILLO</p>
            <h2 id="process-title">
              Una reforma es importante.
              <br />
              Hagámoslo fácil.
            </h2>
            <p>
              No necesitas tenerlo todo decidido.
              <br />
              Te acompañamos para darle forma.
            </p>
            <button type="button" className={s.button} onClick={() => openQuote()}>
              Hablemos de tu reforma
            </button>
          </div>
          <div className={s['process-steps']}>
            {STEPS.map((item) => (
              <article key={item.title}>
                <span className={s['step-icon']}>
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={s['faq-section']} aria-labelledby="faq-title">
          <div className={`${s.container} ${s['faq-inner']}`}>
            <div>
              <p className={s.eyebrow}>RESOLVEMOS TUS DUDAS</p>
              <h2 id="faq-title">Antes de empezar.</h2>
              <p>
                Hablemos con claridad
                <br />
                desde el primer momento.
              </p>
            </div>
            <div className={s['faq-list']}>
              {FAQ.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <span aria-hidden="true"></span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.contact} ${s.container}`} aria-labelledby="contact-title">
          <div>
            <p className={s.eyebrow}>TU REFORMA EMPIEZA AQUÍ</p>
            <h2 id="contact-title">
              Tú pones la idea.
              <br />
              Nosotros, el oficio.
            </h2>
            <p>
              Cuéntanos qué tienes en mente.
              <br />
              El primer paso es una conversación.
            </p>
            <button type="button" className={s.button} onClick={() => openQuote()}>
              Pide presupuesto gratis
            </button>
            <span className={s['contact-note']}>Sin compromiso.</span>
          </div>
          <div className={s['contact-details']}>
            <p>¿Prefieres escribirnos directamente?</p>
            <WhatsAppLink className={s['contact-number']} ariaLabel="Escribir a Arquelia por WhatsApp">
              {WHATSAPP_LABEL}
            </WhatsAppLink>
            <WhatsAppLink className={s['contact-whatsapp']}>
              <Icon name="whatsapp" />
              Escríbenos por WhatsApp
            </WhatsAppLink>
            <div className={s['contact-address']}>
              <Icon name="location" />
              <span>
                C/ Rubio i Ors, 130
                <br />
                08940 Cornellà de Llobregat, Barcelona
              </span>
            </div>
          </div>
        </section>
      </main>

      <CampaignFooter />

      <WhatsAppLink className={s['floating-whatsapp']} ariaLabel="Hablar con Arquelia por WhatsApp">
        <Icon name="whatsapp" />
      </WhatsAppLink>
      <div className={s['mobile-contact']}>
        <WhatsAppLink ariaLabel="Escribir a Arquelia por WhatsApp">
          <Icon name="whatsapp" />
          Escribir WhatsApp
        </WhatsAppLink>
        <button type="button" className={s.button} onClick={() => openQuote()}>
          Pide presupuesto
        </button>
      </div>

      {quote && <QuoteDialog initialService={quote.service} onClose={() => setQuote(null)} />}
      {project && <ProjectDialog project={project} onClose={() => setProject(null)} onQuote={openQuote} />}
    </>
  )
}
