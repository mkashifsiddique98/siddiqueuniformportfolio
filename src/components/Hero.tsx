import { ArrowDown, ArrowRight, BadgeCheck, Factory, GraduationCap, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { generalEnquiry } from '../config'
import schoolUniforms from '../assets/pakistani-school-uniforms.jpg'
import professionalUniforms from '../assets/professional-uniforms.jpg'

export default function Hero() {
  const reducedMotion = useReducedMotion()
  return <section className="hero" id="home"><div className="container hero-grid">
    <motion.div className="hero-copy" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="hero-badge"><BadgeCheck size={16} /> TRUSTED UNIFORM MANUFACTURERS IN KARIANWALA</div>
      <p className="hero-urdu" lang="ur" dir="rtl">صدیق یونیفارم کڑیانوالہ</p>
      <h1>Premium School, College &amp; <span>Industrial Uniform</span> Manufacturers.</h1>
      <p className="hero-lead">Build Trust with Premium Quality and Service. Your Satisfaction, Our Priority.</p>
      <p className="hero-description">From individual essentials to institution-wide orders, discover considered uniform solutions for retail and wholesale.</p>
      <div className="hero-actions"><a className="button button-primary" href={generalEnquiry} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Get Bulk Quote on WhatsApp <ArrowRight size={16} /></a><a className="button button-outline" href="#products">View Catalog <ArrowDown size={16} /></a></div>
      <div className="hero-proof"><span><span className="proof-dot" /> RETAIL &amp; WHOLESALE</span><i /><span>MADE FOR YOUR REQUIREMENTS</span></div>
    </motion.div>
    <div className="hero-showcase">
      <div className="showcase-frame">
        <div className="showcase-main"><img src={schoolUniforms} alt="Illustration of Pakistani students wearing school uniforms" /><div className="showcase-caption"><GraduationCap size={18} /><span>FOR THE CLASSROOM<small>School &amp; college uniforms</small></span></div></div>
        <div className="showcase-side"><img src={professionalUniforms} alt="Illustration of industrial, security and corporate uniforms" /><div className="showcase-caption"><Factory size={18} /><span>FOR THE WORKPLACE<small>Industrial &amp; team wear</small></span></div></div>
      </div>
      <div className="showcase-note"><BadgeCheck size={21} /><span>MADE WITH CARE<small>From Karianwala, for your team.</small></span></div>
    </div>
  </div></section>
}
