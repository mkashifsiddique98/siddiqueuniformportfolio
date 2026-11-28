import { useEffect, useState } from 'react'
import { ArrowRight, Clock3, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { DIRECTIONS_URL, generalEnquiry, MAP_EMBED_URL, MAPS_URL, STORE_ADDRESS } from '../config'

export default function LocationSection() {
  const [mapStatus, setMapStatus] = useState<'loading' | 'loaded' | 'delayed'>('loading')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMapStatus((status) => status === 'loading' ? 'delayed' : status)
    }, 15000)
    return () => window.clearTimeout(timer)
  }, [])

  return <section className="section location-section" id="location" aria-labelledby="location-heading">
    <div className="container location-grid">
      <div className="location-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> FIND US IN KARIANWALA</div>
        <h2 id="location-heading">Visit Our Store.</h2>
        <p>Visit Siddique Uniform Centre to discuss uniforms for your school, institution or team.</p>
        <div className="location-details">
          <div><span className="location-detail-icon"><MapPin size={20} /></span><div><strong>Our address</strong><span>{STORE_ADDRESS}</span><span className="location-urdu" lang="ur" dir="rtl">سراں مارکیٹ، کڑیانوالہ</span></div></div>
          <div><span className="location-detail-icon"><Phone size={20} /></span><div><strong>Call or WhatsApp</strong><a href="tel:+923086139401">0308-6139401</a></div></div>
          <div><span className="location-detail-icon"><Clock3 size={20} /></span><div><strong>Opening hours</strong><span>Contact us to confirm current hours.</span></div></div>
        </div>
        <div className="location-actions">
          <a className="button button-primary" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer"><Navigation size={17} /> Get Directions <ArrowRight size={16} /></a>
          <a className="button button-outline" href={generalEnquiry} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp Us</a>
        </div>
      </div>
      <div className="location-map-card">
        <div className="location-map">
          {mapStatus !== 'loaded' && <div className="location-map-status" role="status">{mapStatus === 'loading' ? 'Loading Google Maps…' : 'The map is taking longer than expected. Use the link below to open Google Maps.'}</div>}
          <iframe
            title="Google map showing Siddique Uniform Centre in Karianwala"
            src={MAP_EMBED_URL}
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setMapStatus('loaded')}
            onError={() => setMapStatus('delayed')}
          />
        </div>
        <div className="location-map-footer"><span><MapPin size={17} /> Siddique Uniform Centre</span><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowRight size={15} /></a></div>
        <p className="location-map-help">Map not displaying? <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Open the verified Google listing.</a></p>
      </div>
    </div>
  </section>
}
