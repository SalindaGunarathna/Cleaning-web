import { useEffect, useState } from 'react'
import useSeo from '../useSeo'
import { BUSINESS, HERO_IMAGE, SERVICES, AREAS, telLink, waLink } from '../config'
import { PhoneIcon, WaIcon, CalendarIcon, ClockIcon, TagIcon, BucketIcon, CheckIcon } from '../components/Icons'

// Fades elements in as they scroll into view
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-visible')),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const WORDS = ['home', 'office', 'shop', 'new building', 'kitchen']

const INFO = [
  [CalendarIcon, 'Saturday, Sunday', '& all public holidays'],
  [ClockIcon, BUSINESS.hours, 'Pick a time that suits you'],
  [TagIcon, 'Reasonable charges', 'Price agreed before we start'],
  [BucketIcon, 'We bring supplies', 'Products & equipment included'],
]

export default function Home() {
  useSeo({
    title: `${BUSINESS.name} | Home, Office & After-Construction Cleaning in Colombo`,
    description:
      'Home, office and after-construction cleaning in Colombo on weekends and public holidays. Reasonable charges. Call or WhatsApp to book.',
    path: '/',
  })
  useReveal()

  const [word, setWord] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <img
          className="hero__img"
          src={HERO_IMAGE.small}
          srcSet={`${HERO_IMAGE.small} 800w, ${HERO_IMAGE.large} 1600w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="bubbles" aria-hidden="true">{Array.from({ length: 12 }).map((_, i) => <span key={i} />)}</div>
        <div className="sparkles" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <span key={i}>✦</span>)}</div>

        <div className="container hero__grid">
          <div className="hero__text">
            <p className="badge"><span className="badge__dot" />Weekends &amp; public holidays</p>
            <h1>
              A sparkling clean <span className="rotator" key={word}>{WORDS[word]}</span>
              <br />at a fair price.
            </h1>
            <p className="hero__lead">Homes, offices and after-construction cleaning across Colombo. Call us, tell us the place size, and get a price on the spot.</p>
            <div className="hero__ctas">
              <a href={telLink} className="btn btn--call"><PhoneIcon /> Call {BUSINESS.phoneDisplay}</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn--glass"><WaIcon /> WhatsApp</a>
            </div>
          </div>

          <aside className="hero__card">
            <h3>Book your clean</h3>
            <ul>
              {INFO.map(([Icon, title, sub]) => (
                <li key={title}>
                  <span className="hero__card-icon"><Icon /></span>
                  <div><strong>{title}</strong><small>{sub}</small></div>
                </li>
              ))}
            </ul>
            <a href={telLink} className="btn btn--brand btn--block"><PhoneIcon /> Call now</a>
          </aside>
        </div>

        <svg className="hero__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,50 C240,95 480,0 720,30 C960,60 1200,95 1440,40 L1440,90 L0,90 Z" />
        </svg>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="head reveal">
            <p className="eyebrow">Our services</p>
            <h2>What we clean</h2>
          </div>
          <div className="groups">
            {SERVICES.map((g, i) => (
              <div key={g.title} className="group reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s}><span className="services__check"><CheckIcon size={14} /></span>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="section section--tint">
        <div className="container">
          <div className="head reveal">
            <p className="eyebrow">Where we work</p>
            <h2>Areas we cover</h2>
          </div>
          <div className="areas reveal">
            {AREAS.map((a) => <span key={a} className="area">{a}</span>)}
          </div>
          <p className="note reveal">Not on the list? Call and ask.</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section cta">
        <div className="bubbles bubbles--soft" aria-hidden="true">{Array.from({ length: 6 }).map((_, i) => <span key={i} />)}</div>
        <div className="container reveal">
          <h2>Book your weekend clean</h2>
          <p className="cta__sub">Homes · Offices · After construction</p>
          <p>One call is all it takes.</p>
          <a href={telLink} className="cta__phone"><PhoneIcon size={24} /> {BUSINESS.phoneDisplay}</a>
        </div>
      </section>
    </>
  )
}
