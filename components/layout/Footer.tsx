import { footerDirectoryHtml } from "@/data/footer-directory";
import { site } from "@/lib/site-config";
import { Logo } from "@/components/ui/Logo";
import { CookieConsent } from "./CookieConsent";

/** A server-rendered directory; only the consent control needs hydration. */
export function Footer() {
  return <footer className="home-band home-dark dark-section">
    <div className="container-x">
      <div className="home-grid">
        <div><Logo imageClassName="h-14" /><p className="mt-5 max-w-sm">Software development from {site.headquarters}, with remote delivery for international teams.</p></div>
        <div className="contents" dangerouslySetInnerHTML={{ __html: footerDirectoryHtml }} />
        <div><h2 className="text-xl font-semibold">Contact</h2><address className="mt-4 break-words not-italic"><a className="home-link" href={`mailto:${site.contact.email}`}>{site.contact.email}</a><br /><a className="home-link" href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a><p className="mt-3">{site.contact.location}</p></address><p className="mt-3">Enquiries {site.contact.enquiryHours}</p><ul className="home-index">{site.social.map(item => <li key={item.label}><a className="home-link" href={item.href} rel="noopener noreferrer" target="_blank">{item.label}</a></li>)}</ul></div>
      </div>
      <div className="home-actions border-t border-white/20 pt-6 text-sm"><p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p><a className="home-link" href="/privacy">Privacy Policy</a><a className="home-link" href="/terms">Terms of Use</a>{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <CookieConsent measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />}</div>
    </div>
  </footer>;
}
