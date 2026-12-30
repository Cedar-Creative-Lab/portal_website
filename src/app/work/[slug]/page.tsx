import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { cases } from "@/content/cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = cases.find((c) => c.slug === slug);
  if (!study) return {};
  const [cover] = study.images;
  return {
    title: `${study.name} case study`,
    description: study.description,
    alternates: { canonical: `/work/${slug}/` },
    openGraph: {
      type: "article",
      images: [{ url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: cover.alt }],
    },
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = cases.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const study = cases[index];
  const next = cases[(index + 1) % cases.length];

  return (
    <>
      <article className="case-detail">
        <Link href="/#work" className="text-link">All work</Link>
        <header className="case-detail-head">
          <div>
            <span className="case-cat">{study.category}</span>
            <h1 className="case-name">{study.name}</h1>
          </div>
          <div>
            <p className="case-desc">{study.description}</p>
            <div className="case-tags">
              {study.tags.map((tag) => <span className="case-tag" key={tag}>{tag}</span>)}
            </div>
          </div>
        </header>

        {study.results && (
          <div className="stats-row">
            {study.results.map((result) => (
              <div className="stat-item" key={result.label}>
                <div className="stat-num">{result.value}</div>
                <div className="stat-label">{result.label}</div>
              </div>
            ))}
          </div>
        )}

        {study.sections?.map((section) => (
          <section className="case-detail-section" key={section.title}>
            <h2 className="service-name">{section.title}</h2>
            <p className="case-desc">{section.body}</p>
          </section>
        ))}

        <div className="case-detail-images">
          {study.images.map((image, i) => (
            <Image key={image.src.src} src={image.src} alt={image.alt} preload={i === 0} sizes="(max-width: 640px) 100vw, 33vw" />
          ))}
        </div>

        <Link href={`/work/${next.slug}`} className="case-next">
          <span className="section-eyebrow">Next case</span>
          <span className="case-name">{next.name}</span>
        </Link>
      </article>
      <ContactSection />
    </>
  );
}
