import type { en } from '../../i18n/en'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { BrandLink } from './BrandLink'

export function Header({ arabic, content }: { arabic: boolean; content: typeof en }) {
  const links = [
    { id: 'book', label: content.nav.book },
    { id: 'routes', label: content.nav.prices },
    { id: 'vehicles', label: content.nav.vehicles },
    { id: 'faq', label: content.nav.faq },
  ]

  return (
    <header className="border-b border-line bg-white">
      <div dir="ltr" className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-3 sm:gap-x-4 sm:px-6">
        <BrandLink home={arabic ? '/ar/' : '/'} homeLabel={content.home} showLogo />
        <nav aria-label={content.nav.label} className="w-full md:ms-auto md:w-auto">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-6">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} dir={arabic ? 'rtl' : 'ltr'} className="inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline">{label}</a>
              </li>
            ))}
            <li>
              <LanguageSwitcher arabic={arabic} label={content.switchLanguage} accessibleLabel={content.switchLanguageLabel} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
