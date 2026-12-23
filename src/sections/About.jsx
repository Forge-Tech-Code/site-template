import { useLang } from '../i18n'
import Reveal from '../components/Reveal'

export default function About() {
  const { t } = useLang()
  return (
    <section id="about" className="bg-band py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-heading">{t.about.heading}</h2>
        <Reveal className="mt-6 max-w-2xl space-y-4">
          {t.about.paragraphs.map((p) => <p key={p} className="lede">{p}</p>)}
        </Reveal>
      </div>
    </section>
  )
}
