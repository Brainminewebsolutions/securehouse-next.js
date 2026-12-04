import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./SeoBlocks.module.css";

// Reusable building blocks for the rewritten SEO pages (garage doors,
// bespoke doors, ...). Same visual language as the fire resistant doors page.

export type Img = { src: string; alt: string; width: number; height: number };
type Tone = "white" | "cream" | "navy";

const toneClass: Record<Tone, string> = { white: "", cream: styles.cream, navy: styles.navy };

export function Section({
  tone = "white",
  center,
  children,
}: {
  tone?: Tone;
  center?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`${styles.section} ${toneClass[tone]} ${center ? styles.conclusion : ""}`}>
      <div className={styles.wrap}>{children}</div>
    </section>
  );
}

export function Head({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      <h2 className={styles.h2}>{title}</h2>
    </>
  );
}

export function P({ children, lead }: { children: ReactNode; lead?: boolean }) {
  return <p className={`${styles.p} ${lead ? styles.lead : ""}`}>{children}</p>;
}

/** Text on one side, photo on the other. `sticky` pins the photo while long text scrolls. */
export function Split({
  tone = "white",
  eyebrow,
  title,
  img,
  tag,
  reverse,
  sticky,
  children,
}: {
  tone?: Tone;
  eyebrow?: string;
  title: string;
  img: Img;
  tag?: string;
  reverse?: boolean;
  sticky?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`${styles.section} ${toneClass[tone]}`}>
      <div
        className={`${styles.wrap} ${styles.split} ${reverse ? styles.splitReverse : ""} ${sticky ? styles.stickySplit : ""}`}
      >
        <div>
          <Head eyebrow={eyebrow} title={title} />
          {children}
        </div>
        <div className={`${styles.media} ${sticky ? styles.stickyMedia : ""}`}>
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" />
          {tag && <span className={styles.mediaTag}>{tag}</span>}
        </div>
      </div>
    </section>
  );
}

export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className={styles.checks}>
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className={styles.bullets}>
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

export function Cards({ items, numbered = true }: { items: { title: string; text: ReactNode }[]; numbered?: boolean }) {
  return (
    <div className={styles.cards}>
      {items.map((c, i) => (
        <div className={styles.card} key={c.title}>
          {numbered && <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>}
          <h3 className={`${styles.h3}`}>{c.title}</h3>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}

export function TypeCards({
  items,
}: {
  items: { title: string; text: string; img: Img; href: string; label: string }[];
}) {
  return (
    <div className={styles.typeGrid}>
      {items.map((t) => (
        <div className={styles.typeCard} key={t.title}>
          <img src={t.img.src} alt={t.img.alt} width={t.img.width} height={t.img.height} loading="lazy" />
          <div className={styles.typeBody}>
            <h3 className={styles.h3}>{t.title}</h3>
            <p>{t.text}</p>
            <Link className={styles.btn} href={t.href}>
              {t.label}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className={styles.steps}>
      {items.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ol>
  );
}

/** First column is a row label. `head[0]` may be empty. */
export function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th scope="col" key={i}>
                {h || <span className="screen-reader-text">Feature</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Buttons({ links }: { links: { href: string; label: string; ghost?: boolean }[] }) {
  return (
    <div className={styles.linkRow}>
      {links.map((l) => (
        <Link key={l.href + l.label} className={l.ghost ? styles.btnGhost : styles.btn} href={l.href}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}

/** Navy closing band with the quote button (opens the site's quote panel). */
export function Conclusion({
  text,
  buttonLabel,
  eyebrow = "Speak to our specialists",
}: {
  text: string;
  /** Leave out where the page already ends in its own quote block. */
  buttonLabel?: string;
  eyebrow?: string;
}) {
  return (
    <section className={`${styles.section} ${styles.navy} ${styles.conclusion}`}>
      <div className={styles.wrap}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 className={styles.h2}>Conclusion</h2>
        <p className={styles.p}>{text}</p>
        {buttonLabel && (
          <div className={styles.linkRow}>
            <a className={styles.btn} href="#get-a-quote-trigger">
              {buttonLabel}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/** A blank line starts a new paragraph; a block of lines beginning "- " is a list. */
function Answer({ text }: { text: string }) {
  return text.split("\n\n").map((block) =>
    block.startsWith("- ") ? (
      <ul key={block}>
        {block.split("\n").map((line) => (
          <li key={line}>{line.slice(2)}</li>
        ))}
      </ul>
    ) : (
      <p key={block}>{block}</p>
    ),
  );
}

/** Same Avada accordion markup as the rest of the site (AccordionToggle supplies the behaviour). */
export function FaqAccordion({
  id,
  faqs,
  centered,
  title = "Frequently asked questions",
}: {
  id: string;
  faqs: { question: string; answer: string }[];
  /** Centred heading and a narrow column in the middle of the page. */
  centered?: boolean;
  title?: string;
}) {
  return (
    <section className={`${styles.section} ${centered ? styles.faqCentered : ""}`}>
      <div className={styles.wrap}>
        <h2 className={`${styles.h2} ${styles.faqTitle}`}>{title}</h2>
        <div
          className="accordian fusion-accordian"
          style={
            {
              "--awb-padding-bottom": "15px",
              "--awb-padding-left": "0px",
              "--awb-border-size": "0px",
              "--awb-icon-size": "18px",
              "--awb-content-font-size": "18px",
              "--awb-icon-alignment": "left",
              "--awb-hover-color": "var(--awb-color6)",
            } as React.CSSProperties
          }
        >
          <div className="panel-group fusion-toggle-icon-unboxed" id={`accordion-${id}`}>
            {faqs.map((faq, i) => {
              const pid = `${id}-${i + 1}`;
              return (
                <div
                  className="fusion-panel panel-default fusion-toggle-no-divider"
                  key={pid}
                  style={{ "--awb-title-color": "var(--awb-color6)", "--awb-content-color": "var(--awb-color6)" } as React.CSSProperties}
                >
                  <div className="panel-heading">
                    <h3 className="panel-title toggle" id={`toggle_${pid}`}>
                      <a
                        aria-controls={pid}
                        aria-expanded="false"
                        data-parent={`#accordion-${id}`}
                        data-target={`#${pid}`}
                        data-toggle="collapse"
                        href={`#${pid}`}
                        role="button"
                      >
                        <span aria-hidden="true" className="fusion-toggle-icon-wrapper">
                          <i aria-hidden="true" className="fa-fusion-box active-icon awb-icon-minus"></i>
                          <i aria-hidden="true" className="fa-fusion-box inactive-icon awb-icon-plus"></i>
                        </span>
                        <span className="fusion-toggle-heading">{faq.question}</span>
                      </a>
                    </h3>
                  </div>
                  <div aria-labelledby={`toggle_${pid}`} className="panel-collapse collapse" id={pid}>
                    <div className="panel-body toggle-content fusion-clearfix">
                      <Answer text={faq.answer} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Short direct answer near the top of a page. */
export function DirectAnswer({ children }: { children: ReactNode }) {
  return (
    <div className={styles.answer}>
      <div className={styles.wrap}>
        <p className={`${styles.p} ${styles.lead}`}>{children}</p>
      </div>
    </div>
  );
}
