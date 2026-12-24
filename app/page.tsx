import Link from "next/link";
import { brand, departments, sampleStores } from "@/lib/site-data";

export default function Home() {
  return <main id="main-content">
    <section className="hero"><div className="wrap hero-grid"><div>
      <span className="eyebrow">{brand.group}</span>
      <h1>{brand.tagline}</h1>
      <p>{brand.description}</p>
      <div className="actions"><Link className="btn" href="/stores/">Find a store ↗</Link><Link className="btn secondary" href="/departments/">Explore departments</Link></div>
    </div><div className="hero-photo"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=90" alt="Fresh produce and colourful vegetables in a grocery market" width="1200" height="900" fetchPriority="high" /><span>Everyday goodness, all in one place</span></div></div></section>

    <section className="section"><div className="wrap"><div className="section-head"><span className="eyebrow dark">Explore our departments</span><h2>Everyday essentials, thoughtfully brought together.</h2><p className="muted">From fresh produce to home care, explore the six core departments that shape the Ashritha Supermarket experience.</p></div>
      <div className="grid department-grid">{departments.map(d => <article className="card department-card" key={d.slug}><img className="department-photo" src={d.image} alt={d.alt} width="900" height="620" loading="lazy" /><div className="department-copy"><h3>{d.name}</h3><p className="muted">{d.description}</p></div></article>)}</div>
      <div className="section-action"><Link className="text-link" href="/departments/">Discover all departments →</Link></div>
    </div></section>

    <section className="band"><div className="wrap feature-grid"><div><span className="eyebrow dark">A welcoming store visit</span><h2>Make everyday shopping feel simple.</h2><p className="muted">Explore the departments, discover kitchen inspiration and find the information you need before visiting a store.</p><Link className="btn" href="/experience/">Explore the experience</Link></div><div className="feature-list"><article><span>01</span><div><h3>Explore with ease</h3><p className="muted">A clear view of the departments and everyday essentials.</p></div></article><article><span>02</span><div><h3>Plan your visit</h3><p className="muted">Use the store directory to review available location information.</p></div></article><article><span>03</span><div><h3>Stay connected</h3><p className="muted">Find customer assistance guidance and verified contact details when published.</p></div></article></div></div></section>

    <section className="section"><div className="wrap"><div className="section-head"><span className="eyebrow dark">Featured store directory</span><h2>Find your neighbourhood store.</h2><p className="muted">Explore the directory. These sample entries demonstrate the layout only and are not real locations.</p></div><div className="grid featured-stores">{sampleStores.map((store,index)=><article className="card" key={store.name}><span className="sample">ILLUSTRATIVE SAMPLE</span><h3>{store.name}</h3><p className="muted">{store.area}</p><p className="muted">Official address and opening hours pending business verification.</p></article>)}</div><div className="section-action"><Link className="text-link" href="/stores/">View store directory →</Link></div></div></section>

    <section className="section"><div className="wrap visit-panel"><div><span className="eyebrow dark">Find Ashritha</span><h2>Your next everyday stop starts here.</h2><p className="muted">Browse the store directory for location information. Store listings are clearly identified as illustrative samples until official details are supplied.</p></div><div className="actions"><Link className="btn" href="/stores/">Explore stores ↗</Link><Link className="btn outline" href="/contact/">Contact & assistance</Link></div></div></section>
  </main>;
}
