import { useEffect, useState } from 'react'
import { GENERAL_MESSAGE, waLink } from '../lib/whatsapp'
import WhatsAppIcon from './WhatsAppIcon'

/** Tombol chat melayang: muncul setelah hero, sembunyi saat grid produk / footer terlihat. */
export default function FloatingWA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const ids = ['top', 'produk', 'kontak']
    const visible = new Set<string>()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target.id)
        else visible.delete(e.target.id)
      }
      setShow(visible.size === 0)
    })
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <a
      href={waLink(GENERAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Kelvo via WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-navy py-3 pr-5 pl-4 font-bold text-cream ring-4 ring-beige/80 transition-[opacity,transform] duration-300 hover:bg-[#1a2d55] sm:right-6 sm:bottom-6 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-5 w-5 text-yellow" />
      Order
    </a>
  )
}
