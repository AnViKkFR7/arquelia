import s from './Landing.module.css'

export type IconName =
  | 'check'
  | 'home'
  | 'kitchen'
  | 'bath'
  | 'message'
  | 'plan'
  | 'tools'
  | 'location'
  | 'expand'
  | 'close'
  | 'whatsapp'

/** Sprite SVG: se pinta una sola vez (en `CampaignLayout`) y `Icon` lo referencia por id. */
export function IconSprite() {
  return (
    <svg className={s['icon-definitions']} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></symbol>
        <symbol id="i-home" viewBox="0 0 32 32"><path d="M4 14 16 4l12 10M7 12v16h18V12M13 28V18h6v10M3 28h26" /></symbol>
        <symbol id="i-kitchen" viewBox="0 0 32 32"><path d="M4 7h24v21H4zM4 16h24M16 16v12M9 10v3m14-3v3M11 20v3m10-3v3M4 4h24" /></symbol>
        <symbol id="i-bath" viewBox="0 0 32 32"><path d="M3 16h26v4a8 8 0 0 1-8 8H11a8 8 0 0 1-8-8ZM6 16V7a4 4 0 0 1 8 0M11 9h6M8 28v2m16-2v2" /></symbol>
        <symbol id="i-message" viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z" /></symbol>
        <symbol id="i-plan" viewBox="0 0 24 24"><path d="M8 4H5a2 2 0 0 0-2 2v14h18V6a2 2 0 0 0-2-2h-3M8 2h8v5H8zM7 12h10M7 16h6" /></symbol>
        <symbol id="i-tools" viewBox="0 0 24 24"><path d="m14 6 4 4M3 21l6-6M5 3l4 4-2 2-4-4ZM13 11l-2 2 8 8 2-2ZM15 3a6 6 0 0 0-7 7l4 4a6 6 0 0 0 9-7l-4 4-4-4 4-4Z" /></symbol>
        <symbol id="i-location" viewBox="0 0 24 24">
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </symbol>
        <symbol id="i-expand" viewBox="0 0 24 24"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5" /></symbol>
        <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6" /></symbol>
        <symbol id="i-whatsapp" viewBox="0 0 24 24">
          {/* Logo oficial de WhatsApp: va relleno, no a trazo como el resto de iconos */}
          <path
            fill="currentColor"
            stroke="none"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
          />
        </symbol>
      </defs>
    </svg>
  )
}

interface IconProps {
  name: IconName
  className?: string
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg className={className ?? s.icon} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  )
}
