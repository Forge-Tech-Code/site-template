import { site } from '../siteInfo'
import { useLang } from '../i18n'

export default function Hero() {
  const { t } = useLang()
  return (
    <section id="home" className="bg-ground pt-32 sm:pt-44 pb-20 sm:pb-28">
      <div className="wrap">
        <h1 className="label">{site.name}</h1>
        <p className="mt-5 max-w-3xl font-display font-semibold leading-tight" style={{ fontSize: 'clamp(2.25rem, 6vw, 4rem)' }}>
          {t.hero.tagline}
        </p>
        <p className="lede mt-6 max-w-xl">{t.hero.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn-primary">{t.hero.cta}</a>
          <a href="#services" className="btn-ghost">{t.hero.secondary}</a>
        </div>
      </div>
    </section>
  )
}
