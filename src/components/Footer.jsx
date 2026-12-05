import { BUSINESS, telLink } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p><strong>{BUSINESS.name}</strong> · Home, office &amp; after-construction cleaning · Colombo</p>
        <p>{BUSINESS.days} · {BUSINESS.hours}</p>
        <p><a href={telLink}>Call {BUSINESS.phoneDisplay}</a></p>
        <p className="footer__copy">© {new Date().getFullYear()} {BUSINESS.name}</p>
      </div>
    </footer>
  )
}
