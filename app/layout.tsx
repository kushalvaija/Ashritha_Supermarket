import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
export const metadata: Metadata = {
  title: { default: "Ashritha Supermarket | Fresh everyday essentials", template: "%s | Ashritha Supermarket" },
  description: "Discover Ashritha Supermarket, explore our grocery departments and find store information.",
  metadataBase: new URL("https://ashritha-supermarket.vercel.app")
};
const nav = [["Home","/"],["Departments","/departments/"],["Experience","/experience/"],["Stores","/stores/"],["About","/about/"],["Contact","/contact/"]];
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><header className="site-header"><div className="wrap nav"><Link className="brand" href="/">ASHRITHA <small>SUPERMARKET · PART OF ASHRITHA GROUP</small></Link><nav className="links" aria-label="Main navigation">{nav.map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</nav></div></header>{children}<footer className="site-footer"><div className="wrap footer-row"><div><strong>ASHRITHA SUPERMARKET</strong><p>Fresh everyday essentials, close to home.</p><small>Part of Ashritha Group</small></div><nav className="footer-links" aria-label="Footer navigation">{[...nav.slice(1),["Privacy","/privacy/"]].map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</nav></div></footer></body></html>;
}