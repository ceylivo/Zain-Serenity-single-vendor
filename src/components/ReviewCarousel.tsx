"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { trackViewReviews } from "@/lib/ga4";

const reviews = [
  {
    name: "Ayesha K.",
    location: "Dubai, UAE",
    quote: "Zain's Serenity is a slice of heaven. The overwater spa and private beach made our honeymoon unforgettable.",
  },
  {
    name: "Usman R.",
    location: "London, UK",
    quote: "Every detail whispers luxury — volcanic stone villas and cliff-edge yoga at sunrise. A thoughtful coastal escape.",
  },
  {
    name: "Sara M.",
    location: "Lahore, PK",
    quote: "A beautiful setting, warm hospitality and time to slow down. A stay that felt considered from beginning to end.",
  },
];

export default function ReviewCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    let tracked = false;
    const observer = new IntersectionObserver((entries) => {
      if (!tracked && entries[0]?.isIntersecting) {
        tracked = true;
        trackViewReviews({ page: "home" });
      }
    }, { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % reviews.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const current = reviews[active];
  return (
    <section
      ref={sectionRef}
      className="section review-section"
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="wrap review-grid">
        <div className="review-intro">
          <div className="eyebrow">07 / WORDS FROM THE JOURNEY</div>
          <h2 className="display">A slower pace.<br /><em>A closer connection.</em></h2>
          <p>Guest stories are illustrative sample content for this portfolio demo. Replace them with verified feedback before a live property launch.</p>
          <div className="review-stat">5.0<small>ILLUSTRATIVE SAMPLE RATING</small></div>
        </div>
        <div className="review-feature">
          <div className="review-stars" aria-label="Five illustrative stars">
            {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={15} fill="currentColor" />)}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <blockquote>“{current.quote}”</blockquote>
              <div className="review-author">
                <div className="review-avatar" aria-hidden="true">{current.name.charAt(0)}</div>
                <div><strong>{current.name}</strong><p>{current.location} · Illustrative sample</p></div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="review-controls">
            <span className="meta">{String(active + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")} · {paused ? "PAUSED" : "AUTO PLAY"}</span>
            <div>
              <button type="button" onClick={() => setActive((active - 1 + reviews.length) % reviews.length)} aria-label="Previous guest story"><ArrowLeft size={16} /></button>
              <button type="button" onClick={() => setActive((active + 1) % reviews.length)} aria-label="Next guest story"><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
