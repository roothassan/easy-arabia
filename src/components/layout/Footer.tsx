import { site } from '../../config/site'
import type { en } from '../../i18n/en'
import { whatsappLink } from '../../lib/whatsapp'
import { sectionWidth } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'
import { BrandLink } from './BrandLink'

const linkStyles = 'inline-flex min-h-11 items-center text-white/90 underline-offset-4 hover:text-white hover:underline'

export function Footer({ home, content }: { home: string; content: typeof en }) {
  const { email, phone } = site.contact
  const { footer, nav } = content
  const chatLink = whatsappLink(content)
  const navigation = [
    { href: '#book', label: nav.book },
    { href: '#routes', label: nav.prices },
    { href: '#vehicles', label: nav.vehicles },
    { href: '#faq', label: nav.faq },
  ]
  const socialLinks = [
    { platform: 'instagram', href: site.social.instagram, label: footer.instagram },
    { platform: 'facebook', href: site.social.facebook, label: footer.facebook },
  ] as const
  const configuredSocialLinks = socialLinks.filter(({ href }) => href)

  return (
    <footer className="bg-brand text-white [--focus-color:white]">
      <div className={sectionWidth}>
        <div className="grid gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_minmax(0,1.2fr)_0.75fr] lg:py-12">
          <div>
            <BrandLink home={home} homeLabel={content.home} inverse />
            <p className="mt-2 max-w-[36ch] text-sm text-white/90">{footer.description}</p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              {content.availability}
            </p>
          </div>
          <nav aria-labelledby="footer-navigation">
            <h2 id="footer-navigation" className="font-semibold">{footer.navigation}</h2>
            <ul className="mt-2 text-sm">
              {navigation.map(({ href, label }) => (
                <li key={href}><a href={href} className={linkStyles}>{label}</a></li>
              ))}
            </ul>
          </nav>
          {(email || chatLink || phone) && (
            <div className="min-w-0">
              <h2 className="font-semibold">{footer.contact}</h2>
              <address className="mt-2 text-sm not-italic">
                <ul>
                  {email && <li><a href={`mailto:${email}`} className={linkStyles}><bdi dir="ltr" className="wrap-anywhere">{email}</bdi></a></li>}
                  {chatLink && (
                    <li>
                      <a href={chatLink} className={`${linkStyles} gap-2`}>
                        <SocialIcon platform="whatsapp" />
                        {content.chatOnWhatsApp}
                      </a>
                    </li>
                  )}
                  {phone && <li><a href={`tel:${phone}`} className={linkStyles}><bdi dir="ltr">{phone}</bdi></a></li>}
                </ul>
              </address>
            </div>
          )}
          {configuredSocialLinks.length > 0 && (
            <div>
              <h2 className="font-semibold">{footer.social}</h2>
              <ul className="mt-2 text-sm">
                {configuredSocialLinks.map(({ platform, href, label }) => (
                  <li key={platform}>
                    <a href={href} className={`${linkStyles} gap-2`}>
                      <SocialIcon platform={platform} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <p className="min-h-20 border-t border-white/25 py-4 pr-18 text-sm text-white/90 sm:pr-52">
          <bdi dir="ltr">© {new Date().getFullYear()} {site.companyName}</bdi>. {footer.rights}
        </p>
      </div>
    </footer>
  )
}
