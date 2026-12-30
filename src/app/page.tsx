import type { Metadata } from "next";
import { Fragment } from "react";
import { CaseSection } from "@/components/CaseSection";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { cases } from "@/content/cases";
import { goals, services, site, stats } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
};

const marquee = [
  "Influencer Marketing",
  "Global Market Entry",
  "Content Creation",
  "Social Media",
  "Paid Advertising",
  site.location,
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero />

      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, i) => (
            <Fragment key={i}>
              <span className="marquee-item">{item}</span>
              <span className="marquee-dot">●</span>
            </Fragment>
          ))}
        </div>
      </div>

      <section className="services" id="services">
        <div className="services-top">
          <div>
            <p className="section-eyebrow reveal">What We Do</p>
            <h2 className="section-title reveal">Full-spectrum<br /><em>creative growth</em></h2>
          </div>
          <p className="services-intro reveal">
            We partner with brands at home and abroad to craft creator-led content and campaigns that feel native to the lifestyle — not like advertising.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, i) => (
            <div className="service-card" key={service.name}>
              <div className="service-num">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
          <div className="service-card-cta">
            <a href="#contact" className="btn-accent">Get a Free Proposal</a>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <p className="section-eyebrow reveal">Who We Serve</p>
          <h2 className="section-title reveal">Whatever your goal,<br /><em>we meet you there</em></h2>
          <p className="about-body reveal">
            Whether you&apos;re launching from scratch or reinventing what you&apos;ve already built, at home or in a new market, Cedar meets your brand where it is.
          </p>
        </div>
        <div className="client-grid reveal">
          {goals.map((goal) => (
            <div className="client-card" key={goal.name}>
              <div className="client-icon-wrap">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#b8936a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={goal.icon} />
                </svg>
              </div>
              <h3 className="client-name">{goal.name}</h3>
              <p className="client-sub">{goal.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats" id="results">
        <p className="section-eyebrow reveal">The Numbers</p>
        <h2 className="section-title reveal">Results that<br /><em>speak clearly</em></h2>
        <div className="stats-row">
          {stats.map((stat) => (
            <div className="stat-item reveal" key={stat.label}>
              <div className="stat-num">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-head">
          <div>
            <p className="section-eyebrow reveal">Selected Work</p>
            <h2 className="section-title reveal">Brands we&apos;ve helped<br /><em>grow</em></h2>
          </div>
          <p className="work-intro reveal">
            Pet care, electric mobility, nonprofit — different industries, one approach: creators and stories people genuinely care about.
          </p>
        </div>
      </section>
      {cases.map((study, i) => <CaseSection key={study.slug} study={study} index={i} />)}

      <section className="work-cta">
        <div className="work-banner reveal">
          <div>
            <div className="work-banner-title">Have a brand that deserves this?</div>
            <div className="work-banner-sub">Tell us where you are — we&apos;ll map the next step.</div>
          </div>
          <a href="#contact" className="btn-pill">Start a Project</a>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
