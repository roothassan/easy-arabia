import type { en } from '../../i18n/en'
import { whatsappLink } from '../../lib/whatsapp'
import { SocialIcon } from './SocialIcon'

export function FloatingWhatsApp({ content }: { content: typeof en }) {
  const href = whatsappLink(content)
  if (!href) return null

  return (
    <a
      href={href}
      aria-label={content.floatingBooking}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 inline-flex size-14 items-center justify-center gap-2 rounded-full border border-white/50 bg-brand text-white shadow-lg hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:px-4"
    >
      <SocialIcon platform="whatsapp" className="size-6 shrink-0" />
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">{content.floatingBooking}</span>
    </a>
  )
}
