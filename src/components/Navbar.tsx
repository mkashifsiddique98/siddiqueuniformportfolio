import { useState } from 'react'
import { ArrowUpRight, Menu, MessageCircle, MoonStar, X } from 'lucide-react'
import { generalEnquiry } from '../config'

const links = [
  ['Home', '#home'],
  ['School Uniforms', '#products'],
  ['Factory & Security', '#products'],
  ['Quality Standards', '#quality'],
  ['Contact', '#bulk'],
  ['Location', '#location'],
]

export function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Siddique Uniforms home">
    <span className="brand-mark" aria-hidden="true"><span>SU</span><MoonStar size={12} strokeWidth={1.5} /></span>
    <span className="brand-copy"><strong>SIDDIQUE UNIFORM</strong><small>KARIANWALA</small></span>
  </a>
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="container nav-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <a className="nav-cta" href={generalEnquiry} target="_blank" rel="noreferrer"><MessageCircle size={17} /> 0308-6139401 <ArrowUpRight size={14} /></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}
      <a className="mobile-whatsapp" href={generalEnquiry} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><MessageCircle size={17} /> WhatsApp: 0308-6139401</a>
    </nav>}
  </header>
}
