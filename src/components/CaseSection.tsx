import Image from "next/image";
import Link from "next/link";
import { cases, type CaseStudy } from "@/content/cases";
import { Gallery } from "./Gallery";

const pad = (n: number) => String(n).padStart(2, "0");

export function CaseSection({ study, index }: { study: CaseStudy; index: number }) {
  const wide = study.layout === "gallery";
  const classes = ["case-page"];
  if (wide) classes.push("case-wide");
  else if (index % 2 === 1) classes.push("flip");
  if (index % 2 === 0) classes.push("alt");

  return (
    <section className={classes.join(" ")} id={`case-${study.slug}`}>
      <div className="case-text">
        <div>
          <div className="case-count reveal">
            {pad(index + 1)} <span>/ {pad(cases.length)}</span>
          </div>
          <span className="case-cat reveal">{study.category}</span>
          <h3 className="case-name reveal">{study.name}</h3>
        </div>
        <div>
          <p className="case-desc reveal">{study.description}</p>
          <div className="case-tags reveal">
            {study.tags.map((tag) => <span className="case-tag" key={tag}>{tag}</span>)}
          </div>
          <Link href={`/work/${study.slug}`} className="text-link reveal" aria-label={`View case: ${study.name}`}>
            View case
          </Link>
        </div>
      </div>
      {wide ? <Gallery images={study.images} /> : (
        <div className={`case-visual ${study.layout} reveal`}>
          {study.images.map((image) => (
            <Image key={image.src.src} src={image.src} alt={image.alt} sizes="(max-width: 1000px) 60vw, 33vw" />
          ))}
        </div>
      )}
    </section>
  );
}
