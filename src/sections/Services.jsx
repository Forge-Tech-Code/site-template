import { useLang } from '../i18n'
import Reveal from '../components/Reveal'

export default function Services() {
  const { t } = useLang()
  return (
    <section id="services" className="bg-ground py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-heading">{t.services.heading}</h2>
        <Reveal className="mt-10">
          <ul className="grid md:grid-cols-3 gap-5">
            {t.services.items.map(({ title, text }) => (
              <li key={title} className="card">
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
