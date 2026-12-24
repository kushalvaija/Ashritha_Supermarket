import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: { default: "Ashritha Supermarket | Fresh everyday essentials", template: "%s | Ashritha Supermarket" },
  description: "Discover Ashritha Supermarket, part of Ashritha Group. Explore grocery departments, the in-store experience and store information.",
  metadataBase: new URL("https://ashrithasupermarket-orcin.vercel.app"),
  openGraph: { title: "Ashritha Supermarket", description: "Fresh everyday essentials, close to home.", type: "website" }
};
const footerLinks = [["About","/about/"],["Departments","/departments/"],["Experience","/experience/"],["Stores","/stores/"],["Contact","/contact/"],["Privacy","/privacy/"]];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteHeader />{children}
    <footer className="site-footer"><div className="wrap footer-row"><div><strong>ASHRITHA SUPERMARKET</strong><p>Fresh everyday essentials, close to home.</p><small>Part of Ashritha Group</small></div><nav className="footer-links" aria-label="Footer navigation">{footerLinks.map(([label,url]) => <Link key={url} href={url}>{label}</Link>)}</nav></div><div className="wrap"><small>Informational brand website · No online ordering or checkout</small></div></footer>
  </body></html>;
}