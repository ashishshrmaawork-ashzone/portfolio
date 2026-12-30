"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { plainText, type Testimonial } from "@/lib/wordpress";
import styles from "./reviews.module.css";

function Portrait({ photo, name }: { photo: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(/\s+/).slice(0, 2).map(part => part[0]).join("");
  return (
    <span className={styles.avatar} aria-hidden="true">
      {!failed && /^https:\/\//i.test(photo) ? (
        <img src={photo} alt="" width={48} height={48} loading="lazy" onError={() => setFailed(true)} />
      ) : initials}
    </span>
  );
}

export function ReviewCards({ initial, archive = false }: { initial: Testimonial[] | null; archive?: boolean }) {
  const [retry, setRetry] = useState(0);
  const [recovered, setRecovered] = useState<Testimonial[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (initial !== null) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    let current = true;
    async function load() {
      try {
        const response = await fetch("/api/portfolio/testimonials", {
          signal: controller.signal, cache: "no-store",
        });
        if (!response.ok) throw new Error("Reviews unavailable");
        const result: unknown = await response.json();
        if (!Array.isArray(result)) throw new Error("Invalid reviews");
        if (current) setRecovered(result);
      } catch {
        if (current) setFailed(true);
      } finally {
        clearTimeout(timer);
      }
    }
    void load();
    return () => {
      current = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [initial, retry]);

  const items = initial ?? recovered;
  if (!items) {
    return (
      <div className={styles.notice} role="status">
        {failed ? <>Reviews are temporarily unavailable. <button type="button" onClick={() => {
          setFailed(false);
          setRetry(value => value + 1);
        }}>Try again</button></> : "Loading client reviews…"}
      </div>
    );
  }

  const published = items.filter(item => typeof item?.review === "string" && plainText(item.review))
    .sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.id - a.id);
  if (!published.length) return <p className={styles.notice}>No reviews published yet.</p>;

  if (archive) return <div className={styles.grid}>{published.map(renderCard)}</div>;
  return <ReviewSlider reviews={published} />;
}

function renderCard(item: Testimonial) {
  const name = plainText(item.title || "") || "Client";
  const project = plainText(item.review_title || "");
  const source = plainText(item.review_detail || "").split(" - ")[0].replace(/^via\s+/i, "");
  return (
    <figure className={styles.card} key={item.id}>
      <div className={styles.top}>
        <span aria-hidden="true">“</span>
        {project && <strong>{project}</strong>}
      </div>
      <blockquote>{plainText(item.review)}</blockquote>
      <figcaption>
        <Portrait name={name} photo={item.photo} />
        <div>
          <strong>{name}</strong>
          <small>{[plainText(item.designation || ""), source].filter(Boolean).join(" · ")}</small>
        </div>
      </figcaption>
    </figure>
  );
}

const pageSize = 4;

function ReviewSlider({ reviews }: { reviews: Testimonial[] }) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pages = Math.ceil(reviews.length / pageSize);

  function sync() {
    const node = track.current;
    if (node?.clientWidth) setActive(Math.round(node.scrollLeft / node.clientWidth));
  }

  useEffect(() => {
    const observer = new ResizeObserver(sync);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const node = track.current;
    if (node) node.scrollTo({ left: (active + direction) * node.clientWidth });
  }

  function controls(count: number, mobile: boolean) {
    if (count < 2) return null;
    return (
      <div className={mobile ? styles.mobileControls : styles.desktopControls}>
        <button type="button" aria-controls={id} aria-label="Previous reviews" disabled={active === 0}
          onClick={() => move(-1)}>←</button>
        <span aria-live="polite" aria-atomic="true">{active + 1} / {count}</span>
        <button type="button" aria-controls={id} aria-label="Next reviews" disabled={active >= count - 1}
          onClick={() => move(1)}>→</button>
      </div>
    );
  }

  return (
    <>
      <div ref={track} id={id} className={styles.track} role="region" aria-label="Client reviews"
        tabIndex={reviews.length > 1 ? 0 : undefined} onScroll={sync}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {Array.from({ length: pages }, (_, index) => (
          <div className={styles.group} key={index}>
            {reviews.slice(index * pageSize, (index + 1) * pageSize).map(renderCard)}
          </div>
        ))}
      </div>
      {controls(pages, false)}
      {controls(reviews.length, true)}
      {reviews.length > pageSize && (
        <Link href="/testimonials" className={styles.more}>Read more testimonials →</Link>
      )}
    </>
  );
}
