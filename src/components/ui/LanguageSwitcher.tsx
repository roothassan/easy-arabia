import { useEffect, useState } from 'react'
import { actionStyles } from './actionStyles'

export function LanguageSwitcher({ arabic, label, accessibleLabel }: { arabic: boolean; label: string; accessibleLabel: string }) {
  const language = arabic ? 'en' : 'ar'
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  return (
    <a
      href={`${arabic ? '/' : '/ar/'}${hash}`}
      hrefLang={language}
      aria-label={accessibleLabel}
      className={`${actionStyles} gap-2 border border-line text-brand hover:border-brand hover:bg-surface`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3.5 12h17" />
      </svg>
      <span lang={language} dir={arabic ? 'ltr' : 'rtl'}>{label}</span>
    </a>
  )
}
