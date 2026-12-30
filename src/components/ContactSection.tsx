import { site } from "@/content/site";

export function ContactSection() {
  return (
    <section className="cta-section" id="contact">
      <p className="section-eyebrow reveal">Let&apos;s Begin</p>
      <h2 className="section-title reveal">
        Ready to<br />
        <em>make it a lifestyle?</em>
      </h2>
      <p className="cta-body reveal">
        Whether you&apos;re launching something new or elevating what you&apos;ve already built — we&apos;d love to hear about it.
      </p>
      <div className="cta-btns reveal">
        <a href={`mailto:${site.email}`} className="btn-accent">Email Us</a>
        <a href={`tel:${site.phone}`} className="btn-ghost-dark">Call Us</a>
      </div>
    </section>
  );
}
