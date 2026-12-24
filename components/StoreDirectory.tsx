"use client";
import { useState } from "react";
import { sampleStores } from "@/lib/site-data";

export default function StoreDirectory() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("All sample areas");
  const areas = ["All sample areas", ...sampleStores.map(store => store.area)];
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filtered = sampleStores.filter(store => {
    const matchesArea = area === "All sample areas" || store.area === area;
    const searchableText = `${store.name} ${store.area}`.toLocaleLowerCase();
    return matchesArea && searchableText.includes(normalizedQuery);
  });
  return <>
    <div className="search">
      <label htmlFor="store-search">Search stores<input id="store-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by store name or area" autoComplete="off" /></label>
      <label htmlFor="store-area">Filter by area<select id="store-area" value={area} onChange={event => setArea(event.target.value)}>{areas.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
    </div>
    <p className="muted">The entries below are fictional samples used to demonstrate the directory. Please do not use them as real-world locations.</p>
    <div className="grid" aria-live="polite">{filtered.map(store => <article className="card store-card" key={store.name}><span className="sample">ILLUSTRATIVE SAMPLE — NOT A REAL STORE</span><h3>{store.name}</h3><p className="muted">{store.area}</p><p className="muted">{store.note}</p></article>)}</div>
    {filtered.length === 0 && <p role="status" className="card" aria-live="polite">No sample stores match your search. Try another name or select all sample areas.</p>}
  </>;
}
