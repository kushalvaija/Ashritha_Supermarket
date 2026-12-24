import Link from "next/link";

const departments = [
  { icon: "🥬", title: "Fresh produce", text: "A colourful everyday selection of fruits and vegetables for home cooking." },
  { icon: "🌾", title: "Rice & pulses", text: "The pantry foundations behind familiar meals and everyday recipes." },
  { icon: "🥛", title: "Dairy", text: "Everyday dairy essentials for breakfasts, snacks and family meals." },
  { icon: "🫙", title: "Cooking essentials", text: "Kitchen staples, seasonings and ingredients that bring dishes together." },
  { icon: "🥨", title: "Snacks", text: "A little something for tea time, sharing and everyday cravings." },
  { icon: "🧼", title: "Home care", text: "Practical household essentials for keeping everyday spaces cared for." }
];

export default function Home() {
  return <main>
    <section className="hero"><div className="wrap hero-grid"><div>
      <span className="eyebrow">Part of Ashritha Group</span>
      <h1>Fresh everyday essentials, close to home.</h1>
      <p>Discover Ashritha Supermarket — a welcoming place to explore grocery departments, everyday essentials and the in-store experience.</p>
      <div className="actions"><Link className="btn" href="/stores/">Find a store ↗</Link><Link className="btn secondary" href="/departments/">Explore departments</Link></div>
    </div><div className="hero-art" role="img" aria-label="Illustration of fresh avocado, carrot and lemon"><span>🥑 🥕 🍋</span><small>Everyday goodness, all in one place</small></div></div></section>

    <section className="section"><div className="wrap"><div className="section-head"><span className="eyebrow dark">Explore our departments</span><h2>Everyday essentials, thoughtfully brought together.</h2><p className="muted">From fresh produce to home care, explore the six core departments that shape the Ashritha Supermarket experience.</p></div>
      <div className="grid">{departments.map(d => <article className="card department-card" key={d.title}><div className="symbol">{d.icon}</div><h3>{d.title}</h3><p className="muted">{d.text}</p></article>)}</div>
      <div className="section-action"><Link className="text-link" href="/departments/">Discover all departments →</Link></div>
    </div></section>

    <section className="band"><div className="wrap feature-grid"><div><span className="eyebrow dark">A welcoming store visit</span><h2>Make everyday shopping feel simple.</h2><p className="muted">Explore the departments, discover kitchen inspiration and find the information you need before visiting a store.</p><Link className="btn" href="/experience/">Explore the experience</Link></div><div className="feature-list"><article><span>01</span><div><h3>Explore with ease</h3><p className="muted">A clear view of the departments and everyday essentials.</p></div></article><article><span>02</span><div><h3>Plan your visit</h3><p className="muted">Use the store directory to review available location information.</p></div></article><article><span>03</span><div><h3>Stay connected</h3><p className="muted">Find customer assistance guidance and verified contact details when published.</p></div></article></div></div></section>

    <section className="section"><div className="wrap visit-panel"><div><span className="eyebrow dark">Find Ashritha</span><h2>Your next everyday stop starts here.</h2><p className="muted">Browse the store directory for location information. Store listings are clearly identified as illustrative samples until official details are supplied.</p></div><div className="actions"><Link className="btn" href="/stores/">Explore stores ↗</Link><Link className="btn outline" href="/contact/">Contact & assistance</Link></div></div></section>
  </main>;
}