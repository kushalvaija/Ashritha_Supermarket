"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { primaryNavigation } from "@/lib/site-data";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className="site-header"><div className="wrap nav">
      <Link className="brand-logo-link" href="/" aria-label="Ashritha Supermarket home" onClick={() => setOpen(false)}>
        <img className="brand-logo" src="/ashritha-wordmark.svg" alt="Ashritha Supermarket — Part of Ashritha Group" width="520" height="116" />
      </Link>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(v => !v)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setOpen(v => !v); } }}>{open ? "Close menu ×" : "Menu ☰"}</button>
      <nav id="primary-navigation" className={open ? "links is-open" : "links"} aria-label="Main navigation">
        {primaryNavigation.map(([label,url]) => <Link key={url} href={url} aria-current={pathname === url || (url !== "/" && pathname.startsWith(url)) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
    </div></header>
  </>;
}
