import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useModalDialog } from '../../hooks/useModalDialog'
import { submitLead } from '../../lib/leads'
import { trackEvent } from '../../lib/gtm'
import type { ServiceOption } from '../../types/ctaForm'
import { Icon } from './Icons'
import { LANDING_CONSENT_VERSION, QUOTE_SERVICES, WHATSAPP_LABEL } from './content'
import { WhatsAppLink } from './WhatsAppLink'
import s from './Landing.module.css'
import q from './QuoteDialog.module.css'

/**
 * Formulario de presupuesto por pasos, copia del de Reformas Llobregat:
 *   1. qué reforma (al elegir, avanza solo)  ·  2. la idea  ·  3. contacto y envío
 * Al enviarse bien lleva a /gracias, que es la página de conversión.
 */

const IDEA_MAX = 400
const TOTAL_STEPS = 3
const AUTO_ADVANCE_MS = 380

const PHONE_RE = /^[+0-9\s().-]+$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface QuoteDialogProps {
  /** Tipo de reforma ya elegido (al abrir desde una tarjeta o un proyecto). */
  initialService: ServiceOption | null
  onClose: () => void
}

function validate(nombre: string, telefono: string, email: string, consent: boolean) {
  const digits = telefono.replace(/\D/g, '').length
  return {
    nombre: nombre.trim().length > 1,
    telefono: digits >= 9 && digits <= 15 && PHONE_RE.test(telefono),
    // El email es opcional, pero si se escribe tiene que ser válido
    email: email.trim() === '' || EMAIL_RE.test(email.trim()),
    consent,
  }
}

export function QuoteDialog({ initialService, onClose }: QuoteDialogProps) {
  const { ref, dialogProps } = useModalDialog(onClose)
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [servicio, setServicio] = useState<ServiceOption | null>(initialService)
  const [idea, setIdea] = useState('')
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [trap, setTrap] = useState('') // campo trampa anti-bots: una persona nunca lo rellena
  const [attempted, setAttempted] = useState(false)
  const [sending, setSending] = useState(false)
  const [failure, setFailure] = useState<'invalid' | 'send' | null>(null)

  const started = useRef(false)
  const advanceTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  const markStarted = () => {
    if (started.current) return
    started.current = true
    trackEvent('form_start')
  }

  const goTo = (next: number) => {
    window.clearTimeout(advanceTimer.current)
    setStep(next)
  }

  const chooseService = (id: ServiceOption) => {
    markStarted()
    setServicio(id)
    window.clearTimeout(advanceTimer.current)
    advanceTimer.current = window.setTimeout(() => setStep(1), AUTO_ADVANCE_MS)
  }

  const valid = validate(nombre, telefono, email, consent)
  const allValid = valid.nombre && valid.telefono && valid.email && valid.consent

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    setAttempted(true)
    if (!allValid) return

    setSending(true)
    setFailure(null)
    const result = await submitLead(
      {
        servicio,
        nombre: nombre.trim(),
        poblacion: '',
        email: email.trim(),
        telefono: telefono.trim(),
        // Para que el equipo sepa cómo quiere que se le contacte, como en el diseño entregado
        descripcion: ['Contacto preferido: WhatsApp.', idea.trim()].filter(Boolean).join('\n'),
        company_website: trap,
        consent_given: true,
      },
      { consentTextVersion: LANDING_CONSENT_VERSION },
    )
    setSending(false)

    if (result.ok) {
      trackEvent('generate_lead', { service: servicio ?? 'unspecified' })
      navigate('/gracias')
      return
    }
    trackEvent('form_error')
    setFailure(result.reason === 'invalid' ? 'invalid' : 'send')
  }

  const ideaClass =
    idea.length >= IDEA_MAX ? q.counterLimit : idea.length >= IDEA_MAX * 0.85 ? q.counterWarn : ''

  return (
    <dialog ref={ref} className={s['quote-dialog']} aria-label="Solicitar presupuesto" {...dialogProps}>
      <div className={s['dialog-content']}>
        <button type="button" className={s['dialog-close']} onClick={onClose} aria-label="Cerrar formulario">
          <Icon name="close" />
        </button>

        <p className={s.eyebrow}>HABLEMOS DE TU PROYECTO</p>
        <div className={q.progress} aria-hidden="true">
          {Array.from({ length: TOTAL_STEPS }, (_, i) => (
            <div key={i} className={q.bar}>
              <span style={{ width: i <= step ? '100%' : '0%' }} />
            </div>
          ))}
        </div>

        {step === 0 && (
          <div key="service" className={q.step}>
            <h2 className={q.title}>¿Sobre qué te gustaría recibir presupuesto?</h2>
            <div className={q.options} role="group" aria-label="Tipo de reforma">
              {QUOTE_SERVICES.map((option, i) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={servicio === option.id}
                  className={`${q.option} ${servicio === option.id ? q.optionOn : ''} ${
                    i === QUOTE_SERVICES.length - 1 ? q.span2 : ''
                  }`}
                  onClick={() => chooseService(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className={q.actions}>
              <button
                type="button"
                className={s.button}
                disabled={!servicio}
                onClick={() => goTo(1)}
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div key="idea" className={q.step}>
            <button type="button" className={q.back} onClick={() => goTo(0)}>
              ‹ Atrás
            </button>
            <h2 className={q.title}>Cuéntanos brevemente cuál es tu idea</h2>
            <p className={s['dialog-lead']}>
              Este texto se incluirá en tu solicitud, para que podamos entender mejor tu proyecto.
            </p>
            <div className={`${s.field} ${q.ideaField}`}>
              <label className={q.srOnly} htmlFor="quote-idea">Tu idea</label>
              <textarea
                id="quote-idea"
                rows={5}
                maxLength={IDEA_MAX}
                value={idea}
                autoFocus
                placeholder="Ej: quiero reformar la cocina, cambiar la distribución y poner una isla..."
                onChange={(e) => {
                  markStarted()
                  setIdea(e.target.value)
                }}
              />
              <div className={`${q.counter} ${ideaClass}`}>
                {idea.length}/{IDEA_MAX}
              </div>
            </div>
            <div className={q.actions}>
              <button type="button" className={s.button} onClick={() => goTo(2)}>
                Continuar
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form key="contact" className={q.step} onSubmit={handleSubmit} noValidate>
            <button type="button" className={q.back} onClick={() => goTo(1)}>
              ‹ Atrás
            </button>
            <h2 className={q.title}>¿Cuál es tu nombre?</h2>
            <p className={s['dialog-lead']}>
              Te escribiremos por WhatsApp para hablar de tu reforma. Gratis y sin compromiso.
            </p>

            <div className={`${s.field} ${q.contactFirst}`}>
              <label htmlFor="quote-nombre">Nombre</label>
              <input
                id="quote-nombre"
                name="nombre"
                autoComplete="name"
                placeholder="¿Cómo te llamas?"
                maxLength={100}
                value={nombre}
                autoFocus
                aria-invalid={attempted && !valid.nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
            <div className={s.field}>
              <label htmlFor="quote-telefono">Tu número de WhatsApp</label>
              <input
                id="quote-telefono"
                name="telefono"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="612 345 678"
                maxLength={24}
                value={telefono}
                aria-invalid={attempted && !valid.telefono}
                onChange={(e) => setTelefono(e.target.value)}
              />
            </div>
            <div className={s.field}>
              <label htmlFor="quote-email">
                Correo electrónico <span className={q.optional}>(opcional)</span>
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="tu@email.com"
                maxLength={180}
                value={email}
                aria-invalid={attempted && !valid.email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={s.honeypot} aria-hidden="true">
              <label htmlFor="company_website">Deja este campo vacío</label>
              <input
                id="company_website"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
              />
            </div>

            <label className={s.consent}>
              <input
                type="checkbox"
                name="consent_given"
                checked={consent}
                aria-invalid={attempted && !consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                He leído la{' '}
                <a href="/privacidad" target="_blank" rel="noopener">
                  política de privacidad
                </a>{' '}
                y acepto que Arquelia me contacte por WhatsApp para atender mi solicitud.
              </span>
            </label>

            {attempted && !allValid && (
              <p className={s['form-error']} role="alert">
                {!valid.nombre && 'Escribe tu nombre. '}
                {!valid.telefono && 'Introduce un teléfono válido de entre 9 y 15 cifras. '}
                {!valid.email && 'Revisa el correo electrónico. '}
                {!valid.consent && 'Necesitamos que aceptes la política de privacidad para poder escribirte.'}
              </p>
            )}
            {failure && (
              <p className={s['form-error']} role="alert">
                {failure === 'invalid'
                  ? 'Revisa los datos: hacen falta tu nombre y un teléfono válido.'
                  : 'No hemos podido confirmar el envío. Inténtalo de nuevo o escríbenos por WhatsApp. Tus datos siguen aquí.'}{' '}
                {failure === 'send' && (
                  <WhatsAppLink className={q.errorLink}>Escribir al {WHATSAPP_LABEL}</WhatsAppLink>
                )}
              </p>
            )}

            <button type="submit" className={`${s.button} ${s['submit-button']}`} disabled={sending}>
              {sending ? 'Enviando tu solicitud…' : 'Solicitar presupuesto'}
            </button>
            <p className={s['form-footnote']}>Solo usaremos tus datos para responder a esta solicitud.</p>
          </form>
        )}
      </div>
    </dialog>
  )
}
