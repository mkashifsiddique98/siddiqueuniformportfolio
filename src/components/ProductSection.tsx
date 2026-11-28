import { useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../config'
import { categories, products, type Product, type ProductCategory } from '../data/products'

function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <div className="product-image"><img src={product.image} alt="" loading="lazy" /><span className="product-image-label">ILLUSTRATIVE IMAGE</span></div>
    <div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p>
      <div className="product-specs"><span>FABRIC <strong>{product.fabric}</strong></span><span>ORDERS <strong>Retail &amp; wholesale</strong></span></div>
      <a href={whatsappUrl(`Hello Siddique Uniforms, I would like to enquire about ${product.name}. Please share fabric options, minimum order and pricing.`)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Inquire on WhatsApp <ArrowRight size={15} /></a>
    </div>
  </article>
}

export default function ProductSection() {
  const [category, setCategory] = useState<ProductCategory>('All Uniforms')
  const visible = category === 'All Uniforms' ? products : products.filter((product) => product.category === category)
  return <section className="section products-section" id="products"><div className="container">
    <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> OUR UNIFORM COLLECTION</div><h2>One standard. Every setting.</h2><p>Thoughtful uniform solutions for classrooms, workplaces and the teams that keep them running.</p></div><a className="text-link" href="#bulk">NEED SOMETHING CUSTOM? <ArrowRight size={16} /></a></div>
    <div className="product-tabs" role="group" aria-label="Filter products by category">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="product-grid">{visible.map((product) => <ProductCard key={product.name} product={product} />)}</div>
    <p className="catalog-note">Fabric, sizes and minimum order quantities can be discussed when you enquire. Images are illustrative and may not show actual products.</p>
  </div></section>
}
