import Link from "next/link";
export default function NotFound() {
  return <main id="main-content" className="section wrap"><span className="eyebrow dark">404 · Page not found</span><h1 style={{ color: "#14583F", fontSize: "clamp(2.4rem, 6vw, 4rem)" }}>This page is not on our shelves.</h1><p className="muted">The page may have moved or the address may be incorrect. Explore the main sections to find what you need.</p><Link className="btn" href="/">Back to homepage</Link></main>;
}
