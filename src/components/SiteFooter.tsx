import Link from "next/link";
import { services, site } from "@/content/site";

const company = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Results", href: "/#results" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo">{site.name}</div>
          <div className="footer-tagline">Make it a Lifestyle</div>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <div className="footer-col-title">Services</div>
            <ul>
              {services.map((s) => <li key={s.name}><Link href="/#services">{s.name}</Link></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Company</div>
            <ul>
              {company.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2026 {site.name}. All rights reserved.</span>
        <span className="footer-loc">{site.location}</span>
      </div>
    </footer>
  );
}
