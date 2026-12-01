export type SocialPlatform = 'instagram' | 'facebook' | 'whatsapp'

export function SocialIcon({ platform, className = 'size-4 shrink-0' }: { platform: SocialPlatform; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      {platform === 'instagram' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.7" r="1.1" />
        </>
      )}
      {platform === 'facebook' && (
        <path d="M13.7 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.4c-.3 0-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.5H7V13h2.9v9z" />
      )}
      {platform === 'whatsapp' && (
        <path d="M12 2a9.9 9.9 0 0 0-8.56 14.86L2 22l5.28-1.38A9.96 9.96 0 1 0 12 2Zm0 18.22a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-3.13.82.83-3.05-.2-.31A8.28 8.28 0 1 1 12 20.22Zm4.55-6.18c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.55.12-.17.25-.65.8-.8.97-.14.17-.28.19-.53.06-.25-.12-1.05-.38-2-1.23-.74-.65-1.24-1.46-1.38-1.71-.15-.25-.02-.38.1-.5.12-.11.25-.29.37-.44.13-.14.17-.24.25-.41.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.23.24-.87.84-.87 2.06 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.47-.28Z" />
      )}
    </svg>
  )
}
