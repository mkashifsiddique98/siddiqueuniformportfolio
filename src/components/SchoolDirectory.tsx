import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, GraduationCap, MapPin, Search, SlidersHorizontal, X } from 'lucide-react'
import { schoolAreas, schools, type School } from '../data/schools'

function SchoolCard({ school }: { school: School }) {
  return <article className={`school-card ${school.featured ? 'school-card-featured' : ''}`}>
    <div className="school-card-top"><span className="school-icon"><GraduationCap size={21} strokeWidth={1.6} /></span>{school.isPartner && <span className="partner-label">CONFIRMED PARTNER</span>}{school.featured && !school.isPartner && <span className="school-feature-star">✦</span>}</div>
    <h3>{school.name}</h3>
    <div className="school-card-bottom"><span><MapPin size={14} /> {school.area}</span><ArrowRight size={16} /></div>
  </article>
}

export default function SchoolDirectory() {
  const [query, setQuery] = useState('')
  const [area, setArea] = useState('All areas')
  const [showAll, setShowAll] = useState(false)
  const filtered = useMemo(() => schools.filter((school) =>
    (area === 'All areas' || school.area === area) &&
    `${school.name} ${school.area}`.toLowerCase().includes(query.trim().toLowerCase()),
  ), [area, query])
  const isFiltering = area !== 'All areas' || query.trim() !== ''
  const displayed = isFiltering || showAll ? filtered : filtered.filter((school) => school.featured)
  const groups = schoolAreas.map((name) => ({
    name,
    schools: displayed.filter((school) => school.area === name).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))),
  })).filter((group) => group.schools.length > 0)

  return <section className="section schools-section" id="schools">
    <div className="container">
      <div className="section-heading schools-heading">
        <div><div className="eyebrow"><span className="eyebrow-line" /> OUR LOCAL COMMUNITY</div><h2>Schools in Our<br /><em>Service Area.</em></h2></div>
        <div className="heading-side"><p>Supporting educational institutions with quality school uniform solutions across Tanda and surrounding communities.</p><span className="listing-note"><span /> A DIRECTORY OF SCHOOLS IN OUR COVERAGE AREA</span></div>
      </div>
      <div className="directory-bar">
        <div className="directory-title"><span className="directory-icon"><GraduationCap size={21} /></span><div><strong>Explore schools near you</strong><small>{schools.length} schools listed across our service area</small></div></div>
        <div className="directory-controls">
          <label className="search-field"><Search size={18} /><span className="sr-only">Search schools</span><input type="search" placeholder="Search schools..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <label className="select-field"><SlidersHorizontal size={17} /><span className="sr-only">Filter by area</span><select value={area} onChange={(event) => setArea(event.target.value)}><option>All areas</option>{schoolAreas.map((name) => <option key={name}>{name}</option>)}</select></label>
        </div>
      </div>
      <div className="directory-meta"><span>{isFiltering ? `${filtered.length} ${filtered.length === 1 ? 'SCHOOL' : 'SCHOOLS'} FOUND` : showAll ? 'ALL SCHOOLS' : 'FEATURED SCHOOLS'}</span><span>EXPLORE BY AREA <ArrowDown size={13} /></span></div>
      {groups.length ? groups.map((group) => <div className="school-group" key={group.name}>
        <div className="area-heading"><span><MapPin size={15} /> {group.name}</span><i /></div>
        <div className="school-grid">{group.schools.map((school) => <SchoolCard school={school} key={`${school.area}-${school.name}`} />)}</div>
      </div>) : <div className="empty-state"><Search size={24} /><strong>No schools found</strong><p>Try a different school name or area.</p><button onClick={() => { setArea('All areas'); setQuery('') }}><X size={15} /> Clear filters</button></div>}
      {!isFiltering && <div className="directory-more"><button className="button button-dark-outline" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show Featured Schools' : `Show All ${schools.length} Schools`} <ArrowRight size={16} /></button><p>School listings indicate our service area, not confirmed customer relationships.</p></div>}
      {isFiltering && <p className="directory-disclaimer">School listings indicate our service area, not confirmed customer relationships.</p>}
    </div>
  </section>
}
