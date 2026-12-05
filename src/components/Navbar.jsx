import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS, telLink } from '../config'
import { PhoneIcon } from './Icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="logo" aria-label={`${BUSINESS.name} home`}>
          <span className="logo__mark" aria-hidden="true">✦</span>
          <span>{BUSINESS.short}<small> Home Care</small></span>
        </Link>
        <a href={telLink} className="btn btn--sm" aria-label="Call us"><PhoneIcon size={18} /> <span className="nav__num">{BUSINESS.phoneDisplay}</span></a>
      </div>
    </header>
  )
}
