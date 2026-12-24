"use client";
import { useMemo, useState } from "react";
const stores = [
  { name: "Demo Market A", area: "Sample area A", note: "Illustrative sample listing. Official address, opening hours and directions have not been supplied." },
  { name: "Demo Market B", area: "Sample area B", note: "Illustrative sample listing. Official address, opening hours and directions have not been supplied." }
];
export default function StoreDirectory() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("All sample areas");
  const areas = ["All sample areas", ...stores.map(store => store.area)];
  const filtered = useMemo(() => stores.filter(store => (area === "All sample areas" || store.area === area) && `${store.name} ${store.area}`.toLowerCase().includes(query.trim().toLowerCase())), [query, area]);
  return <>
    <div className="search"><label>Search stores<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by store name or area" /></label><label>Filter by area<select value={area} onChange={event => setArea(event.target.value)}>{areas.map(item => <option key={item} value={item}>{item}</option>)}</select></label></div>
    <p className="muted">The entries below are fictional samples used to demonstrate the directory. Please do not use them as real-world locations.</p>
    <div className="grid">{filtered.map(store => <article className="card store-card" key={store.name}><span className="sample">ILLUSTRATIVE SAMPLE — NOT A REAL STORE</span><h3>{store.name}</h3><p className="muted">{store.area}</p><p className="muted">{store.note}</p></article>)}</div>
    {filtered.length === 0 && <p role="status" className="card">No sample stores match your search. Try another name or select all sample areas.</p>}
  </>;
}