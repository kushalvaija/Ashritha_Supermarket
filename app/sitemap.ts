import type { MetadataRoute } from "next";

export const dynamic = "force-static";
const base = "https://ashrithasupermarket-orcin.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/departments/", "/experience/", "/stores/", "/about/", "/contact/", "/privacy/"].map(path => ({ url: base + path, changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}
