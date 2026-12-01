import type { en } from '../../i18n/en'
import { whatsappLink, type Ride } from '../../lib/whatsapp'
import { serviceLabel } from '../../i18n/serviceLabel'
import { actionStyles } from './actionStyles'

export function WhatsAppButton({
  content,
  ride,
  label = content.chatOnWhatsApp,
  unavailableLabel = content.whatsappUnavailable,
  tone = 'brand',
}: {
  content: typeof en
  ride?: Ride
  label?: string
  unavailableLabel?: string
  tone?: 'brand' | 'light'
}) {
  const href = whatsappLink(content, ride)

  if (!href) {
    return (
      <button disabled className={`${actionStyles} border border-line bg-surface text-ink`}>
        {unavailableLabel}
      </button>
    )
  }

  return (
    <a
      href={href}
      aria-label={ride ? `${label} · ${serviceLabel(ride.service, content)}` : undefined}
      className={`${actionStyles} ${tone === 'light' ? 'bg-white text-brand hover:bg-surface' : 'bg-brand text-white hover:bg-brand-hover'}`}
    >
      {label}
    </a>
  )
}
