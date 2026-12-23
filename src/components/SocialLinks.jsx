import { site } from '../siteInfo'

const icons = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  Facebook: (
    <path d="M14 22v-8.2h2.8l.5-3.3H14V8.4c0-1 .4-1.7 1.8-1.7h1.6V3.8c-.4-.1-1.4-.2-2.4-.2-2.6 0-4.2 1.5-4.2 4.3v2.6H8v3.3h2.8V22z" fill="currentColor" stroke="none" />
  ),
  // A map pin: the Google listing is where people find the business.
  Google: (
    <>
      <path d="M12 21.5s7-6.3 7-11.5a7 7 0 1 0-14 0c0 5.2 7 11.5 7 11.5z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
}

/** Social profiles, in display order. One with an empty link in siteInfo.js is left out. */
export const socials = [
  { name: 'Instagram', href: site.instagram },
  { name: 'Facebook', href: site.facebook },
  { name: 'Google', href: site.google },
].filter((s) => s.href)

function SocialIcon({ name, className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className}>
      {icons[name]}
    </svg>
  )
}

/** The round icon buttons in the contact section. */
export default function SocialLinks({ className = '', size = 'w-11 h-11' }) {
  if (!socials.length) return null
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ name, href }) => (
        <li key={name}>
          <a
            href={href}
            aria-label={name}
            className={`flex items-center justify-center rounded-full bg-accent text-card transition-colors duration-300 hover:bg-ink ${size}`}
          >
            <SocialIcon name={name} className="w-5 h-5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
