import { telLink, waLink } from '../config'
import { PhoneIcon, WaIcon } from './Icons'

// Always-visible contact buttons: floating on desktop, bottom bar on mobile.
export default function ContactDock() {
  return (
    <div className="dock" role="complementary" aria-label="Contact us">
      <a href={telLink} className="dock__btn dock__call" aria-label="Call us">
        <PhoneIcon size={22} /><span>Call</span>
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="dock__btn dock__wa" aria-label="Chat on WhatsApp">
        <WaIcon size={22} /><span>WhatsApp</span>
      </a>
    </div>
  )
}
