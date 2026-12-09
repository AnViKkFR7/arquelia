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
          <path d="M20.5 3.5a11 11 0 0 0-17.3 13L2 22l5.6-1.5a11 11 0 0 0 12.9-17Z" />
          <path d="M8 7c-.8 0-1.4 1.2-1.1 2.4.5 2.7 4.4 6.7 7.3 7 .9.2 2.7-.7 2.8-1.5 0-.5-2.5-1.8-2.9-1.6l-1 1.1a10 10 0 0 1-3.7-3.6l.9-1.1C10.5 9.2 9.1 7 8 7Z" />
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
