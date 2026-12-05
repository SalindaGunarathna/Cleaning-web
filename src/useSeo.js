import { useEffect } from 'react'
import { BUSINESS } from './config'

// Sets per-page <title>, description and canonical URL.
export default function useSeo({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title
    const set = (selector, attr, value) => {
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
        if (selector.startsWith('link')) el.rel = 'canonical'
        else el.setAttribute(selector.includes('property') ? 'property' : 'name', selector.match(/"(.+)"/)[1])
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    set('link[rel="canonical"]', 'href', BUSINESS.site + path)
    window.scrollTo(0, 0)
  }, [title, description, path])
}
