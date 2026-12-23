import { site } from '../siteInfo'
import { useLang } from '../i18n'
import Reveal from '../components/Reveal'
import SocialLinks from '../components/SocialLinks'

/** A row whose value is empty in src/siteInfo.js is not rendered. */
export default function Contact() {
  const { t } = useLang()
  const rows = [
    { label: t.contact.phone, value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, '')}` },
    { label: t.contact.email, value: site.email, href: `mailto:${site.email}` },
    { label: t.contact.address, value: [site.street, site.town].filter(Boolean).join(', ') },
  ].filter((row) => row.value)

  return (
    <section id="contact" className="bg-band py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-heading">{t.contact.heading}</h2>
        <p className="lede mt-4 max-w-2xl">{t.contact.lead}</p>
        {rows.length > 0 && (
          <Reveal className="mt-10">
            <dl className="grid md:grid-cols-3 gap-5">
              {rows.map(({ label, value, href }) => (
                <div key={label} className="card">
                  <dt className="label">{label}</dt>
                  <dd className="mt-2 font-semibold break-words">
                    {href ? <a href={href} className="text-accent underline underline-offset-4 hover:text-ink">{value}</a> : <address className="not-italic">{value}</address>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
        <SocialLinks className="mt-8" />
      </div>
    </section>
  )
}
