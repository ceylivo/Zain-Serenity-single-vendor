"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BedDouble, CalendarDays, CheckCircle2, Clock3, MessageCircle, MapPin, Search, ShieldCheck } from "lucide-react";

type Milestone = { year: string; event: string };
type PropertyProfile = {
  propertyName: string;
  tagline: string;
  address: string;
  aboutTitle: string;
  aboutIntroduction: string;
  aboutMilestones: Milestone[];
};

const initialProfile: PropertyProfile = {
  propertyName: "Zain’s Serenity",
  tagline: "Rooms, reservations and guest information, in one place.",
  address: "Coastal Road, Crystal Cove, Grand Gaube, Mauritius",
  aboutTitle: "A story shaped by the sea",
  aboutIntroduction: "Explore room options, plan your dates, review property information and connect with the team through one clear guest journey.",
  aboutMilestones: [],
};

const journey = [
  { number: "01", icon: Search, title: "Discover the rooms", copy: "Browse active room listings and compare photographs, capacity, amenities and nightly rates.", href: "/rooms", action: "EXPLORE ROOMS" },
  { number: "02", icon: CalendarDays, title: "Plan your stay", copy: "Choose check-in and check-out dates, enter your guest count and review availability information.", href: "/rooms", action: "FIND A STAY" },
  { number: "03", icon: ShieldCheck, title: "Review the details", copy: "See the current room price, configured services, taxes, arrival notes and cancellation policy.", href: "/rooms", action: "VIEW ROOM DETAILS" },
  { number: "04", icon: MessageCircle, title: "Stay connected", copy: "Send a property enquiry, sign in to revisit reservation information and contact the team.", href: "/contact", action: "CONTACT THE TEAM" },
];

export default function AboutContent() {
  const [profile, setProfile] = useState<PropertyProfile>(initialProfile);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/property-settings", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Property profile unavailable");
        return response.json();
      })
      .then((settings) => {
        setProfile((current) => ({
          propertyName: typeof settings.propertyName === "string" && settings.propertyName.trim() ? settings.propertyName : current.propertyName,
          tagline: typeof settings.tagline === "string" && settings.tagline.trim() ? settings.tagline : current.tagline,
          address: typeof settings.address === "string" && settings.address.trim() ? settings.address : current.address,
          aboutTitle: typeof settings.aboutTitle === "string" && settings.aboutTitle.trim() ? settings.aboutTitle : current.aboutTitle,
          aboutIntroduction: typeof settings.aboutIntroduction === "string" && settings.aboutIntroduction.trim() ? settings.aboutIntroduction : current.aboutIntroduction,
          aboutMilestones: Array.isArray(settings.aboutMilestones)
            ? settings.aboutMilestones.filter((item: unknown): item is Milestone =>
                typeof item === "object" && item !== null && "year" in item && "event" in item &&
                typeof item.year === "string" && typeof item.event === "string" &&
                item.year.trim().length > 0 && item.event.trim().length > 0)
            : current.aboutMilestones,
        }));
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  const hasTimeline = profile.aboutMilestones.length > 0;
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(profile.address);

  return (
    <div className="still-about-content">
      <section className="still-about-hero" aria-labelledby="about-title">
        <div className="still-about-hero-copy">
          <p className="still-about-eyebrow">THE PROPERTY / OUR STORY</p>
          <h1 id="about-title">
            {profile.aboutTitle.split(" ").slice(0, -2).join(" ") || profile.aboutTitle}
            {profile.aboutTitle.split(" ").length > 2 && <> <em>{profile.aboutTitle.split(" ").slice(-2).join(" ")}</em></>}
          </h1>
          <p className="still-about-lead">{profile.aboutIntroduction}</p>
          <div className="still-about-hero-actions">
            <Link href="/rooms" className="still-about-primary-link">EXPLORE THE ROOMS <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link href="/contact" className="still-about-secondary-link">SPEAK TO THE TEAM <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <div className="still-about-property-note">
            <span>01 / PROPERTY PROFILE</span>
            <strong>{profile.propertyName}</strong>
            <a href={mapsUrl} target="_blank" rel="noreferrer"><MapPin size={13} aria-hidden="true" /> {profile.address}</a>
          </div>
        </div>
        <div className="still-about-hero-image">
          <Image src="/images/about/discovery.jpg" alt="A view from the property showcase" fill priority sizes="(max-width: 820px) 100vw, 52vw" className="object-cover" />
          <div className="still-about-image-caption"><span>STILL / SOLA</span><strong>{profile.tagline}</strong></div>
        </div>
        <span className="still-about-hero-index" aria-hidden="true">01 — 04</span>
      </section>

      <section className="still-about-intro">
        <div><p className="still-about-eyebrow">A MORE CONSIDERED GUEST JOURNEY</p><h2>Good stays begin with <em>good information.</em></h2></div>
        <p>This hospitality website brings the practical parts of planning a stay into one clear experience: room discovery, date selection, reservation details and a direct way to contact the property. The information shown across this portfolio demonstration is illustrative until replaced with verified client content.</p>
      </section>

      <section className="still-about-journey" aria-labelledby="about-journey-title">
        <header className="still-about-section-heading">
          <p className="still-about-eyebrow">FROM DISCOVERY TO ARRIVAL</p>
          <h2 id="about-journey-title">A stay, <em>step by step.</em></h2>
          <p>Each step connects to an existing part of the guest website.</p>
        </header>
        <div className="still-about-journey-grid">
          {journey.map((step) => (
            <article className="still-about-journey-card" key={step.number}>
              <div className="still-about-step-top"><span>{step.number}</span><step.icon size={21} aria-hidden="true" /></div>
              <h3>{step.title}</h3><p>{step.copy}</p>
              <Link href={step.href}>{step.action} <ArrowUpRight size={13} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="still-about-story">
        <div className="still-about-story-image"><Image src="/images/about/first-stone.jpg" alt="A detail from the hospitality design showcase" fill sizes="(max-width: 820px) 100vw, 46vw" className="object-cover" /></div>
        <div className="still-about-story-copy">
          <p className="still-about-eyebrow">THE DETAILS THAT MATTER</p>
          <h2>Designed around the <em>way guests choose.</em></h2>
          <p>Room pages bring together the images, capacity, amenities, rate and availability information a guest needs before continuing to booking. Property settings control public contact details, arrival information, policies and optional services.</p>
          <div className="still-about-facts">
            <div><BedDouble size={17} /><span>Room information</span></div>
            <div><CalendarDays size={17} /><span>Stay dates & guests</span></div>
            <div><Clock3 size={17} /><span>Arrival details</span></div>
            <div><CheckCircle2 size={17} /><span>Reservation summary</span></div>
          </div>
          <Link href="/rooms" className="still-about-text-link">VIEW THE ROOM COLLECTION <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="still-about-timeline" aria-labelledby="about-timeline-title">
        <header className="still-about-section-heading">
          <p className="still-about-eyebrow">PROPERTY / EDITABLE CONTENT</p>
          <h2 id="about-timeline-title">{hasTimeline ? "The property " : "The guest "}<em>{hasTimeline ? "timeline." : "essentials."}</em></h2>
          <p>{hasTimeline ? "Milestones below are managed in Property Settings and should describe verified property information." : "The starting points guests can explore now. Add verified property milestones from the admin workspace when ready."}</p>
        </header>
        {hasTimeline ? (
          <ol className="still-about-timeline-list">
            {profile.aboutMilestones.map((item, index) => <li key={item.year + "-" + index}><span>{item.year}</span><p>{item.event}</p></li>)}
          </ol>
        ) : (
          <div className="still-about-timeline-empty"><p>No property milestones have been added yet.</p><span>Use Property Settings → About page content to publish a verified timeline.</span></div>
        )}
      </section>

      <section className="still-about-cta">
        <div><p className="still-about-eyebrow">YOUR NEXT STEP / THE ROOM COLLECTION</p><h2>Make room for <em>a little wonder.</em></h2><p>Explore the available rooms, then choose the dates and details that work for your stay.</p></div>
        <div className="still-about-cta-actions">
          <Link href="/rooms" className="still-about-cta-button">EXPLORE ROOMS <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link href="/contact" className="still-about-cta-secondary">HAVE A QUESTION? CONTACT US</Link>
        </div>
      </section>

      <p className="still-about-disclaimer">PORTFOLIO DEMONSTRATION — property profile, imagery and sample content are illustrative. Replace them with verified information before using this template for a real property.</p>
    </div>
  );
}
