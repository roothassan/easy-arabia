import type { en } from '../../i18n/en'
import { whatsappLink } from '../../lib/whatsapp'

export function FloatingWhatsApp({ content }: { content: typeof en }) {
  const href = whatsappLink(content)
  if (!href) return null

  return (
    <a
      href={href}
      aria-label={content.floatingBooking}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 inline-flex size-14 items-center justify-center gap-2 rounded-full border border-white/50 bg-brand text-white shadow-lg hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:px-4"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="currentColor">
        <path d="M12 2a9.9 9.9 0 0 0-8.56 14.86L2 22l5.28-1.38A9.96 9.96 0 1 0 12 2Zm0 18.22a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-3.13.82.83-3.05-.2-.31A8.28 8.28 0 1 1 12 20.22Zm4.55-6.18c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.55.12-.17.25-.65.8-.8.97-.14.17-.28.19-.53.06-.25-.12-1.05-.38-2-1.23-.74-.65-1.24-1.46-1.38-1.71-.15-.25-.02-.38.1-.5.12-.11.25-.29.37-.44.13-.14.17-.24.25-.41.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.23.24-.87.84-.87 2.06 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.47-.28Z" />
      </svg>
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">{content.floatingBooking}</span>
    </a>
  )
}
