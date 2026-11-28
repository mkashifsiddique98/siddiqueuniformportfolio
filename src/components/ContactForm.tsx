import { useState, type FormEvent } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../config'

export default function ContactForm() {
  const [preparedUrl, setPreparedUrl] = useState('')
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const fields = [['Institution / company', 'institution'], ['Uniform type', 'uniform'], ['Estimated quantity', 'quantity'], ['Phone / WhatsApp', 'phone'], ['Additional details', 'message']]
    const message = ['Hello Siddique Uniforms, I would like to request a uniform quote.', '', ...fields.map(([label, key]) => `${label}: ${String(form.get(key) || 'Not provided').trim()}`)].join('\n')
    const url = whatsappUrl(message)
    setPreparedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="form-heading"><span className="form-icon"><MessageCircle size={22} /></span><div><h3>Request a quick quote</h3><p>Tell us what you need. We will take it from there.</p></div></div>
    <div className="form-grid">
      <label>Institution / Company Name <span>*</span><input name="institution" required placeholder="e.g. Your school or company" /></label>
      <label>Uniform Type <span>*</span><select name="uniform" required defaultValue=""><option value="" disabled>Select uniform type</option><option>School & College Uniforms</option><option>Factory & Industrial Workwear</option><option>Security & Corporate Uniforms</option><option>Custom Sweaters & Blazers</option><option>Other</option></select></label>
      <label>Estimated Quantity <span>*</span><input name="quantity" type="number" min="1" step="1" required placeholder="e.g. 100" /></label>
      <label>Phone / WhatsApp <span>*</span><input name="phone" type="tel" required minLength={7} placeholder="Your contact number" autoComplete="tel" /></label>
      <label className="form-full">Additional Details <small>(optional)</small><textarea name="message" rows={3} placeholder="Colours, sizes, fabric or anything else we should know" /></label>
    </div>
    <button className="button button-primary form-submit" type="submit"><MessageCircle size={18} /> Request Bulk Quote <ArrowRight size={16} /></button>
    <p className="form-note">Your message opens in WhatsApp for you to review and send.</p>
    {preparedUrl && <p className="form-note" role="status">If WhatsApp did not open, <a href={preparedUrl} target="_blank" rel="noreferrer">open your prepared enquiry</a>.</p>}
  </form>
}
