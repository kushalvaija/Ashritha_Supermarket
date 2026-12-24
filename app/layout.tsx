import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import Link from "next/link";
import { footerNavigation } from "@/lib/site-data";

export const metadata: Metadata = {
  title: { default: "Ashritha Supermarket | Fresh everyday essentials", template: "%s | Ashritha Supermarket" },
  description: "Discover Ashritha Supermarket, part of Ashritha Group. Explore grocery departments, the in-store experience and store information.",
  metadataBase: new URL("https://ashrithasupermarket-orcin.vercel.app"),
  openGraph: { title: "Ashritha Supermarket", description: "Fresh everyday essentials, close to home.", type: "website" },
  robots: { index: true, follow: true },
  icons: { icon: "/ashritha-wordmark.svg" }
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteHeader />{children}
    <footer className="site-footer"><div className="wrap footer-row"><div><Link href="/" aria-label="Ashritha Supermarket home"><img src="/ashritha-wordmark.svg" alt="Ashritha Supermarket — Part of Ashritha Group" width="260" height="58" style={{ display: "block", width: "260px", maxWidth: "100%", height: "auto", borderRadius: "8px" }} /></Link><p>Fresh everyday essentials, close to home.</p><small>Part of Ashritha Group</small></div><nav className="footer-links" aria-label="Footer navigation">{footerNavigation.map(([label,url]) => <Link key={url} href={url}>{label}</Link>)}</nav></div><div className="wrap"><small>Informational brand website · No online ordering or checkout</small></div></footer>
  </body></html>;
}
