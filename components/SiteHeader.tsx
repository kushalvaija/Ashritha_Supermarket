"use client";
import Link from "next/link";
import { useState } from "react";

const links = [["Home","/"],["Departments","/departments/"],["Experience","/experience/"],["Stores","/stores/"],["About","/about/"],["Contact","/contact/"]];
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="wrap nav">
    <Link className="brand" href="/" onClick={() => setOpen(false)}>ASHRITHA <small>SUPERMARKET · PART OF ASHRITHA GROUP</small></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(v => !v)}>{open ? "Close menu" : "Menu"} <span aria-hidden="true">{open ? "×" : "☰"}</span></button>
    <nav id="primary-navigation" className={open ? "links is-open" : "links"} aria-label="Main navigation">
      {links.map(([label,url]) => <Link key={url} href={url} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
  </div></header>;
}