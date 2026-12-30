import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="section-eyebrow">404</p>
      <h1 className="section-title">This page<br /><em>doesn&apos;t exist</em></h1>
      <Link href="/" className="btn-accent">Back to home</Link>
    </section>
  );
}
