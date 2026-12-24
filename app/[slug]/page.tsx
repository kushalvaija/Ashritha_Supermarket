import Link from "next/link";
import type { Metadata } from "next";
import StoreDirectory from "@/components/StoreDirectory";
import { departments, editorialStories } from "@/lib/site-data";

type Section = { title: string; body: string; points?: string[] };
type PageContent = { title: string; intro: string; kicker: string; sections: Section[]; note?: string };

const pages: Record<string, PageContent> = {
  departments: { kicker: "Explore the aisles", title: "Our departments", intro: "A thoughtful overview of the everyday grocery categories that bring the Ashritha Supermarket experience together. Explore the essentials and plan your next in-store visit.", sections: [
    { title: "Fresh produce", body: "Bring colour to everyday meals with fruits and vegetables for snacks, salads and home-cooked favourites.", points: ["Seasonal fruit inspiration", "Vegetables for everyday cooking", "Fresh ideas for the family table"] },
    { title: "Rice and pulses", body: "Discover pantry staples at the heart of many much-loved meals, from daily rice dishes to comforting dals and pulses." },
    { title: "Dairy", body: "Explore everyday dairy essentials for breakfast, tea time, cooking and family meals." },
    { title: "Cooking essentials", body: "Find the inspiration behind everyday cooking with pantry ingredients, spices, condiments and kitchen staples." },
    { title: "Snacks", body: "A category for tea-time favourites, quick bites and treats to share with family and friends." },
    { title: "Home care", body: "Explore household care essentials that support everyday cleaning and home routines." }
  ], note: "Department descriptions are general editorial guidance. Specific brands, product ranges and availability may vary by store and have not been published." },
  experience: { kicker: "The Ashritha experience", title: "Everyday shopping, made welcoming.", intro: "A supermarket visit is about more than picking up essentials. Explore familiar departments, find inspiration for home cooking and plan a convenient in-person visit.", sections: [
    { title: "A clear way to explore", body: "Browse the supermarket's core departments before you visit, with helpful category descriptions that make it easier to know what to look for." },
    { title: "Quality and freshness", body: "Freshness and product-quality information should reflect the supermarket's approved operating standards. Detailed sourcing, handling and quality claims will be published only after business verification." },
    { title: "Plan an in-store visit", body: "Check the store directory for location details that have been confirmed by the business. Sample entries are labelled and should not be used for navigation." }
  ], note: "This page describes the intended customer experience. It does not make unverified claims about sourcing, certifications, sustainability, awards or service guarantees." },
  stores: { kicker: "Visit Ashritha", title: "Find a store", intro: "Explore the store directory and use search or area filters to find a listing. Official addresses, opening hours and directions will appear here once verified details are provided.", sections: [] },
  about: { kicker: "Who we are", title: "Ashritha Supermarket", intro: "Ashritha Supermarket is presented as part of Ashritha Group. This website is the brand's informational destination for discovering grocery departments, learning about the in-store experience and finding store information.", sections: [
    { title: "Our purpose", body: "To make it easy for visitors to discover the Ashritha Supermarket brand, explore everyday grocery departments and plan an in-person store visit." },
    { title: "Part of Ashritha Group", body: "Ashritha Supermarket is part of Ashritha Group. The group identity is reflected throughout the website to provide a consistent brand introduction." },
    { title: "What you can explore", body: "Browse six core department areas: fresh produce, rice and pulses, dairy, cooking essentials, snacks and home care." },
    { title: "Our approach to information", body: "We aim to provide clear, useful information. Store-specific details and business claims will be added only when confirmed by the business." }
  ], note: "A fuller corporate history, leadership information, mission statement and approved brand story can be added when supplied by Ashritha Group." },
  contact: { kicker: "We're here to help", title: "Contact & assistance", intro: "Need help planning a visit? Explore the store directory and the guidance below. Official phone numbers, email addresses and store directions will be published once confirmed by the business.", sections: [
    { title: "Store information", body: "Looking for a nearby store? Visit the store directory to browse the currently published listings. Sample entries are labelled clearly and are not real locations." },
    { title: "Before your visit", body: "For store-specific information such as opening hours, facilities or product-range questions, please check directly with the relevant store once verified contact details are available." },
    { title: "Customer assistance", body: "We want visitors to have clear information when planning an in-store visit. Official customer-support channels will be listed here after the business confirms them." },
    { title: "Business contact details", body: "Official phone number, customer-support email and registered business address: awaiting confirmation from Ashritha Supermarket." }
  ], note: "This is an informational website. It does not currently include a contact form, enquiry submission, online ordering or customer account features." },
  privacy: { kicker: "Website information", title: "Privacy notice", intro: "This draft notice explains the intended privacy approach for the Ashritha Supermarket informational website. It must be reviewed and approved by the business before being treated as a formal privacy policy.", sections: [
    { title: "Purpose of this website", body: "The website provides general information about Ashritha Supermarket, its departments, store discovery and in-store experience." },
    { title: "Information submitted by visitors", body: "The current website does not provide visitor accounts, checkout, online ordering, contact forms or shopping-list features. Do not submit personal or sensitive information through this website." },
    { title: "Cookies, analytics and tracking", body: "The project is designed as a static informational website and does not intentionally implement analytics, advertising trackers or visitor-profile storage. Hosting infrastructure may process standard technical request data; the final policy should be checked against the production hosting configuration." },
    { title: "External links", body: "Links to external websites, if added, are governed by the privacy practices of those external services. Review their policies before sharing information." },
    { title: "Policy updates and contact", body: "The business should provide an approved privacy contact and confirm the retention, hosting and data-handling details before this notice is finalised." }
  ], note: "DRAFT — pending business and legal review. This notice is not a substitute for a policy approved by Ashritha Group." }
};

export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return { title: page?.title ?? "Page not found", description: page?.intro ?? "Ashritha Supermarket information" };
}
export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return <main id="main-content" className="section wrap"><h1>Page not found</h1><Link href="/">Return home</Link></main>;
  return <main id="main-content">
    <section className="page-hero"><div className="wrap"><span className="eyebrow dark">{page.kicker}</span><h1>{page.title}</h1><p>{page.intro}</p></div></section>
    <section className="section"><div className="wrap">
      {slug === "stores" ? <StoreDirectory /> : slug === "departments" ? <div className="grid department-grid">{departments.map(item => <article className="card department-card" key={item.slug}><img className="department-photo" src={item.image} alt={item.alt} width="900" height="620" loading="lazy" /><div className="department-copy"><h2>{item.name}</h2><p className="muted">{item.description}</p></div></article>)}</div> : <div className="grid content-grid">{page.sections.map((section, index) => <article className="card content-card" key={section.title}><span className="card-index">{String(index + 1).padStart(2, "0")}</span><h2>{section.title}</h2><p className="muted">{section.body}</p>{section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}</article>)}</div>}
      {page.note && <p className="editorial-note">{page.note}</p>}
      {slug === "experience" && <div className="editorial-stories"><div className="section-head"><span className="eyebrow dark">From everyday kitchens</span><h2>Familiar flavours, everyday inspiration.</h2><p className="muted">A few familiar meal ideas to celebrate everyday cooking. These are editorial inspirations, not recipes or product availability claims.</p></div><div className="grid">{editorialStories.map(story => <article className="card story-card" key={story.title}><img src={story.image} alt={story.alt} width="900" height="620" loading="lazy" /><div><h3>{story.title}</h3><p className="muted">{story.description}</p></div></article>)}</div></div>}
      <div className="page-cta"><div><h2>Explore Ashritha Supermarket</h2><p className="muted">Discover departments and plan an in-person visit.</p></div><div className="actions"><Link className="btn" href="/stores/">Find a store</Link><Link className="btn outline" href="/departments/">Browse departments</Link></div></div>
    </div></section>
  </main>;
}
