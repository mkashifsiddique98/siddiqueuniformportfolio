import { ArrowRight, ArrowUpRight, BadgeCheck, Box, GraduationCap, MapPin, MessageCircle, Phone, Scissors, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import Navbar, { Brand } from './components/Navbar'
import Hero from './components/Hero'
import SchoolDirectory from './components/SchoolDirectory'
import ProductSection from './components/ProductSection'
import ContactForm from './components/ContactForm'
import LocationSection from './components/LocationSection'
import { DIRECTIONS_URL, generalEnquiry, MAPS_URL, STORE_ADDRESS } from './config'
import { serviceAreas } from './data/serviceAreas'

const reasons: { title: string; urdu: string; description: string; icon: LucideIcon }[] = [
  { title: 'Premium Quality Textiles', urdu: 'معیاری اور پائیدار کپڑا', description: 'Fabric choices considered for everyday wear and lasting presentation.', icon: ShieldCheck },
  { title: 'Expert Tailoring & Fit', urdu: 'بہترین فٹنگ', description: 'Careful tailoring for a smart, comfortable and consistent look.', icon: Scissors },
  { title: 'Affordable Wholesale & Retail Rates', urdu: 'مناسب اور رعایتی قیمتیں', description: 'Enquire about pricing tailored to your requirements.', icon: Box },
  { title: 'School & College Uniforms + Delivery', urdu: 'ہر قسم کے سکول/کالج یونیفارم', description: 'Discuss school uniform requirements and delivery availability with us.', icon: GraduationCap },
]

function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <Hero />
      <div className="trust-strip"><div className="container trust-inner"><span><BadgeCheck size={18} /> QUALITY-FIRST CRAFTSMANSHIP</span><span><Scissors size={18} /> CUSTOM UNIFORM SOLUTIONS</span><span><Box size={18} /> RETAIL &amp; WHOLESALE</span><a href="#bulk">LET'S WORK TOGETHER <ArrowRight size={15} /></a></div></div>
      <ProductSection />
      <section className="section why-section" id="quality"><div className="container">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE SIDDIQUE STANDARD</div><h2>Made with purpose. Worn with pride.</h2><p>From the first stitch to the final fit, we focus on the details that matter to your institution.</p></div><span className="quality-badge"><BadgeCheck size={19} /> QUALITY IN EVERY DETAIL</span></div>
        <div className="reasons-grid">{reasons.map(({ title, urdu, description, icon: Icon }, index) => <article className="reason" key={title}><div className="reason-top"><span className="reason-icon"><Icon size={24} strokeWidth={1.6} /></span><span>0{index + 1}</span></div><h3>{title}</h3><p className="reason-urdu" lang="ur" dir="rtl">{urdu}</p><p>{description}</p></article>)}</div>
      </div></section>
      <section className="section bulk-section" id="bulk"><div className="container bulk-grid">
        <div className="bulk-copy"><div className="eyebrow"><span className="eyebrow-line" /> WHOLESALE &amp; BULK MANUFACTURING</div><h2>Uniforms for your whole team, made simple.</h2><p>Outfitting a school, factory or security team? Share your requirements and let's create a uniform solution that works for you.</p>
          <div className="bulk-steps"><div><span>01</span><p><strong>Tell us what you need</strong>Share your uniform type, quantity and preferences.</p></div><div><span>02</span><p><strong>Discuss the details</strong>We'll talk through fabric, fit, pricing and timeline.</p></div><div><span>03</span><p><strong>Get your quote</strong>Connect directly with us on WhatsApp.</p></div></div>
          <a className="bulk-phone" href="tel:+923086139401"><Phone size={18} /><span>Prefer to talk?<strong>0308-6139401</strong></span><ArrowUpRight size={17} /></a>
        </div><ContactForm />
      </div></section>
      <LocationSection />
      <SchoolDirectory />
      <section className="coverage-section" id="coverage"><div className="container coverage-inner"><div><div className="eyebrow"><span className="eyebrow-line" /> ROOTED IN OUR COMMUNITY</div><h2>Serving Karianwala and beyond.</h2><p>Supporting schools, families and institutions throughout Gujrat and surrounding communities.</p></div><div className="area-list">{serviceAreas.map((area) => <span key={area}><MapPin size={13} /> {area}</span>)}</div></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-main">
      <div className="footer-brand"><Brand light /><p>Uniforms for schools, workplaces and the people who make every day matter.</p><span className="delivery-badge"><Truck size={16} /> Home &amp; institutional delivery · enquire with us</span></div>
      <div><h3>EXPLORE</h3><a href="#products">Uniform Categories</a><a href="#bulk">Bulk Manufacturing</a><a href="#quality">Quality Standards</a><a href="#schools">Schools in Our Area</a></div>
      <div><h3>VISIT US</h3><span><MapPin size={16} /> {STORE_ADDRESS}</span><p className="footer-urdu" lang="ur" dir="rtl">سراں مارکیٹ، کڑیانوالہ</p><a href={MAPS_URL} target="_blank" rel="noreferrer">View on Google Maps <ArrowUpRight size={14} /></a><a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></div>
      <div><h3>LET'S CONNECT</h3><a href="tel:+923086139401"><Phone size={16} /> 0308-6139401</a><a href={generalEnquiry} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp us</a><span>Business hours: enquire with us</span></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} SIDDIQUE UNIFORMS. ALL RIGHTS RESERVED.</span><span>PROUDLY SERVING OUR COMMUNITY IN GUJRAT.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
  </>
}

export default App
