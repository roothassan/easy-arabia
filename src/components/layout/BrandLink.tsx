import { site } from '../../config/site'

export function BrandLink({
  home,
  homeLabel,
  inverse = false,
  showLogo = false,
}: {
  home: string
  homeLabel: string
  inverse?: boolean
  showLogo?: boolean
}) {
  return (
    <a
      href={home}
      aria-label={`${site.companyName} · ${homeLabel}`}
      className={`inline-flex min-h-11 max-w-full items-center gap-2 sm:gap-3 ${inverse ? 'text-white' : 'text-brand'}`}
    >
      {showLogo && <img src={site.logoPath} alt="" width={1563} height={1563} className="size-11 shrink-0 rounded-control object-contain sm:size-14" />}
      <span lang="en" dir="ltr" className={`font-semibold ${showLogo ? 'max-w-24 text-sm leading-tight sm:max-w-none sm:text-base' : 'text-base'}`}>
        {site.companyName}
      </span>
    </a>
  )
}
