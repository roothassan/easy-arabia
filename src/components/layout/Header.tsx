import { useRef, useState } from 'react'
import type { en } from '../../i18n/en'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { BrandLink } from './BrandLink'

export function Header({ arabic, content }: { arabic: boolean; content: typeof en }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const links = [
    { id: 'book', label: content.nav.book },
    { id: 'routes', label: content.nav.prices },
    { id: 'vehicles', label: content.nav.vehicles },
    { id: 'faq', label: content.nav.faq },
  ]

  return (
    <header
      className="border-b border-line bg-white"
      onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen && menuButton.current?.getClientRects().length) {
          setMenuOpen(false)
          menuButton.current.focus()
        }
      }}
    >
      <div dir="ltr" className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-2 px-3 py-3 sm:gap-x-4 sm:px-6">
        <BrandLink home={arabic ? '/ar/' : '/'} homeLabel={content.home} showLogo />
        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
          aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
          dir={arabic ? 'rtl' : 'ltr'}
          onClick={() => setMenuOpen(open => !open)}
          className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line px-3 text-sm font-semibold text-brand hover:bg-surface lg:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d={menuOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
          {content.nav.menu}
        </button>
        <nav
          id="header-navigation"
          aria-label={content.nav.label}
          className={`${menuOpen ? 'block' : 'hidden'} mt-3 w-full border-t border-line pt-2 lg:mt-0 lg:ms-auto lg:block lg:w-auto lg:border-0 lg:pt-0`}
        >
          <ul className="grid gap-y-1 lg:flex lg:flex-wrap lg:items-center lg:gap-x-6">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  dir={arabic ? 'rtl' : 'ltr'}
                  onClick={() => {
                    if (!menuOpen || !menuButton.current?.getClientRects().length) return
                    setMenuOpen(false)
                    document.getElementById(id)?.focus({ preventScroll: true })
                  }}
                  className="flex min-h-11 items-center rounded-control px-2 text-sm font-medium text-brand hover:bg-surface lg:inline-flex lg:px-0 lg:hover:bg-transparent lg:hover:underline"
                >
                  {label}
                </a>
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
